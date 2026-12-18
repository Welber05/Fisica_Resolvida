'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { importedQuestions, Question } from './questions';
import { MathText } from './math-text';
import { bnccForQuestion, bnccLabel, bnccSkills } from '@/lib/bncc';
import { applyQuestionCurations, normalizeQuestionText } from '@/lib/question-overrides';
import type { QuestionCuration, SafeUser, TeacherSchool } from '@/lib/user-types';

type View = 'bancas' | 'questoes' | 'prova' | 'cadastro' | 'roteiros';
type InstitutionFilter = 'Todas' | Question['institution'];
type DifficultyFilter = 'Todas' | 'Fácil' | 'Médio' | 'Difícil';
type TypeFilter = 'Todas' | 'Objetivas' | 'Discursivas';

function isDiscursive(question: Question) {
  return question.status.startsWith('Discursiva');
}

function questionImages(question: Question) {
  return question.sourceImages?.length
    ? question.sourceImages
    : question.sourceImage
      ? [question.sourceImage]
      : [];
}

// Ordenação determinística dos filtros: alfabética em pt-BR e, nas
// edições, agrupada por banca com ano crescente dentro de cada banca.
// Vale para qualquer banca/edição nova que entrar no acervo, sem
// depender da ordem em que as questões foram inseridas.
const filterCollator = new Intl.Collator('pt-BR', {
  numeric: true,
  sensitivity: 'base',
});

const institutions: InstitutionFilter[] = [
  'Todas',
  ...Array.from(
    new Set(importedQuestions.map((question) => question.institution)),
  ).sort((a, b) => filterCollator.compare(a, b)),
];
const difficultyLevels: DifficultyFilter[] = ['Todas', 'Fácil', 'Médio', 'Difícil'];
const typeLevels: TypeFilter[] = ['Todas', 'Objetivas', 'Discursivas'];

function examKey(question: Question) {
  return question.institution + '|' + question.edition;
}

function examLabel(question: Question) {
  return question.institution + ' ' + question.edition;
}

function safeName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function normalizedLevel(question: Question): DifficultyFilter {
  const raw = question.level.toLowerCase();
  if (raw.includes('fácil') || raw.includes('facil')) return 'Fácil';
  if (raw.includes('méd') || raw.includes('med')) return 'Médio';
  return 'Difícil';
}

function readBoardMode() {
  try {
    return window.localStorage.getItem('fisica-resolvida:modo-quadro') === '1';
  } catch {
    return false;
  }
}

function subscribeBoardMode(onChange: () => void) {
  window.addEventListener('fisica-resolvida:modo-quadro', onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener('fisica-resolvida:modo-quadro', onChange);
    window.removeEventListener('storage', onChange);
  };
}

export default function QuestionsClient({
  currentUser,
  teacherSchools = [],
  questionCurations = [],
}: {
  currentUser: SafeUser;
  teacherSchools?: TeacherSchool[];
  questionCurations?: QuestionCuration[];
}) {
  const curatedQuestions = useMemo(
    () => applyQuestionCurations(importedQuestions, questionCurations),
    [questionCurations],
  );
  const [questions, setQuestions] = useState<Question[]>(curatedQuestions);
  const [selectedQuestion, setActive] = useState(curatedQuestions[0] ?? importedQuestions[0]);
  const [answerState, setAnswerState] = useState<{
    questionId: number;
    choice: number | null;
    checked: boolean;
  }>({ questionId: -1, choice: null, checked: false });
  const [topic, setTopic] = useState('Todos');
  const [institution, setInstitution] = useState<InstitutionFilter>('Todas');
  const [edition, setEdition] = useState('Todas');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Todas');
  const [questionType, setQuestionType] = useState<TypeFilter>('Todas');
  const [bncc, setBncc] = useState('Todas');
  const [enemDescriptor, setEnemDescriptor] = useState('Todos');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<View>('bancas');
  // No celular os filtros nascem recolhidos: a questão abre primeiro.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<number[]>(
    curatedQuestions.slice(0, 3).map((question) => question.id),
  );
  const [showSource, setShowSource] = useState(false);
  // Modo quadro: fórmulas manuscritas, como desenho de giz no quadro.
  // Padrão desligado; a escolha do aluno fica salva no navegador.
  const boardMode = useSyncExternalStore(
    subscribeBoardMode,
    () => readBoardMode(),
    () => false,
  );
  const toggleBoardMode = () => {
    try {
      window.localStorage.setItem(
        'fisica-resolvida:modo-quadro',
        boardMode ? '0' : '1',
      );
    } catch {
      // Persistência é um conforto; sem ela o modo não alterna.
    }
    window.dispatchEvent(new Event('fisica-resolvida:modo-quadro'));
  };
  const [scriptQuestion, setScriptQuestion] = useState((curatedQuestions[0] ?? importedQuestions[0]).id);
  const canUseTeacherTools = ['professor', 'manager', 'admin'].includes(currentUser.role);
  const canManageContent = ['manager', 'admin'].includes(currentUser.role);
  const activeSchool = teacherSchools.find((school) => school.isActive) ?? teacherSchools[0] ?? null;
  const initials = (currentUser.fullName || currentUser.email)
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const institutionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const question of questions) {
      counts[question.institution] = (counts[question.institution] ?? 0) + 1;
    }
    return counts;
  }, [questions]);

  const editions = useMemo(() => {
    const byKey = new Map<
      string,
      {
        key: string;
        label: string;
        institution: string;
        edition: string;
        year: number;
        count: number;
      }
    >();
    // Sem banca escolhida a caixa Edição fica vazia: a lista longa
    // de todas as edições sai de cena e só aparecem as da banca.
    if (institution === 'Todas') return [];
    for (const question of questions) {
      if (question.institution !== institution) {
        continue;
      }
      const key = examKey(question);
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, {
          key,
          label: examLabel(question),
          institution: question.institution,
          edition: question.edition,
          year: question.year,
          count: 1,
        });
      } else {
        existing.count += 1;
        if (
          question.year > 0 &&
          (existing.year <= 0 || question.year < existing.year)
        ) {
          existing.year = question.year;
        }
      }
    }
    // Só as edições da banca escolhida, em ano crescente; edição
    // sem ano vai para o fim da lista. O desempate
    // pelo nome da edição mantém, por exemplo, ENEM 2012 antes de
    // ENEM PPL 2012 e IME 2006/2007 antes de IME 2007/2008.
    return Array.from(byKey.values()).sort(
      (a, b) =>
        filterCollator.compare(a.institution, b.institution) ||
        (a.year > 0 ? a.year : Number.POSITIVE_INFINITY) -
          (b.year > 0 ? b.year : Number.POSITIVE_INFINITY) ||
        filterCollator.compare(a.edition, b.edition),
    );
  }, [questions, institution]);

  // Caixas encadeadas Banca -> Edição, usadas no acervo e no gerador.
  const bancaOptions = (
    <>
      <option value="Todas">
        Todas as bancas ({questions.length})
      </option>
      {institutions
        .filter((item) => item !== 'Todas')
        .map((item) => (
          <option key={item} value={item}>
            {item} ({institutionCounts[item] ?? 0})
          </option>
        ))}
    </>
  );
  const editionOptions = (
    <>
      <option value="Todas">
        {institution === 'Todas'
          ? 'Escolha uma banca primeiro'
          : 'Todas as edições de ' + institution}
      </option>
      {editions.map((item) => (
        <option key={item.key} value={item.key}>
          {item.edition} ({item.count})
        </option>
      ))}
    </>
  );

  const topicScope = useMemo(
    () =>
      questions.filter(
        (question) =>
          (institution === 'Todas' || question.institution === institution) &&
          (edition === 'Todas' || examKey(question) === edition) &&
          (questionType === 'Todas' ||
            (questionType === 'Discursivas') === isDiscursive(question)),
      ),
    [questions, institution, edition, questionType],
  );

  const topics = useMemo(
    () =>
      Array.from(new Set(topicScope.map((question) => question.topic))).sort(
        (a, b) => filterCollator.compare(a, b),
      ),
    [topicScope],
  );

  // Classificações opcionais usam somente códigos registrados nos
  // dados. BNCC e descritor do ENEM são parciais no acervo, então as
  // opções e contagens mostram apenas o que existe, sem inferência.
  const topicOptions = useMemo(
    () =>
      topics.map((item) => ({
        value: item,
        count: topicScope.filter((question) => question.topic === item).length,
      })),
    [topics, topicScope],
  );
  const bnccOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const question of topicScope) {
      for (const code of new Set(question.bnccCodes ?? [])) {
        counts.set(code, (counts.get(code) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([code, count]) => ({ code, count })).sort(
      (a, b) => filterCollator.compare(a.code, b.code),
    );
  }, [topicScope]);
  const bnccClassified = useMemo(
    () => topicScope.filter((question) => question.bnccCodes?.length).length,
    [topicScope],
  );
  const enemDescriptorOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const question of topicScope) {
      for (const code of new Set(question.enemDescriptorCodes ?? [])) {
        counts.set(code, (counts.get(code) ?? 0) + 1);
      }
    }
    return Array.from(counts, ([code, count]) => ({ code, count })).sort(
      (a, b) => filterCollator.compare(a.code, b.code),
    );
  }, [topicScope]);
  const enemDescriptorClassified = useMemo(
    () =>
      topicScope.filter((question) => question.enemDescriptorCodes?.length)
        .length,
    [topicScope],
  );
  const bankCards = useMemo(
    () =>
      institutions
        .filter((item) => item !== 'Todas')
        .map((item) => {
          const bankQuestions = questions.filter(
            (question) => question.institution === item,
          );
          const years = bankQuestions
            .map((question) => question.year)
            .filter((year) => year > 0);
          return {
            institution: item,
            name: bankQuestions[0]?.institutionName ?? item,
            count: bankQuestions.length,
            editions: new Set(bankQuestions.map((question) => question.edition))
              .size,
            firstYear: years.length ? Math.min(...years) : null,
            lastYear: years.length ? Math.max(...years) : null,
          };
        }),
    [questions],
  );

  const filtered = useMemo(
    () =>
      questions.filter(
        (question) =>
          (institution === 'Todas' || question.institution === institution) &&
          (edition === 'Todas' || examKey(question) === edition) &&
          (topic === 'Todos' || question.topic === topic) &&
          (difficulty === 'Todas' || normalizedLevel(question) === difficulty) &&
          (questionType === 'Todas' ||
            (questionType === 'Discursivas') === isDiscursive(question)) &&
          (bncc === 'Todas' || (question.bnccCodes ?? []).includes(bncc)) &&
          (enemDescriptor === 'Todos' ||
            (question.enemDescriptorCodes ?? []).includes(enemDescriptor)) &&
          (
            question.title +
            question.text +
            question.code +
            question.status +
            question.sourceFile +
            bnccForQuestion(question).map(bnccLabel).join(' ') +
            (question.bnccCodes ?? []).join(' ') +
            (question.enemDescriptorCodes ?? []).join(' ')
          )
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [questions, institution, edition, topic, difficulty, questionType, bncc, enemDescriptor, query],
  );

  const active =
    view === 'questoes' &&
    filtered.length > 0 &&
    !filtered.some((question) => question.id === selectedQuestion.id)
      ? filtered[0]
      : selectedQuestion;
  const choice = answerState.questionId === active.id ? answerState.choice : null;
  const checked = answerState.questionId === active.id && answerState.checked;
  const setChoice = (next: number | null) =>
    setAnswerState({ questionId: active.id, choice: next, checked: false });
  const setChecked = (next: boolean) =>
    setAnswerState((current) => ({
      questionId: active.id,
      choice: current.questionId === active.id ? current.choice : null,
      checked: next,
    }));

  const roteiro =
    questions.find((question) => question.id === scriptQuestion) ?? questions[0];

  const activeIndex = filtered.findIndex((question) => question.id === active.id);
  const previousQuestion = activeIndex > 0 ? filtered[activeIndex - 1] : null;
  const nextQuestion =
    activeIndex >= 0 && activeIndex < filtered.length - 1
      ? filtered[activeIndex + 1]
      : null;

  useEffect(() => {
    const payload = {
      questionId: active.id,
      questionCode: active.code,
      institution: active.institution,
      topic: active.topic,
      edition: active.edition,
      status: 'viewed',
    };
    const sent = navigator.sendBeacon?.('/api/progress', JSON.stringify(payload));
    if (sent) return;
    void
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
  }, [active]);

  function saveProgress(status: 'viewed' | 'answered' | 'correct' | 'wrong') {
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        questionId: active.id,
        questionCode: active.code,
        institution: active.institution,
        topic: active.topic,
        edition: active.edition,
        selectedAnswer: choice,
        correctAnswer: active.answer,
        status,
      }),
    }).catch(() => {});
  }

  function navigate(next: View) {
    if (next === 'cadastro' && !canManageContent) return;
    if (next === 'roteiros' && !canUseTeacherTools) return;
    setView(next);
    setShowSource(false);
  }

  function openQuestion(question: Question) {
    setActive(question);
    setChoice(null);
    setChecked(false);
    setShowSource(false);
    setView('questoes');
  }

  function chooseInstitution(next: InstitutionFilter) {
    setInstitution(next);
    setEdition('Todas');
    setTopic('Todos');
    setDifficulty('Todas');
    setBncc('Todas');
    setEnemDescriptor('Todos');
    const first = questions.find(
      (question) => next === 'Todas' || question.institution === next,
    );
    if (first) {
      setActive(first);
      setChoice(null);
      setChecked(false);
      setShowSource(false);
    }
  }

  function chooseEdition(next: string) {
    setEdition(next);
    setTopic('Todos');
    setDifficulty('Todas');
    setBncc('Todas');
    setEnemDescriptor('Todos');
    const first = questions.find(
      (question) =>
        (institution === 'Todas' || question.institution === institution) &&
        (next === 'Todas' || examKey(question) === next),
    );
    if (first) {
      setActive(first);
      setChoice(null);
      setChecked(false);
      setShowSource(false);
    }
  }

  function openBank(next: InstitutionFilter) {
    chooseInstitution(next);
    setFiltersOpen(false);
    setView('questoes');
  }

  function clearOptionalFilters() {
    setTopic('Todos');
    setDifficulty('Todas');
    setBncc('Todas');
    setEnemDescriptor('Todos');
    setQuestionType('Todas');
    setQuery('');
  }

  function downloadText(filename: string, content: string) {
    const anchor = document.createElement('a');
    const objectUrl = URL.createObjectURL(
      new Blob([content], { type: 'text/plain;charset=utf-8' }),
    );
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
  }

  function downloadQuestion(question: Question) {
    const alternatives = question.options
      .map(
        (option, index) =>
          String.fromCharCode(65 + index) + ') ' + option,
      )
      .join('\n');
    const content = [
      question.code,
      question.title,
      'Instituição: ' + question.institutionName,
      'Edição: ' + question.edition + ' · ' + question.phase,
      'BNCC: ' + bnccForQuestion(question).map(bnccLabel).join('; '),
      'Fonte: ' + question.sourceFile + ', página ' + question.sourcePage,
      '',
      question.text,
      '',
      alternatives,
    ].join('\n');
    downloadText(
      safeName(question.institution + '-' + question.edition) +
        '-q' +
        (question.number > 0 ? question.number : question.id) +
        '.txt',
      content,
    );
  }

  function roteiroText(question: Question) {
    const resposta =
      question.answerLabel ??
      (isDiscursive(question)
        ? 'Questão discursiva, sem gabarito objetivo'
        : 'Questão anulada');
    const schoolHeader = activeSchool
      ? [
          activeSchool.name,
          activeSchool.headerTitle + ' — ' + activeSchool.headerSubtitle,
          activeSchool.footerText ? 'Observação institucional: ' + activeSchool.footerText : '',
          '',
        ].filter(Boolean)
      : [];
    return [
      ...schoolHeader,
      'ROTEIRO DE RESOLUÇÃO — ' + question.code,
      question.title,
      '',
      '1. ABERTURA (0:00–0:15)',
      'Hoje vamos resolver ' +
        (question.number > 0
          ? 'a questão ' + question.number
          : 'uma questão') +
        ' de Física do ' +
        question.institution +
        ' ' +
        question.edition +
        '. Pause o vídeo, tente primeiro e depois acompanhe a resolução.',
      '',
      '2. LEITURA E DADOS (0:15–1:00)',
      question.text,
      '',
      'Dados e figura: consultar ' +
        question.sourceFile +
        ', página ' +
        question.sourcePage +
        '.',
      '',
      '3. IDEIA FÍSICA CENTRAL (1:00–1:40)',
      'Tema: ' +
        question.topic +
        '. Apresente o princípio físico, as hipóteses e as grandezas relevantes antes das contas.',
      '',
      '4. RESOLUÇÃO PASSO A PASSO (1:40–5:00)',
      ...(question.resolution?.length
        ? question.resolution.map((step, index) => (index + 1) + '. ' + step)
        : [
            '• Organize os dados e converta unidades.',
            '• Escreva as equações fundamentais.',
            '• Desenvolva a solução com uma justificativa por etapa.',
            '• Compare o resultado com as alternativas.',
          ]),
      '',
      '5. RESPOSTA (5:00–5:20)',
      (isDiscursive(question)
        ? 'Resolução discursiva: apresente o resultado de cada item e as justificativas.'
        : 'Gabarito oficial: ' +
          resposta +
          '. Explique por que esta alternativa é compatível com o resultado.'),
      '',
      '6. FECHAMENTO (5:20–5:35)',
      'Se esta resolução ajudou, salve a questão e pratique outros itens de ' +
        question.topic +
        '.',
      '',
      'TÍTULO SUGERIDO PARA O YOUTUBE',
      question.code + ': ' + question.title + ' | Resolução completa',
      '',
      'DESCRIÇÃO SUGERIDA',
      'Resolução comentada da ' +
        question.code +
        ', tema ' +
        question.topic +
        '. Prova: ' +
        question.sourceFile +
        '.',
    ].join('\n');
  }

  function addQuestion(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canManageContent) return;
    const form = new FormData(event.currentTarget);
    const newId = Date.now();
    const answer = Number(form.get('answer'));
    const newInstitution = String(form.get('institution')) as Question['institution'];
    const newEdition = String(form.get('edition'));
    const question: Question = {
      id: newId,
      code: String(form.get('code')),
      institution: newInstitution,
      institutionName:
        newInstitution === 'IME'
          ? 'Instituto Militar de Engenharia'
          : newInstitution === 'ENEM'
            ? 'Exame Nacional do Ensino Médio'
            : newInstitution === 'FTD'
              ? 'Editora FTD'
              : 'Instituto Tecnológico de Aeronáutica',
      edition: newEdition,
      phase: String(form.get('phase')),
      year: Number(form.get('year')),
      number: Number(form.get('number')),
      topic: String(form.get('topic')),
      level: String(form.get('level')),
      title: String(form.get('title')),
      text: String(form.get('text')),
      options: ['a', 'b', 'c', 'd', 'e'].map((key) => String(form.get(key))),
      answer,
      answerLabel: String.fromCharCode(65 + answer),
      status: 'Cadastro manual',
      video: String(form.get('video') || ''),
      scriptStatus: 'Pendente',
      sourcePage: Number(form.get('page') || 0),
      sourceFile: String(
        form.get('source') ||
          newInstitution + ' ' + newEdition + ' - cadastro manual',
      ),
      sourceImage: '',
      essentialFigure: false,
    };
    const normalizedQuestion = normalizeQuestionText(question);
    setQuestions((current) => [normalizedQuestion, ...current]);
    openQuestion(normalizedQuestion);
  }

  return (
    <main className={boardMode ? 'board-mode' : undefined}>
      <header className="topbar">
        <Link className="brand" href="/" prefetch={false} aria-label="Ir para a página inicial">
          <span>φ</span>
          <strong>
            Física
            <br />
            <em>Resolvida</em>
          </strong>
        </Link>
        <nav>
          <button
            className={view === 'bancas' || view === 'questoes' ? 'on' : ''}
            onClick={() => navigate('bancas')}
          >
            Banco de questões
          </button>
          <button
            className={view === 'prova' ? 'on' : ''}
            onClick={() => navigate('prova')}
          >
            Gerador de provas
          </button>
          {canUseTeacherTools && (
            <button
              className={view === 'roteiros' ? 'on' : ''}
              onClick={() => navigate('roteiros')}
            >
              Roteiros
            </button>
          )}
          {canManageContent && (
            <button
              className={view === 'cadastro' ? 'on' : ''}
              onClick={() => navigate('cadastro')}
            >
              Cadastrar questão
            </button>
          )}
          {canManageContent && <a href="/painel">Painel</a>}
          <a className="nav-secondary" href="/ajuda">Ajuda</a>
          <a className="nav-secondary" href="/conta">Minha conta</a>
        </nav>
        <button
          type="button"
          className="board-toggle"
          aria-pressed={boardMode}
          onClick={toggleBoardMode}
          title="Fórmulas manuscritas, como desenho de giz no quadro"
        >
          <span className="board-toggle-dot" aria-hidden="true" />
          ✎ Modo quadro
        </button>
        <a className="profile" href="/conta" aria-label="Abrir minha conta">
          {currentUser.avatarUrl ? <img src={currentUser.avatarUrl} alt="" /> : initials}
        </a>
      </header>


      {view === 'bancas' && (
        <section className="bank-home">
          <div className="bank-home-head">
            <p className="eyebrow">BANCO DE QUESTÕES</p>
            <h1>Escolha uma banca</h1>
            <p>
              {questions.length} questões de Física em {bankCards.length} bancas.
              Toque em um quadro para abrir as questões daquela banca.
            </p>
          </div>
          <div className="bank-grid">
            {bankCards.map((bank) => (
              <button
                key={bank.institution}
                type="button"
                className="bank-card"
                onClick={() => openBank(bank.institution)}
                aria-label={
                  'Abrir questões de ' + bank.institution + ', ' + bank.count + ' questões'
                }
              >
                <strong>{bank.institution}</strong>
                <span>{bank.name}</span>
                <b>{bank.count} questões</b>
                <small>
                  {bank.editions} {bank.editions === 1 ? 'edição' : 'edições'}
                  {bank.firstYear && bank.lastYear
                    ? ' · ' +
                      (bank.firstYear === bank.lastYear
                        ? bank.firstYear
                        : bank.firstYear + '–' + bank.lastYear)
                    : ''}
                </small>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="primary bank-home-all"
            onClick={() => openBank('Todas')}
          >
            Ver todas as questões →
          </button>
        </section>
      )}

      {view === 'questoes' && (
        <div className="workspace">
          <aside className={filtersOpen ? 'filters open' : 'filters'}>
            <div className="filters-head">
              <div>
                <p className="eyebrow">ACERVO OFICIAL</p>
                <h2>Questões de Física</h2>
              </div>
              <button
                type="button"
                className="filters-toggle"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen((open) => !open)}
              >
                {filtersOpen ? 'Fechar filtros' : 'Filtros e busca'}
              </button>
            </div>
            <div className="filters-body">
            <button
              type="button"
              className="back-to-banks"
              onClick={() => navigate('bancas')}
            >
              ← Todas as bancas
            </button>
            <div className="search">
              <span>⌕</span>
              <input
                aria-label="Buscar questões"
                placeholder="Buscar questão..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <h3 className="filter-section">Filtros obrigatórios</h3>
            <p className="label">BANCA *</p>
            <select
              className="year-select"
              aria-label="Filtrar por banca"
              value={institution}
              onChange={(event) =>
                chooseInstitution(event.target.value as InstitutionFilter)
              }
            >
              {bancaOptions}
            </select>

            <p className="label">ANO / EDIÇÃO *</p>
            <select
              className="year-select"
              aria-label="Filtrar por ano ou edição"
              value={edition}
              disabled={institution === 'Todas'}
              onChange={(event) => chooseEdition(event.target.value)}
            >
              {editionOptions}
            </select>
            <p className="filter-note">
              Escolha a banca e depois o ano. “Todas as edições” mantém a
              banca inteira.
            </p>

            <h3 className="filter-section">Filtros classificatórios</h3>
            <p className="filter-note">Opcionais: refine só se quiser.</p>

            <p className="label">ASSUNTO / OBJETO CURRICULAR</p>
            <select
              className="year-select"
              aria-label="Filtrar por assunto"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            >
              <option value="Todos">Todos os assuntos ({topicScope.length})</option>
              {topicOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.value} ({item.count})
                </option>
              ))}
            </select>

            <p className="label">HABILIDADE DA BNCC</p>
            <select
              className="year-select"
              aria-label="Filtrar por habilidade da BNCC"
              value={bncc}
              onChange={(event) => setBncc(event.target.value)}
            >
              <option value="Todas">Todas as habilidades registradas</option>
              {bnccOptions.map((item) => {
                const skill = bnccSkills.find((entry) => entry.code === item.code);
                return (
                  <option key={item.code} value={item.code}>
                    {skill ? bnccLabel(skill) : item.code} ({item.count})
                  </option>
                );
              })}
            </select>
            <p className="filter-note">
              Código BNCC registrado em {bnccClassified} de {topicScope.length}{' '}
              questões deste recorte.
            </p>

            <p className="label">DESCRITOR DO ENEM</p>
            <select
              className="year-select"
              aria-label="Filtrar por descritor do ENEM"
              value={enemDescriptor}
              onChange={(event) => setEnemDescriptor(event.target.value)}
            >
              <option value="Todos">Todos os descritores registrados</option>
              {enemDescriptorOptions.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.code} ({item.count})
                </option>
              ))}
            </select>
            <p className="filter-note">
              Descritor registrado em {enemDescriptorClassified} de{' '}
              {topicScope.length} questões deste recorte.
            </p>

            <p className="label">DIFICULDADE</p>
            <div className="difficulty-row">
              {difficultyLevels.map((item) => (
                <button
                  key={item}
                  className={difficulty === item ? 'difficulty active' : 'difficulty'}
                  onClick={() => setDifficulty(item)}
                >
                  <span>{item}</span>
                  <b>
                    {
                      topicScope.filter(
                        (question) =>
                          item === 'Todas' || normalizedLevel(question) === item,
                      ).length
                    }
                  </b>
                </button>
              ))}
            </div>

            <p className="label">TIPO</p>
            <div className="difficulty-row">
              {typeLevels.map((item) => (
                <button
                  key={item}
                  className={questionType === item ? 'difficulty active' : 'difficulty'}
                  onClick={() => setQuestionType(item)}
                >
                  <span>{item}</span>
                  <b>
                    {
                      questions.filter(
                        (question) =>
                          (institution === 'Todas' ||
                            question.institution === institution) &&
                          (edition === 'Todas' || examKey(question) === edition) &&
                          (item === 'Todas' ||
                            (item === 'Discursivas') === isDiscursive(question)),
                      ).length
                    }
                  </b>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="clear-optional"
              onClick={clearOptionalFilters}
            >
              Limpar filtros opcionais e busca
            </button>
            </div>
          </aside>

          <section className="question">
            {filtered.length === 0 ? (
              <div className="empty-filter">
                <p className="eyebrow">SEM RESULTADO</p>
                <h2>Nenhuma questão com essa combinação.</h2>
                <p>
                  A banca e o ano continuam escolhidos. Limpe os filtros
                  classificatórios e a busca para voltar às questões do recorte.
                </p>
                <button type="button" className="primary" onClick={clearOptionalFilters}>
                  Limpar filtros opcionais
                </button>
              </div>
            ) : (
              <>
            <div className="crumb">
              {active.institution} {active.edition}
              <span>/</span>
              {active.phase.toUpperCase()}
              {active.number > 0 && (
                <>
                  <span>/</span>
                  QUESTÃO {active.number}
                </>
              )}
            </div>
            <div className="chips">
              <span>{active.code}</span>
              <span
                className={
                  'institution-chip ' + active.institution.toLowerCase()
                }
              >
                {active.institution}
              </span>
              <span className="level">● {active.level}</span>
              {bnccForQuestion(active).map((skill) => (
                <span className="bncc-chip" key={skill.code}>
                  {bnccLabel(skill)}
                </span>
              ))}
              <span
                className={
                  active.status === 'Anulada' ||
                  active.status === 'Discursiva anulada'
                    ? 'annulled'
                    : isDiscursive(active)
                      ? 'discursive'
                      : 'imported'
                }
              >
                {active.status === 'Anulada'
                  ? 'ANULADA'
                  : active.status === 'Discursiva anulada'
                    ? 'DISCURSIVA ANULADA'
                    : isDiscursive(active)
                      ? 'DISCURSIVA · SEM GABARITO OBJETIVO'
                      : active.status === 'Adaptada'
                        ? 'ADAPTADA · GABARITO CONFERIDO'
                        : active.status === 'Objetiva incompleta'
                          ? 'OBJETIVA · ALTERNATIVAS INCOMPLETAS NA EXTRAÇÃO'
                          : '✓ GABARITO CONFERIDO'}
              </span>
            </div>
            {/* Sem manchete com o título: no Kuadro ele repetia o início
                do enunciado em letras grandes (pedido do Welber). O campo
                title segue como metadado de busca e das listas. */}
            <p className="statement"><MathText text={active.text} /></p>
            {active.figureImages && active.figureImages.length > 0 && (
              <div className="source-panel figure-panel">
                {active.figureImages.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={
                      'Figura recortada ' +
                      (index + 1) +
                      ' da questão ' +
                      active.code
                    }
                  />
                ))}
                <p>Figura recortada da página original da prova.</p>
              </div>
            )}
            {isDiscursive(active) && questionImages(active).length > 0 && (
              <div className="source-panel figure-panel">
                {questionImages(active).map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={
                      'Figura ' +
                      (index + 1) +
                      ' da questão ' +
                      active.code
                    }
                  />
                ))}
                <p>Figura da questão, recuperada da fonte original.</p>
              </div>
            )}
            {!isDiscursive(active) && active.sourceImage && (
              <button
                className="source-toggle"
                onClick={() => setShowSource((current) => !current)}
              >
                {showSource ? 'Fechar página original' : '▣ Ver página original'}{' '}
                <small>p. {active.sourcePage}</small>
              </button>
            )}
            {!isDiscursive(active) && showSource && (
              <div className="source-panel">
                <img
                  src={active.sourceImage}
                  alt={
                    'Página ' +
                    active.sourcePage +
                    ' da prova ' +
                    active.institution +
                    ' ' +
                    active.edition
                  }
                />
                <p>
                  Fonte: {active.sourceFile}, página {active.sourcePage}. Use
                  esta imagem para conferir figuras, gráficos e a notação
                  original.
                </p>
              </div>
            )}
            <div className="answers">
              {active.options.map((option, index) => (
                <button
                  key={index + '-' + option}
                  onClick={() => {
                    setChoice(index);
                    setChecked(false);
                  }}
                  className={
                    (choice === index ? 'chosen ' : '') +
                    (checked && active.answer === index ? 'correct ' : '') +
                    (checked &&
                    active.answer !== null &&
                    choice === index &&
                    index !== active.answer
                      ? 'wrong'
                      : '')
                  }
                >
                  <b>{String.fromCharCode(65 + index)}</b>
                  <span><MathText text={option} /></span>
                  {checked && active.answer === index && <i>✓</i>}
                </button>
              ))}
            </div>
            <div className="actions">
              <button
                className="primary"
                disabled={choice === null && active.answer !== null}
                onClick={() => {
                  setChecked(true);
                  saveProgress(
                    active.answer === null
                      ? 'answered'
                      : choice === active.answer
                        ? 'correct'
                        : 'wrong',
                  );
                }}
              >
                {active.answer === null
                  ? isDiscursive(active)
                    ? 'Ver orientação'
                    : 'Ver situação oficial'
                  : 'Verificar resposta'}
              </button>
              <button onClick={() => downloadQuestion(active)}>
                ⇩ Baixar questão
              </button>
              {active.video ? (
                <a href={active.video} target="_blank" rel="noreferrer">
                  ▶ Ver resolução
                </a>
              ) : (
                <button
                  onClick={() => {
                    setScriptQuestion(active.id);
                    navigate('roteiros');
                  }}
                >
                  ✎ Criar roteiro
                </button>
              )}
            </div>
            {checked && (
              <div
                className={
                  active.answer === null
                    ? 'feedback annulled-box'
                    : choice === active.answer
                      ? 'feedback good'
                      : 'feedback'
                }
              >
                <strong>
                  {active.answer === null
                    ? active.status === 'Discursiva anulada'
                      ? 'Questão discursiva anulada pela banca.'
                      : isDiscursive(active)
                        ? 'Questão discursiva de treino.'
                        : active.status === 'Anulada'
                          ? 'Questão anulada pelo gabarito oficial.'
                          : active.status === 'Objetiva incompleta' ? 'Questão objetiva com alternativas incompletas na extração.' : 'Questão sem alternativa objetiva extraída.'
                    : choice === active.answer
                      ? 'Muito bem! Resposta correta.'
                      : 'Ainda não. Revise a estratégia.'}
                </strong>
                <span>
                  {active.answer === null
                    ? active.status === 'Discursiva anulada'
                      ? 'Mantida marcada para curadoria; não use como treino avaliado.'
                      : isDiscursive(active)
                        ? 'Resolva por escrito, item a item. Não há alternativa nem gabarito objetivo nesta questão.'
                        : active.status === 'Anulada'
                          ? 'A banca considerou a questão correta para todos os candidatos.'
                          : active.status === 'Objetiva incompleta' ? 'Confira as alternativas na página original; o gabarito será recuperado do livro.' : 'Consulte a página original e use a resolução como referência de correção.'
                    : 'Gabarito oficial: alternativa ' +
                      active.answerLabel +
                      '.'}
                </span>
              </div>
            )}
            {checked && active.resolution && active.resolution.length > 0 && (
              <section className="resolution-panel" aria-label="Resolução passo a passo">
                <h2>Resolução passo a passo</h2>
                <ol>
                  {active.resolution.map((step, index) => (
                    <li key={index}><MathText text={step} /></li>
                  ))}
                </ol>
              </section>
            )}
            <div className="question-nav">
              <button disabled={!previousQuestion} onClick={() => previousQuestion && openQuestion(previousQuestion)}>
                ← Anterior
              </button>
              <span>
                {activeIndex >= 0 ? activeIndex + 1 : 1} de {filtered.length} no filtro atual
              </span>
              <button disabled={!nextQuestion} onClick={() => nextQuestion && openQuestion(nextQuestion)}>
                Próxima →
              </button>
            </div>
              </>
            )}
          </section>
        </div>
      )}

      {view === 'prova' && (
        <section className="page">
          <div className="page-title">
            <p className="eyebrow">GERADOR DE ATIVIDADES</p>
            <h1>Monte uma prova com questões reais.</h1>
            <p>
              Combine questões oficiais do ITA, IME e ENEM em uma folha pronta
              para imprimir.
            </p>
          </div>
          <div className="builder">
            <div className="pick">
              <h2>
                Escolha as questões
                <span>{selected.length} selecionadas</span>
              </h2>
              <div className="pick-tools">
                <select
                  aria-label="Banca no gerador"
                  value={institution}
                  onChange={(event) =>
                    chooseInstitution(event.target.value as InstitutionFilter)
                  }
                >
                  {bancaOptions}
                </select>
                <select
                  aria-label="Edição no gerador"
                  value={edition}
                  disabled={institution === 'Todas'}
                  onChange={(event) => chooseEdition(event.target.value)}
                >
                  {editionOptions}
                </select>
                <select
                  aria-label="Dificuldade no gerador"
                  value={difficulty}
                  onChange={(event) => {
                    setDifficulty(event.target.value as DifficultyFilter);
                    setBncc('Todas');
                  }}
                >
                  {difficultyLevels.map((item) => (
                    <option key={item} value={item}>
                      {item === 'Todas' ? 'Todas as dificuldades' : item}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Tipo de questão no gerador"
                  value={questionType}
                  onChange={(event) =>
                    setQuestionType(event.target.value as TypeFilter)
                  }
                >
                  <option value="Todas">Objetivas e discursivas</option>
                  <option value="Objetivas">Só objetivas</option>
                  <option value="Discursivas">Só discursivas</option>
                </select>
                <select
                  aria-label="Habilidade BNCC no gerador"
                  value={bncc}
                  onChange={(event) => setBncc(event.target.value)}
                >
                  <option value="Todas">Todas as habilidades BNCC registradas</option>
                  {bnccOptions.map((item) => {
                    const skill = bnccSkills.find((entry) => entry.code === item.code);
                    return (
                      <option key={item.code} value={item.code}>
                        {skill ? bnccLabel(skill) : item.code} ({item.count})
                      </option>
                    );
                  })}
                </select>
                <select
                  aria-label="Assunto no gerador"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                >
                  <option value="Todos">Todos os assuntos ({topicScope.length})</option>
                  {topicOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.value} ({item.count})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Descritor do ENEM no gerador"
                  value={enemDescriptor}
                  onChange={(event) => setEnemDescriptor(event.target.value)}
                >
                  <option value="Todos">Todos os descritores ENEM registrados</option>
                  {enemDescriptorOptions.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code} ({item.count})
                    </option>
                  ))}
                </select>
              </div>
              {filtered.map((question) => (
                <label key={question.id}>
                  <input
                    type="checkbox"
                    checked={selected.includes(question.id)}
                    onChange={() =>
                      setSelected((current) =>
                        current.includes(question.id)
                          ? current.filter((id) => id !== question.id)
                          : [...current, question.id],
                      )
                    }
                  />
                  <div>
                    <small>
                      {question.code} · {question.topic}
                      {isDiscursive(question) ? ' · Discursiva' : ''}
                    </small>
                    <strong>{question.title}</strong>
                  </div>
                </label>
              ))}
            </div>
            <div className="paper">
              <div className="paper-head custom-paper-head">
                {activeSchool?.logoUrl && <img className="paper-school-logo" src={activeSchool.logoUrl} alt="" />}
                <span>{activeSchool?.name ?? 'FÍSICA RESOLVIDA'}</span>
                <strong>{activeSchool?.headerTitle ?? 'LISTA DE EXERCÍCIOS'}</strong>
                <em>{activeSchool?.headerSubtitle ?? 'Física'}</em>
                <p>
                  Nome: ___________________________________ Turma: __________
                </p>
              </div>
              {questions
                .filter((question) => selected.includes(question.id))
                .map((question, index) => (
                  <article key={question.id}>
                    <b>{index + 1}.</b>
                    <div>
                      <small>{question.code}</small>
                      <p><MathText text={question.text} /></p>
                      {(question.figureImages?.length
                        ? question.figureImages
                        : isDiscursive(question)
                          ? questionImages(question)
                          : []
                      ).map((image, imageIndex) => (
                          <img
                            key={image}
                            className="paper-figure"
                            src={image}
                            alt={
                              'Figura ' +
                              (imageIndex + 1) +
                              ' da questão ' +
                              question.code
                            }
                          />
                        ))}
                      {question.options.map((option, optionIndex) => (
                        <span key={optionIndex + '-' + option}>
                          ({String.fromCharCode(65 + optionIndex)}) <MathText text={option} />
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              {(activeSchool?.footerText || activeSchool?.name) && (
                <footer className="paper-footer">
                  {activeSchool?.footerText || 'Material preparado no Física Resolvida.'}
                </footer>
              )}
              <button
                className="primary no-print"
                onClick={() => window.print()}
              >
                ⎙ Imprimir / salvar em PDF
              </button>
            </div>
          </div>
        </section>
      )}

      {view === 'roteiros' && canUseTeacherTools && (
        <section className="page scripts-page">
          <div className="page-title">
            <p className="eyebrow">ESTÚDIO DE CONTEÚDO</p>
            <h1>Roteiros para as resoluções.</h1>
            <p>
              Escolha uma questão e gere uma estrutura pronta para adaptar à
              sua gravação.
            </p>
          </div>
          <div className="builder">
            <div className="pick">
              <h2>
                Fila de gravação
                <span>{filtered.length} pendentes</span>
              </h2>
              {filtered.map((question) => (
                <button
                  key={question.id}
                  className={
                    roteiro.id === question.id
                      ? 'script-item active'
                      : 'script-item'
                  }
                  onClick={() => setScriptQuestion(question.id)}
                >
                  <small>
                    {question.code} · {question.topic}
                  </small>
                  <strong>{question.title}</strong>
                  <i>Roteiro pendente</i>
                </button>
              ))}
            </div>
            <article className="script-paper">
              {activeSchool && (
                <div className="script-school">
                  {activeSchool.logoUrl && <img src={activeSchool.logoUrl} alt="" />}
                  <div>
                    <strong>{activeSchool.name}</strong>
                    <span>{activeSchool.headerTitle} · {activeSchool.headerSubtitle}</span>
                  </div>
                </div>
              )}
              <div className="script-head">
                <span>ROTEIRO DE RESOLUÇÃO</span>
                <strong>{roteiro.code}</strong>
                <h2>{roteiro.title}</h2>
              </div>
              <pre>{roteiroText(roteiro)}</pre>
              <div className="script-actions">
                <button
                  className="primary"
                  onClick={() =>
                    downloadText(
                      'roteiro-' +
                        safeName(roteiro.institution + '-' + roteiro.edition) +
                        '-q' +
                        roteiro.number +
                        '.txt',
                      roteiroText(roteiro),
                    )
                  }
                >
                  ⇩ Baixar roteiro
                </button>
                <button onClick={() => openQuestion(roteiro)}>
                  Ver questão
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      {view === 'cadastro' && canManageContent && (
        <section className="page">
          <div className="page-title">
            <p className="eyebrow">ÁREA DO PROFESSOR</p>
            <h1>Cadastre uma nova questão.</h1>
            <p>
              Adicione instituição, edição, fase, enunciado, alternativas e o
              vídeo da resolução.
            </p>
          </div>
          <form className="form" onSubmit={addQuestion}>
            <div className="grid">
              <label>
                Instituição
                <select name="institution">
                  <option value="ITA">ITA</option>
                  <option value="IME">IME</option>
                  <option value="ENEM">ENEM</option>
                  <option value="FTD">FTD / Simuladão</option>
                </select>
              </label>
              <label>
                Edição
                <input required name="edition" placeholder="Ex.: 2025/2026" />
              </label>
              <label>
                Ano final
                <input required type="number" name="year" placeholder="2026" />
              </label>
              <label>
                Fase
                <input
                  required
                  name="phase"
                  defaultValue="1ª fase objetiva"
                />
              </label>
              <label>
                Número oficial
                <input required type="number" min="1" name="number" />
              </label>
              <label>
                Código / origem
                <input
                  required
                  name="code"
                  placeholder="Ex.: IME 2025/2026 · Q16"
                />
              </label>
              <label>
                Título
                <input required name="title" placeholder="Título curto" />
              </label>
              <label>
                Assunto
                <select name="topic">
                  {Array.from(
                    new Set(questions.map((question) => question.topic)),
                  )
                    .sort((a, b) => filterCollator.compare(a, b))
                    .map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                </select>
              </label>
              <label>
                Dificuldade
                <select name="level">
                  <option>Fácil</option>
                  <option>Médio</option>
                  <option>Difícil</option>
                </select>
              </label>
            </div>
            <label>
              Enunciado
              <textarea
                required
                name="text"
                rows={5}
                placeholder="Digite o enunciado completo..."
              />
            </label>
            <div className="options">
              {['a', 'b', 'c', 'd', 'e'].map((key) => (
                <label key={key}>
                  {key.toUpperCase()}
                  <input required name={key} />
                </label>
              ))}
            </div>
            <div className="grid">
              <label>
                Alternativa correta
                <select name="answer">
                  {['A', 'B', 'C', 'D', 'E'].map((item, index) => (
                    <option key={item} value={index}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Link da resolução no YouTube
                <input
                  type="url"
                  name="video"
                  placeholder="https://youtube.com/watch?v=..."
                />
              </label>
              <label>
                Documento de origem
                <input name="source" placeholder="Ex.: IME 2025/2026" />
              </label>
              <label>
                Página original
                <input type="number" min="0" name="page" />
              </label>
            </div>
            <button className="primary">Publicar questão</button>
          </form>
        </section>
      )}
    </main>
  );
}
