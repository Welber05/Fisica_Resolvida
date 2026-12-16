// Resoluções textuais do Kuadro: 1.532 de 1.729 objetivas e 0 de 573 discursivas.
// Ordem: objetivas por instituição, das maiores primeiro (FUVEST, AFA, UNESP,
// ESPCEX, UNICAMP, UFPR, UFRGS...), anos recentes para trás dentro de cada uma.
// Levas: FUVEST 2024-2016 (81 questões; sem FUVEST 2023 no acervo) e
// FUVEST 2015-2009 (69 questões), FUVEST 2008-2001 (83 questões; sem 2006
// no acervo) e FUVEST 2000-1987 (68 questões) — FUVEST fechada: 301 de 301.
// AFA: 2023 a 2007 completas no acervo — AFA fechada: 264 de 264.
// UNESP: 2024 a 2000 completas no acervo — UNESP fechada: 227 de 227.
// ESPCEX: 2023 a 2008 e avulsa 2005 completas no acervo — ESPCEX fechada: 192 de 192.
// UNICAMP: 2024 a 1994 completas no acervo (sem 2020) — UNICAMP fechada: 120 de 120.
// UFPR: 2023 a 2006 completas no acervo — UFPR fechada: 91 de 91.
// UFRGS: 2020 a 1996 completas no acervo — UFRGS fechada: 75 de 75.
// UFU: 2022 a 2007 completas no acervo — UFU fechada: 74 de 74.
// MACKENZIE: 2019 a 1996 completas no acervo — MACKENZIE fechada: 71 de 71.
// EFOMM: 2021 a 2016 completas no acervo — EFOMM fechada: 69 de 69.
// EEAR: 2021 a 2016 completas no acervo — EEAR fechada: 48 de 48.
// AFA 2022 Q21 anulada
// na prova original e AFA 2015 Q52 sem alternativa válida: candidatas a
// adaptação ao final. ESPCEX 2023 Q26: coeficiente impresso
// (0,78) não fecha em nenhuma alternativa; candidata a correção
// de enunciado (0,18 fecha na A) ao final. ESPCEX 2009 Q11: enunciado
// diz 1 atm = "10 Pa" (expoente falho); com 1 atm = 10^5 Pa, F = 10 N,
// ausente das alternativas — candidata a correção de enunciado ao final.
// UFPR 2023 Q31: enunciado transcreve a massa como "m = 10 cm"; o valor
// compatível com o gabarito é m = 0,50 kg — candidata a correção de
// enunciado ao final (resolução explicita a correção e fecha na C).
// UFRGS 2014 equipotenciais (id 800015569): gabarito corrigido B→C em
// 16/12/2026 seguindo a derivação (I e II corretas); nota de curadoria
// registrada na questão. EFOMM 2019 barra magnética (id 800040562):
// gabarito corrigido C→D em 16/12/2026 (i=5 A para a direita); nota de
// curadoria registrada na questão.
// Formato confirmado pelo Welber: passo a passo, com fórmulas desenhadas
// (KaTeX + Modo quadro) e cálculos construídos/explicados de forma
// intuitiva — a ideia vem antes da fórmula, como no quadro da sala.
// Chave: id da questão. Cada passo é um item da lista exibida após
// verificar a resposta; fórmulas inline em $...$.
export const kuadroResolutions: Record<number, string[]> = {
  // FUVEST 2024 · Q24
  "800082468": [
    "A luz não precisa escolher um único comportamento: difração e interferência mostram o lado ondulatório, enquanto o efeito fotoelétrico e o espalhamento de Compton mostram trocas de energia em pacotes, os fótons.",
    "Cada fóton de frequência $f$ carrega $E=hf$; como $f=\\dfrac{c}{\\lambda}$, também vale $E=\\dfrac{hc}{\\lambda}$, ou seja, a energia depende do comprimento de onda.",
    "No espalhamento de Compton, o raio X troca energia e quantidade de movimento com elétrons como numa colisão entre partículas — evidência do comportamento corpuscular, sem invalidar difração e interferência.",
    "Portanto, a afirmação correta é a do comportamento corpuscular nos experimentos de Compton: **alternativa B**",
  ],
  // FUVEST 2024 · Q25
  "800082469": [
    "Pense no sódio como uma 'nota' bem definida: ele emite e absorve radiação no mesmo comprimento de onda, o amarelo característico.",
    "Na figura I, os átomos de Na excitados na chama emitem essa luz amarela — é emissão, não absorção.",
    "Na figura II, a lâmpada de Na ilumina a chama exatamente nesse comprimento de onda, e os átomos de Na da chama absorvem essa luz, formando uma sombra escura contra o fundo amarelo: a chama parece preta.",
    "Logo, emissão em I e absorção da luz da lâmpada em II: **alternativa E**",
  ],
  // FUVEST 2024 · Q27
  "800082471": [
    "Desenhe as forças no objeto imerso: empuxo para cima, peso para baixo e tração do fio também para baixo, pois o fio o prende ao fundo: $E=P+T$.",
    "A tração some quando o empuxo sozinho equilibra o peso, isto é, quando o óleo tem a mesma densidade do objeto — ele fica 'neutro', sem querer subir nem descer.",
    "A densidade do objeto é $\\rho=\\dfrac{M}{V}=\\dfrac{18\\ \\text{g}}{20\\ \\text{cm}^3}=0{,}90\\ \\text{g/cm}^3$.",
    "No gráfico, o óleo atinge $0{,}90\\ \\text{g/cm}^3$ a $150\\ ^\\circ\\text{C}$ (a densidade cai com o aquecimento, de $1{,}00$ a $0\\ ^\\circ\\text{C}$ para $0{,}90$ a $150\\ ^\\circ\\text{C}$).",
    "Portanto, a tensão se anula a $150\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // FUVEST 2024 · Q50
  "800082541": [
    "Os pingos caem em intervalos de tempo iguais, então a distância entre pingos vizinhos mede quanto o carro andou em cada intervalo: espaçamento grande, velocidade grande.",
    "Na figura I, da esquerda para a direita, os pingos vão ficando cada vez mais próximos: em tempos iguais o carro anda cada vez menos, ou seja, ele está freando.",
    "No gráfico posição × tempo, a inclinação da curva é a velocidade. Precisamos de uma curva crescente (posição aumentando para a direita), mas cada vez mais achatada (velocidade diminuindo).",
    "É exatamente o comportamento da curva $a$; reta seria velocidade constante e curva decrescente seria movimento para a esquerda: **alternativa A**",
  ],
  // FUVEST 2024 · Q51
  "800082542": [
    "Imagine a altura do bowl virando velocidade: descendo, a energia potencial gravitacional se transforma em energia cinética (desprezando atritos, é o máximo possível).",
    "Conservando a energia entre o topo (repouso) e o fundo: $mgh=\\dfrac{1}{2}mv^2$, e a massa cancela dos dois lados.",
    "Logo $v=\\sqrt{2gh}=\\sqrt{2\\cdot 10\\cdot 2{,}45}=\\sqrt{49}=7\\ \\text{m/s}$.",
    "A velocidade máxima no ponto mais baixo é $7\\ \\text{m/s}$: **alternativa C**",
  ],
  // FUVEST 2024 · Q55
  "800082546": [
    "Coloque A ($+Q$) à esquerda, B ($+2Q$) à direita e P no meio: o campo de uma carga positiva aponta para longe dela.",
    "Em P, o campo de A aponta para a direita e o de B para a esquerda — sentidos opostos, na mesma reta.",
    "Como as distâncias até P são iguais, manda a carga: $E=\\dfrac{k|q|}{d^2}$, então $E_B=2E_A$, pois B tem o dobro da carga.",
    "Na subtração dos vetores opostos vence o campo de B, que aponta para a esquerda, em direção ao gerador A: **alternativa C**",
  ],
  // FUVEST 2024 · Q57
  "800082548": [
    "Leia a protoboard pelos nós (retângulos amarelos): $R_2$ e $R_3$ ligam os mesmos dois nós, logo estão em paralelo; esse conjunto fica em série com $R_1$ entre os terminais da fonte.",
    "O paralelo de dois resistores iguais de $100\\ \\text{k}\\Omega$ vale $\\dfrac{100}{2}=50\\ \\text{k}\\Omega$.",
    "A resistência total é $R_{eq}=150+50=200\\ \\text{k}\\Omega$, e a corrente que sai da fonte — a mesma que atravessa $R_1$, pois ele está em série — é $i=\\dfrac{5\\ \\text{V}}{200\\ \\text{k}\\Omega}=25\\times10^{-6}\\ \\text{A}$.",
    "Portanto, por $R_1$ passam $25{,}0\\ \\mu\\text{A}$: **alternativa C**",
  ],
  // FUVEST 2024 · Q71
  "800082562": [
    "A ideia é uma média ponderada pelas massas: quem tem mais água 'puxa' mais a temperatura de equilíbrio. Como é a mesma substância, basta ponderar pelos volumes.",
    "Primeiro equilíbrio: $T_1=\\dfrac{250\\cdot 100+1000\\cdot 25}{250+1000}=\\dfrac{50000}{1250}=40\\ ^\\circ\\text{C}$.",
    "Trocando a água da vasilha por outro litro a $25\\ ^\\circ\\text{C}$, o copo parte agora de $40\\ ^\\circ\\text{C}$: $T_2=\\dfrac{250\\cdot 40+1000\\cdot 25}{1250}=\\dfrac{35000}{1250}=28\\ ^\\circ\\text{C}$.",
    "Após o passo 4, a água do copo fica a aproximadamente $28\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // FUVEST 2024 · Q73
  "800082564": [
    "A areia se acumula onde a canaleta não se desloca: nos nós da onda estacionária. Cada monte de areia marca um nó.",
    "Na régua, os montes estão centrados perto de $1$, $4{,}4$, $7{,}8$, $11{,}2$, $14{,}6$ e $18\\ \\text{cm}$: a distância entre nós vizinhos é de cerca de $3{,}4\\ \\text{cm}$.",
    "Entre dois nós vizinhos cabe meia onda: $\\dfrac{\\lambda}{2}\\approx 3{,}4\\ \\text{cm}$, logo $\\lambda\\approx 6{,}8\\ \\text{cm}$.",
    "O comprimento de onda é aproximadamente $6{,}8\\ \\text{cm}$: **alternativa C**",
  ],
  // FUVEST 2022 · Q5
  "800069313": [
    "Leia o gráfico com calma: no eixo horizontal está a energia sísmica e no vertical a fração $F$ de pessoas que saiu de casa; cada conjunto de dias tem sua reta média.",
    "Fixe um valor de $F$ (uma linha horizontal) e compare onde ela cruza cada reta: a reta dos dias úteis (círculos) é cruzada mais à direita, ou seja, com maior energia sísmica.",
    "Isso faz sentido: em dia útil, mesmo com a mesma fração de pessoas na rua, há mais atividade (transporte, trabalho, obras) gerando vibração.",
    "As demais afirmações esbarram nos pontos: há sábados acima de $380$, dias úteis com $F$ acima de $0{,}8$ e nenhum domingo acima de $600$. Correta é a comparação entre dias úteis e fins de semana: **alternativa D**",
  ],
  // FUVEST 2022 · Q50
  "800069229": [
    "Como café e leite têm mesmo calor específico e mesma densidade, a troca é uma média ponderada pelos volumes: o calor que o café perde é o que o leite ganha.",
    "O café esfria de $80$ para $65\\ ^\\circ\\text{C}$ (perde $15$ graus) e o leite esquenta de $5$ para $65\\ ^\\circ\\text{C}$ (ganha $60$ graus).",
    "Igualando: $60\\cdot 15=V\\cdot 60$, donde $V=\\dfrac{900}{60}=15\\ \\text{mL}$ — repare que o leite precisa de um quarto do volume, pois sua variação de temperatura é quatro vezes maior.",
    "Devem ser misturados $15\\ \\text{mL}$ de leite gelado: **alternativa C**",
  ],
  // FUVEST 2022 · Q51
  "800069270": [
    "Sem resistência do ar, as duas maçãs caem com a mesma aceleração $g$ e chegam ao solo com a mesma velocidade, pois partem da mesma altura: $v=\\sqrt{2gh}$, sem depender da massa.",
    "A energia cinética, porém, é $E_c=\\dfrac{1}{2}mv^2$: com a mesma velocidade, ela é proporcional à massa.",
    "Se uma maçã tem o dobro da massa da outra, tem também o dobro da energia cinética ao chegar ao solo.",
    "Portanto, a maçã mais pesada possui o dobro da energia cinética da mais leve: **alternativa B**",
  ],
  // FUVEST 2022 · Q52
  "800069231": [
    "Na colisão elástica entre bolas de mesma massa, com a vermelha inicialmente parada, as duas saem em direções perpendiculares entre si — é a conservação simultânea de quantidade de movimento e de energia cinética desenhada no quadro.",
    "A vermelha precisa ir para a caçapa do canto: ela está a $40\\ \\text{cm}$ de cada borda, logo sai a $45^\\circ$, subindo e indo para a esquerda, com deslocamentos iguais nas duas direções.",
    "A branca, então, sai perpendicular a ela, a $45^\\circ$ subindo para a direita. Pela conservação da quantidade de movimento horizontal, as componentes horizontais das duas velocidades têm o mesmo módulo — no mesmo tempo, andam o mesmo tanto na horizontal.",
    "Enquanto a vermelha anda $40\\ \\text{cm}$ para a esquerda até a caçapa, a branca anda $40\\ \\text{cm}$ para a direita a partir de sua posição inicial, que já estava a $40\\ \\text{cm}$ da borda lateral: ela toca a borda superior a $40+40=80\\ \\text{cm}$ da vermelha.",
    "Portanto, $d\\approx 80\\ \\text{cm}$: **alternativa D**",
  ],
  // FUVEST 2022 · Q53
  "800069233": [
    "Velocidade constante significa aceleração nula: pela segunda lei de Newton, a força resultante sobre a caixa é zero.",
    "Logo, a tração do cabo para cima equilibra exatamente o peso: $T=P=mg$. A polia só muda a direção do cabo, não o módulo da força.",
    "Com $m=12\\ \\text{kg}$ e $g\\approx 10\\ \\text{m/s}^2$: $T=12\\cdot 10=120\\ \\text{N}$.",
    "O motor deve exercer uma força de $120\\ \\text{N}$: **alternativa D**",
  ],
  // FUVEST 2022 · Q54 (adaptada_FUVEST_2022)
  "800069288": [
    "Use a regra da mão direita em cada fio: à esquerda, a corrente sobe ($+z$) e a carga está à direita do fio, gerando campo em $-x$; à direita, a corrente desce ($-z$) e a carga está à esquerda do fio, gerando campo também em $-x$. Os dois campos se somam.",
    "Cada fio produz $B=\\dfrac{\\mu_0 I}{2\\pi R}$ na posição da carga, logo o campo total é $B=\\dfrac{\\mu_0 I}{\\pi R}$, apontando em $-x$.",
    "A força magnética é $\\vec{F}=Q\\,\\vec{v}\\times\\vec{B}$: com $\\vec{v}$ em $+z$ e $\\vec{B}$ em $-x$, o produto vetorial aponta em $-y$.",
    "O módulo é $F=QvB=\\dfrac{Qv\\mu_0 I}{\\pi R}$, na direção $-y$: **alternativa B**",
  ],
  // FUVEST 2022 · Q55
  "800069309": [
    "Um resistor ôhmico tem gráfico ddp × corrente em linha reta passando pela origem; aqui isso acontece só no trecho inicial da curva, que depois entorta.",
    "Nesse trecho reto, leia um ponto fácil: para $i=0{,}5\\ \\text{A}$, a ddp é cerca de $0{,}4\\ \\text{V}$.",
    "A resistência é a inclinação dessa reta: $R=\\dfrac{U}{i}=\\dfrac{0{,}4}{0{,}5}=0{,}8\\ \\Omega$.",
    "Na região ôhmica, a resistência vale aproximadamente $0{,}8\\ \\Omega$: **alternativa C**",
  ],
  // FUVEST 2022 · Q56
  "800069242": [
    "Em órbita rasante, a gravidade faz o papel de força centrípeta: o projétil 'cai' continuamente em direção à Terra, mas avança de lado rápido o bastante para nunca alcançá-la.",
    "Escrevendo $mg=\\dfrac{mv^2}{R}$, a massa cancela e $v=\\sqrt{gR}$.",
    "Com $g\\approx 10\\ \\text{m/s}^2$ e $R=6\\,400\\ \\text{km}=6{,}4\\times10^6\\ \\text{m}$: $v=\\sqrt{10\\cdot 6{,}4\\times10^6}=\\sqrt{6{,}4\\times10^7}=8\\,000\\ \\text{m/s}=8\\ \\text{km/s}$.",
    "A velocidade orbital rasante é de aproximadamente $8\\ \\text{km/s}$: **alternativa A**",
  ],
  // FUVEST 2022 · Q57
  "800069247": [
    "É uma conta de 'distância dividida pela velocidade': o tempo para abrir os $5\\,000\\ \\text{km}$ atuais a $2{,}0\\ \\text{cm}$ por ano.",
    "Convertendo para a mesma unidade: $5\\,000\\ \\text{km}=5\\times10^8\\ \\text{cm}$.",
    "Então $\\Delta t=\\dfrac{5\\times10^8\\ \\text{cm}}{2{,}0\\ \\text{cm/ano}}=2{,}5\\times10^8\\ \\text{anos}=250\\,000\\,000\\ \\text{anos}$.",
    "A melhor estimativa é $250$ milhões de anos: **alternativa D**",
  ],
  // FUVEST 2021 · Q45
  "800059462": [
    "I é falsa: no ponto mais alto a velocidade se anula por um instante, mas a gravidade continua agindo — a aceleração segue sendo $g$, para baixo; 'gravidade zero' é sensação de queda livre, não ausência de aceleração.",
    "II é falsa: velocidade constante em linha reta significa aceleração nula, logo a resultante das forças é nula (o motor apenas compensa atrito e resistência do ar).",
    "III é falsa: peso e normal atuam no mesmo corpo (o livro) e têm naturezas diferentes; o par ação–reação do peso está na Terra, e o da normal, na mesa.",
    "Nenhuma das três afirmações está correta: **alternativa E**",
  ],
  // FUVEST 2021 · Q46
  "800059425": [
    "Na iminência de rotacionar, o palito 1 está em equilíbrio de torques em torno do ponto $A$ da borda da mesa — é o ponto de apoio em torno do qual ele tenderia a girar.",
    "A força $\\vec{P}$, vertical e aplicada a uma distância $d$ de $A$, produz torque de módulo $|\\vec{P}|\\,d$, tendendo a derrubar o conjunto.",
    "Da força $\\vec{F}$, aplicada a uma distância $L$ de $A$, só a componente vertical faz torque em torno de $A$ (a horizontal aponta ao longo do palito): ela vale $|\\vec{F}|\\cos\\theta$ e produz torque $|\\vec{F}|\\cos\\theta\\cdot L$, em sentido contrário.",
    "Igualando os torques: $|\\vec{F}|L\\cos\\theta=|\\vec{P}|d$, ou seja, $|\\vec{F}|=\\dfrac{|\\vec{P}|d}{L\\cos\\theta}$: **alternativa A**",
  ],
  // FUVEST 2021 · Q47
  "800059430": [
    "O gráfico da aceleração oscila com o vai e vem do pêndulo: a distância entre dois picos vizinhos é o período $T$ da oscilação.",
    "Os picos estão perto de $20{,}9$, $22{,}3$, $23{,}8$, $25{,}2$, $26{,}6$, $28{,}0$ e $29{,}4\\ \\text{s}$: de pico a pico, cerca de $1{,}4\\ \\text{s}$. Logo $T\\approx 1{,}4\\ \\text{s}$.",
    "Para o pêndulo simples, $T=2\\pi\\sqrt{\\dfrac{L}{g}}$, donde $L=g\\left(\\dfrac{T}{2\\pi}\\right)^2\\approx 10\\cdot\\left(\\dfrac{1{,}4}{6{,}28}\\right)^2\\approx 10\\cdot 0{,}050=0{,}50\\ \\text{m}$.",
    "O comprimento do fio é de aproximadamente $50\\ \\text{cm}$: **alternativa C**",
  ],
  // FUVEST 2021 · Q48
  "800059459": [
    "Imagine a água caindo: cada segundo descem $10\\ \\text{L}$, ou seja, $10\\ \\text{kg}$, de uma altura de $15\\ \\text{m}$. A energia potencial que vira eletricidade por segundo é a potência da miniusina.",
    "$P=\\frac{mgh}{t}=\\frac{10\\cdot 10\\cdot 15}{1}=1500\\ \\text{W}=1{,}5\\ \\text{kW}$.",
    "Em um mês de $30$ dias funcionando $24\\ \\text{h}$ por dia: $E=1{,}5\\ \\text{kW}\\cdot 720\\ \\text{h}=1080\\ \\text{kWh}$.",
    "Faltam $2000-1080=920\\ \\text{kWh}$ para os painéis. Como cada um gera $40\\ \\text{kWh}$ por mês: $N=\\frac{920}{40}=23$ painéis — **alternativa B**.",
  ],
  // FUVEST 2021 · Q49
  "800059475": [
    "No primeiro harmônico, a corda vibra com um único ventre: meio comprimento de onda cabe no comprimento $L$, ou seja, $\\lambda=2L$, que não muda.",
    "A frequência é $f=\\frac{v}{\\lambda}$, e a velocidade da onda na corda cresce com a raiz da tração: $v=\\sqrt{\\frac{T}{\\mu}}$. Como a tração é o peso pendurado, $T=mg$, resulta $f\\propto\\sqrt{m}$.",
    "Para a frequência dobrar, a massa precisa quadruplicar: $\\frac{2f_1}{f_1}=\\sqrt{\\frac{M}{m_0}}\\Rightarrow 2=\\sqrt{\\frac{M}{m_0}}\\Rightarrow \\frac{M}{m_0}=4$ — **alternativa E**.",
  ],
  // FUVEST 2021 · Q52
  "800059495": [
    "Os dois balões negativos, um de cada lado, repelem os elétrons livres das latas metálicas em contato, empurrando-os para longe das extremidades.",
    "Os elétrons se acumulam na lata do meio (lata 2), que fica com carga total negativa.",
    "Nas latas das pontas (1 e 3) faltam elétrons, então elas ficam com carga total positiva: 1 positiva, 2 negativa, 3 positiva — **alternativa D**.",
  ],
  // FUVEST 2021 · Q53
  "800059500": [
    "Para cada lâmpada brilhar sempre igual, ela precisa receber sempre a mesma tensão nominal, acesa sozinha ou junto com a outra. Isso pede ligação em paralelo direto na fonte.",
    "Além disso, cada lâmpada precisa do seu próprio interruptor, para acender uma sem a outra.",
    "O circuito (2) faz exatamente isso: cada lâmpada está em um ramo paralelo com seu interruptor. Nos demais, ou as lâmpadas ficam em série (tensão dividida), ou um interruptor comanda as duas, ou há curto — **alternativa B**.",
  ],
  // FUVEST 2021 · Q54
  "800059499": [
    "Trabalho é força vezes deslocamento na direção da força. A esfera sobe verticalmente $h$, contra o peso $mg$, que aponta para baixo.",
    "Trabalho da gravidade: $W_g=-mgh$ (negativo porque a força se opõe ao deslocamento).",
    "A força elétrica $qE$ é horizontal, perpendicular ao deslocamento vertical: força perpendicular não realiza trabalho, $W_e=0$. Logo, $-mgh$ e $0$ — **alternativa B**.",
  ],
  // FUVEST 2021 · Q55
  "800059446": [
    "Pense na conta de energia: o Sol irradia $4\\times 10^{26}\\ \\text{W}$ durante cerca de $5\\times 10^9$ anos. Convertendo o tempo: $5\\times 10^9\\cdot 3\\times 10^7\\ \\text{s}\\approx 1{,}5\\times 10^{17}\\ \\text{s}$.",
    "Energia total irradiada: $E=P\\cdot t\\approx 4\\times 10^{26}\\cdot 1{,}5\\times 10^{17}=6\\times 10^{43}\\ \\text{J}$.",
    "Essa energia veio de massa, por $E=mc^2$: $m=\\frac{E}{c^2}=\\frac{6\\times 10^{43}}{(3\\times 10^8)^2}=\\frac{6\\times 10^{43}}{9\\times 10^{16}}\\approx 7\\times 10^{26}\\ \\text{kg}$, ou seja, da ordem de $10^{27}\\ \\text{kg}$ — **alternativa C**.",
  ],
  // FUVEST 2020 · Q2
  "800044189": [
    "Primeiro, a energia total que o equipamento consome: $E_{total}=P\\cdot t=1600\\ \\text{W}\\cdot 1200\\ \\text{s}=1{,}92\\times 10^6\\ \\text{J}$.",
    "Agora, só a vaporização: $540\\ \\text{mL}$ de água são $540\\ \\text{g}$, ou $\\frac{540}{18}=30\\ \\text{mol}$. Vaporizar custa $40\\ \\text{kJ/mol}$: $E_{vap}=30\\cdot 40=1200\\ \\text{kJ}=1{,}2\\times 10^6\\ \\text{J}$.",
    "A fração é $\\frac{1{,}2}{1{,}92}\\approx 0{,}62$, isto é, cerca de $62\\%$ da energia vai só para vaporizar a água — **alternativa E**.",
  ],
  // FUVEST 2020 · Q69
  "800044190": [
    "O Columbia orbita a $260\\ \\text{km}$ de altitude, então o raio da órbita é $r=1740+260=2000\\ \\text{km}$. Como a Lua gira muito devagar, o tempo entre passagens sobre o mesmo ponto é praticamente o período orbital.",
    "Para uma órbita circular, a gravidade faz o papel de força centrípeta, o que leva a $T=2\\pi\\sqrt{\\frac{r^3}{GM}}$.",
    "Substituindo: $GM=9\\times 10^{-13}\\cdot 8\\times 10^{22}=7{,}2\\times 10^{10}\\ \\text{km}^3/\\text{h}^2$ e $r^3=(2\\times 10^3)^3=8\\times 10^9\\ \\text{km}^3$.",
    "$T=2\\cdot 3\\cdot\\sqrt{\\frac{8\\times 10^9}{7{,}2\\times 10^{10}}}=6\\cdot\\sqrt{\\frac{1}{9}}=6\\cdot\\frac{1}{3}=2\\ \\text{h}$ — **alternativa B**.",
  ],
  // FUVEST 2020 · Q70
  "800044202": [
    "De $E=hf$, isolamos a constante: $h=\\frac{E}{f}$. Basta escrever energia e frequência nas unidades de base.",
    "Energia é trabalho, força vezes distância: $[E]=\\text{kg}\\cdot\\frac{\\text{m}}{\\text{s}^2}\\cdot\\text{m}=\\text{kg}\\cdot\\frac{\\text{m}^2}{\\text{s}^2}$. Frequência é inverso de tempo: $[f]=\\frac{1}{\\text{s}}$.",
    "Dividindo: $[h]=\\frac{\\text{kg}\\cdot\\text{m}^2/\\text{s}^2}{1/\\text{s}}=\\text{kg}\\cdot\\frac{\\text{m}^2}{\\text{s}}$ — **alternativa A**.",
  ],
  // FUVEST 2020 · Q71
  "800044207": [
    "Escolha um ponto fácil do gráfico: em $d=10\\ \\text{m}$, a perda é $L=60\\ \\text{dB}$.",
    "Substituindo na fórmula, com $\\pi=3$: $60=20\\log_{10}\\left(\\frac{4\\cdot 3\\cdot 10}{\\lambda}\\right)\\Rightarrow 3=\\log_{10}\\left(\\frac{120}{\\lambda}\\right)$.",
    "Então $\\frac{120}{\\lambda}=10^3=1000$, donde $\\lambda=0{,}12\\ \\text{m}$.",
    "A frequência é $f=\\frac{c}{\\lambda}=\\frac{3\\times 10^8}{0{,}12}=2{,}5\\times 10^9\\ \\text{Hz}=2{,}5\\ \\text{GHz}$ — **alternativa A**.",
  ],
  // FUVEST 2020 · Q72
  "800044206": [
    "Desenhe o caminho do pulso: ele sobe pelos membros inferiores e depois pelo tronco até o cérebro. Os membros inferiores medem $0{,}6\\cdot 1{,}70=1{,}02\\ \\text{m}$, e o restante do corpo, $1{,}70-1{,}02=0{,}68\\ \\text{m}$.",
    "Velocidade média no trajeto todo (dedos até o cérebro): $v=\\frac{1{,}70\\ \\text{m}}{30\\ \\text{ms}}=\\frac{1{,}70}{0{,}030}\\approx 57\\ \\text{m/s}$.",
    "No trecho da base do tronco ao cérebro, o tempo é $30-20=10\\ \\text{ms}$: $v=\\frac{0{,}68}{0{,}010}=68\\ \\text{m/s}$. Logo, $57\\ \\text{m/s}$ e $68\\ \\text{m/s}$ — **alternativa D**.",
  ],
  // FUVEST 2020 · Q73
  "800044208": [
    "A ideia central: uma molécula escapa se sua velocidade térmica superar a velocidade de escape. A velocidade térmica cresce com a temperatura e é maior para moléculas mais leves.",
    "I é falsa: com a mesma velocidade de escape, o corpo mais quente tem moléculas mais rápidas e retém atmosfera menos densa. II é falsa: o hidrogênio, bem mais leve que o nitrogênio, tem moléculas mais rápidas à mesma temperatura e escapa mais facilmente.",
    "III é verdadeira: à mesma temperatura, maior velocidade de escape significa segurar mais moléculas, tendendo a uma atmosfera mais densa. Apenas III — **alternativa C**.",
  ],
  // FUVEST 2020 · Q74
  "800044212": [
    "No ponto mais baixo do salto, a pessoa para momentaneamente: toda a energia potencial gravitacional perdida virou energia elástica. O elástico relaxado tem $10\\ \\text{m}$ e o viaduto, $30\\ \\text{m}$, então a deformação máxima permitida é $x=30-10=20\\ \\text{m}$.",
    "Conservação de energia: $mgh=\\frac{kx^2}{2}$, com $h=30\\ \\text{m}$ de queda total.",
    "$120\\cdot 10\\cdot 30=\\frac{k\\cdot 20^2}{2}\\Rightarrow 36000=200k\\Rightarrow k=180\\ \\text{N/m}$. É o mínimo: com $k$ menor, a pessoa passaria dos $30\\ \\text{m}$ — **alternativa E**.",
  ],
  // FUVEST 2020 · Q75
  "800044213": [
    "A lâmpada queima se a corrente passar de $\\frac{V}{R+L}$, que é a corrente do projeto original (resistor $R$ em série com a lâmpada $L$). Os resistores fabricados valem $R_D=\\frac{R}{2}$.",
    "Circuito 1: dois $R_D$ em série somam $\\frac{R}{2}+\\frac{R}{2}=R$, igual ao projeto: corrente $\\frac{V}{R+L}$, não queima.",
    "Circuito 2: dois $R_D$ em paralelo equivalem a $\\frac{R}{4}$, menos que $R$: a corrente na lâmpada supera o limite e ela queima.",
    "Circuito 3: a lâmpada está em série com um único $R_D=\\frac{R}{2}$ (o outro resistor forma um ramo paralelo que não a protege): corrente $\\frac{V}{L+R/2}>\\frac{V}{R+L}$, queima também. Queima em 2 e 3, apenas — **alternativa D**.",
  ],
  // FUVEST 2020 · Q76
  "800044227": [
    "O diâmetro efetivo do EHT é $12.700\\ \\text{km}\\approx 10^4\\ \\text{km}$. Lendo o gráfico log-log nesse diâmetro, a resolução angular é da ordem de $10^{-10}\\ \\text{rad}$.",
    "Um ângulo pequeno $\\theta$ a uma distância $D$ corresponde a um tamanho linear $\\Delta\\approx\\theta\\cdot D$ — é o tamanho do pixel na galáxia.",
    "$\\Delta\\approx 10^{-10}\\cdot 5\\times 10^{20}\\ \\text{km}=5\\times 10^{10}\\ \\text{km}$ — **alternativa D**.",
  ],
  // FUVEST 2020 · Q78
  "800044223": [
    "Ao ser solto, o pacote já tem a velocidade horizontal do drone — pela inércia, ele continua avançando enquanto cai, como um lançamento horizontal.",
    "Na vertical, a gravidade acelera a queda; na horizontal, a velocidade fica constante. O resultado é uma parábola para a frente e para baixo, sem subir nem cair na vertical do ponto de soltura.",
    "Essa é a trajetória 4 — **alternativa D**.",
  ],
  // FUVEST 2020 · Q79
  "800044230": [
    "O período do pêndulo cresce com $\\sqrt{\\frac{L}{g}}$: haste mais longa ou gravidade menor, período maior. A temperatura entra pela dilatação da haste metálica.",
    "Situação 2 ($250\\ \\text{K}$, mais fria que os $0\\ ^\\circ\\text{C}=273\\ \\text{K}$ da situação 1): a haste contrai, $L$ diminui e $P_2<P_1$.",
    "Situação 3: $32\\ ^\\circ\\text{F}=0\\ ^\\circ\\text{C}$, mesma temperatura e mesmo comprimento da situação 1, mas a gravidade lunar é $\\frac{g}{6}$, então o período é bem maior: $P_3>P_1$. Juntando: $P_2<P_1<P_3$ — **alternativa C**.",
  ],
  // FUVEST 2019 · Q12
  "800035277": [
    "Acompanhe a parcela de ar na figura: ela parte a $200\\ \\text{m}$ de altitude com $T_{ar}=20\\ ^\\circ\\text{C}$ e sobe. Até o nível de condensação ($400\\ \\text{m}$), o ar está seco e esfria pela RAS: $200\\ \\text{m}$ de subida tiram $2\\ ^\\circ\\text{C}$, chegando a $18\\ ^\\circ\\text{C}$.",
    "Daí até o topo ($1.400\\ \\text{m}$), o ar está saturado e esfria pela RAU: são $1.000\\ \\text{m}$ a $0{,}6\\ ^\\circ\\text{C}$ a cada $100\\ \\text{m}$, ou seja, $-6\\ ^\\circ\\text{C}$. Logo, $T_1=18-6=12\\ ^\\circ\\text{C}$.",
    "Na descida pela vertente a sotavento, o ar já perdeu a umidade e aquece pela razão seca: $1.400\\ \\text{m}$ de descida somam $14\\ ^\\circ\\text{C}$, donde $T_2=12+14=26\\ ^\\circ\\text{C}$. Assim, $12{,}0$ e $26{,}0$ — **alternativa C**.",
  ],
  // FUVEST 2019 · Q13
  "800035302": [
    "A janela sente a diferença entre a pressão de dentro da cabine (equivalente a $2.000\\ \\text{m}$) e a de fora ($10.000\\ \\text{m}$). Lendo o gráfico: $p_{2000}\\approx 80.000\\ \\text{Pa}$ e $p_{10000}\\approx 26.000\\ \\text{Pa}$.",
    "A diferença é $\\Delta p\\approx 54.000\\ \\text{Pa}$. A área da janela é $0{,}20\\cdot 0{,}30=0{,}06\\ \\text{m}^2$.",
    "Força resultante: $F=\\Delta p\\cdot A\\approx 54.000\\cdot 0{,}06\\approx 3.200\\ \\text{N}$ — **alternativa D**.",
  ],
  // FUVEST 2019 · Q14
  "800035307": [
    "Como o consumo é proporcional à área superficial, basta comparar as áreas no gráfico para a massa atual e para a massa dobrada.",
    "Para $3{,}5\\ \\text{kg}$, o gráfico dá área de aproximadamente $0{,}135\\ \\text{m}^2$; para $7{,}0\\ \\text{kg}$, cerca de $0{,}21\\ \\text{m}^2$. A razão é $\\frac{0{,}21}{0{,}135}\\approx 1{,}56$ — dobrar a massa não dobra a área.",
    "Novo consumo: $250\\cdot 1{,}56\\approx 390\\ \\text{kcal}$ por dia — **alternativa D**.",
  ],
  // FUVEST 2019 · Q15
  "800035318": [
    "A mancha parece parada quando, entre um flash e outro, a polia dá um número inteiro de voltas: a frequência da polia é um múltiplo inteiro da frequência do estroboscópio.",
    "Com flashes a $9\\ \\text{Hz}$: $f=n\\cdot 9$. Aumentando devagar até $12\\ \\text{Hz}$, a mancha para de novo — mas agora cabe uma volta a menos entre flashes: $f=(n-1)\\cdot 12$.",
    "Igualando: $9n=12(n-1)\\Rightarrow 3n=12\\Rightarrow n=4$, e $f=4\\cdot 9=36\\ \\text{Hz}$.",
    "Em rpm: $36\\cdot 60=2.160\\ \\text{rpm}$ — **alternativa A**.",
  ],
  // FUVEST 2019 · Q16
  "800035321": [
    "Desenhe os dois vales: os corpos partem da mesma altura $h_1$, descem até o fundo e sobem até a mesma altura final $h_2$. A diferença é só onde está o trecho comprido: em (A) o fundo mede $x_1$ e o trecho final mede $x_2$; em (B) é o contrário, com $x_1 > x_2$.",
    "Sem atrito, a energia mecânica se conserva e só importa a altura: no fim, $E_c = mg(h_1-h_2)$ nos dois casos, logo I é falsa. Logo antes da rampa, os dois desceram de $h_1$ até o fundo, então têm a mesma energia mecânica (II verdadeira) e o trabalho do peso, $\\tau_P = mg(h_1-h_2)$, é o mesmo (V verdadeira).",
    "O tempo, porém, depende do caminho: no fundo a velocidade é máxima e no trecho final, mais alto, é menor. Em (A) o trecho comprido é percorrido depressa (no fundo) e o curto, devagar; em (B) o trecho comprido é percorrido devagar. Logo (A) chega primeiro: III e IV são falsas.",
    "Restam II e V: **alternativa B**.",
  ],
  // FUVEST 2019 · Q17
  "800035322": [
    "Separe o problema em dois momentos: primeiro a colisão com o skate (curta, conserva a quantidade de movimento), depois a subida da rampa (sem dissipação, conserva a energia mecânica). Chame de $v$ a velocidade do rapaz antes do impacto, $V$ a do conjunto logo depois e $h$ a altura máxima atingida.",
    "Na subida, a energia cinética do conjunto vira energia potencial: $\\frac{1}{2}(m_1+m_2)V^2 = (m_1+m_2)gh$, ou seja, $V = \\sqrt{2gh}$.",
    "Na colisão, o skate estava parado e o conjunto sai junto: $m_1 v = (m_1+m_2)V$. Substituindo $V$, vem $v = \\frac{m_1+m_2}{m_1}\\sqrt{2gh}$.",
    "Portanto: **alternativa D**.",
  ],
  // FUVEST 2019 · Q18
  "800035327": [
    "Pela figura, a carga $q$ (negativa) está a uma distância $d$ da carga $Q$ do topo e a $\\sqrt{d^2+d^2} = d\\sqrt{2}$ de cada carga $Q$ da base. Como os sinais são opostos, $q$ é atraída para cada $Q$: para cima pelo topo e na diagonal para baixo pelos cantos da base.",
    "A força do topo, vertical para cima, vale $F_{topo} = \\frac{kQ|q|}{d^2} = \\frac{9\\times10^9 \\cdot 2\\times10^{-4} \\cdot 2\\times10^{-5}}{6^2} = \\frac{36}{36} = 1{,}0\\ \\text{N}$.",
    "Cada carga da base exerce $F = \\frac{kQ|q|}{(d\\sqrt{2})^2} = \\frac{36}{72} = 0{,}5\\ \\text{N}$; as componentes horizontais se cancelam e cada componente vertical, para baixo, vale $0{,}5 \\cdot \\frac{d}{d\\sqrt{2}} = \\frac{0{,}5}{\\sqrt{2}} \\approx 0{,}35\\ \\text{N}$. As duas somam $\\approx 0{,}71\\ \\text{N}$ para baixo.",
    "Resultante vertical: $1{,}0 - 0{,}71 \\approx 0{,}3\\ \\text{N}$, para cima, na direção do eixo $y$: **alternativa E**.",
  ],
  // FUVEST 2019 · Q19
  "800035337": [
    "Uma lente biconvexa é convergente: ela funciona como lupa quando o objeto está entre a lente e o foco, mais perto da lente do que o ponto focal $F$.",
    "Nesse caso os raios refratados divergem do outro lado e só se encontram nos prolongamentos, do mesmo lado do objeto: a imagem é virtual (não se projeta numa tela).",
    "Desenhando os raios, a imagem sai do mesmo lado da vela, direita e ampliada — é exatamente o efeito de uma lupa.",
    "Logo, imagem virtual, direita e maior: **alternativa E**.",
  ],
  // FUVEST 2019 · Q20
  "800035331": [
    "A bateria real é uma fonte ideal $V$ em série com sua resistência interna $R_i$; ligando o resistor $R$, a corrente do circuito é a mesma em tudo: $i = \\frac{V}{R+R_i}$.",
    "A potência dissipada só no resistor $R$ é $P = Ri^2$ (e não $V^2/R$, porque nem toda a tensão $V$ cai sobre $R$; parte fica na resistência interna).",
    "Substituindo a corrente: $P = R\\left(\\frac{V}{R+R_i}\\right)^2 = \\frac{V^2R}{(R+R_i)^2}$.",
    "Portanto: **alternativa C**.",
  ],
  // FUVEST 2019 · Q21
  "800035332": [
    "Antes de montar a equação, compare os 'orçamentos' de calor. A água, esfriando de $30\\ ^\\circ\\text{C}$ até $0\\ ^\\circ\\text{C}$, pode ceder $Q = 200 \\cdot 1{,}0 \\cdot 30 = 6\\,000\\ \\text{cal}$.",
    "O gelo precisa de $50 \\cdot 0{,}5 \\cdot 10 = 250\\ \\text{cal}$ para chegar a $0\\ ^\\circ\\text{C}$ e de $50 \\cdot 80 = 4\\,000\\ \\text{cal}$ para derreter todo: total de $4\\,250\\ \\text{cal}$, menos do que a água pode ceder. Logo todo o gelo derrete e sobra calor.",
    "Sobram $6\\,000 - 4\\,250 = 1\\,750\\ \\text{cal}$, que aquecem os $200 + 50 = 250\\ \\text{g}$ de água formados: $\\Delta T = \\frac{1\\,750}{250 \\cdot 1{,}0} = 7\\ ^\\circ\\text{C}$.",
    "Equilíbrio a $7\\ ^\\circ\\text{C}$, com todo o gelo derretido: **alternativa A**.",
  ],
  // FUVEST 2019 · Q22
  "800035333": [
    "Os três caminhos ligam os mesmos estados I e II. A energia interna é função de estado — depende só de onde o gás está, não de como chegou —, logo $\\Delta U_A = \\Delta U_B = \\Delta U_C$.",
    "O trabalho, ao contrário, é a área sob a curva no diagrama $P \\times V$. No caminho C o gás expande na pressão alta (área maior); no B, a curva fica no meio; no A, ele primeiro perde pressão e expande na pressão baixa (área menor).",
    "Portanto $W_C > W_B > W_A$, com $\\Delta U$ igual nos três: **alternativa A**.",
  ],
  // FUVEST 2019 · Q23
  "800035334": [
    "A poça de água funciona como uma lente plano-convexa; para concentrar o Sol (raios paralelos) sobre a palha, ela deve ficar no foco, a uma distância $f$ do centro do filme. Primeiro precisamos do raio de curvatura $R$ da calota.",
    "A calota tem raio da base $a = 7\\ \\text{cm}$ (metade do diâmetro de $14\\ \\text{cm}$) e profundidade $s = 1\\ \\text{cm}$. Da geometria da esfera, $R^2 = a^2 + (R-s)^2$, o que dá $R = \\frac{a^2+s^2}{2s} = \\frac{49+1}{2} = 25\\ \\text{cm}$.",
    "Agora a fórmula dada: $\\frac{1}{f} = (n-1)\\frac{1}{R} = 0{,}33 \\cdot \\frac{1}{25}$, logo $f = \\frac{25}{0{,}33} \\approx 76\\ \\text{cm} \\approx 75\\ \\text{cm}$.",
    "A palha deve ficar a cerca de $75\\ \\text{cm}$ do filme: **alternativa A**.",
  ],
  // FUVEST 2019 · Q24
  "800035336": [
    "Com a tensão fixa em $220\\ \\text{V}$, a potência do chuveiro é $P = \\frac{V^2}{R}$: quanto menor a resistência, maior a potência entregue à água.",
    "Do verão para o inverno, $R$ cai de $22\\ \\Omega$ para $11\\ \\Omega$, ou seja, cai à metade — então a potência dobra.",
    "Com o mesmo fluxo de água, o calor recebido por segundo dobra e o aumento de temperatura também dobra: de $5\\ ^\\circ\\text{C}$ para $10\\ ^\\circ\\text{C}$.",
    "Portanto: **alternativa C**.",
  ],
  // FUVEST 2018 · Q1
  "800035015": [
    "Primeiro traduza o conforto para a unidade do gráfico: $90\\ \\text{kcal/h} = 90\\,000\\ \\text{cal/h}$, e com $1\\ \\text{cal} = 4\\ \\text{J}$ isso é $360\\,000\\ \\text{J/h} = \\frac{360\\,000}{3\\,600} = 100\\ \\text{J/s}$.",
    "Ou seja, a taxa de transferência pelo colchão não pode passar de $100\\ \\text{J/s}$; quanto mais espessa a espuma, menor a taxa.",
    "No gráfico, a curva cruza a linha dos $100\\ \\text{J/s}$ numa espessura de aproximadamente $1{,}5\\ \\text{cm}$ — é a menor espessura que ainda segura a perda de calor no limite do conforto.",
    "Portanto: **alternativa B**.",
  ],
  // FUVEST 2018 · Q2
  "800035016": [
    "Na câmera, a lente forma a imagem do objeto sobre o sensor; focalizar é ajustar a distância lente–sensor $p'$ para satisfazer a equação de Gauss, $\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p'}$, com $f = 20\\ \\text{mm}$ e objeto a $p = 2\\ \\text{m} = 2\\,000\\ \\text{mm}$.",
    "Como o objeto está muito longe comparado ao foco ($2\\,000\\ \\text{mm} \\gg 20\\ \\text{mm}$), a imagem se forma praticamente no plano focal: $\\frac{1}{p'} = \\frac{1}{20} - \\frac{1}{2\\,000} \\approx \\frac{1}{20}$, donde $p' \\approx 20{,}2\\ \\text{mm}$.",
    "Aproximadamente $20\\ \\text{mm}$ entre lente e sensor: **alternativa E**.",
  ],
  // FUVEST 2018 · Q3
  "800035017": [
    "A energia vem da condensação: primeiro ache a massa de água que chove num dia. A região é um círculo de raio $660\\ \\text{km} = 6{,}6\\times10^5\\ \\text{m}$ e a chuva tem $1{,}5\\ \\text{cm} = 0{,}015\\ \\text{m}$ de altura, logo $V = \\pi R^2 \\cdot 0{,}015 \\approx 3 \\cdot (6{,}6\\times10^5)^2 \\cdot 0{,}015 \\approx 2{,}0\\times10^{10}\\ \\text{m}^3$.",
    "Com densidade $10^3\\ \\text{kg/m}^3$, a massa condensada por dia é $m \\approx 2{,}0\\times10^{13}\\ \\text{kg}$.",
    "Cada quilograma libera o calor latente de $2\\times10^6\\ \\text{J/kg}$: $E \\approx 2{,}0\\times10^{13} \\cdot 2\\times10^6 = 4{,}0\\times10^{19}\\ \\text{J}$ por dia.",
    "Dividindo pelo tempo de um dia, $8{,}6\\times10^4\\ \\text{s}$: $P \\approx \\frac{4{,}0\\times10^{19}}{8{,}6\\times10^4} \\approx 4{,}6\\times10^{14}\\ \\text{W}$: **alternativa B**.",
  ],
  // FUVEST 2018 · Q4
  "800035018": [
    "O tempo total tem duas parcelas: a queda do jovem e a viagem do som de volta até o alto do penhasco.",
    "Na queda livre de $45\\ \\text{m}$, com $g = 10\\ \\text{m/s}^2$: $45 = \\frac{1}{2} \\cdot 10 \\cdot t^2$, ou seja, $t^2 = 9$ e $t = 3{,}0\\ \\text{s}$.",
    "O som percorre os mesmos $45\\ \\text{m}$ a $360\\ \\text{m/s}$: $\\Delta t = \\frac{45}{360} = 0{,}125\\ \\text{s}$.",
    "Total: $3{,}0 + 0{,}125 \\approx 3{,}1\\ \\text{s}$: **alternativa A**.",
  ],
  // FUVEST 2018 · Q5
  "800035019": [
    "A frequência da onda não muda quando ela entra em água mais rasa — quem muda é a velocidade, e o comprimento de onda acompanha: $v = \\lambda f$, com $f$ constante, logo $\\lambda$ é proporcional a $v$.",
    "Leia as velocidades no gráfico: para $h = 4{,}0\\ \\text{m}$, $v \\approx 6{,}3\\ \\text{m/s}$; para $h = 1{,}0\\ \\text{m}$, $v \\approx 3{,}2\\ \\text{m/s}$, praticamente a metade.",
    "Então o comprimento de onda também cai à metade: $\\lambda \\approx 50 \\cdot \\frac{3{,}2}{6{,}3} \\approx 25\\ \\text{m}$.",
    "Portanto: **alternativa C**.",
  ],
  // FUVEST 2018 · Q6
  "800035020": [
    "Trabalhe de trás para frente: primeiro descubra a velocidade do conjunto logo após a batida, a partir do deslizamento de $10\\ \\text{m}$ até parar.",
    "O atrito cinético freia com $a = \\mu g = 0{,}5 \\cdot 10 = 5\\ \\text{m/s}^2$; por Torricelli, $0 = V^2 - 2 \\cdot 5 \\cdot 10$, logo $V = 10\\ \\text{m/s}$ para o bloco de $3\\,000\\ \\text{kg}$.",
    "Na colisão, a quantidade de movimento se conserva: $2\\,000 \\cdot v = 3\\,000 \\cdot 10$, donde a caminhonete vinha a $v = 15\\ \\text{m/s}$.",
    "Convertendo, $15 \\cdot 3{,}6 = 54\\ \\text{km/h}$ — bem acima dos $20\\ \\text{km/h}$ alegados: **alternativa E**.",
  ],
  // FUVEST 2018 · Q7
  "800035021": [
    "O ponto crítico é o mais baixo da trajetória, onde a corda precisa segurar o peso e ainda fornecer a força centrípeta. Primeiro ache a velocidade ali: a pessoa desce $1{,}2\\ \\text{m}$, então $\\frac{1}{2}mv^2 = mg \\cdot 1{,}2$ e $v^2 = 2 \\cdot 10 \\cdot 1{,}2 = 24\\ \\text{m}^2/\\text{s}^2$.",
    "No ponto mais baixo, $T - mg = \\frac{mv^2}{L}$, com $L = 2{,}0\\ \\text{m}$: $T = 60 \\cdot 10 + \\frac{60 \\cdot 24}{2{,}0} = 600 + 720 = 1\\,320\\ \\text{N}$.",
    "Com fator de segurança 7, a corda precisa suportar $7 \\cdot 1\\,320 = 9\\,240\\ \\text{N}$ sem romper.",
    "Na tabela, só as cordas III ($12\\,400\\ \\text{N}$), IV ($20\\,000\\ \\text{N}$) e V ($29\\,000\\ \\text{N}$) passam disso: **alternativa C**.",
  ],
  // FUVEST 2018 · Q8
  "800033645": [
    "A cada meia-vida de $30$ anos, a quantidade de césio-137 cai à metade. Em $120$ anos cabem $\\frac{120}{30} = 4$ meias-vidas.",
    "A fração restante é $\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16} = 0{,}0625$, ou seja, cerca de $6{,}3\\%$.",
    "Portanto: **alternativa B**.",
  ],
  // FUVEST 2018 · Q9
  "800035023": [
    "A força elétrica é conservativa: o trabalho dela — e portanto a variação da energia cinética — depende só dos pontos inicial e final, não da trajetória. Isso já torna II verdadeira e III falsa.",
    "O elétron sai da placa A e chega à B, com $V_B - V_A = 2\\times10^4\\ \\text{V}$. A variação de energia potencial é $\\Delta U = q(V_B - V_A) = -1{,}6\\times10^{-19} \\cdot 2\\times10^4 = -3{,}2\\times10^{-15}\\ \\text{J}$; o sinal negativo mostra que ele perde energia potencial e ganha cinética.",
    "Partindo do repouso, sua energia cinética em B é $3{,}2\\times10^{-15}\\ \\text{J}$: I também é verdadeira.",
    "Corretas apenas I e II: **alternativa D**.",
  ],
  // FUVEST 2018 · Q10
  "800035025": [
    "O LED e o resistor estão em série com a fonte de $6\\ \\text{V}$: a mesma corrente atravessa os dois, e as tensões se somam. Para o LED operar no nominal, ele fica com $4\\ \\text{V}$ e sobram $6 - 4 = 2\\ \\text{V}$ para o resistor.",
    "A corrente nominal do LED vem da potência: $P = Vi$, logo $i = \\frac{8}{4} = 2\\ \\text{A}$.",
    "O resistor precisa derrubar $2\\ \\text{V}$ com $2\\ \\text{A}$ passando: $R = \\frac{2}{2} = 1{,}0\\ \\Omega$.",
    "Portanto: **alternativa A**.",
  ],
  // FUVEST 2018 · Q11
  "800035027": [
    "Compare o custo total — compra mais energia — ao longo de $10\\,000\\ \\text{h}$ de uso, que é a vida útil de uma fluorescente.",
    "Fluorescente: compra de R$ 20,00 mais energia de $28\\ \\text{W} \\cdot 10\\,000\\ \\text{h} = 280\\ \\text{kWh}$, a R$ 0,25 o kWh, ou seja, R$ 70,00. Total: R$ 90,00.",
    "Incandescentes: são $10$ lâmpadas de $1\\,000\\ \\text{h}$, custando $10 \\cdot 4 = 40$ reais, ou seja, R$ 40,00, mais energia de $100\\ \\text{W} \\cdot 10\\,000\\ \\text{h} = 1\\,000\\ \\text{kWh}$, ou R$ 250,00. Total: R$ 290,00.",
    "A economia é $290 - 90 = 200,00$ reais: **alternativa C**.",
  ],
  // FUVEST 2018 · Q34
  "800035014": [
    "Chame de $L$ o comprimento da pista. No primeiro cruzamento, os dois juntos percorreram exatamente $L$; o corredor que saiu de A fez $800\\ \\text{m}$ e o outro, $L - 800\\ \\text{m}$. Como os tempos são iguais, a razão entre as velocidades é $\\frac{v_A}{v_B} = \\frac{800}{L-800}$.",
    "No segundo cruzamento, juntos eles já percorreram $3L$ (cada um foi e voltou até se reencontrarem). O encontro é a $500\\ \\text{m}$ de B, isto é, a $L - 500\\ \\text{m}$ de A; o corredor de A, já na volta, percorreu $L + 500\\ \\text{m}$, e o outro, $3L - (L+500) = 2L - 500\\ \\text{m}$.",
    "A razão de velocidades tem de ser a mesma: $\\frac{800}{L-800} = \\frac{L+500}{2L-500}$. Multiplicando cruzado, $800(2L-500) = (L-800)(L+500)$, que simplifica para $L^2 = 1\\,900L$.",
    "Logo $L = 1\\,900\\ \\text{m}$: **alternativa D**.",
  ],
  // FUVEST 2017
  "800004933": [
    "Separe o que é entrada e o que é saída do carregador: quem entrega energia à bateria é a saída DC, de $5\\ \\text{V}$ e $1{,}3\\ \\text{A}$; os $127\\ \\text{V}$ da rede são só a alimentação do carregador.",
    "Potência é tensão vezes corrente, como uma torneira: pressão vezes vazão. Então $P=U\\,i=5\\times1{,}3=6{,}5\\ \\text{W}$.",
    "Na bateria, $1650\\ \\text{mAh}$ já é carga disfarçada: corrente vezes tempo. Passando para coulombs, $Q=1{,}650\\ \\text{A}\\times3600\\ \\text{s}=5940\\ \\text{C}$.",
    "Logo, potência máxima de $6{,}5\\ \\text{W}$ e carga máxima de $5940\\ \\text{C}$: **alternativa D**.",
  ],
  // FUVEST 2017
  "800011121": [
    "Desenhe as forças na vertical: o peso puxa para baixo e o arrasto $F_a=bv$ freia para cima; a resultante é a diferença, $F_R=mg-bv$, uma reta que desce com $v$.",
    "No gráfico, a reta zera quando $v=1{,}0\\times10^{-4}\\ \\text{m/s}$: é a velocidade terminal, em que arrasto e peso se equilibram.",
    "No intercepto, com $v=0$, só resta o peso: $mg=3{,}0\\times10^{-14}\\ \\text{N}$. No equilíbrio, $b\\,v_{\\text{term}}=mg$.",
    "Portanto $b=\\dfrac{3{,}0\\times10^{-14}}{1{,}0\\times10^{-4}}=3{,}0\\times10^{-10}\\ \\text{N}\\cdot\\text{s/m}$: **alternativa E**.",
  ],
  // FUVEST 2017
  "800011122": [
    "Faça o balanço de energia: Helena desce $15+10=25\\ \\text{m}$ (comprimento natural mais o esticamento), e a gravidade entrega $mgh$; parte vira energia elástica e o resto, cinética.",
    "Com $g=10\\ \\text{m/s}^2$: $mgh=50\\times10\\times25=12\\,500\\ \\text{J}$.",
    "A faixa esticada de $x=10\\ \\text{m}$ guarda $E_{\\text{el}}=\\tfrac12 kx^2=\\tfrac12\\times250\\times10^2=12\\,500\\ \\text{J}$ — exatamente tudo o que a gravidade entregou.",
    "Não sobra nada para a energia cinética, $\\tfrac12 mv^2=0$, ou seja, $v=0\\ \\text{m/s}$ (é o ponto mais baixo, de inversão): **alternativa A**.",
  ],
  // FUVEST 2017
  "800011125": [
    "Leia o comprimento de onda na linha cheia: crista em $x=0$, zero em $x=1\\ \\text{m}$, vale em $x=2\\ \\text{m}$ — meio ciclo em $2\\ \\text{m}$, logo $\\lambda=4\\ \\text{m}$.",
    "Compare as duas fotos: em $4\\ \\text{s}$ (de $t=3$ a $t=7\\ \\text{s}$), cada crista andou $1\\ \\text{m}$ para a direita, mais um número inteiro de comprimentos de onda que a foto não revela: $\\Delta x=1+4n$ metros.",
    "Assim, $v=\\dfrac{1+4n}{4}=0{,}25+n\\ \\text{m/s}$, com $n=0,1,2,\\dots$",
    "Das alternativas, só $0{,}25\\ \\text{m/s}$ tem essa forma: **alternativa B**.",
  ],
  // FUVEST 2017
  "800011127": [
    "Na primeira face a micro-onda entra de frente (incidência normal), então não entorta: dentro do bloco ela segue na direção original.",
    "Na face inclinada, a normal está girada de $25^\\circ$ em relação a essa direção, logo o ângulo de incidência interno é $25^\\circ$. Ao sair, o raio desvia $15^\\circ$ para longe da direção original, ficando a $25^\\circ+15^\\circ=40^\\circ$ da normal.",
    "Lei de Snell na saída, do poliestireno para o ar: $n\\,\\text{sen}\\,25^\\circ=1\\cdot\\text{sen}\\,40^\\circ$.",
    "Com $\\text{sen}\\,25^\\circ\\approx0{,}42$ e $\\text{sen}\\,40^\\circ\\approx0{,}64$: $n\\approx\\dfrac{0{,}64}{0{,}42}\\approx1{,}5$: **alternativa B**.",
  ],
  // FUVEST 2017
  "800011128": [
    "A água funciona como um medidor de energia: aquecer $1{,}30\\ \\text{g}$ de $0^\\circ\\text{C}$ a $100^\\circ\\text{C}$ exige $Q=mc\\Delta T$.",
    "$Q=1{,}30\\times1\\times100=130\\ \\text{cal}$, e com $1\\ \\text{cal}=4\\ \\text{J}$, $Q=520\\ \\text{J}$.",
    "Essa energia foi entregue em uma hora, $3600\\ \\text{s}$: $P=\\dfrac{Q}{\\Delta t}=\\dfrac{520}{3600}\\approx0{,}14\\ \\text{W}$.",
    "Potência média de aproximadamente $0{,}14\\ \\text{W}$: **alternativa C**.",
  ],
  // FUVEST 2017
  "800011129": [
    "A faísca é um fio temporário: a carga que atravessa é corrente vezes tempo, $\\Delta Q=i\\,\\Delta t$.",
    "$\\Delta Q=10^{-11}\\times0{,}5=5{,}0\\times10^{-12}\\ \\text{C}$ — exatamente o módulo da carga negativa de X, ou seja, todos os elétrons excedentes de X escapam pela faísca.",
    "X fica neutro. E Y, ligado à Terra, não acumula nada: a carga que chega escoa para a Terra, que mantém Y neutro.",
    "Cargas finais: zero em X e zero em Y: **alternativa A**.",
  ],
  // FUVEST 2017
  "800011130": [
    "No gráfico de energia potencial, a molécula ligada está no fundo do poço: $U_{\\text{mín}}=-6\\times10^{-19}\\ \\text{J}$; átomo livre, longe, tem $U=0$.",
    "Quebrar a ligação é tirar o átomo do fundo do poço até o zero: custa $\\Delta U=0-(-6\\times10^{-19})=6\\times10^{-19}\\ \\text{J}$, energia que o fóton precisa trazer.",
    "Energia do fóton: $E=hf$, com $h=6\\times10^{-34}\\ \\text{J}\\cdot\\text{s}$. Logo $f=\\dfrac{6\\times10^{-19}}{6\\times10^{-34}}=1\\times10^{15}\\ \\text{Hz}$.",
    "Frequência de aproximadamente $1\\times10^{15}\\ \\text{Hz}$: **alternativa A**.",
  ],
  // FUVEST 2016
  "800011226": [
    "O êmbolo livre mantém a pressão constante (atmosfera mais peso do êmbolo), então o ar obedece a $V/T=\\text{constante}$, com $T$ em kelvin: $27^\\circ\\text{C}=300\\ \\text{K}$.",
    "Para $\\Delta T=1\\ \\text{K}$, o volume cresce na mesma proporção: $\\Delta V=V\\dfrac{\\Delta T}{T}=600\\times\\dfrac{1}{300}=2\\ \\text{cm}^3$.",
    "Esse volume extra empurra o êmbolo de área $3\\ \\text{cm}^2$: $\\Delta h=\\dfrac{\\Delta V}{A}=\\dfrac{2}{3}\\approx0{,}7\\ \\text{cm}$ por grau.",
    "O êmbolo sobe cerca de $0{,}7\\ \\text{cm}$ para cada $1^\\circ\\text{C}$: **alternativa A**.",
  ],
  // FUVEST 2016
  "800011227": [
    "Flutuando, o objeto desloca um peso de líquido igual ao seu próprio peso: $\\rho_{\\text{obj}}V=\\rho_{\\text{líq}}V_{\\text{sub}}$. A fração submersa mede a razão entre as densidades.",
    "Na água ($\\rho=1\\ \\text{g/cm}^3$), $32\\%$ submerso dá a densidade do objeto: $\\rho_{\\text{obj}}=0{,}32\\times1=0{,}32\\ \\text{g/cm}^3$.",
    "No óleo, $40\\%$ submerso: $0{,}32=0{,}40\\,\\rho_{\\text{óleo}}$, donde $\\rho_{\\text{óleo}}=\\dfrac{0{,}32}{0{,}40}=0{,}80\\ \\text{g/cm}^3$.",
    "Densidade do óleo de $0{,}80\\ \\text{g/cm}^3$: **alternativa D**.",
  ],
  // FUVEST 2016
  "800011229": [
    "Primeiro o caminho dentro da água: da borda ao centro do fundo são $0{,}50\\ \\text{m}$ na horizontal e $0{,}87\\ \\text{m}$ na vertical. O ângulo $r$ com a vertical satisfaz $\\text{tg}\\,r=\\dfrac{0{,}50}{0{,}87}=\\dfrac{\\text{sen}\\,30^\\circ}{\\cos30^\\circ}$, ou seja, $r=30^\\circ$.",
    "Na superfície, a lei de Snell liga o ângulo no ar, $\\theta$, ao ângulo na água: $1\\cdot\\text{sen}\\,\\theta=n_{\\text{água}}\\,\\text{sen}\\,r$, com $n_{\\text{água}}=1{,}4$.",
    "$\\text{sen}\\,\\theta=1{,}4\\times\\text{sen}\\,30^\\circ=1{,}4\\times0{,}50=0{,}70$, que corresponde a $\\theta=45^\\circ$ — no ar, mais aberto que na água, como deve ser ao sair do meio mais refringente.",
    "Só ilumina a moeda com $\\theta=45^\\circ$: **alternativa C**.",
  ],
  // FUVEST 2016
  "800011232": [
    "Transforme a energia anual em potência média: com $1$ ano $=8800\\ \\text{h}$, $P=\\dfrac{E}{\\Delta t}=\\dfrac{8{,}8\\times10^{9}\\ \\text{Wh}}{8800\\ \\text{h}}=1{,}0\\times10^{6}\\ \\text{W}=1000\\ \\text{kW}$.",
    "No gráfico potência × velocidade do vento, $1000\\ \\text{kW}$ exige vento médio da ordem de $10\\ \\text{m/s}$ — bem na faixa mais alta do mapa, acima de $8{,}5\\ \\text{m/s}$ (mancha mais escura).",
    "Entre os locais citados, só o nordeste do Amapá está nessa mancha escura do litoral norte; noroeste do Pará, sudoeste do Rio Grande do Norte, sudeste do Tocantins e leste da Bahia ficam em faixas de vento mais fraco.",
    "Instalado no nordeste do Amapá: **alternativa B**.",
  ],
  // FUVEST 2016 · Q10
  "800011230": [
    "A expressão da figura é $\\Delta m=\\alpha\\,v\\,S\\,\\Delta t$: a constante $\\alpha$ é o que sobra ao isolar, $\\alpha=\\dfrac{\\Delta m}{v\\,S\\,\\Delta t}$.",
    "Confira as unidades do denominador: $v\\,S\\,\\Delta t$ tem $\\dfrac{\\text{m}}{\\text{s}}\\times\\text{m}^2\\times\\text{s}=\\text{m}^3$ — é um volume varrido pela gota.",
    "Logo $[\\alpha]=\\dfrac{\\text{kg}}{\\text{m}^3}=\\text{kg}\\cdot\\text{m}^{-3}$, como uma densidade.",
    "$\\alpha$ é expressa em $\\text{kg}\\cdot\\text{m}^{-3}$: **alternativa B**.",
  ],
  // FUVEST 2016 · Q12
  "800011312": [
    "No triângulo retângulo Terra–Lua–Sol, com ângulo $\\alpha$ na Terra, o cateto Terra–Lua e a hipotenusa Terra–Sol dão $\\cos\\alpha=\\dfrac{d_L}{d_S}$: basta achar $\\alpha$.",
    "A Lua gira uniformemente: em $t_1+t_2=29{,}7$ dias ela dá a volta completa. De quarto crescente a quarto minguante, em $t_1=14{,}9$ dias, ela varre $360^\\circ\\times\\dfrac{14{,}9}{29{,}7}\\approx180{,}6^\\circ$.",
    "Esse arco passa de meia-volta por $0{,}6^\\circ$, que é o dobro do desvio de cada quarto em relação à perpendicular exata: $2(90^\\circ-\\alpha)\\approx0{,}6^\\circ$, donde $\\alpha\\approx89{,}7^\\circ$.",
    "Portanto $\\dfrac{d_L}{d_S}\\approx\\cos89{,}7^\\circ$: **alternativa E**.",
  ],
  // FUVEST 2016 · Q25
  "800011222": [
    "Os elétrons entram pelo ponto médio de III–IV e seguem pela linha de simetria do quadrado. Para a trajetória não entortar, as componentes transversais das forças têm de se cancelar o tempo todo — isso pede pares simétricos com cargas iguais: I igual a II e III igual a IV.",
    "Para acelerar no sentido de $\\vec{v}$, a força resultante deve apontar para a frente: elétron (negativo) é atraído por carga positiva à frente e repelido por carga negativa atrás.",
    "Então o lado de destino, I e II, deve ser positivo, e o lado de entrada, III e IV, negativo, com módulos iguais nos pares: $+Q,+Q,-Q,-Q$.",
    "Cargas $+Q$, $+Q$, $-Q$ e $-Q$, respectivamente: **alternativa C**.",
  ],
  // FUVEST 2016 · Q27
  "800011224": [
    "Redesenhe o circuito pelos fios: $R_1$ e $R_2$ estão em série num ramo, e esse ramo está em paralelo com $R_3$; o voltímetro mede a tensão em $R_1$, $6\\ \\text{V}$, e o amperímetro mede a corrente total, $2\\ \\text{A}$.",
    "Como as resistências são iguais e $R_1$ e $R_2$ têm a mesma corrente, $R_2$ também fica com $6\\ \\text{V}$; o ramo $R_1$–$R_2$ inteiro, e portanto $R_3$ em paralelo, fica com $12\\ \\text{V}$.",
    "Com o dobro da tensão e a mesma resistência, $R_3$ conduz o dobro da corrente do ramo $R_1$–$R_2$: chamando essa de $i$, $i+2i=2\\ \\text{A}$, logo $i=\\tfrac23\\ \\text{A}$.",
    "Potência em $R_2$: $P=U\\,i=6\\times\\tfrac23=4\\ \\text{W}$: **alternativa A**.",
  ],
  // FUVEST 2016 · Q31
  "800005649": [
    "Elétron e pósitron em repouso somam massa $2m$, que vira energia de dois fótons iguais: cada fóton fica com a energia de uma das partículas, $E=mc^2$.",
    "$E=9\\times10^{-31}\\times(3{,}0\\times10^{8})^2=9\\times10^{-31}\\times9\\times10^{16}=8{,}1\\times10^{-14}\\ \\text{J}$.",
    "Convertendo com $1\\ \\text{eV}=1{,}6\\times10^{-19}\\ \\text{J}$: $E=\\dfrac{8{,}1\\times10^{-14}}{1{,}6\\times10^{-19}}\\approx5{,}1\\times10^{5}\\ \\text{eV}\\approx0{,}5\\ \\text{MeV}$.",
    "Cada fóton tem cerca de $0{,}5\\ \\text{MeV}$: **alternativa B**.",
  ],
  // FUVEST 2016 · Q34
  "800011231": [
    "Troque frequência por comprimento de onda, $\\lambda=c/f$: em I e III, $\\lambda=\\dfrac{3{,}0\\times10^{8}}{7{,}0\\times10^{14}}\\approx4{,}3\\times10^{-7}\\ \\text{m}=430\\ \\text{nm}$; em II, $\\lambda=\\dfrac{3{,}0\\times10^{8}}{5{,}0\\times10^{14}}=600\\ \\text{nm}$.",
    "No gráfico, a $430\\ \\text{nm}$ as clorofilas absorvem bem acima dos $20\\%$ do ponto de compensação: a fotossíntese vence a respiração, consome $\\text{CO}_2$, o meio fica menos ácido e o vermelho de cresol vai para roxo — recipiente I roxo.",
    "A $600\\ \\text{nm}$ a absorção fica perto de $10\\%$, abaixo da compensação: a respiração vence, libera $\\text{CO}_2$, acidifica o meio e o indicador fica amarelo — recipiente II amarelo.",
    "Em III só há rãs respirando e soltando $\\text{CO}_2$: amarelo também. Cores roxa, amarela e amarela: **alternativa A**.",
  ],
  // FUVEST 2015 · Q57
  "800011333": [
    "Desenhe o pino: de cima empurram o peso e a atmosfera; de baixo, só o gás da panela. O pino está prestes a levantar quando o empurrão de baixo empata com o de cima — esse é o teto da pressão interna.",
    "A área onde a pressão atua é a seção do tubo: raio de $2\\ \\text{mm}$, logo $A=\\pi r^{2}\\approx 3\\cdot(2\\cdot10^{-3})^{2}=1{,}2\\cdot10^{-5}\\ \\text{m}^{2}$ (adotando $\\pi\\approx3$).",
    "O peso do pino é a 'pressão extra' que o gás precisa vencer além da atmosfera: com $g=10\\ \\text{m/s}^{2}$, $mg=0{,}048\\cdot10=0{,}48\\ \\text{N}$, e $\\Delta p=\\dfrac{mg}{A}=\\dfrac{0{,}48}{1{,}2\\cdot10^{-5}}=4\\cdot10^{4}\\ \\text{Pa}=0{,}4\\ \\text{atm}$ (com $1\\ \\text{atm}\\approx10^{5}\\ \\text{Pa}$).",
    "Somando com a atmosfera que já aperta por cima: $p_{\\text{máx}}=1\\ \\text{atm}+0{,}4\\ \\text{atm}=1{,}4\\ \\text{atm}$ — **alternativa C**.",
  ],
  // FUVEST 2015 · Q58
  "800003616": [
    "Pense em energia: o elevador cai e a mola é a única 'conta' onde essa energia pode ir parar. No ponto de contração máxima ele para por um instante, então toda a energia gravitacional perdida virou energia elástica.",
    "Detalhe que pega muita gente: ele continua descendo enquanto comprime a mola, então a queda total não é só $h$, é $h+d$. A energia gravitacional entregue é $mg(h+d)$.",
    "A mola guarda $\\dfrac{1}{2}kd^{2}$. Igualando as duas contas: $mg(h+d)=\\dfrac{1}{2}kd^{2}$.",
    "Isolando a constante: $k=\\dfrac{2mg(h+d)}{d^{2}}$ — **alternativa A**.",
  ],
  // FUVEST 2015 · Q59
  "800011335": [
    "A ideia: lâmpada projetada para $110\\ \\text{V}$ só trabalha no regime certo se receber exatamente $110\\ \\text{V}$. Como a fonte é $220\\ \\text{V}$, precisamos de associações que dividam a tensão ao meio para cada lâmpada. Lembre que, na mesma tensão nominal, maior potência significa menor resistência: $R=\\dfrac{V^{2}}{P}$.",
    "Circuito I, ramo de cima: a lâmpada de $120\\ \\text{W}$ está em série com duas de $60\\ \\text{W}$ em paralelo. Cada $60\\ \\text{W}$ tem o dobro da resistência da de $120\\ \\text{W}$; duas em paralelo voltam a valer uma de $120\\ \\text{W}$. Resistências iguais em série dividem $220\\ \\text{V}$ em $110+110$: a de $120\\ \\text{W}$ recebe $110\\ \\text{V}$ e cada $60\\ \\text{W}$ também. No ramo de baixo, duas de $40\\ \\text{W}$ iguais em série recebem $110\\ \\text{V}$ cada. Funciona.",
    "Circuito II: nos ramos em série as lâmpadas têm potências (resistências) diferentes, então a tensão se reparte desigualmente — ninguém garante $110\\ \\text{V}$ para cada uma. Não funciona.",
    "Circuito III: três ramos em paralelo, cada um com duas lâmpadas iguais em série ($120+120$, $60+60$, $40+40$). Em cada ramo, $220\\ \\text{V}$ se divide em $110+110$. Funciona.",
    "Funcionam I e III — **alternativa D**.",
  ],
  // FUVEST 2015 · Q60
  "800011336": [
    "O ângulo de reflexão é medido em relação à normal (a perpendicular à superfície no ponto). Como o raio do Sol chega vertical, o ângulo de incidência — e portanto o de reflexão — é justamente o quanto a normal daquele ponto está inclinada em relação à vertical.",
    "No ponto B, o topo do espelho, a superfície é horizontal e a normal é vertical: o raio volta sobre si mesmo, $\\theta_B=0$, o menor de todos.",
    "Saindo do topo, a superfície vai inclinando e a normal inclina junto. C está pertinho do topo, inclinação pequena; A está bem na lateral, inclinação grande. Logo $\\theta_A>\\theta_C>\\theta_B$.",
    "Portanto, $\\theta_A>\\theta_C>\\theta_B$ — **alternativa B**.",
  ],
  // FUVEST 2015 · Q61
  "800005373": [
    "Em órbita circular, quem faz o papel de força centrípeta é a gravidade: a Terra 'puxa' o satélite e essa puxada é exatamente o que curva a trajetória dele.",
    "A distância ao centro da Terra é raio mais altitude: $r=6\\cdot10^{3}+720\\approx6{,}7\\cdot10^{3}\\ \\text{km}=6{,}7\\cdot10^{6}\\ \\text{m}$.",
    "Igualando gravidade e centrípeta, a massa do satélite cancela: $\\dfrac{GMm}{r^{2}}=\\dfrac{mv^{2}}{r}$, ou seja, $v=\\sqrt{\\dfrac{GM}{r}}=\\sqrt{\\dfrac{6{,}7\\cdot10^{-11}\\cdot6\\cdot10^{24}}{6{,}7\\cdot10^{6}}}=\\sqrt{6\\cdot10^{7}}\\approx7{,}7\\cdot10^{3}\\ \\text{m/s}$.",
    "Ou seja, cerca de $7{,}7\\ \\text{km/s}$ — **alternativa D**.",
  ],
  // FUVEST 2015 · Q62
  "800011338": [
    "Velocidade constante significa força resultante nula: alguma coisa está segurando a esfera contra a gravidade. O campo elétrico aponta para baixo, igual à gravidade; para a força elétrica apontar para cima, a carga tem de ser negativa — sobram elétrons.",
    "No empate entre peso e força elétrica: $|q|E=mg$. Com $g=10\\ \\text{m/s}^{2}$, $|q|=\\dfrac{3{,}2\\cdot10^{-15}\\cdot10}{2\\cdot10^{3}}=1{,}6\\cdot10^{-17}\\ \\text{C}$.",
    "Cada elétron a mais contribui com a carga elementar $e=1{,}6\\cdot10^{-19}\\ \\text{C}$. Dividindo: $\\dfrac{1{,}6\\cdot10^{-17}}{1{,}6\\cdot10^{-19}}=100$ elétrons excedentes.",
    "A esfera tem 100 elétrons a mais que prótons — **alternativa B**.",
  ],
  // FUVEST 2015 · Q63
  "800011339": [
    "Sem atrito com os trilhos, ninguém de fora empurra o conjunto na horizontal: a quantidade de movimento total se conserva. O trabalhador andar para trás 'empurra' a plataforma para frente, como remar ao contrário.",
    "Chame de $V$ a nova velocidade da plataforma em relação aos trilhos. O trabalhador anda com $v$ para trás em relação a ela, então em relação aos trilhos ele vai a $V-v$.",
    "Conservando a quantidade de movimento: $(m+M)v=MV+m(V-v)$. Juntando os termos em $V$: $(m+M)v+mv=(M+m)V$.",
    "Logo $V=\\dfrac{(M+2m)v}{M+m}$ — **alternativa A**.",
  ],
  // FUVEST 2015 · Q64
  "800011340": [
    "Leia o ciclo no diagrama: $A\\to B$ é expansão a pressão constante, $B\\to C$ é compressão isotérmica (hipérbole) e $C\\to A$ é queda de pressão a volume constante. O ciclo é percorrido no sentido anti-horário.",
    "Afirmação I, falsa: num ciclo, quem zera é a variação da energia interna (o gás volta ao mesmo estado). O trabalho total é a área fechada dentro do ciclo no diagrama $p\\text{-}V$, que não é nula — aqui é até negativa, pois o sentido é anti-horário.",
    "Afirmação II, verdadeira: C e A têm o mesmo volume, mas a pressão em C é maior. Como $pV=nRT$, a temperatura em C é maior que em A; e a energia interna do gás ideal só depende da temperatura, logo $U_C>U_A$.",
    "Afirmação III, verdadeira: em $A\\to B$ o gás se expande, realizando trabalho ($W=p\\,\\Delta V>0$), e a temperatura sobe ($\\Delta U>0$). Pela primeira lei, $Q=\\Delta U+W>0$: ele recebe calor.",
    "Estão corretas II e III — **alternativa E**.",
  ],
  // FUVEST 2015 · Q65
  "800011341": [
    "O limite do guindaste é o instante em que ele começa a tombar para frente: a roda traseira perde contato com o solo e todo o apoio fica na roda dianteira, em $x=0$. É em torno dela que calculamos os torques.",
    "Pela figura, a carga $P$ está pendurada em $x=2\\ \\text{m}$, ou seja, $2\\ \\text{m}$ à frente do apoio: o torque que tenta tombar é $P\\cdot2$.",
    "O peso do guindaste, $50\\ 000\\ \\text{N}$, atua no centro de massa em $x=-3\\ \\text{m}$, $3\\ \\text{m}$ atrás do apoio: o torque que segura é $50\\ 000\\cdot3$.",
    "No limite, os dois empatam: $2P=150\\ 000$, donde $P=75\\ 000\\ \\text{N}$ — **alternativa C**.",
  ],
  // FUVEST 2015 · Q66
  "800003615": [
    "Sem dissipação, a energia mecânica $E$ é uma 'linha de teto' fixa no gráfico: em cada posição, a energia cinética é o que falta da energia potencial até esse teto, $K=E-U$.",
    "Então a cinética é maior justamente onde a potencial é menor — onde a pista está mais 'funda' no gráfico.",
    "O mínimo de $U$ é $U_0$, atingido em $x=x_2$. Ali $K_{\\text{máx}}=E-U_0$, que é menor que $|U_0|$, já que $E<0$ (por isso a alternativa A exagera).",
    "A energia cinética é máxima quando $x=x_2$ — **alternativa E**.",
  ],
  // FUVEST 2015 · Q67
  "800011343": [
    "As notas sobem em progressão geométrica: cada semitom multiplica a frequência pelo mesmo fator. Como uma oitava (12 semitons, de Dó a Dó) dobra a frequência, o fator de cada semitom é $2^{1/12}$.",
    "Na figura, o Sol indicado está dois semitons abaixo do Lá de $440\\ \\text{Hz}$ (Sol $\\to$ Sol$\\sharp$ $\\to$ Lá). Logo $f_{\\text{Sol}}=\\dfrac{440}{2^{2/12}}\\approx\\dfrac{440}{1{,}12}\\approx392\\ \\text{Hz}$.",
    "Comprimento de onda é velocidade dividida pela frequência; adotando a velocidade do som no ar $v\\approx340\\ \\text{m/s}$: $\\lambda=\\dfrac{340}{392}\\approx0{,}87\\ \\text{m}$.",
    "Aproximadamente $0{,}86\\ \\text{m}$ — **alternativa B**.",
  ],
  // FUVEST 2015 · Q68
  "800011344": [
    "A Termodinâmica nasce de uma pergunta prática: como funcionam e como melhorar as máquinas a vapor que moviam fábricas, trens e navios?",
    "É no século XIX, em plena Revolução Industrial, que Carnot, Joule, Clausius e Kelvin transformam essa prática em teoria — conservação de energia, entropia, rendimento máximo de máquinas térmicas.",
    "Portanto, o contexto é o da Revolução Industrial — **alternativa C**.",
  ],
  // FUVEST 2014 (sem número no acervo, id 800005514)
  "800005514": [
    "Duas forças disputam a partícula positiva: a elétrica, $F_E=qE$, no sentido do campo (para cima na figura), e a magnética, $F_M=qvB$, que pela regra da mão direita aponta para baixo (velocidade para a direita, campo saindo da folha). Quem for maior decide para onde a trajetória encurva.",
    "Grupo 1 encurva para cima: venceu a força elétrica, $qE>qv_1B$, ou seja, $v_1<E/B$. Grupo 2 encurva para baixo: venceu a magnética, $v_2>E/B$. Juntando, $v_1<v_2$ e $v_1<E/B$ — a afirmação II está certa e a I, errada.",
    "Grupo 3 segue reto: as forças empatam, $qE=qv_3B$, donde $v_3=E/B$ — afirmação III certa. É o princípio do seletor de velocidades.",
    "Estão corretas II e III — **alternativa E**.",
  ],
  // FUVEST 2014 · Q12
  "800011829": [
    "O salto não apaga a corrida: a velocidade horizontal de $10\\ \\text{m/s}$ continua lá, e o empurrão vertical só acrescenta energia por cima dela. O jeito limpo de somar é pela energia cinética total.",
    "Correndo, o atleta já tem $K=\\dfrac{1}{2}\\cdot70\\cdot10^{2}=3\\ 500\\ \\text{J}$. O empurrão entrega $70\\%$ de $500\\ \\text{J}$, ou seja, $350\\ \\text{J}$ a mais de energia cinética: total $3\\ 850\\ \\text{J}$.",
    "Voltando para a velocidade: $v=\\sqrt{\\dfrac{2K}{m}}=\\sqrt{\\dfrac{2\\cdot3\\ 850}{70}}=\\sqrt{110}\\approx10{,}5\\ \\text{m/s}$.",
    "O módulo da velocidade é próximo de $10{,}5\\ \\text{m/s}$ — **alternativa B**.",
  ],
  // FUVEST 2014 · Q13
  "800015859": [
    "O núcleo estava em repouso, então a quantidade de movimento total é zero: chumbo e partícula alfa saem em sentidos opostos com quantidades de movimento de mesmo módulo, $p$.",
    "Com o mesmo $p$, quem é mais pesado fica com menos energia cinética, pois $K=\\dfrac{p^{2}}{2m}$: a energia é inversamente proporcional à massa.",
    "A partícula alfa tem massa $4$ (dois prótons e dois nêutrons) e o chumbo, $200$. Logo $\\dfrac{K_{\\text{Pb}}}{E_\\alpha}=\\dfrac{4}{200}=\\dfrac{1}{50}$.",
    "A energia cinética do chumbo é $E_\\alpha/50$ — **alternativa C**.",
  ],
  // FUVEST 2014 · Q14
  "800011830": [
    "O balde está cheio até a boca: cada pedacinho de volume que o bloco ocupa abaixo da superfície empurra para fora o mesmo volume de água. A água que vaza é exatamente a água 'deslocada' pelo volume submerso.",
    "Flutuando em equilíbrio, o empuxo sustenta o bloco: o peso da água deslocada é igual ao peso do bloco, $m_{\\text{deslocada}}\\,g=Mg$.",
    "Como a água deslocada é justamente a que vazou para o copo, $m=M$ — as dimensões do bloco e o 'metade submersa' são distração: o que importa é o equilíbrio.",
    "Portanto, $m=M$ — **alternativa C**.",
  ],
  // FUVEST 2014 · Q15
  "800011831": [
    "No ponto mais alto do balanço, a pessoa para por um instante, mas não está em equilíbrio: o cipó está inclinado de $30^{\\circ}$ e a gravidade continua puxando para baixo. A tensão só consegue cancelar a componente do peso ao longo do cipó.",
    "Decomponha o peso: ao longo do cipó, $mg\\cos30^{\\circ}$, cancelada pela tensão; perpendicular ao cipó, $mg\\sin30^{\\circ}$, que sobra inteira e é quem acelera a pessoa de volta, como num pêndulo.",
    "Logo $a=g\\sin30^{\\circ}=10\\cdot0{,}5=5\\ \\text{m/s}^{2}$ (adotando $g=10\\ \\text{m/s}^{2}$), na direção perpendicular ao cipó — que forma $90^{\\circ}-30^{\\circ}=60^{\\circ}$ com a vertical.",
    "A aceleração forma $60^{\\circ}$ com a vertical e tem módulo $5\\ \\text{m/s}^{2}$ — **alternativa E**.",
  ],
  // FUVEST 2014 · Q16
  "800004211": [
    "Na estação girando, o 'chão' é a parede interna do cilindro: a pessoa é pressionada contra ela e a força normal faz o papel do peso. Para a sensação ser a da Terra, essa aceleração centrípeta tem de valer $g$.",
    "A aceleração centrípeta na borda é $a_c=\\omega^{2}R$. Igualando a $g=10\\ \\text{m/s}^{2}$ com $R=100\\ \\text{m}$: $\\omega^{2}=\\dfrac{10}{100}=0{,}1$.",
    "Tirando a raiz: $\\omega=\\sqrt{0{,}1}\\approx0{,}3\\ \\text{rad/s}$ — uma volta a cada $20\\ \\text{s}$, aproximadamente.",
    "Portanto, $\\omega\\approx0{,}3\\ \\text{rad/s}$ — **alternativa B**.",
  ],
  // FUVEST 2014 · Q18
  "800011834": [
    "Uma placa plana de faces paralelas é um 'atraso', não um desvio: a luz refrata ao entrar, refrata de volta ao sair e emerge paralela à direção original, só deslocada lateralmente. Ela não muda a direção do feixe, esteja reta (B) ou inclinada (C).",
    "Como o feixe chega ao prisma sempre com a mesma direção de incidência, o prisma o desvia sempre do mesmo ângulo, o $\\theta_A$ da figura A.",
    "Logo $\\theta_A=\\theta_B=\\theta_C$ — **alternativa A**.",
  ],
  // FUVEST 2014 · Q19
  "800011835": [
    "Os fios estão emendados em série: a mesma corrente atravessa os dois, e a tensão em cada um é proporcional à sua resistência, $V=Ri$.",
    "Mesmo material e mesmo comprimento: só muda a área. Fio mais grosso, menor resistência — como $A_2=2A_1$, vem $R_2=\\dfrac{R_1}{2}$, ou seja, $R_1=2R_2$.",
    "Com a mesma corrente, $V_1=R_1i=2R_2i=2V_2$.",
    "Portanto, $V_1=2V_2$ — **alternativa D**.",
  ],
  // FUVEST 2014 · Q20
  "800015820": [
    "Dois alto-falantes em fase, à mesma distância, reforçam o som (interferência construtiva). Ao afastar uma caixa de $\\ell$, o som dela chega atrasado: a diferença de caminho passa a ser $\\ell$, e o reforço pode virar cancelamento.",
    "O Lá de $440\\ \\text{Hz}$ tem comprimento de onda $\\lambda=\\dfrac{v}{f}=\\dfrac{330}{440}=0{,}75\\ \\text{m}=75\\ \\text{cm}$.",
    "Há cancelamento quando a diferença de caminho é meio comprimento de onda (ou múltiplo ímpar dele): $\\ell=\\dfrac{\\lambda}{2}=37{,}5\\ \\text{cm}$, $\\dfrac{3\\lambda}{2}=112{,}5\\ \\text{cm}$, etc. Das alternativas, só $38\\ \\text{cm}$ bate com isso.",
    "A distância compatível é $38\\ \\text{cm}$ — **alternativa A**.",
  ],
  // FUVEST 2014 · Q22
  "800011838": [
    "Compare as duas energias no mesmo período: um dia inteiro. O coração é uma bombinha de $10\\ \\text{W}$ trabalhando sem parar; a dieta é o 'combustível' total do dia.",
    "Em $24\\ \\text{h}=86\\ 400\\ \\text{s}$, o coração gasta $E=10\\cdot86\\ 400=864\\ 000\\ \\text{J}\\approx8{,}6\\cdot10^{5}\\ \\text{J}$.",
    "A dieta fornece $2\\ 500\\ \\text{kcal}=2{,}5\\cdot10^{6}\\ \\text{cal}$, que com $1\\ \\text{cal}=4\\ \\text{J}$ dá $10^{7}\\ \\text{J}$.",
    "A fração é $\\dfrac{8{,}64\\cdot10^{5}}{10^{7}}\\approx0{,}086$, ou seja, cerca de $9\\%$ — **alternativa C**.",
  ],
  // FUVEST 2014 · Q23
  "800011839": [
    "No gráfico, cada ponto é o som mais fraco que a pessoa ainda ouve naquela frequência: quanto mais alto o ponto (maior o dB), pior a audição ali. Só se ouve um som se a intensidade dele estiver acima dessa linha-limite.",
    "Afirmação I, falsa — é o contrário: em $6\\ \\text{kHz}$, o limite da orelha direita está em torno de $25\\ \\text{dB}$ e o da esquerda, em torno de $10\\ \\text{dB}$. Um som de $20\\ \\text{dB}$ é ouvido pela esquerda, mas não pela direita.",
    "Afirmação II, verdadeira: em $0{,}25\\ \\text{kHz}$, o limite das duas orelhas está perto de $10\\ \\text{dB}$; um sussurro de $15\\ \\text{dB}$ está acima do limite e é ouvido por ambas.",
    "Afirmação III, falsa: martelo, bigorna e estribo ficam na orelha média (não na externa) e só transmitem a vibração; a conversão em impulsos elétricos ocorre na orelha interna, na cóclea.",
    "É correto apenas o que se afirma em II — **alternativa B**.",
  ],
  // FUVEST 2013 · Q13
  "800060502": [
    "Primeiro contamos quantos mols há na amostra: a massa molar do etanol $\\text{C}_2\\text{H}_5\\text{OH}$ é $2\\cdot12+6\\cdot1+16=46\\ \\text{g/mol}$, logo $n=\\dfrac{138}{46}=3\\ \\text{mol}$.",
    "No gráfico, o trecho inclinado é o aquecimento do líquido: a temperatura sobe de $-20\\,^{\\circ}\\text{C}$ até o patamar de $78\\,^{\\circ}\\text{C}\\approx80\\,^{\\circ}\\text{C}$ recebendo cerca de $36\\ \\text{kJ}$. A ideia é repartir esse calor pelos mols e pelos graus: $c_{\\text{molar}}=\\dfrac{Q}{n\\,\\Delta T}\\approx\\dfrac{36}{3\\cdot100}=0{,}12\\ \\dfrac{\\text{kJ}}{\\text{mol}\\cdot{}^{\\circ}\\text{C}}$.",
    "O trecho horizontal é a vaporização: a temperatura fica parada enquanto o calor, de aproximadamente $36\\ \\text{kJ}$ até $144\\ \\text{kJ}$, ou seja $\\Delta Q\\approx108\\ \\text{kJ}$, só separa as moléculas. Repartindo pelos $3\\ \\text{mol}$: $L_{\\text{molar}}=\\dfrac{108}{3}=36\\ \\dfrac{\\text{kJ}}{\\text{mol}}$.",
    "Portanto, calor específico molar $\\approx0{,}12\\ \\text{kJ/(mol}\\cdot{}^{\\circ}\\text{C)}$ e calor latente molar $\\approx36\\ \\text{kJ/mol}$ — **alternativa A**.",
  ],
  // FUVEST 2013 · Q14
  "800005086": [
    "Comparemos primeiro o 'empurrão' de cada bola, a quantidade de movimento $p=mv$: vôlei, $p=0{,}270\\cdot30=8{,}1\\ \\text{kg}\\cdot\\text{m/s}$; golfe, $p=0{,}045\\cdot60=2{,}7\\ \\text{kg}\\cdot\\text{m/s}$. A de vôlei tem mais, logo I é falsa.",
    "Na energia cinética $E_c=\\dfrac{mv^2}{2}$: vôlei, $\\dfrac{0{,}270\\cdot30^2}{2}=121{,}5\\ \\text{J}$; golfe, $\\dfrac{0{,}045\\cdot60^2}{2}=81\\ \\text{J}$. Também a de vôlei tem mais, logo II é falsa — dobrar a velocidade não compensou a massa $6$ vezes menor.",
    "Na colisão totalmente inelástica, bola e pessoa saem juntas com velocidade aproximadamente $p/M_{\\text{pessoa}}$; como o $p$ do vôlei é maior, é ela que sai mais rápido. III é falsa.",
    "A força média é a variação de $p$ dividida pelo tempo de contato. Chamando de $\\Delta t$ o tempo da bola de golfe, o do vôlei é $2\\Delta t$: $F_{\\text{golfe}}=\\dfrac{2{,}7}{\\Delta t}$ e $F_{\\text{vôlei}}=\\dfrac{8{,}1}{2\\Delta t}=\\dfrac{4{,}05}{\\Delta t}$. A força do vôlei é maior, logo IV é falsa.",
    "Mas pressão é força dividida pela área, e a área do vôlei é $10$ vezes maior: $P_{\\text{golfe}}=\\dfrac{2{,}7}{\\Delta t\\,A}$ contra $P_{\\text{vôlei}}=\\dfrac{4{,}05}{\\Delta t\\cdot10A}=\\dfrac{0{,}405}{\\Delta t\\,A}$. A pressão da bola de golfe, concentrada numa área pequena, é bem maior. Só V é verdadeira — **alternativa E**.",
  ],
  // FUVEST 2013 · Q16
  "800017422": [
    "Olhe o terminal A: o resistor de $4\\ \\text{k}\\Omega$ ligado a ele termina num ponto aberto, sem caminho para a corrente passar. Sem corrente, não há queda de tensão nesse resistor, e A fica no mesmo potencial da fonte: $V_A=+5\\ \\text{V}$.",
    "Já o ponto B está no meio do caminho da corrente que sai dos $+5\\ \\text{V}$, passa pelo resistor de $4\\ \\text{k}\\Omega$ da esquerda e desce para o terra pelos dois resistores de $2\\ \\text{k}\\Omega$ em paralelo, que equivalem a $1\\ \\text{k}\\Omega$.",
    "É um divisor de tensão: dos $5\\ \\text{V}$, a fração que fica sobre o trecho de baixo é $\\dfrac{1}{4+1}=\\dfrac{1}{5}$, logo $V_B=5\\cdot\\dfrac{1}{5}=1\\ \\text{V}$.",
    "A diferença entre A e B é $|V_A-V_B|=|5-1|=4\\ \\text{V}$ — **alternativa B**.",
  ],
  // FUVEST 2013 · Q17
  "800017423": [
    "A ideia é a de uma carga descendo uma 'ladeira' de potencial: a energia liberada é a carga multiplicada pela altura dessa ladeira, $E=Q\\,\\Delta V$.",
    "Substituindo: $E=10\\ \\text{C}\\cdot100\\times10^{6}\\ \\text{V}=10^{9}\\ \\text{J}$.",
    "Para passar a quilowatt-hora, lembramos que $1\\ \\text{kWh}=3{,}6\\times10^{6}\\ \\text{J}$ (mil watts durante $3600\\ \\text{s}$). Então $E=\\dfrac{10^{9}}{3{,}6\\times10^{6}}\\approx278\\ \\text{kWh}\\approx300\\ \\text{kWh}$ — **alternativa C**.",
  ],
  // FUVEST 2013 · Q18
  "800004896": [
    "Na figura, com o aquecimento a ponta da fibra vai inchando: em $t_1$ é uma calota bem rasinha, quase plana, e em $t_3$ já é quase uma semiesfera. Uma superfície quase plana tem raio de curvatura enorme; quanto mais 'barriguda' ela fica, menor fica esse raio. Logo I é falsa: o raio de curvatura diminui.",
    "A distância focal de uma lente acompanha o raio de curvatura — lente mais curva, foco mais perto. Como o raio diminui com o aquecimento, a distância focal também diminui. II é verdadeira.",
    "O formato é o de uma lente plano-convexa (plana de um lado, barriguda do outro), que faz os raios convergirem. III é verdadeira.",
    "Estão corretas II e III — **alternativa E**.",
  ],
  // FUVEST 2013 · Q19
  "800017425": [
    "No gráfico, lemos a energia potencial nos dois pontos: em $r_i=3\\times10^{-10}\\ \\text{m}$, $U_i\\approx3\\times10^{-18}\\ \\text{J}$; em $r_f=9\\times10^{-10}\\ \\text{m}$, $U_f\\approx1\\times10^{-18}\\ \\text{J}$. A energia potencial diminuiu de cerca de $2\\times10^{-18}\\ \\text{J}$.",
    "Como só a força elétrica atua, a energia mecânica se conserva: o que a potencial perde, a cinética ganha, $\\Delta E_c=-\\Delta U$.",
    "Logo $\\Delta E_c\\approx-(-2\\times10^{-18})=+2\\times10^{-18}\\ \\text{J}$: a energia cinética aumenta $2\\times10^{-18}\\ \\text{J}$ — **alternativa D**.",
  ],
  // FUVEST 2013 · Q20
  "800017426": [
    "O tubo fechado numa ponta vibra, no modo fundamental, com um quarto de onda dentro dele: $\\lambda=4L$, ou seja, $L=\\dfrac{\\lambda}{4}$. E o comprimento de onda vem da velocidade do som (adote $v\\approx340\\ \\text{m/s}$): $\\lambda=\\dfrac{v}{f}$.",
    "Juntando as duas ideias, $L=\\dfrac{v}{4f}$: quanto mais aguda a nota, mais curto o tubo.",
    "Para o Mi ($660\\ \\text{Hz}$): $L=\\dfrac{340}{4\\cdot660}\\approx0{,}13\\ \\text{m}\\approx12\\ \\text{cm}$. Para o Lá ($220\\ \\text{Hz}$), frequência $3$ vezes menor, tubo $3$ vezes maior: $L=\\dfrac{340}{4\\cdot220}\\approx0{,}39\\ \\text{m}\\approx37\\ \\text{cm}$ — **alternativa C**.",
  ],
  // FUVEST 2013 · Q21
  "800004213": [
    "Em B, o ponto mais baixo, o disco está no meio da oscilação, com a maior velocidade do movimento, e descreve um arco de circunferência em torno de P.",
    "Num movimento curvo, a resultante precisa apontar para o centro da curva — aqui, para cima, em direção a P. É a tração da haste vencendo o peso: $T-mg=\\dfrac{mv^2}{L}>0$.",
    "Portanto a força resultante em B é vertical, com sentido para cima — **alternativa B**.",
  ],
  // FUVEST 2013 · Q23
  "800017429": [
    "Assuã e Alexandria ficam no hemisfério norte; o solstício de verão lá, com o Sol a pino sobre o trópico, acontece em junho.",
    "A ideia de Eratóstenes: os raios do Sol chegam paralelos, mas os bastões verticais apontam em direções diferentes porque a Terra é curva. O ângulo $\\theta$ medido em Alexandria é o ângulo central entre as duas cidades, e a distância entre elas (cerca de $800\\ \\text{km}$) é o arco correspondente: $\\theta\\approx\\dfrac{800}{7500}\\approx0{,}11\\ \\text{rad}$.",
    "Convertendo, $0{,}11\\ \\text{rad}\\times\\dfrac{180^{\\circ}}{\\pi}\\approx6^{\\circ}\\text{–}7^{\\circ}$, ou seja, cerca de $1/50$ da circunferência completa.",
    "Mês de junho e $\\theta\\approx7^{\\circ}$ — **alternativa A**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017739)
  "800017739": [
    "Na penumbra entra pouca luz, então a íris se retrai (diminui) para abrir a pupila e deixar passar mais luz — como abrir o diafragma de uma câmera.",
    "Ao mesmo tempo, focar um objeto próximo exige um cristalino mais 'gordinho', com maior poder refrativo; quem faz isso é a contração dos músculos ciliares, que afrouxam os ligamentos e deixam o cristalino se arredondar.",
    "Íris diminui abrindo a pupila e músculos ciliares se contraem aumentando o poder refrativo — **alternativa B**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017746)
  "800017746": [
    "Cada fio sustenta tudo o que está pendurado abaixo dele. Adote $g=10\\ \\text{m/s}^2$ e pense de baixo para cima.",
    "O fio inferior sustenta só o elefante de baixo: $T_{\\text{inf}}=0{,}070\\cdot10=0{,}7\\ \\text{N}$.",
    "O fio do meio sustenta o do meio mais o de baixo: $T_{\\text{médio}}=(0{,}030+0{,}070)\\cdot10=1{,}0\\ \\text{N}$. E o superior sustenta os três: $T_{\\text{sup}}=(0{,}020+0{,}030+0{,}070)\\cdot10=1{,}2\\ \\text{N}$.",
    "Superior, médio e inferior: $1{,}2\\ \\text{N}$; $1{,}0\\ \\text{N}$; $0{,}7\\ \\text{N}$ — **alternativa A**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017747)
  "800017747": [
    "Atenção à definição dada na prova: aqui o coeficiente é $\\varepsilon=\\dfrac{V_f^2}{V_i^2}=0{,}8$, razão entre os quadrados das velocidades — e é o quadrado da velocidade que manda na altura, pois $mgh=\\dfrac{mV^2}{2}$, ou seja, $h=\\dfrac{V^2}{2g}$.",
    "Juntando as duas coisas, a altura depois do quique é $0{,}8$ da altura de onde a bola caiu: a cada colisão, a altura máxima fica multiplicada por $0{,}8$.",
    "Contando os quiques a partir de $h_0=1\\ \\text{m}$: após a 1ª colisão, $0{,}80\\ \\text{m}$; após a 2ª, $0{,}64\\ \\text{m}$; após a 3ª, $h_3=1\\cdot0{,}8^3=0{,}512\\ \\text{m}\\approx0{,}51\\ \\text{m}$ — **alternativa D**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017749)
  "800017749": [
    "A barra de alumínio dilata ao esquentar. Com $\\alpha_{\\text{Al}}\\approx2\\times10^{-5}\\ /^{\\circ}\\text{C}$ (valor do 'note e adote'), $L_0=30\\ \\text{cm}=0{,}30\\ \\text{m}$ e $\\Delta T=225-25=200\\,^{\\circ}\\text{C}$, o crescimento é $\\Delta L=L_0\\,\\alpha\\,\\Delta T=0{,}30\\cdot2\\times10^{-5}\\cdot200=1{,}2\\times10^{-3}\\ \\text{m}=1{,}2\\ \\text{mm}$.",
    "Esse empurrãozinho de $1{,}2\\ \\text{mm}$ atua na parte inferior do ponteiro, a $2\\ \\text{cm}$ do eixo O, enquanto a extremidade superior está a $10\\ \\text{cm}$ — uma alavanca que amplifica o deslocamento na razão $\\dfrac{10}{2}=5$.",
    "Deslocamento da ponta: $5\\cdot1{,}2\\ \\text{mm}=6\\ \\text{mm}$ — **alternativa C**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017750)
  "800017750": [
    "A luz dentro do núcleo bate na fronteira com o revestimento; para ficar presa, precisa sofrer reflexão total, o que exige ângulo de incidência (medido a partir da normal, como na figura) maior que o ângulo limite.",
    "O ângulo limite é aquele em que o raio refratado sairia rasante, a $90^{\\circ}$ da normal. Pela lei de Snell: $n_{\\text{núcleo}}\\sin\\theta_L=n_{\\text{rev}}\\sin90^{\\circ}$, ou seja, $\\sin\\theta_L=\\dfrac{1{,}45}{1{,}60}\\approx0{,}91$.",
    "Logo $\\theta_L=\\arcsin(0{,}91)\\approx65^{\\circ}$: é o menor ângulo de incidência para a luz permanecer no núcleo — **alternativa E**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017752)
  "800017752": [
    "O iodo-131 decai com meia-vida de cerca de $8$ dias (dado do 'note e adote'): a cada $8$ dias, a concentração cai pela metade.",
    "De 5 de abril a 6 de maio passam $31$ dias, ou seja, aproximadamente $4$ meias-vidas ($4\\times8=32$ dias).",
    "Quatro quedas pela metade dividem a concentração por $2^4=16$: $\\dfrac{200\\ \\text{mil}}{16}=12{,}5\\ \\text{mil}$ becquerels por centímetro cúbico — **alternativa D**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017753)
  "800017753": [
    "A potência transmitida é a mesma, $P=U\\,i$. Se a tensão cai de $750\\ \\text{kV}$ para $30\\ \\text{kV}$, ou seja, fica $25$ vezes menor, a corrente precisa ficar $25$ vezes maior para entregar a mesma potência.",
    "Mas a perda por efeito Joule nas linhas é $P_{\\text{perda}}=R\\,i^2$ — depende do quadrado da corrente. Corrente $25$ vezes maior significa perda $25^2=625$ vezes maior.",
    "É exatamente por isso que se transmite em alta tensão: a perda seria aproximadamente $625$ vezes maior — **alternativa B**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017754)
  "800017754": [
    "Nas imagens instantâneas das duas cordas, a distância entre duas cristas vizinhas — o comprimento de onda $\\lambda$ — é a mesma nas duas. II é verdadeira.",
    "Mas as cordas são tracionadas por forças diferentes, e a velocidade da onda na corda depende da tração, $v=\\sqrt{\\dfrac{T}{\\mu}}$: trações diferentes, velocidades diferentes. I é falsa.",
    "Como $v=\\lambda f$ e $\\lambda$ é o mesmo, velocidades diferentes implicam frequências diferentes. III é falsa.",
    "Está correto apenas o que se afirma em II — **alternativa B**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017755)
  "800017755": [
    "A chave é lembrar a 'personalidade' de cada campo: linhas de campo eletrostático nascem e morrem em cargas (têm começo e fim); linhas de campo magnético são sempre fechadas, sem começo nem fim, pois não existem monopolos magnéticos.",
    "Na figura I, as linhas saem de uma placa carregada para os dois lados, com começo definido: eletrostático. Na II, as linhas nascem numa carga e chegam em outra (dipolo): eletrostático.",
    "Na III e na IV, as linhas são curvas fechadas, girando sem nascer nem morrer em ponto algum: magnético nas duas.",
    "Respectivamente: eletrostático, eletrostático, magnético e magnético — **alternativa A**.",
  ],
  // FUVEST 2012 (sem número no acervo, id 800017756)
  "800017756": [
    "No gráfico, a força $F$ da musculatura eretora cresce muito quando o ângulo $\\theta$ entre a coluna e a horizontal diminui — ou seja, quanto mais curvada a coluna, maior o esforço para levantar o mesmo peso.",
    "Isso derruba I: com $\\theta$ pequeno, a força exigida é tão grande que se consegue levantar menos peso, não mais.",
    "E confirma II e III: postura com $\\theta$ grande (coluna mais ereta, perto da vertical) mantém a força da musculatura menor, protegendo a lombar; quanto maior $\\theta$, menor a tensão.",
    "Estão corretas II e III — **alternativa E**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800003614)
  "800003614": [
    "Sem atrito, a energia mecânica se conserva: o que o esqueitista ganha de velocidade ao descer é exatamente a altura que ele perdeu, e na subida acontece o caminho inverso.",
    "Tomando o trecho CD como referência de altura, em AB ele tem velocidade $4\\ \\text{m/s}$ e altura $2{,}4\\ \\text{m}$; em CD, altura zero e velocidade $v_{CD}$ desconhecida. Igualando as energias: $\\dfrac{m\\cdot 4^{2}}{2}+mg\\cdot 2{,}4=\\dfrac{m v_{CD}^{2}}{2}$.",
    "Cancelando a massa e usando $g=10\\ \\text{m/s}^{2}$: $v_{CD}^{2}=16+2\\cdot 10\\cdot 2{,}4=16+48=64$, logo $v_{CD}=8\\ \\text{m/s}$.",
    "Na altura máxima $H$ ele para por um instante, então toda a energia inicial vira altura: $mgH=\\dfrac{m\\cdot 4^{2}}{2}+mg\\cdot 2{,}4$, ou seja, $H=\\dfrac{8}{10}+2{,}4=0{,}8+2{,}4=3{,}2\\ \\text{m}$ — ele sobe até acima do nível de AB, porque já chegou à descida em movimento.",
    "Velocidade em CD de $8\\ \\text{m/s}$ e altura máxima de $3{,}2\\ \\text{m}$: **alternativa E**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800004507)
  "800004507": [
    "O trabalho da resultante é o que muda a energia cinética do corpo — é essa a ideia do teorema trabalho–energia cinética.",
    "A caixa sobe com velocidade constante $v$, do início ao fim: a energia cinética final é igual à inicial, $\\Delta E_{c}=0$.",
    "Logo o trabalho da resultante (peso mais força da corda, as únicas forças) é $\\tau_{res}=\\Delta E_{c}=0$. Não é que cada trabalho seja nulo: o trabalho positivo da corda cancela exatamente o trabalho negativo do peso.",
    "Trabalho da resultante nulo: **alternativa A**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800005172)
  "800005172": [
    "Afirmação I: o texto de Leonardo exalta o olho como instrumento de conhecimento e de representação com perspectiva — é a marca do humanismo renascentista, que valoriza a observação e a razão. I está correta.",
    "Afirmação II: no olho, quem faz o ajuste de foco é o cristalino, mudando de forma. Alongado, ele é uma lente mais fraca (maior distância focal), boa para objetos distantes; arredondado, vira lente mais forte, focalizando objetos próximos até o ponto próximo. II está correta.",
    "Afirmação III: na miopia o olho é 'forte demais' ou alongado, e a imagem do objeto distante se forma antes da retina, não depois. A correção com lente divergente está certa, mas a posição da imagem está trocada, então III está errada.",
    "Corretas apenas I e II: **alternativa B**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800008479)
  "800008479": [
    "Conservar carga significa que, num sistema isolado, cargas podem se separar, se mover e se neutralizar, mas o saldo total — somando positivas e negativas com sinal — nunca muda.",
    "Isso é exatamente o que diz a primeira alternativa: a soma algébrica das cargas positivas e negativas em sistema isolado é constante.",
    "As demais falam de outras coisas: aterramento (transferência de elétrons), quantização da carga, número de átomos e igualdade dos módulos das cargas do próton e do elétron — nenhuma enuncia a conservação.",
    "**alternativa A**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800036527)
  "800036527": [
    "Ao soltar a bola, ela não 'esquece' o movimento que tinha: na horizontal, sem forças atuando (desprezando o ar), ela continua com a mesma velocidade da menina, enquanto cai na vertical.",
    "Convertendo a velocidade: $10{,}8\\ \\text{km/h}=\\dfrac{10{,}8}{3{,}6}=3{,}0\\ \\text{m/s}$, a mesma para menina e bola na direção horizontal.",
    "Em $0{,}5\\ \\text{s}$, cada uma avança na horizontal $\\Delta s=v\\cdot t=3{,}0\\cdot 0{,}5=1{,}5\\ \\text{m}$.",
    "Portanto $s_{m}=1{,}50\\ \\text{m}$ e $s_{b}=1{,}50\\ \\text{m}$: a bola cai ao lado da menina, acompanhando o passo dela. **alternativa E**.",
  ],
  // FUVEST 2011 (sem número no acervo, id 800047386)
  "800047386": [
    "Afirmação I: o conto começa com 'ele' e 'seu gesto' antes de sabermos de quem se fala — pronomes aparecendo antes dos referentes, criando expectativa. É um recurso de coesão textual, e I está correta.",
    "Afirmação II: a bolha existe porque a tensão superficial tenta encolher a película, e o sabão na verdade reduz essa tensão, tornando o filme mais estável e elástico. Não é uma reação do sabão com impurezas formando a película. II está errada.",
    "Afirmação III: as cores vêm da interferência entre a luz refletida na face externa e na face interna da película — fenômeno ondulatório, que a óptica geométrica (raios) não explica. III está errada.",
    "Correta apenas a afirmação I: **alternativa A**.",
  ],
  // FUVEST 2011 · Q14
  "800005083": [
    "Na captura, os dois passam a se mover juntos: é uma colisão em que a quantidade de movimento total se conserva em cada direção, separadamente. O gavião traz movimento para baixo; o melro, para a direita.",
    "Quantidade de movimento vertical (só do gavião): $Q_{y}=0{,}300\\ \\text{kg}\\cdot 80\\ \\text{km/h}$; horizontal (só do melro): $Q_{x}=0{,}100\\ \\text{kg}\\cdot 24\\ \\text{km/h}$. Mantendo as velocidades em km/h, as unidades se cancelam na razão.",
    "Depois da captura, a massa total é a mesma nas duas componentes, então a tangente do ângulo com a horizontal é a razão entre as componentes da velocidade, igual à razão entre as quantidades de movimento: $\\text{tg}\\,\\alpha=\\dfrac{u_{y}}{u_{x}}=\\dfrac{0{,}300\\cdot 80}{0{,}100\\cdot 24}=\\dfrac{24}{2{,}4}=10$.",
    "O movimento para baixo domina de longe: $\\text{tg}\\,\\alpha\\approx 10$. **alternativa B**.",
  ],
  // FUVEST 2011 · Q16
  "800044677": [
    "No gráfico, o campo elétrico sobe e desce como uma onda: o período é o tempo de uma oscilação completa, de pico a pico.",
    "Os picos se repetem a cada $1\\times 10^{-16}\\ \\text{s}$ no eixo do tempo (picos em $0$, $1$, $2$, $3$ e $4$, na escala de $10^{-16}\\ \\text{s}$), logo $T\\approx 1\\times 10^{-16}\\ \\text{s}$.",
    "A frequência é o inverso do período: $f=\\dfrac{1}{T}\\approx\\dfrac{1}{10^{-16}}=10^{16}\\ \\text{Hz}$.",
    "Na tabela do espectro, frequências da ordem de $10^{16}\\ \\text{Hz}$ ficam acima do visível (cerca de $10^{15}\\ \\text{Hz}$) e abaixo dos raios X: é a faixa do ultravioleta. **alternativa C**.",
  ],
  // FUVEST 2011 · Q17
  "800044679": [
    "Pense na bolha como uma lente esférica mergulhada no vidro: o que decide se ela converge ou diverge é a comparação entre o índice do líquido e o do meio em volta, e não o formato sozinho.",
    "Se o líquido tem índice maior que o do vidro ($n>1{,}4$), a esfera se comporta como uma lente biconvexa comum no ar: os raios que a atravessam se aproximam do eixo, ou seja, ela é convergente.",
    "Se fosse $n<1{,}4$, o efeito se inverteria e ela divergiria; com $n=1{,}4$, nem haveria desvio. Portanto ela só é convergente na condição $n>1{,}4$.",
    "**alternativa B**.",
  ],
  // FUVEST 2011 · Q18
  "800036201": [
    "Se todo o éter evaporasse, o frasco conteria só gás, e a pressão sairia da equação do gás ideal: pressão é o que resulta de espalhar aqueles mols pelo volume do frasco naquela temperatura.",
    "Quantidade de éter: $n=\\dfrac{7{,}4\\ \\text{g}}{74\\ \\text{g/mol}}=0{,}10\\ \\text{mol}$. Temperatura absoluta: $T=37+273=310\\ \\text{K}$.",
    "Aplicando $PV=nRT$: $P=\\dfrac{nRT}{V}=\\dfrac{0{,}10\\cdot 0{,}08\\cdot 310}{0{,}8}=\\dfrac{2{,}48}{0{,}8}=3{,}1\\ \\text{atm}$.",
    "Pressão de aproximadamente $3{,}1\\ \\text{atm}$: **alternativa D**.",
  ],
  // FUVEST 2011 · Q19
  "800044685": [
    "A resistência num ponto do gráfico é a razão entre tensão e corrente naquele ponto, $R=\\dfrac{U}{i}$ — geometricamente, o inverso da inclinação da reta que liga a origem ao ponto da curva.",
    "A curva vai 'deitando' à medida que $U$ cresce: por exemplo, em $U=2\\ \\text{V}$, $i\\approx 0{,}17\\ \\text{A}$ e $R\\approx 12\\ \\Omega$; em $U=10\\ \\text{V}$, $i\\approx 0{,}32\\ \\text{A}$ e $R\\approx 31\\ \\Omega$. A resistência aumenta com a corrente (o filamento esquenta), então I e II estão erradas.",
    "A potência dissipada é $P=U\\cdot i$: como $U$ e $i$ crescem juntos ao longo da curva, o produto também cresce. III está correta.",
    "Somente a afirmação III: **alternativa C**.",
  ],
  // FUVEST 2010 · Q81
  "800003630": [
    "Ano-luz é distância, não tempo: é o quanto a luz anda em um ano. Primeiro calculamos esse 'tamanho de régua'.",
    "Um ano-luz vale $c\\cdot \\Delta t=3\\times 10^{8}\\ \\text{m/s}\\cdot 3\\times 10^{7}\\ \\text{s}=9\\times 10^{15}\\ \\text{m}=9\\times 10^{12}\\ \\text{km}$.",
    "A distância até Andrômeda é $2{,}5\\times 10^{6}$ vezes isso: $2{,}5\\times 10^{6}\\cdot 9\\times 10^{12}\\ \\text{km}\\approx 2{,}3\\times 10^{19}\\ \\text{km}$, maior que $2\\times 10^{19}\\ \\text{km}$. A afirmação II está correta e a I (2,5 milhões de km) está errada.",
    "E, pela própria definição, a luz leva $2{,}5$ milhões de anos para percorrer $2{,}5$ milhões de anos-luz: III também está correta. **alternativa E**.",
  ],
  // FUVEST 2010 · Q82
  "800015551": [
    "Olhe o perfil da rua: no começo ela é bem inclinada e vai suavizando até ficar horizontal. O carrinho desce ganhando velocidade, mas ganha cada vez menos, até seguir com velocidade praticamente constante no trecho plano.",
    "Para a velocidade $v(t)$: ela cresce no início e vai se estabilizando num valor constante — curva crescente que 'deita' até virar horizontal.",
    "Para a posição $x(t)$: a inclinação do gráfico é a velocidade. Como a velocidade aumenta e depois estabiliza, $x(t)$ começa subindo devagar, encurva para cima (concavidade para cima) e termina como uma reta inclinada.",
    "Os gráficos que descrevem esse comportamento são, respectivamente, I (posição) e II (velocidade): **alternativa A**.",
  ],
  // FUVEST 2010 · Q83
  "800035649": [
    "O dublê cai na vertical enquanto o caminhão anda na horizontal: o tempo de queda é o relógio que limita tudo. Adotando $g=10\\ \\text{m/s}^{2}$ (valor usual da prova), cair $5\\ \\text{m}$ a partir do repouso leva $t=\\sqrt{\\dfrac{2h}{g}}=\\sqrt{\\dfrac{2\\cdot 5}{10}}=1\\ \\text{s}$.",
    "Se o caminhão estiver mais rápido ou mais lento que o ideal, durante esse $1\\ \\text{s}$ a caçamba se desloca a mais ou a menos em relação ao ponto de queda.",
    "Para ainda cair dentro da caçamba de $6\\ \\text{m}$, o dublê pode errar o centro no máximo metade do comprimento: $3\\ \\text{m}$ para frente ou para trás.",
    "Erro de posição de $3\\ \\text{m}$ em $1\\ \\text{s}$ corresponde a erro de velocidade $\\Delta v=\\dfrac{3\\ \\text{m}}{1\\ \\text{s}}=3\\ \\text{m/s}$. **alternativa B**.",
  ],
  // FUVEST 2010 · Q84
  "800044145": [
    "Pense em relação ao solo: a bola solta só sofre a gravidade, então acelera para baixo com $g$. O avião, tragado pela tempestade, acelera para baixo com $a>g$, ou seja, 'foge' da bola para baixo mais rápido do que ela cai.",
    "Em relação ao avião, portanto, a bola acelera para cima, com aceleração relativa $a-g$ — é como se a gravidade dentro da cabine tivesse invertido o sentido.",
    "Se esse período $\\Delta t$ durar tempo suficiente, a bola sobe até bater no teto; se for curto, ela apenas se afasta da poltrona sem chegar lá. Depende de $\\Delta t$.",
    "**alternativa D**.",
  ],
  // FUVEST 2010 · Q86
  "800004007": [
    "Armazenar energia no sal é aquecê-lo: a energia guardada é o calor sensível, massa vezes calor específico vezes variação de temperatura. Igualamos isso à energia de $1\\ \\text{L}$ de gasolina.",
    "A variação de temperatura do sal é $\\Delta T=550-300=250\\ ^{\\circ}\\text{C}$, e a energia a guardar é $3{,}6\\times 10^{7}\\ \\text{J}$.",
    "De $Q=mc\\Delta T$, isolamos a massa: $m=\\dfrac{Q}{c\\,\\Delta T}=\\dfrac{3{,}6\\times 10^{7}}{1{,}2\\times 10^{3}\\cdot 250}=\\dfrac{3{,}6\\times 10^{7}}{3{,}0\\times 10^{5}}=120\\ \\text{kg}$.",
    "São necessários cerca de $120\\ \\text{kg}$ de nitrato de sódio: **alternativa B**.",
  ],
  // FUVEST 2010 · Q87
  "800044148": [
    "Mesmo com o desenho 'sujo' do violino, o padrão se repete: os picos grandes do gráfico voltam em intervalos regulares, e esse intervalo é o período da nota.",
    "Os picos principais aparecem aproximadamente a cada $2{,}6\\ \\text{ms}$, ou seja, $T\\approx 2{,}6\\times 10^{-3}\\ \\text{s}$.",
    "A frequência é o inverso do período: $f=\\dfrac{1}{T}\\approx\\dfrac{1}{2{,}6\\times 10^{-3}}\\approx 388\\ \\text{Hz}$.",
    "Na tabela, $388\\ \\text{Hz}$ corresponde à nota sol: **alternativa C**.",
  ],
  // FUVEST 2010 · Q88
  "800005807": [
    "Ao aproximar o ímã, o fluxo magnético através do anel aumenta. Pela lei de Lenz, a corrente induzida no anel nasce justamente para se opor a essa mudança, criando um campo contrário ao do ímã que se aproxima.",
    "Na prática, a face do anel voltada para o ímã passa a se comportar como um polo de mesmo nome que o polo que se aproxima (norte com norte, na figura).",
    "Polos iguais se repelem: surge corrente no anel e uma força de repulsão entre anel e ímã — é o anel 'empurrando de volta' quem tenta aumentar o fluxo.",
    "**alternativa E**.",
  ],
  // FUVEST 2010 · Q90
  "800044150": [
    "Corrente é carga por tempo: a carga que o raio transfere é a corrente multiplicada pela duração da descarga.",
    "$Q=i\\cdot \\Delta t=300\\,000\\ \\text{A}\\cdot 0{,}5\\ \\text{s}=150\\,000\\ \\text{C}$ de carga positiva chegando à Terra.",
    "Comparando com a carga total da superfície, $600\\,000\\ \\text{C}$: a fração compensada é $\\dfrac{150\\,000}{600\\,000}=\\dfrac{1}{4}$.",
    "Um único raio desses compensaria um quarto da carga da Terra: **alternativa C**.",
  ],
  // FUVEST 2009 (sem número no acervo, id 800003631)
  "800003631": [
    "É um problema de perseguição: Pedro está $10\\ \\text{km}$ atrás, mas anda $20\\ \\text{km/h}$ mais rápido que Marta. É essa diferença que fecha a distância entre eles.",
    "Tempo para Pedro alcançar Marta: $t=\\dfrac{\\text{distância}}{\\text{velocidade relativa}}=\\dfrac{10\\ \\text{km}}{100-80\\ \\text{km/h}}=\\dfrac{10}{20}=0{,}5\\ \\text{h}$.",
    "Nesse tempo, Pedro percorre $100\\ \\text{km/h}\\cdot 0{,}5\\ \\text{h}=50\\ \\text{km}$ a partir do marco zero (confere com Marta: $10+80\\cdot 0{,}5=50\\ \\text{km}$).",
    "Eles se encontram perto do marco do km 50: **alternativa D**.",
  ],
  // FUVEST 2009 · Q82
  "800031124": [
    "O perigo é a barra tombar girando em torno do suporte do lado do disco, $S_{2}$. Quem segura a barra é o próprio peso dela, aplicado no centro; quem tenta virá-la é o peso do disco, pendurado além do suporte.",
    "Pela figura, o centro da barra está a $0{,}5\\ \\text{m}$ de $S_{2}$, e o centro do disco fica a $0{,}10\\ \\text{m}$ da extremidade, ou seja, $0{,}5-0{,}10=0{,}40\\ \\text{m}$ além de $S_{2}$.",
    "No limite do equilíbrio, os torques em relação a $S_{2}$ se igualam: $M g\\cdot 0{,}40=10\\,g\\cdot 0{,}5$, logo $M=\\dfrac{5{,}0}{0{,}40}=12{,}5\\ \\text{kg}$.",
    "Acima de $12{,}5\\ \\text{kg}$ a barra desequilibra; entre os discos disponíveis, o maior que ainda serve é o de $10\\ \\text{kg}$. **alternativa B**.",
  ],
  // FUVEST 2009 · Q83
  "800015857": [
    "Na batida, carro e caminhão saem grudados: é uma colisão inelástica, e a quantidade de movimento total se conserva (o caminhão estava parado, então só o carro trazia movimento).",
    "Chamando de $m$ a massa do carro, a do caminhão é $3m$ e a massa final é $4m$. Igualando antes e depois: $m\\,v_{carro}=4m\\cdot 5\\ \\text{m/s}$.",
    "Cancelando $m$: $v_{carro}=20\\ \\text{m/s}$, que em km/h é $20\\cdot 3{,}6=72\\ \\text{km/h}$.",
    "O carro vinha a aproximadamente $72\\ \\text{km/h}$: **alternativa A**.",
  ],
  // FUVEST 2009 · Q84
  "800004008": [
    "No trocador, o calor que a água da serpentina ganha é o calor que a água da tubulação principal perde — nada se cria, só se transfere. Como é água dos dois lados, comparamos vazão vezes variação de temperatura.",
    "A serpentina recebe $18\\ \\text{L/min}$ e esquenta de $20\\ ^{\\circ}\\text{C}$ para $40\\ ^{\\circ}\\text{C}$: ganho proporcional a $18\\cdot(40-20)=18\\cdot 20=360$ (em unidades de L·°C/min).",
    "A tubulação principal, com $12\\ \\text{L/min}$, precisa perder os mesmos $360$: $12\\cdot(85-T)=360$, ou seja, $85-T=30$.",
    "Logo a água principal sai a $T=85-30=55\\ ^{\\circ}\\text{C}$: **alternativa C**.",
  ],
  // FUVEST 2009 · Q85
  "800004243": [
    "Com a porta fechada e bem vedado, o ar de dentro não escapa nem entra: quantidade de gás e volume ficam fixos, e a pressão acompanha a temperatura absoluta — esfriou, a pressão cai na mesma proporção.",
    "Convertendo para kelvin: o ar entra a $27\\ ^{\\circ}\\text{C}=300\\ \\text{K}$ e esfria até $-18\\ ^{\\circ}\\text{C}=255\\ \\text{K}$. O volume de $280\\ \\text{L}$ nem entra na conta, pois é constante.",
    "Pela lei de Gay-Lussac, $\\dfrac{P}{P_{0}}=\\dfrac{T}{T_{0}}=\\dfrac{255}{300}=0{,}85$.",
    "A pressão interna pode cair a $85\\%$ da pressão atmosférica — é essa diferença que 'gruda' a porta. **alternativa D**.",
  ],
  // FUVEST 2009 · Q86
  "800037077": [
    "Para comparar, colocamos as duas energias na mesma unidade, o joule. Começando pelo carro: cada litro de gasolina libera cerca de $30\\,000\\ \\text{kJ}$.",
    "Energia do carro no mês: $E_{C}=180\\cdot 30\\,000\\ \\text{kJ}=5{,}4\\times 10^{6}\\ \\text{kJ}=5{,}4\\times 10^{9}\\ \\text{J}$.",
    "Energia elétrica da casa: $E_{R}=300\\ \\text{kWh}$, e $1\\ \\text{kWh}=3{,}6\\times 10^{6}\\ \\text{J}$, logo $E_{R}=300\\cdot 3{,}6\\times 10^{6}=1{,}08\\times 10^{9}\\ \\text{J}$.",
    "A razão é $\\dfrac{E_{C}}{E_{R}}=\\dfrac{5{,}4\\times 10^{9}}{1{,}08\\times 10^{9}}=5$: o carro consome cerca de cinco vezes a energia elétrica da casa. **alternativa E**.",
  ],
  // FUVEST 2009 · Q87
  "800044724": [
    "O sistema $D_{1}$ olha na vertical: o raio que sobe reto não desvia ao sair do tecido, então a estrutura real está sobre a linha vertical tracejada — restam as posições A, D e C.",
    "O sistema $D_{2}$ olha de forma inclinada. Ao passar do tecido (índice parecido com o da água) para o ar, a luz se afasta da normal: dentro do tecido, o raio é mais 'em pé', mais próximo da vertical, do que o prolongamento tracejado que chega a $D_{2}$.",
    "Testando as posições da vertical: de A ou de D, o raio até o ponto de saída na superfície seria inclinado demais, mais afastado da normal que o raio no ar — impossível nessa refração. Só de C, mais profunda, o raio interno sai suficientemente próximo da normal e se afasta dela ao entrar no ar, como mostra a figura.",
    "A localização real compatível com os dois sistemas é a posição C: **alternativa C**.",
  ],
  // FUVEST 2009 · Q89
  "800044725": [
    "Energia consumida é potência vezes tempo de uso: o decodificador é fraco ($6\\ \\text{W}$), mas nunca desliga, e o tempo acumula.",
    "Em um mês de $30$ dias, são $30\\cdot 24=720\\ \\text{h}$ ligado. Energia: $E=6\\ \\text{W}\\cdot 720\\ \\text{h}=4\\,320\\ \\text{Wh}$.",
    "Uma lâmpada de $60\\ \\text{W}$ consome isso em $t=\\dfrac{E}{P}=\\dfrac{4\\,320\\ \\text{Wh}}{60\\ \\text{W}}=72\\ \\text{h}$.",
    "O decodificador gasta no mês o mesmo que a lâmpada de $60\\ \\text{W}$ ligada por $72$ horas seguidas: **alternativa E**.",
  ],

  // FUVEST 2008 · Q10
  "800003643": [
    "Compare o mesmo trecho de estrada nas duas velocidades: o atraso é o tempo a mais gasto nesse trecho, e não os $15\\ \\text{min}$ inteiros de chuva.",
    "Em $15\\ \\text{min}=0{,}25\\ \\text{h}$ a $60\\ \\text{km/h}$, o carro anda $\\Delta s=60\\cdot 0{,}25=15\\ \\text{km}$.",
    "Esses mesmos $15\\ \\text{km}$ a $90\\ \\text{km/h}$ levariam $\\Delta t=\\dfrac{15}{90}\\ \\text{h}=\\dfrac{1}{6}\\ \\text{h}=10\\ \\text{min}$.",
    "O atraso é $15-10=5\\ \\text{min}$: **alternativa A**",
  ],
  // FUVEST 2008 · Q11
  "800036528": [
    "A vara funciona como uma 'conversora': a energia cinética da corrida vira energia potencial gravitacional, sem perdas no modelo da questão.",
    "Na figura, o centro de massa do atleta sobe $3{,}2\\ \\text{m}$ (de $0{,}8\\ \\text{m}$ de altura até a altura máxima) — é essa subida que entra na conta, não a altura total da barra.",
    "Conservando a energia: $\\dfrac{1}{2}mv^2=mg\\cdot 3{,}2$, e a massa cancela dos dois lados.",
    "Logo $v=\\sqrt{2\\cdot 10\\cdot 3{,}2}=\\sqrt{64}=8\\ \\text{m/s}$: **alternativa D**",
  ],
  // FUVEST 2008 · Q12
  "800044900": [
    "Desenhe a esfera imersa: o líquido empurra a esfera para cima (empuxo), e pela ação e reação a esfera empurra o líquido para baixo com a mesma força — é esse empurrão extra que a balança sente.",
    "Na situação 2, a esfera densa fica totalmente imersa, deslocando o volume inteiro $V$ da esfera: a balança aumenta de $E=\\rho_{\\text{líq}}Vg$, ou seja, $P_2>P_1$.",
    "Na situação 3, a esfera menos densa flutua com só parte do volume imersa (o fio fica frouxo): o volume deslocado é menor que $V$, logo o empurrão extra sobre o líquido também é menor que na situação 2, mas ainda existe: $P_3>P_1$.",
    "Como as esferas têm o mesmo diâmetro, manda o volume deslocado: totalmente imersa desloca mais que flutuando. Portanto $P_2>P_3>P_1$: **alternativa B**",
  ],
  // FUVEST 2008 · Q13
  "800004459": [
    "O Cruzeiro do Sul gira em torno do Pólo Sul Celeste acompanhando a rotação da Terra: em $24\\ \\text{h}$ ele dá uma volta completa de $360^\\circ$ no céu.",
    "Isso dá $\\dfrac{360^\\circ}{24\\ \\text{h}}=15^\\circ$ por hora, como o ponteiro de um relógio bem lento.",
    "Na figura, da Posição I (no alto) para a Posição II (à direita) a constelação girou $60^\\circ$ no sentido horário visto por quem olha para o sul — o sentido em que o céu gira no hemisfério Sul.",
    "O tempo correspondente é $\\dfrac{60^\\circ}{15^\\circ/\\text{h}}=4\\ \\text{h}$, e como o giro é no sentido do movimento aparente, a Posição II ocorre depois: cerca de quatro horas depois: **alternativa D**",
  ],
  // FUVEST 2008 · Q14
  "800004046": [
    "O aquecedor entrega calor sempre no mesmo ritmo; então o tempo de cada etapa é proporcional à quantidade de calor que ela exige, para a mesma massa de água.",
    "Aquecer de $10\\ ^\\circ\\text{C}$ a $100\\ ^\\circ\\text{C}$ pede, por grama, $Q_1=1{,}0\\cdot 90=90\\ \\text{cal/g}$, e isso levou $5\\ \\text{min}$.",
    "Evaporar pede, por grama, o calor de vaporização $Q_2=540\\ \\text{cal/g}$, que é $\\dfrac{540}{90}=6$ vezes o calor do aquecimento.",
    "Logo a evaporação completa leva $6\\cdot 5=30\\ \\text{min}$: **alternativa E**",
  ],
  // FUVEST 2008 · Q14
  "800035665": [
    "Pense no ar comprimido como uma mola apertada: ao sair para a pressão atmosférica, ele se expande ocupando um volume muito maior, à mesma temperatura.",
    "Pela lei de Boyle, $pV$ constante: $200\\ \\text{atm}\\cdot 9\\ \\text{L}=1\\ \\text{atm}\\cdot V$, ou seja, o ar do cilindro equivale a $V=1\\,800\\ \\text{L}$ à pressão atmosférica.",
    "Descontando os $9\\ \\text{L}$ que ficam no cilindro a $1\\ \\text{atm}$ no fim, sobram cerca de $1\\,791\\ \\text{L}$ úteis para a respiração.",
    "A $40\\ \\text{L/min}$, a duração é $\\dfrac{1791}{40}\\approx 45\\ \\text{min}$: **alternativa C**",
  ],
  // FUVEST 2008 · Q17
  "800044903": [
    "Em série, a mesma corrente atravessa a lâmpada e a resistência extra; a resistência serve para 'segurar' a tensão que sobra da bateria.",
    "A corrente de operação da lâmpada é $i=\\dfrac{P}{U}=\\dfrac{2{,}25}{4{,}5}=0{,}50\\ \\text{A}$.",
    "Dos $12\\ \\text{V}$ da bateria, a lâmpada fica com $4{,}5\\ \\text{V}$ e sobram $12-4{,}5=7{,}5\\ \\text{V}$ para a resistência em série.",
    "Pela lei de Ohm, $R=\\dfrac{7{,}5}{0{,}50}=15\\ \\Omega$: **alternativa E**",
  ],
  // FUVEST 2008 · Q18
  "800003821": [
    "Esferas idênticas em contato dividem a carga total meio a meio, como dois copos iguais igualando o nível da água.",
    "Operação I: $M_1$ (com $Q$) encosta em $M_2$ (neutra); juntas têm $Q$, então cada uma fica com $\\dfrac{Q}{2}$.",
    "Operação II: $M_3$ (com $Q$) encosta em $M_2$ (agora com $\\dfrac{Q}{2}$); juntas têm $\\dfrac{3Q}{2}$, então cada uma fica com $\\dfrac{3Q}{4}$.",
    "Resultado final: $M_1=\\dfrac{Q}{2}$, $M_2=\\dfrac{3Q}{4}$ e $M_3=\\dfrac{3Q}{4}$: **alternativa B**",
  ],
  // FUVEST 2007 · id 800003632
  "800003632": [
    "Separe a viagem em duas partes: o tempo andando entre estações e o tempo parado em cada estação.",
    "Da tabela, entre Vila Maria e Felicidade o trem sai a $1{:}00\\ \\text{min}$ e chega a $5{:}00\\ \\text{min}$: são $4\\ \\text{min}$ para percorrer os $2\\ \\text{km}$ indicados no mapa, ou seja, velocidade média de $0{,}5\\ \\text{km/min}$ andando.",
    "Para os $15\\ \\text{km}$ da linha inteira, o tempo andando é $\\dfrac{15}{0{,}5}=30\\ \\text{min}$.",
    "No mapa há $5$ estações intermediárias entre Bosque e Terminal (São José, Arcoverde, Central, Vila Maria e Felicidade), e a tabela mostra parada de $1\\ \\text{min}$ em cada uma: mais $5\\ \\text{min}$.",
    "Total aproximado: $30+5=35\\ \\text{min}$: **alternativa D**",
  ],
  // FUVEST 2007 · id 800004009
  "800004009": [
    "Os dois líquidos receberam a mesma quantidade de calor, mas um esquentou muito mais que o outro: quem esquentou menos tem maior capacidade térmica, ou seja, 'segura' mais a temperatura.",
    "O líquido A subiu $40-20=20\\ ^\\circ\\text{C}$ e o B subiu $80-20=60\\ ^\\circ\\text{C}$ com o mesmo calor; logo a capacidade térmica de A é $\\dfrac{60}{20}=3$ vezes a de B: $C_A=3C_B$.",
    "Na mistura, a temperatura final é a média ponderada pelas capacidades térmicas: $T=\\dfrac{C_A\\cdot 40+C_B\\cdot 80}{C_A+C_B}=\\dfrac{3\\cdot 40+1\\cdot 80}{3+1}=\\dfrac{200}{4}=50\\ ^\\circ\\text{C}$.",
    "A mistura fica em torno de $50\\ ^\\circ\\text{C}$, mais perto da temperatura de A, que tem maior capacidade térmica: **alternativa B**",
  ],
  // FUVEST 2007 · id 800004259
  "800004259": [
    "O balão mantém o volume constante e vai soltando ar conforme sobe; o que muda é a pressão externa, que aperta o ar lá dentro.",
    "A $90\\ \\text{m}$ de profundidade, a pressão é $1+9=10\\ \\text{atm}$ (1 atm da superfície mais 1 atm a cada $10\\ \\text{m}$); a $10\\ \\text{m}$, é $1+1=2\\ \\text{atm}$.",
    "Com volume e temperatura constantes, a quantidade de ar no balão é proporcional à pressão: $\\dfrac{n_{\\text{final}}}{n_{\\text{inicial}}}=\\dfrac{2}{10}=0{,}20$.",
    "Restam $20\\%$ do ar injetado: **alternativa A**",
  ],
  // FUVEST 2007 · id 800005082
  "800005082": [
    "No choque totalmente inelástico os carrinhos saem grudados, e a quantidade de movimento total se conserva em cada direção — desenhe as setas: o pipoqueiro vem da esquerda para a direita e o dogueiro sobe de baixo para cima.",
    "Com a mesma velocidade $v$ e massas $m$ (pipoqueiro) e $3m$ (dogueiro), as componentes são $Q_x=mv$ para a direita e $Q_y=3mv$ para cima.",
    "A seta resultante fica bem mais inclinada para cima do que para a direita: $\\tan\\theta=\\dfrac{Q_y}{Q_x}=3$, ou seja, $\\theta\\approx 72^\\circ$ em relação à horizontal.",
    "É a trajetória bem inclinada para cima indicada na figura pela letra B: **alternativa B**",
  ],
  // FUVEST 2007 · id 800015501
  "800015501": [
    "Pense nas extremidades como ímãs: cargas de sinais opostos se atraem e de mesmo sinal se repelem; o que decide a estabilidade é se um pequeno giro gera um torque que traz a barra B de volta ou que a empurra para longe.",
    "Na situação I, as extremidades de B estão frente a frente com cargas de mesmo sinal da barra fixa A ($-$ com $-$ e $+$ com $+$). Se B gira um pouquinho, a extremidade que se aproxima da carga igual é repelida de volta: o torque é restaurador, equilíbrio estável.",
    "Na situação II, as extremidades de B estão frente a frente com cargas de sinais opostos ($+$ com $-$ e $-$ com $+$). Se B gira um pouquinho, a extremidade que se aproxima da carga oposta é atraída ainda mais: o torque afasta B da posição, equilíbrio instável.",
    "Portanto, estável na situação I e instável na situação II: **alternativa E**",
  ],
  // FUVEST 2007 · id 800037081
  "800037081": [
    "A potência extra é o ritmo com que os motores precisam entregar energia potencial gravitacional às caixas que sobem a rampa, mantendo a velocidade da esteira.",
    "As caixas estão espaçadas de $1\\ \\text{m}$ e a esteira anda a $1{,}5\\ \\text{m/s}$: passam $1{,}5$ caixas por segundo, ou seja, sobem $1{,}5\\cdot 80=120\\ \\text{kg}$ de carga por segundo.",
    "Elevar $120\\ \\text{kg}$ a $5\\ \\text{m}$ a cada segundo pede $P=\\dfrac{mgh}{\\Delta t}=120\\cdot 10\\cdot 5=6\\,000\\ \\text{W}$.",
    "A potência adicional é de aproximadamente $6\\,000\\ \\text{W}$: **alternativa E**",
  ],
  // FUVEST 2007 · id 800044789
  "800044789": [
    "As duas tomadas estão em paralelo na rede de $110\\ \\text{V}$, e o disjuntor fica no caminho da corrente total: ele precisa aguentar a soma das correntes dos dois aparelhos ligados ao mesmo tempo.",
    "O ferro de passar consome $i=\\dfrac{P}{U}=\\dfrac{1400}{110}\\approx 12{,}7\\ \\text{A}$ e o micro-ondas, $i=\\dfrac{920}{110}\\approx 8{,}4\\ \\text{A}$.",
    "Somando: $12{,}7+8{,}4\\approx 21\\ \\text{A}$ — um disjuntor de $20\\ \\text{A}$ desarmaria.",
    "O menor valor das alternativas que suporta essa corrente é $25\\ \\text{A}$: **alternativa D**",
  ],
  // FUVEST 2007 · Q5
  "800044699": [
    "O tamanho aparente de um objeto no céu depende do ângulo que ele ocupa na nossa visão: um objeto maior, mas proporcionalmente mais longe, ocupa o mesmo ângulo.",
    "O diâmetro do Sol é cerca de $400$ vezes o da Lua, mas a distância da Terra ao Sol também é cerca de $400$ vezes a distância da Terra à Lua.",
    "Na razão $\\dfrac{\\text{diâmetro}}{\\text{distância}}$, os dois fatores de $400$ se cancelam, e os dois discos aparecem com o mesmo tamanho angular.",
    "É essa compensação entre tamanho e distância que explica a cena: **alternativa E**",
  ],
  // FUVEST 2005 · Q57
  "800003881": [
    "Primeiro descubra a freada do carro: ele para de $30\\ \\text{m/s}$ em $6\\ \\text{s}$, com aceleração constante de módulo $a=\\dfrac{30}{6}=5\\ \\text{m/s}^2$.",
    "Para reduzir de $30\\ \\text{m/s}$ para $10\\ \\text{m/s}$, a variação de velocidade é $20\\ \\text{m/s}$, o que leva $\\Delta t=\\dfrac{20}{5}=4\\ \\text{s}$ de freada.",
    "Nesse intervalo a velocidade média é $\\dfrac{30+10}{2}=20\\ \\text{m/s}$, então o carro percorre $\\Delta s=20\\cdot 4=80\\ \\text{m}$ enquanto freia.",
    "A placa deve ficar a pelo menos $80\\ \\text{m}$ do posto: **alternativa C**",
  ],
  // FUVEST 2005 · Q58
  "800003704": [
    "A balança de mola mede só a componente do peso perpendicular à sua base: inclinada, parte do peso 'escorrega' ao longo da rampa e não comprime a mola.",
    "A rampa da figura sobe $30\\ \\text{cm}$ em $40\\ \\text{cm}$ de base, formando um triângulo $3$-$4$-$5$: a hipotenusa vale $50\\ \\text{cm}$ e $\\cos\\theta=\\dfrac{40}{50}=0{,}80$.",
    "A componente do peso perpendicular à balança é $P\\cos\\theta=100\\cdot 0{,}80=80\\ \\text{N}$.",
    "Desnivelada, a balança indica $80\\ \\text{N}$: **alternativa D**",
  ],
  // FUVEST 2005 · Q59
  "800050370": [
    "Analise uma afirmação de cada vez, lembrando que na Lua só muda o $g$, que é menor.",
    "I. No salto, com a mesma velocidade de saída, a altura é $h=\\dfrac{v_0^2}{2g}$: com $g$ menor, o salto sobe mais. Correta.",
    "II. Na flutuação, a fração submersa é $\\dfrac{\\rho_{\\text{bola}}}{\\rho_{\\text{água}}}$, pois peso e empuxo são ambos proporcionais a $g$ e ele cancela: a bola boia igualzinho. Incorreta.",
    "III. Na freada, o atrito máximo é $\\mu mg$ e a desaceleração máxima é $\\mu g$: com $g$ menor, o carro freia mais devagar e precisa de uma distância maior para parar. Correta.",
    "Estão corretas apenas I e III: **alternativa C**",
  ],
  // FUVEST 2005 · Q60
  "800050375": [
    "A janela sente a diferença de pressão entre dentro e fora da cabine, empurrando-a para fora como um pistão.",
    "A diferença é $\\Delta p=1{,}0-0{,}60=0{,}40\\ \\text{atm}=0{,}40\\cdot 10^5=4{,}0\\times10^4\\ \\text{N/m}^2$, usando o dado da figura $1\\ \\text{atm}=10^5\\ \\text{Pa}$.",
    "A área da janela é $A=0{,}5\\cdot 0{,}25=0{,}125\\ \\text{m}^2$, então a força é $F=\\Delta p\\cdot A=4{,}0\\times10^4\\cdot 0{,}125=5\\,000\\ \\text{N}$.",
    "Esse é o peso de uma massa de $m=\\dfrac{5000}{10}=500\\ \\text{kg}$ na superfície da Terra: **alternativa D**",
  ],
  // FUVEST 2005 · Q61
  "800005081": [
    "Adote o sentido horário como positivo e conserve a quantidade de movimento ao longo da canaleta no choque, que acontece na posição 1 (no alto).",
    "Antes do choque: A ($3m$) vai no sentido horário com $V_0$ e B ($m$) vai no sentido anti-horário com $V_0$; o total é $3mV_0-mV_0=2mV_0$.",
    "Depois do choque, B volta no sentido horário mantendo o módulo $V_0$, contribuindo com $+mV_0$; sobra para A $2mV_0-mV_0=mV_0$, ou seja, $v_A=\\dfrac{V_0}{3}$ no sentido horário.",
    "B, três vezes mais rápido que A, vai dar uma volta de vantagem: enquanto B ganha $360^\\circ$ sobre A, A avança $\\dfrac{1}{3}$ do ângulo que B percorre, isto é, meia volta a partir da posição 1.",
    "Meia volta a partir do alto é a posição 5, embaixo: o próximo choque ocorre nas vizinhanças da posição 5: **alternativa B**",
  ],
  // FUVEST 2005 · Q62
  "800005413": [
    "A velocidade da onda é $v=\\dfrac{\\lambda}{T}$: o comprimento de onda se lê na figura do perfil e o período, no gráfico da boia.",
    "Na figura, cada divisão vale $5\\ \\text{m}$ e entre duas cristas vizinhas cabem $4$ divisões: $\\lambda=4\\cdot 5=20\\ \\text{m}$.",
    "No gráfico, a boia completa uma oscilação de $0$ a $10\\ \\text{s}$ (e de novo de $5$ a $15\\ \\text{s}$): o período é $T=10\\ \\text{s}$.",
    "Logo $v=\\dfrac{20}{10}=2{,}0\\ \\text{m/s}$: **alternativa A**",
  ],
  // FUVEST 2005 · Q63
  "800050378": [
    "O truque do aquecedor é mudar a ligação das duas resistências conforme a rede: em $110\\ \\text{V}$ elas ficam em paralelo e em $220\\ \\text{V}$, em série.",
    "Em $110\\ \\text{V}$ (chaves B fechadas), o paralelo de duas resistências $R$ vale $\\dfrac{R}{2}$: $P(110)=\\dfrac{110^2}{R/2}=\\dfrac{24\\,200}{R}$.",
    "Em $220\\ \\text{V}$ (chave A fechada), a série vale $2R$: $P(220)=\\dfrac{220^2}{2R}=\\dfrac{24\\,200}{R}$.",
    "Dobrar a tensão e quadruplicar a resistência equivalente se compensam: $P(220)=P(110)$: **alternativa B**",
  ],
  // FUVEST 2005 · Q66
  "800036539": [
    "No espelho plano, a jovem vê o amigo como se ele estivesse atrás do vidro; equivalentemente, trace a imagem $A'$ da jovem, $1\\ \\text{m}$ atrás do vidro, e a reta de $A'$ até o amigo B: ela precisa cruzar o vidro dentro dos $3\\ \\text{m}$ da vitrine.",
    "Pela grade da figura, A está a $2\\ \\text{m}$ da extremidade esquerda do vidro e B caminha a $2\\ \\text{m}$ de distância do vidro, começando $6\\ \\text{m}$ à esquerda dessa extremidade.",
    "A primeira visão acontece quando a reta $A'B$ passa exatamente pela extremidade esquerda do vidro; por semelhança de triângulos (profundidade de $1\\ \\text{m}$ atrás contra $2\\ \\text{m}$ na frente), B deve estar $2\\cdot 2=4\\ \\text{m}$ à esquerda da extremidade.",
    "B precisa andar de $6\\ \\text{m}$ para $4\\ \\text{m}$ à esquerda da extremidade, ou seja, $2\\ \\text{m}$ a $1\\ \\text{m/s}$: cerca de $2\\ \\text{s}$: **alternativa A**",
  ],
  // FUVEST 2005 · Q67
  "800005604": [
    "Cada placa de chumbo deixa passar metade da intensidade que chega nela — metade do que sobrou, não metade do feixe original.",
    "Depois de $n$ placas, a intensidade é $I=I_0\\left(\\dfrac{1}{2}\\right)^n$: com $1$ placa sobra $0{,}50\\,I_0$ e com $2$ placas, $0{,}25\\,I_0$, ainda acima do limite de $0{,}15\\,I_0$.",
    "Com $3$ placas, $I=\\dfrac{I_0}{8}=0{,}125\\,I_0<0{,}15\\,I_0$, e a exigência de segurança é atendida.",
    "O número mínimo é $3$ placas: **alternativa B**",
  ],
  // FUVEST 2005 · Q68
  "800004010": [
    "Primeiro calcule o calor entregue à água; depois veja quanto gás precisa queimar para fornecer esse calor.",
    "Um litro de água tem massa de $1\\ \\text{kg}=1\\,000\\ \\text{g}$ e aquece $80\\ ^\\circ\\text{C}$: $Q=1\\,000\\cdot 1{,}0\\cdot 80=80\\,000\\ \\text{cal}\\approx 320\\ \\text{kJ}$ (usando $1\\ \\text{cal}\\approx 4\\ \\text{J}$).",
    "Pelo quadro da figura, o calor de combustão do GLP é $40\\,000\\ \\text{kJ/kg}$; a massa queimada nesses $10\\ \\text{min}$ é $m=\\dfrac{320}{40\\,000}=0{,}008\\ \\text{kg}=8\\ \\text{g}$.",
    "Mantida a taxa, em uma hora são $6$ intervalos de $10\\ \\text{min}$: $6\\cdot 8=48\\ \\text{g}$ de gás por hora: **alternativa C**",
  ],
  // FUVEST 2004 · Q57
  "800003634": [
    "Desenhe a cena no instante em que João passa por $P$: o amigo já está à frente, e é essa vantagem que João precisa descontar andando mais rápido.",
    "Nos $4\\ \\text{min}$ de atraso, o amigo, a $60\\ \\text{km/h}$, abriu uma vantagem de $\\Delta s=60\\cdot\\dfrac{4}{60}=4\\ \\text{km}$.",
    "Depois de $P$, João se aproxima a $80-60=20\\ \\text{km/h}$; para fechar os $4\\ \\text{km}$, leva $\\Delta t=\\dfrac{4}{20}=0{,}20\\ \\text{h}=12\\ \\text{min}$: **alternativa C**",
  ],
  // FUVEST 2004 · Q58
  "800004047": [
    "Água e gelo em equilíbrio ficam a $0\\ ^\\circ\\text{C}$: todo o calor que atravessa o isopor gasta-se só derretendo gelo, sem aquecer nada.",
    "No gráfico, a massa de gelo cai de $20\\ \\text{kg}$ para $8\\ \\text{kg}$ em $24\\ \\text{h}$, ou seja, derretem $12\\ \\text{kg}$ nesse tempo.",
    "Derreter essa massa pede $Q=12\\cdot 320=3\\,840\\ \\text{kJ}$, o que dá uma taxa média de $\\dfrac{3\\,840}{24}=160\\ \\text{kJ/h}$: **alternativa D**",
  ],
  // FUVEST 2004 · Q59
  "800004245": [
    "Pense no cilindro como uma panela com válvula: o volume é fixo e a pressão não passa de $P_0$; ao aquecer, o gás que sobra é expulso para a pressão continuar a mesma.",
    "Com $P$ e $V$ constantes, $PV=nRT$ diz que a quantidade de gás é inversamente proporcional à temperatura absoluta: $n\\propto\\dfrac{1}{T}$, e a massa acompanha $n$.",
    "Logo, $\\dfrac{M}{M_0}=\\dfrac{T_0}{T}=\\dfrac{280}{350}=0{,}8$, isto é, restam $0{,}8\\,M_0$: **alternativa B**",
  ],
  // FUVEST 2004 · Q60
  "800050475": [
    "A metade iluminada da Lua é a que está voltada para o Sol: é ela que denuncia de onde a luz vem.",
    "O jovem vê a Lua a leste, rente ao mar, com a metade de cima clara e a de baixo escura, com a divisória horizontal — o Sol está na direção do alto da cabeça dele, do seu zênite, e não para o lado leste ou oeste.",
    "Na vista do polo, com $J$ no ponto mais alto da Terra no esquema, a vertical do jovem aponta para o topo da figura; os raios solares, praticamente paralelos, chegam nessa direção, de cima para baixo em relação ao esquema.",
    "Essa é a direção indicada pela seta A: **alternativa A**",
  ],
  // FUVEST 2004 · Q61
  "800005080": [
    "Na figura os discos vêm um contra o outro: tome como positivo o sentido de A, de modo que as quantidades de movimento iniciais são $+MV_0$ e $-2MV_0$.",
    "Sem forças externas horizontais, a quantidade de movimento total se conserva: $MV_0-2MV_0=-MV_0$. Como B para após o choque, sobra para A $MV_A=-MV_0$, ou seja, A volta com velocidade de módulo $V_0$.",
    "A energia cinética final é só a de A: $E_2=\\dfrac{1}{2}MV_0^2$. Comparando com $E_1=\\dfrac{5}{2}MV_0^2$, vem $\\dfrac{E_2}{E_1}=\\dfrac{1/2}{5/2}=0{,}2$: **alternativa D**",
  ],
  // FUVEST 2004 · Q62
  "800004538": [
    "Subir a ladeira a velocidade constante é, no fundo, erguer o carro contra a gravidade: a figura mostra $10\\ \\text{m}$ de altura em $100\\ \\text{m}$ de rampa, logo $\\operatorname{sen}\\theta=\\dfrac{10}{100}=0{,}10$.",
    "A componente do peso ao longo da rampa é $mg\\operatorname{sen}\\theta$, e a potência útil é essa força vezes a velocidade: $P=1\\,000\\cdot 10\\cdot 0{,}10\\cdot 15=15\\,000\\ \\text{W}$.",
    "Um cavalo-vapor é erguer $75\\ \\text{kg}$ a $1{,}0\\ \\text{m/s}$: $1\\ \\text{cv}=75\\cdot 10\\cdot 1{,}0=750\\ \\text{W}$. Portanto, $\\dfrac{15\\,000}{750}=20\\ \\text{cv}$: **alternativa A**",
  ],
  // FUVEST 2004 · Q64
  "800041302": [
    "Olhe o desenho como três fileiras em paralelo, cada uma com duas pilhas em série ligadas ao aparelho.",
    "Em cada fileira as tensões somam: $V+V=2V$. Ligar as fileiras em paralelo não soma tensão de novo — o aparelho continua recebendo $2V$, só ganha mais caminhos para a corrente.",
    "O amperímetro está no fio principal, em série com o aparelho, e mede a corrente total que atravessa $R$: $i=\\dfrac{2V}{R}$: **alternativa B**",
  ],
  // FUVEST 2004 · Q65
  "800050478": [
    "Pela lei de Lenz, o anel B reage contra a mudança: quando a corrente em A aumenta (de $1\\ \\text{s}$ a $2\\ \\text{s}$ no Gráfico I), o fluxo em B cresce e a corrente induzida circula em sentido oposto ao de A, gerando a repulsão positiva do Gráfico II, que cresce junto com $i$.",
    "No Gráfico III, de $2\\ \\text{s}$ a $3\\ \\text{s}$ a corrente em A diminui simetricamente: o fluxo em B agora cai, a corrente induzida inverte o sentido e passa a circular no mesmo sentido da de A — a força vira atração, ou seja, fica negativa.",
    "Como a taxa de variação $|di/dt|$ é a mesma nos dois trechos, a força atrativa tem módulo proporcional a $i$ e vai diminuindo conforme $i$ cai: o trecho de $2\\ \\text{s}$ a $3\\ \\text{s}$ fica paralelo ao de $1\\ \\text{s}$ a $2\\ \\text{s}$, apenas do lado negativo, com a troca de sinal em $2\\ \\text{s}$.",
    "Esse é o gráfico da letra c: **alternativa C**",
  ],
  // FUVEST 2004 · Q66
  "800005692": [
    "O som demora para chegar: a pessoa ouve agora o que o alto-falante emitiu um pouco antes, quando a frequência ainda era menor.",
    "Com a velocidade do som de aproximadamente $340\\ \\text{m/s}$, o atraso é $\\Delta t=\\dfrac{34}{340}=0{,}10\\ \\text{s}$.",
    "Nesse intervalo a frequência emitida subiu $200\\cdot 0{,}10=20\\ \\text{Hz}$; como agora ela é $1\\,080\\ \\text{Hz}$, o som que chega foi emitido a $1\\,080-20=1\\,060\\ \\text{Hz}$: **alternativa C**",
  ],
  // FUVEST 2004 · Q67
  "800036540": [
    "No espelho plano, a imagem da bola fica simétrica atrás do espelho, com o mesmo tamanho; o tamanho aparente na foto é inversamente proporcional à distância da máquina até essa imagem.",
    "Contando os quadrinhos da figura, de $O$ até a imagem de $P$ há catetos de $4$ e $3$ quadrinhos: a distância é $\\sqrt{4^2+3^2}=5$ quadrinhos.",
    "Para a imagem aparecer com metade do diâmetro, a distância precisa dobrar para $10$ quadrinhos. Isso acontece em $A$ (catetos $8$ e $6$: $\\sqrt{8^2+6^2}=10$) e em $D$ (catetos $6$ e $8$: também $10$); em $B$ e $C$ as distâncias são menores.",
    "Logo, a máquina pode ir somente para $A$ e $D$: **alternativa E**",
  ],
  // FUVEST 2004 · Q68
  "800005603": [
    "Quanto mais material o raio X atravessa, mais ele é absorvido e menor a intensidade $I$ no detector; no cilindro teste, maciço, o Gráfico 1 é um vale simétrico, com mínimo quando o feixe passa pelo centro, onde a espessura é maior.",
    "No Gráfico 2, a intensidade desce normalmente até perto do mínimo, mas volta a subir e atinge o valor máximo bem antes de o objeto terminar de passar: a segunda metade do objeto quase não absorve, pois ali há a região oca.",
    "Como a esteira se move para a esquerda, a metade que passa por último pelo feixe é a do lado direito da figura; a cavidade está, portanto, deslocada para a direita, como no objeto E: **alternativa E**",
  ],
  // FUVEST 2003 · Q53
  "800052462": [
    "Primeiro, a frequência que a sirene emite: $f=\\dfrac{V}{\\lambda}=\\dfrac{330}{0{,}165}=2\\,000\\ \\text{Hz}$.",
    "O atleta corre formando $60^\\circ$ com a propagação; só a componente da velocidade dele ao longo da onda importa para ele 'fugir' das frentes: $U\\cos 60^\\circ=6{,}60\\cdot 0{,}5=3{,}30\\ \\text{m/s}$.",
    "As frentes de onda alcançam o atleta com velocidade relativa $330-3{,}30=326{,}7\\ \\text{m/s}$, e ele as recebe com frequência $f'=\\dfrac{326{,}7}{0{,}165}=1\\,980\\ \\text{Hz}$: **alternativa B**",
  ],
  // FUVEST 2003 · Q55
  "800052464": [
    "As mãos se movem em sentidos opostos e fazem o lápis girar sem sair do lugar: a velocidade da ponta dos dedos é a velocidade tangencial da superfície do lápis.",
    "Essa velocidade vale $v=\\dfrac{L}{\\Delta t}=\\dfrac{0{,}15}{0{,}30}=0{,}50\\ \\text{m/s}$.",
    "Em cada volta, um ponto da superfície percorre a circunferência $2\\pi r=2\\pi\\cdot 0{,}40\\ \\text{cm}\\approx 2{,}5\\ \\text{cm}=0{,}025\\ \\text{m}$; o número de voltas por segundo é $\\dfrac{0{,}50}{0{,}025}\\approx 20$: **alternativa E**",
  ],
  // FUVEST 2003 · Q56
  "800036542": [
    "O caminhão de trás viaja no mesmo sentido e mais rápido: ele se aproxima do carro com velocidade relativa de $50-40=10\\ \\text{km/h}$ — é essa a velocidade de aproximação que a jovem vê no retrovisor.",
    "O caminhão da frente, visto pelo para-brisa, parece se aproximar com a mesma velocidade, $10\\ \\text{km/h}$.",
    "Se ele viesse em sentido contrário, o fechamento seria maior que os $40\\ \\text{km/h}$ do carro; logo, ele vai no mesmo sentido, de $A$ para $B$, mais devagar que o carro: $40-v=10$, ou seja, $v=30\\ \\text{km/h}$ de $A$ para $B$: **alternativa E**",
  ],
  // FUVEST 2003 · Q58
  "800052466": [
    "Entre as placas, o campo elétrico empurraria os elétrons para o lado (contra o sentido do campo, por serem negativos); para a trajetória continuar reta, alguma força precisa cancelar exatamente esse empurrão.",
    "A força magnética sobre uma carga em movimento é perpendicular à velocidade e ao campo magnético; para ela apontar contra a força elétrica, o campo magnético precisa ser perpendicular tanto à trajetória quanto ao campo elétrico.",
    "Com a intensidade adequada, $qvB=qE$, as duas forças se anulam e o feixe segue reto: **alternativa A**",
  ],
  // FUVEST 2003 · Q59
  "800052467": [
    "A potência dissipada num resistor pode ser escrita como $P=\\dfrac{V^2}{R}$: ela depende do quadrado da tensão aplicada.",
    "Na tensão original, a resistência do chuveiro era $R=\\dfrac{220^2}{6\\,050}=8{,}0\\ \\Omega$.",
    "Em $110\\ \\text{V}$, metade da tensão, manter a mesma potência pede um quarto da resistência: $R'=\\dfrac{110^2}{6\\,050}=2{,}0\\ \\Omega$: **alternativa C**",
  ],
  // FUVEST 2003 · Q60
  "800004246": [
    "Desenhe o sino: a tampa está $9{,}0\\ \\text{m}$ acima do nível externo e a água dentro está $2{,}0\\ \\text{m}$ abaixo dele, logo a coluna de ar aprisionada tem $9{,}0+2{,}0=11{,}0\\ \\text{m}$ de altura.",
    "O sino flutua com peso constante, então a diferença entre a pressão interna e a atmosférica não muda ao aquecer — o nível interno continua $2{,}0\\ \\text{m}$ abaixo do externo e a pressão do ar fica praticamente constante.",
    "A pressão constante, o volume acompanha a temperatura absoluta: a coluna de ar cresce para $11{,}0\\cdot\\dfrac{360}{300}=13{,}2\\ \\text{m}$.",
    "A tampa fica, então, $13{,}2-2{,}0=11{,}2\\ \\text{m}$ acima do nível externo: **alternativa D**",
  ],
  // FUVEST 2003 · Q61
  "800052468": [
    "Ao levantar a criança, a mãe realiza o trabalho $T=mgh=m\\cdot 10\\cdot 2{,}0=20m$, que vira energia potencial gravitacional no topo do escorregador.",
    "Ao chegar ao chão a $4\\ \\text{m/s}$, a energia cinética é $\\dfrac{1}{2}m\\cdot 4^2=8m$; a diferença entre o que havia no topo e o que sobrou no fim foi dissipada pelo atrito.",
    "A energia dissipada é $20m-8m=12m$, ou seja, $\\dfrac{12m}{20m}=0{,}6$ do trabalho da mãe: **alternativa C**",
  ],
  // FUVEST 2003 · Q62
  "800004033": [
    "Ao misturar $1{,}0$ litro de água a $60\\ ^\\circ\\text{C}$ com $1{,}0$ litro a $20\\ ^\\circ\\text{C}$, a temperatura final fica no meio do caminho: $T=40\\ ^\\circ\\text{C}$, com $2{,}0$ litros no recipiente B.",
    "Para chegar ao mesmo estado aquecendo direto em B, é preciso elevar $2{,}0$ litros de $20\\ ^\\circ\\text{C}$ a $40\\ ^\\circ\\text{C}$, uma variação de $20\\ ^\\circ\\text{C}$.",
    "O aquecedor levou os mesmos $2{,}0$ litros por uma variação de $40\\ ^\\circ\\text{C}$ (de $20$ a $60\\ ^\\circ\\text{C}$) em $80\\ \\text{s}$; para metade dessa variação, basta metade do tempo: $40\\ \\text{s}$: **alternativa A**",
  ],
  // FUVEST 2003 · Q63
  "800015746": [
    "Na hipermetropia, a imagem de objetos distantes se forma atrás da retina: falta convergência ao olho, e a correção é uma lente convergente, de sinal positivo na receita.",
    "Para perto, a presbiopia tira do cristalino a capacidade de acomodar e aumentar a convergência sozinho; a lente de leitura precisa compensar isso também, sendo convergente e mais forte que a de longe.",
    "Assim, a receita pode ser $+1{,}5$ dioptrias para longe e $+4{,}5$ dioptrias para perto: **alternativa E**",
  ],
  // FUVEST 2002 · Q41
  "800004386": [
    "Pense na esfera A negativa como uma 'mão' que empurra os elétrons livres do conjunto B–C para longe dela: B, mais perto de A, fica com falta de elétrons, e os elétrons empurrados escoam pela ligação de C com a terra.",
    "Enquanto o fio está ligado, o conjunto B–C perde elétrons para a terra e fica com carga total positiva, concentrada sobretudo em B, do lado de A.",
    "Retirado o fio, essa carga positiva fica presa em B–C; afastando A, ela se redistribui entre as duas esferas iguais em contato.",
    "Ao separar B e C, cada uma fica com metade da carga positiva, enquanto A continua negativa: $Q_A<0$, $Q_B>0$ e $Q_C>0$ — **alternativa A**",
  ],
  // FUVEST 2002 · Q42
  "800004670": [
    "Cada volta do disco 'conta' uma energia fixa de $3{,}6\\ \\text{Wh}$; potência é energia dividida pelo tempo, então basta ver em quanto tempo essa energia foi consumida.",
    "Convertendo: $3{,}6\\ \\text{Wh}=3{,}6\\cdot 3600\\ \\text{J}=12\\,960\\ \\text{J}$, consumidos em $40\\ \\text{s}$.",
    "Logo, $P=\\dfrac{\\Delta E}{\\Delta t}=\\dfrac{12\\,960}{40}=324\\ \\text{W}$: **alternativa D**",
  ],
  // FUVEST 2002 · Q43
  "800052082": [
    "A agulha da bússola aponta, com seu polo norte, no sentido do campo magnético resultante em P; vamos somar a contribuição de cada ímã desenhando as setas.",
    "Na horizontal, os dois ímãs laterais têm o polo S voltado para P: o campo de um aponta para a esquerda e o do outro para a direita, com mesma intensidade — eles se cancelam.",
    "Na vertical, o ímã de cima tem o polo N voltado para P, e o campo sai do N, apontando para baixo; o ímã de baixo tem o polo S voltado para P, e o campo entra no S, também apontando para baixo.",
    "Os dois campos verticais se somam para baixo, sem componente horizontal: a agulha fica vertical, com o polo norte apontando para baixo na figura — **alternativa A**",
  ],
  // FUVEST 2002 · Q44
  "800052083": [
    "Redesenhando os fios emaranhados, aparecem três caminhos em paralelo entre M e N: um com duas lâmpadas em série (medido por $A_1$), um com uma lâmpada (medido por $A_2$) e um com duas lâmpadas em paralelo (medido por $A_3$).",
    "As resistências dos três ramos são, respectivamente, $2R$, $R$ e $\\dfrac{R}{2}$; em paralelo, a corrente se divide na razão inversa das resistências, ou seja, proporcional a $\\dfrac{1}{2}:1:2$.",
    "Somando as partes, $\\dfrac{1}{2}+1+2=3{,}5$ partes correspondem aos $14\\ \\text{A}$ totais, logo cada parte vale $\\dfrac{14}{3{,}5}=4{,}0\\ \\text{A}$.",
    "Portanto, $I_1=\\dfrac{1}{2}\\cdot 4{,}0=2{,}0\\ \\text{A}$, $I_2=1\\cdot 4{,}0=4{,}0\\ \\text{A}$ e $I_3=2\\cdot 4{,}0=8{,}0\\ \\text{A}$: **alternativa C**",
  ],
  // FUVEST 2002 · Q45
  "800052084": [
    "Ao entrar e sair da região entre os polos, o anel de alumínio atravessa um campo magnético que muda através dele: o fluxo magnético varia a cada oscilação.",
    "Pela lei de Faraday, essa variação induz correntes no anel (correntes de Foucault), e pela lei de Lenz elas sempre se opõem ao movimento que as produz — é um freio magnético.",
    "A energia mecânica da oscilação vai sendo transformada em calor no anel, mesmo sem atrito com o ar.",
    "Com menos energia a cada vai-e-vem, a amplitude de oscilação diminui com o tempo: **alternativa A**",
  ],
  // FUVEST 2002 · Q46
  "800052085": [
    "Todas essas radiações são ondas eletromagnéticas; o que muda de uma para outra é o comprimento de onda e a frequência, como notas diferentes de um mesmo instrumento.",
    "No vácuo, todas se propagam com a mesma velocidade, a da luz: $c=3{,}0\\times 10^{8}\\ \\text{m/s}$.",
    "Como em qualquer onda $v=\\lambda f$, no vácuo vale $\\lambda f=c$, o mesmo valor para todas elas: **alternativa C**",
  ],
  // FUVEST 2002 · Q47
  "800005174": [
    "A placa de vidro funciona como uma 'janela' que levanta a imagem do desenho: por refração, quem olha de cima vê o papel aparentemente mais perto da superfície do vidro do que ele realmente está.",
    "Se a espessura é $e=5\\ \\text{cm}$ e o índice do vidro é $n>1$, a profundidade aparente é $\\dfrac{e}{n}$, menor que $5\\ \\text{cm}$; o desenho parece elevado de $e-\\dfrac{e}{n}$, que é menos de $5\\ \\text{cm}$.",
    "Como o desenho parece ter subido em direção à câmera, para recuperar a distância original de foco é preciso afastar a câmera dessa mesma elevação aparente.",
    "Logo, deve-se aumentar $D_0$ de menos de $5\\ \\text{cm}$: **alternativa A**",
  ],
  // FUVEST 2002 · Q49
  "800041345": [
    "No gráfico, o período é o tempo de uma oscilação completa: de um pico ao pico seguinte contam-se 4 divisões da grade.",
    "Pela escala, 2 divisões valem $10\\ \\mu\\text{s}$, ou seja, cada divisão vale $5\\ \\mu\\text{s}$; o período é $T=4\\cdot 5\\ \\mu\\text{s}=20\\ \\mu\\text{s}=20\\times 10^{-6}\\ \\text{s}$.",
    "A frequência é o inverso do período: $f=\\dfrac{1}{T}=\\dfrac{1}{20\\times 10^{-6}}=50\\,000\\ \\text{Hz}$.",
    "Comparando com a tabela, $50\\,000\\ \\text{Hz}$ está acima do limite do cachorro ($45\\,000\\ \\text{Hz}$), do ser humano e do sapo, mas dentro da faixa do gato (até $65\\,000\\ \\text{Hz}$) e do morcego (até $120\\,000\\ \\text{Hz}$): gatos e morcegos — **alternativa D**",
  ],
  // FUVEST 2002 · Q50
  "800004458": [
    "Os dois carros fazem a curva no mesmo tempo e descrevem o mesmo ângulo (meia-volta); o que muda é o tamanho do arco percorrido, maior na pista de fora.",
    "O comprimento do arco é proporcional ao raio: $\\Delta s=\\pi R$ para a meia-volta, e a velocidade é $V=\\dfrac{\\Delta s}{\\Delta t}$, com o mesmo $\\Delta t$ para os dois.",
    "Logo, a velocidade também é proporcional ao raio: $\\dfrac{V_A}{V_B}=\\dfrac{R_A}{R_B}$ — **alternativa B**",
  ],
  // FUVEST 2002 · Q51
  "800052120": [
    "Cada pacote sai do avião com a mesma velocidade horizontal dele e, sem resistência do ar, ninguém empurra nem freia o pacote na horizontal: ele acompanha o avião, caindo sempre logo abaixo dele.",
    "Na vertical, o pacote acelera com a gravidade: quanto mais tempo de queda, maior a velocidade e maior a distância percorrida em cada intervalo igual de tempo.",
    "Assim, num mesmo instante, os 4 pacotes ficam alinhados na vertical sob o avião, com espaçamentos cada vez maiores para baixo (o mais antigo, mais embaixo, já caiu mais depressa).",
    "É o desenho da letra b: **alternativa B**",
  ],
  // FUVEST 2002 · Q52
  "800052121": [
    "Com hélio, o empuxo equilibra tudo que está a bordo: balão vazio ($30\\,000\\ \\text{kg}$) + hélio ($20\\,000\\ \\text{kg}$) + carga útil ($75\\,000\\ \\text{kg}$), totalizando o equivalente a $125\\,000\\ \\text{kg}$ sustentados pelo empuxo.",
    "Trocando pelo mesmo volume de hidrogênio, o número de mols é o mesmo, mas cada mol de $H_2$ tem metade da massa do mol de $He$ ($2{,}0\\ \\text{g}$ contra $4{,}0\\ \\text{g}$): o gás passa a pesar $10\\,000\\ \\text{kg}$.",
    "O empuxo não muda, pois o volume deslocado é o mesmo; o que o gás 'economiza', $10\\,000\\ \\text{kg}$, vira carga útil a mais.",
    "Carga útil com hidrogênio: $125\\,000-30\\,000-10\\,000=85\\,000\\ \\text{kg}$: **alternativa D**",
  ],
  // FUVEST 2002 · Q53
  "800015791": [
    "Sem atrito, é a altura da rampa que vira velocidade: descendo, a energia potencial gravitacional se transforma em energia cinética, $mgh=\\dfrac{1}{2}mv^2$.",
    "Como a inclinação é mantida, a altura é proporcional ao comprimento da rampa, $h\\propto L$; logo $v^2\\propto L$, ou seja, a velocidade cresce só com a raiz quadrada do comprimento.",
    "Para dobrar a velocidade, de $6\\ \\text{m/s}$ para $12\\ \\text{m/s}$, é preciso multiplicar $v^2$ por $4$, e portanto multiplicar $L$ por $4$.",
    "O novo comprimento deve ser aproximadamente $4L$: **alternativa E**",
  ],
  // FUVEST 2002 · Q55
  "800052122": [
    "Em solo, as três balanças sustentam o avião inteiro: $M_D+2M_T=90$ toneladas, pois são duas rodas traseiras.",
    "Para o equilíbrio, o centro de gravidade fica entre os eixos, mais perto das rodas traseiras; igualando os torques em torno da linha CG, o peso 'puxa' dos dois lados: $M_D\\cdot 16=2M_T\\cdot 4{,}0$.",
    "Daí $M_T=2M_D$; substituindo na soma, $M_D+2\\cdot 2M_D=90$, ou seja, $5M_D=90$ e $M_D=18$ toneladas.",
    "Então $M_T=36$ toneladas em cada balança traseira: **alternativa C**",
  ],
  // FUVEST 2002 · Q56
  "800052123": [
    "Para ficar sempre sobre o mesmo ponto da Terra, o satélite precisa girar junto com ela: mesmo período de cerca de $24$ horas (condição I) e no mesmo sentido.",
    "Pela terceira lei de Kepler, o período fixa o raio da órbita; logo, todos os geoestacionários ficam aproximadamente à mesma altitude (condição III), independentemente da massa do satélite — a condição II não é necessária.",
    "Além disso, o centro da órbita é o centro da Terra; para acompanhar um ponto fixo da superfície, o plano da órbita tem de conter o círculo do equador (condição IV).",
    "As condições necessárias são I, III e IV: **alternativa C**",
  ],
  // FUVEST 2002 · Q57
  "800004011": [
    "As duas esferas receberam a mesma quantidade de calor; quem tem menos massa esquenta mais, como uma panelinha ferve mais rápido que um panelão com a mesma chama.",
    "A massa de uma esfera maciça é proporcional ao volume, ou seja, ao cubo do raio: $\\dfrac{m_A}{m_B}=\\left(\\dfrac{16}{8}\\right)^3=8$; a esfera B tem $8$ vezes menos massa que a A.",
    "Com o mesmo calor $Q=mc\\Delta T$, a variação de temperatura de B é $8$ vezes a de A: $\\Delta T_B=8\\cdot(100-20)=640\\ ^\\circ\\text{C}$.",
    "Partindo de $20\\ ^\\circ\\text{C}$, a esfera B sai do forno a $20+640=660\\ ^\\circ\\text{C}$: **alternativa E**",
  ],
  // FUVEST 2002 · Q58
  "800021487": [
    "Primeiro, quanto calor a água precisa receber: $200$ litros são $200\\ \\text{kg}$, aquecidos de $10\\ ^\\circ\\text{C}$ a $45\\ ^\\circ\\text{C}$, ou seja, $\\Delta T=35\\ ^\\circ\\text{C}$.",
    "Com $c=1{,}0\\ \\text{cal/g}^\\circ\\text{C}$, $Q=mc\\Delta T=200\\,000\\cdot 1{,}0\\cdot 35=7{,}0\\times 10^{6}\\ \\text{cal}$, que com $1\\ \\text{cal}=4\\ \\text{J}$ vale $2{,}8\\times 10^{7}\\ \\text{J}$.",
    "O resistor ligado ao gerador dissipa $P=\\dfrac{V^2}{R}=\\dfrac{110^2}{11}=1\\,100\\ \\text{W}$; para entregar $2{,}8\\times 10^{7}\\ \\text{J}$, ele precisa de $t=\\dfrac{2{,}8\\times 10^{7}}{1\\,100}\\approx 25\\,000\\ \\text{s}\\approx 7{,}0\\ \\text{h}$.",
    "Como o gerador consome $1{,}0$ litro de gasolina por hora, são cerca de $7$ litros, contra $1{,}0$ litro na combustão direta: aproximadamente $7$ vezes maior — **alternativa E**",
  ],
  // FUVEST 2002 · Q59
  "800004247": [
    "O ar aprisionado sustenta o pistão e ainda 'segura' a pressão atmosférica que empurra de cima: a pressão interna é $p=p_{\\text{atm}}+\\dfrac{mg}{S}$.",
    "O peso do pistão contribui com $\\dfrac{mg}{S}=\\dfrac{10\\cdot 10}{0{,}01}=1{,}0\\times 10^{4}\\ \\text{Pa}$; na primeira região, $p_1=10{,}0\\times 10^{4}+1{,}0\\times 10^{4}=11{,}0\\times 10^{4}\\ \\text{Pa}$, com $H_1=18\\ \\text{cm}$.",
    "Na segunda região, $p_2=8{,}0\\times 10^{4}+1{,}0\\times 10^{4}=9{,}0\\times 10^{4}\\ \\text{Pa}$; com a temperatura constante, vale a lei de Boyle, $p_1H_1=p_2H_2$ (o volume é proporcional à altura).",
    "Logo, $H_2=H_1\\dfrac{p_1}{p_2}=18\\cdot\\dfrac{11}{9}=22\\ \\text{cm}$: **alternativa D**",
  ],
  // FUVEST 2002 · Q60
  "800005627": [
    "A meia-vida é o tempo para a quantidade cair à metade: para o Césio-137, são $30$ anos.",
    "De 1987 a 2002 passaram-se $15$ anos, exatamente metade de uma meia-vida; a amostra decaiu, mas ainda não chegou à metade da quantidade original.",
    "Portanto, a razão $R$ entre a quantidade atual e a original está entre $1$ e $0{,}5$ (vale cerca de $0{,}71$): $1>R>0{,}5$ — **alternativa B**",
  ],
  // FUVEST 2001 · Q41
  "800051742": [
    "Desenhe o raio saindo dos olhos na horizontal, batendo no espelho inclinado, descendo até o espelho horizontal e voltando pelo mesmo caminho.",
    "Para voltar exatamente sobre si mesmo no espelho horizontal, o raio precisa chegar a ele na vertical, perpendicular à sua superfície: só assim a reflexão o devolve pela mesma trajetória.",
    "Então o espelho inclinado tem de transformar um raio horizontal em um raio vertical, ou seja, desviar a luz de $90^\\circ$.",
    "Num espelho plano, esse desvio de $90^\\circ$ acontece quando o espelho está a $45^\\circ$ da direção de chegada — o ângulo de incidência e o de reflexão valem $45^\\circ$ cada um.",
    "Logo, o ângulo entre os dois espelhos é $\\hat{A}=45^\\circ$: **alternativa C**",
  ],
  // FUVEST 2001 · Q42
  "800015708": [
    "Olhe a figura: dentro da lente as letras aparecem direitas e menores que fora dela. Imagem direita e menor de um objeto real é a assinatura da lente divergente, que forma imagem virtual, direita e reduzida.",
    "Numa lente divergente a imagem é sempre direita, qualquer que seja a distância do objeto — ela nunca inverte.",
    "Ao afastar a lente do livro, a distância do objeto $p$ aumenta e a redução aumenta: o aumento linear, em módulo, é $|A|=\\dfrac{|f|}{|f|+p}$, que diminui quando $p$ cresce.",
    "Portanto a imagem continua sempre direita e fica cada vez menor: **alternativa A**",
  ],
  // FUVEST 2001 · Q43
  "800005314": [
    "A peça tem três saliências iguais, como um trevo: a cada volta completa, a haste sobe e desce três vezes, uma para cada saliência que passa sob ela.",
    "A velocidade angular é $\\omega=\\pi\\ \\text{rad/s}$; como uma volta tem $2\\pi$ rad, a peça gira com frequência $f_{\\text{giro}}=\\dfrac{\\omega}{2\\pi}=\\dfrac{\\pi}{2\\pi}=0{,}5\\ \\text{Hz}$, ou seja, meia volta por segundo.",
    "Com três oscilações da haste por volta, a frequência do movimento vertical é $f=3\\cdot 0{,}5=1{,}5\\ \\text{Hz}$.",
    "Logo, a extremidade da haste oscila a $1{,}5\\ \\text{Hz}$: **alternativa B**",
  ],
  // FUVEST 2001 · Q44
  "800051743": [
    "No modelo, o canal auditivo funciona como um tubo fechado numa extremidade: ressoa quando seu comprimento é um quarto do comprimento de onda, $\\lambda=4L$.",
    "Com $L=2{,}5\\ \\text{cm}$, o comprimento de onda de maior sensibilidade é $\\lambda=4\\cdot 2{,}5=10\\ \\text{cm}=0{,}10\\ \\text{m}$.",
    "Pela equação fundamental da onda, $v=\\lambda f$, a frequência é $f=\\dfrac{v}{\\lambda}=\\dfrac{340}{0{,}10}=3400\\ \\text{Hz}$.",
    "Portanto o ouvido seria mais sensível a sons em torno de $3400\\ \\text{Hz}$: **alternativa D**",
  ],
  // FUVEST 2001 · Q45
  "800051746": [
    "Cada balança mede a força normal que o chão exerce sobre um eixo do caminhão: $30000\\ \\text{N}$, $20000\\ \\text{N}$ e $10000\\ \\text{N}$.",
    "Com o caminhão em equilíbrio sobre as três balanças, a soma de todas as normais para cima equilibra o peso total para baixo.",
    "Assim, $P=30000+20000+10000=60000\\ \\text{N}$.",
    "Logo, o peso do caminhão é de $60000\\ \\text{N}$: **alternativa E**",
  ],
  // FUVEST 2001 · Q46
  "800051747": [
    "Desenhe as duas cordas segurando o pacote: cada uma puxa com tensão $T$, inclinada, e só a componente vertical de cada uma ajuda a sustentar o peso.",
    "Se o ângulo entre as cordas é $\\theta$, cada corda faz $\\theta/2$ com a vertical e o equilíbrio vertical dá $2T\\cos(\\theta/2)=P$, ou seja, $T=\\dfrac{P}{2\\cos(\\theta/2)}$.",
    "Quanto maior o ângulo entre as cordas, menor o cosseno e maior a tensão necessária — cordas muito abertas 'desperdiçam' força na horizontal.",
    "Na figura, o maior ângulo é o da situação A, $120^\\circ$, contra $90^\\circ$, $60^\\circ$, $48^\\circ$ e $30^\\circ$ das demais.",
    "Portanto a maior tensão ocorre na situação A: **alternativa A**",
  ],
  // FUVEST 2001 · Q47
  "800004802": [
    "No ponto mais alto a granada está instantaneamente parada, então a quantidade de movimento horizontal inicial da explosão é zero: os fragmentos saem em sentidos opostos com quantidades de movimento iguais em módulo.",
    "O fragmento de $2\\ \\text{kg}$ percorre $300\\ \\text{m}$ em $10\\ \\text{s}$ na horizontal, logo sua velocidade é $v_1=\\dfrac{300}{10}=30\\ \\text{m/s}$.",
    "O outro fragmento tem $5-2=3\\ \\text{kg}$ e, por conservação, $3v_2=2\\cdot 30$, donde $v_2=20\\ \\text{m/s}$ no sentido oposto.",
    "A energia cinética criada na explosão é $E_c=\\dfrac{1}{2}\\cdot 2\\cdot 30^2+\\dfrac{1}{2}\\cdot 3\\cdot 20^2=900+600=1500\\ \\text{J}$.",
    "Logo, cerca de $1500\\ \\text{J}$ da energia liberada viraram energia cinética: **alternativa B**",
  ],
  // FUVEST 2001 · Q48
  "800051749": [
    "Imagine a prancha como uma gangorra apoiada em P: ela só desencosta do chão em A quando o torque da pessoa, à direita de P, empata com o torque do peso da própria prancha.",
    "A prancha tem $8\\ \\text{m}$ e seu centro de massa fica no meio, a $4\\ \\text{m}$ de A; como P está a $5\\ \\text{m}$ de A (figura), o centro de massa está $1\\ \\text{m}$ à esquerda de P.",
    "Chamando de $P_p$ o peso da prancha, a pessoa pesa $P_p/2$; no instante em que a normal em A se anula, os torques em torno de P se equilibram: $\\dfrac{P_p}{2}\\cdot x=P_p\\cdot 1\\ \\text{m}$.",
    "Daí $x=2{,}0\\ \\text{m}$ à direita de P.",
    "Portanto a prancha desencosta quando a pessoa está a cerca de $2{,}0\\ \\text{m}$ de P: **alternativa C**",
  ],
  // FUVEST 2001 · Q49
  "800051751": [
    "Ao pesar no ar, o empuxo 'alivia' o peso: o peso medido é o peso real menos o empuxo, e é essa diferença que aparece no numerador do erro relativo da figura.",
    "O erro relativo é $\\dfrac{E}{P_{\\text{real}}}=\\dfrac{\\rho_{\\text{ar}}Vg}{\\rho Vg}=\\dfrac{\\rho_{\\text{ar}}}{\\rho}$: volume e gravidade cancelam, sobra só a razão entre as densidades.",
    "Exigir erro de no máximo $2\\%$ é exigir $\\dfrac{\\rho_{\\text{ar}}}{\\rho}\\leq 0{,}02$, ou seja, $\\rho\\geq\\dfrac{\\rho_{\\text{ar}}}{0{,}02}=50\\,\\rho_{\\text{ar}}$.",
    "Logo, a densidade mínima é $50$ vezes a densidade do ar: **alternativa D**",
  ],
  // FUVEST 2001 · Q50
  "800051754": [
    "A força gravitacional cai com o quadrado da distância ao centro da Terra: dobrar a distância reduziria a força a um quarto, e aqui a distância cresce só um pouquinho, para $1{,}05$ do raio terrestre.",
    "Comparando a estação com a superfície, $R=\\dfrac{F_e}{F}=\\left(\\dfrac{R_T}{1{,}05\\,R_T}\\right)^2=\\dfrac{1}{1{,}05^2}$.",
    "Calculando, $1{,}05^2=1{,}1025$ e $R=\\dfrac{1}{1{,}1025}\\approx 0{,}91$, aproximadamente $0{,}90$.",
    "Portanto a razão pedida é cerca de $0{,}90$: **alternativa E**",
  ],
  // FUVEST 2001 · Q51
  "800036529": [
    "Ao sair da rampa em A, o motociclista vira um projétil lançado na horizontal com $v=10\\ \\text{m/s}$: na horizontal anda com velocidade constante e na vertical cai em queda livre.",
    "Em um tempo $t$, ele avança $D=10t$ na horizontal e desce $H=\\dfrac{g t^2}{2}=5t^2$ na vertical, com $g=10\\ \\text{m/s}^2$.",
    "Ele reencontra a rampa de $45^\\circ$ quando a descida iguala o avanço, $H=D$: $5t^2=10t$, donde $t=2\\ \\text{s}$ (descartando $t=0$, a saída).",
    "Assim, $D=10\\cdot 2=20\\ \\text{m}$.",
    "Logo, ele atinge novamente a rampa a cerca de $20\\ \\text{m}$ horizontais de A: **alternativa A**",
  ],
  // FUVEST 2001 · Q52
  "800005079": [
    "Colisão elástica entre massas iguais é uma troca de velocidades: quem bate para e quem estava parado sai com a velocidade de quem bateu, como no bilhar.",
    "B chega com $V_0$ e bate em A parado: B para e A sai com $V_0$ em direção à parede.",
    "A bate elasticamente na parede e volta com $V_0$, encontrando B parado: de novo há troca — A para e B sai com $V_0$, afastando-se da parede.",
    "Sem atrito, nada mais muda depois disso: $V_A=0$ e $V_B=V_0$.",
    "Portanto os módulos finais são $V_A=0$ e $V_B=V_0$: **alternativa E**",
  ],
  // FUVEST 2001 · Q53
  "800004013": [
    "No trocador B, o leite quente que sai e o leite frio que entra trocam calor entre si, com a mesma vazão: o que um perde de temperatura, o outro ganha.",
    "O leite pasteurizado entra em B a $80\\ ^\\circ\\text{C}$ e sai do sistema a $20\\ ^\\circ\\text{C}$, perdendo $60\\ ^\\circ\\text{C}$; esse calor aquece o leite frio que entra a $5\\ ^\\circ\\text{C}$.",
    "Logo o leite frio sai de B, onde está o termômetro T, a $5+60=65\\ ^\\circ\\text{C}$ — e a resistência R só completa o aquecimento de $65$ até $80\\ ^\\circ\\text{C}$.",
    "Portanto T indica aproximadamente $65\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // FUVEST 2001 · Q54
  "800004012": [
    "O gráfico mostra a água esquentando em ritmo constante: de $30\\ ^\\circ\\text{C}$ em $1\\ \\text{min}$ a $70\\ ^\\circ\\text{C}$ em $5\\ \\text{min}$, são $40\\ ^\\circ\\text{C}$ em $4\\ \\text{min}$, ou seja, $10\\ ^\\circ\\text{C}$ por minuto.",
    "Com calor específico de $1\\ \\text{cal/g}^\\circ\\text{C}$, aquecer cada grama de $10\\ ^\\circ\\text{C}$ em um minuto significa que o fogão entrega $10\\ \\text{cal}$ por grama a cada minuto.",
    "Para vaporizar, cada grama precisa de $540\\ \\text{cal}$; ao ritmo de $10\\ \\text{cal/min}$ por grama, o tempo é $\\dfrac{540}{10}=54\\ \\text{min}$.",
    "Logo, a partir do começo da ebulição, a água se esgota em cerca de $54$ minutos: **alternativa E**",
  ],
  // FUVEST 2001 · Q55
  "800004248": [
    "O pistão é livre e sem massa, mas tem um limite: o volume pode no máximo dobrar. Ao aquecer até $4T_0$, o gás empurra o pistão até esse limite e depois fica preso em $2V_0$, com a pressão subindo.",
    "Para uma quantidade fixa de gás, $\\dfrac{pV}{T}$ é constante: $\\dfrac{p_0V_0}{T_0}=\\dfrac{p\\cdot 2V_0}{4T_0}$.",
    "Simplificando, $p_0=\\dfrac{p}{2}$, ou seja, $p=2p_0$: a temperatura quadruplicou, mas o volume só dobrou, então a pressão dobra.",
    "Portanto a pressão final é duas vezes a pressão atmosférica: **alternativa C**",
  ],
  // FUVEST 2001 · Q56
  "800003861": [
    "Na situação I, lendo a grade da figura: uma esfera está a $2d$ de P na horizontal e a outra a $d$ de P na vertical, com cargas iguais.",
    "Como o campo cai com o quadrado da distância, a esfera distante contribui com $E_1=\\dfrac{kq}{(2d)^2}=\\dfrac{1}{4}\\dfrac{kq}{d^2}$ na horizontal, e a próxima com $E_2=\\dfrac{kq}{d^2}$ na vertical; a resultante é a hipotenusa desses dois vetores perpendiculares.",
    "Na situação II as distâncias trocam de papel: a que estava a $2d$ passa a $d$ (metade) e a que estava a $d$ passa a $2d$ (dobro), de modo que as componentes horizontal e vertical trocam de valor entre si.",
    "Trocar os catetos não muda a hipotenusa — a intensidade da resultante é a mesma —, mas muda sua inclinação: a direção é diferente.",
    "Logo, direções diferentes e mesma intensidade: **alternativa B**",
  ],
  // FUVEST 2001 · Q58
  "800051769": [
    "O ímã A avança com o polo N na frente em direção ao polo N do ímã B: ao se aproximar, a repulsão entre polos iguais freia A, e sua velocidade diminui.",
    "Sem dissipação, longe de B a energia é só cinética: se A voltar para a esquerda, sai com a mesma velocidade em módulo, $-V$; se conseguir atravessar, sai para a direita de novo com $+V$. O gráfico II, que termina à direita com velocidade negativa e diferente em módulo, é impossível.",
    "O gráfico I mostra A freando até parar e voltando com $-V$: é o caso em que a repulsão vence e ele não atravessa.",
    "O gráfico III mostra A freando, atravessando a região de B — onde, passado o centro, a atração sobre seu polo S o acelera um pouco acima de $V$ — e saindo ao longe de volta a $+V$: também é possível.",
    "Portanto os gráficos possíveis são I e III: **alternativa D**",
  ],
  // FUVEST 2001 · Q59
  "800051771": [
    "O fusível limita a corrente total do circuito a $15\\ \\text{A}$; na rede de $110\\ \\text{V}$, a potência máxima que pode ser ligada de uma vez é $P_{\\text{máx}}=UI=110\\cdot 15=1650\\ \\text{W}$.",
    "A lâmpada de $150\\ \\text{W}$ já consome parte desse orçamento, restando para o ferro $1650-150=1500\\ \\text{W}$.",
    "Logo, o ferro pode ter no máximo cerca de $1500\\ \\text{W}$: **alternativa B**",
  ],
  // FUVEST 2001 · Q60
  "800005552": [
    "Em volta de cada fio, o campo magnético circula: com a regra da mão direita, corrente saindo do papel gera campo anti-horário e corrente entrando gera campo horário, sempre tangente ao círculo em torno do fio.",
    "Os fios de baixo, D' e B', têm correntes saindo e estão simétricos em relação ao centro: suas componentes verticais do campo se cancelam e as horizontais se somam apontando para a esquerda.",
    "O fio de cima, X, tem corrente entrando; no centro, abaixo dele, seu campo também aponta para a esquerda, reforçando a soma.",
    "Resultante horizontal é a direção da reta $AA'$ da figura, e é nela que a agulha da bússola se alinha.",
    "Portanto a direção da agulha é a da reta $AA'$: **alternativa A**",
  ],
  // FUVEST 2000
  "800003705": [
    "Desenhe a situação depois que o objeto entra na jarra B: sai água transbordando, mas entra um objeto mais denso que a água, ou seja, o peso que entra é maior que o peso da água que sai — o lado B fica mais pesado que o lado A.",
    "Sem os fios, o lado B desceria e o lado A subiria, girando a balança. Os fios, presos embaixo de cada prato, só conseguem segurar um lado que tenta subir; um lado que tenta descer apenas afrouxa o fio.",
    "Quem tenta subir é o lado A, logo o fio $f_1$ fica esticado e com tensão, enquanto $f_2$, do lado que desceria, fica frouxo, sem tensão.",
    "Portanto, há tensão apenas no fio $f_1$: **alternativa C**",
  ],
  // FUVEST 2000
  "800003706": [
    "Velocidade constante significa aceleração nula: ao longo da rampa, a força $F$ equilibra exatamente a componente do peso, $F=mg\\,\\text{sen}\\,30^\\circ=\\dfrac{mg}{2}$.",
    "Em $\\Delta t$ o caixote anda $\\Delta s=v\\Delta t$ na direção de $F$, então o trabalho de $F$ é $\\tau_F=F\\cdot\\Delta s=Fv\\Delta t$ — afirmação I correta.",
    "Substituindo $F=\\dfrac{mg}{2}$, esse mesmo trabalho vale $\\tau_F=\\dfrac{mgv\\Delta t}{2}$ — afirmação II também correta.",
    "A altura ganha é $\\Delta h=\\Delta s\\,\\text{sen}\\,30^\\circ=\\dfrac{v\\Delta t}{2}$, logo a energia potencial varia de $\\Delta E_p=mg\\Delta h=\\dfrac{mgv\\Delta t}{2}$ — afirmação III correta, e repare que é o próprio trabalho de $F$ virando altura, pois a energia cinética não muda.",
    "As três afirmações estão corretas: **alternativa E**",
  ],
  // FUVEST 2000
  "800003876": [
    "No gráfico velocidade de crescimento × tempo, a altura final é a área sob a curva: cada pedacinho de área é velocidade vezes tempo, ou seja, um pedacinho de altura.",
    "A planta A cresce devagar, com velocidade baixa (cerca de 1 unidade da grade) por muito tempo; a planta B demora a engrenar, mas depois cresce rápido, com velocidade cerca de 3 vezes maior durante um bom trecho.",
    "Comparando as áreas sob as duas curvas, a de B é claramente maior que a de A — B acumulou mais altura no total.",
    "Cuidado com as pegadinhas: em $t_0$ as velocidades se igualam, não as alturas; e entre $t_1$ e $t_2$ a velocidade é constante, o que significa altura crescendo de forma uniforme, não altura constante.",
    "Logo, B atinge uma altura final maior do que A: **alternativa B**",
  ],
  // FUVEST 2000
  "800004049": [
    "Pense em termos de 'orçamento de calor': com 2 cubos, a água esfriou de $25\\ ^\\circ\\text{C}$ até $1\\ ^\\circ\\text{C}$ e esse calor foi todo gasto para derreter os 2 cubos e aquecer a água derretida até $1\\ ^\\circ\\text{C}$.",
    "Se a água esfriasse até $0\\ ^\\circ\\text{C}$, ela liberaria só um pouquinho mais de calor (proporcional a $25$ graus em vez de $24$, uns $4\\%$ a mais) — nada perto do dobro que 4 cubos exigiriam para derreter por completo.",
    "Então, com 4 cubos, o calor da água não basta para derreter todo o gelo: parte derrete, a temperatura cai até $0\\ ^\\circ\\text{C}$ e para aí, pois enquanto houver gelo e água juntos a temperatura fica travada em $0\\ ^\\circ\\text{C}$.",
    "No equilíbrio haverá gelo e água a $0\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // FUVEST 2000
  "800004249": [
    "Primeiro conte quantos mols há no bujão: $n=\\dfrac{13000\\ \\text{g}}{52\\ \\text{g/mol}}=250\\ \\text{mol}$.",
    "Fora do bujão, esse gás se expande até a pressão atmosférica; trate-o como gás ideal: $PV=nRT$.",
    "Com $P=1\\ \\text{atm}$, $R=0{,}082\\ \\text{atm}\\cdot\\ell/(\\text{mol}\\cdot\\text{K})$ e $T=300\\ \\text{K}$: $V=\\dfrac{nRT}{P}=250\\cdot 0{,}082\\cdot 300=6150\\ \\ell$.",
    "Convertendo, $6150\\ \\ell\\approx 6{,}2\\ \\text{m}^3$ — um balão do tamanho de um quartinho, a partir de um bujãozinho: **alternativa B**",
  ],
  // FUVEST 2000
  "800004385": [
    "A esfera A está ligada à terra por um fio condutor, então ela fica presa ao potencial da terra: $V_A=0$. A afirmação I está correta.",
    "Mas potencial nulo não significa carga nula: a esfera B, com carga $+Q$, atrai elétrons da terra para A (indução), e A fica com carga total negativa, concentrada do lado voltado para B. A afirmação II é falsa.",
    "Com carga negativa em A e positiva em B, as esferas se atraem: a força elétrica total sobre A não é nula, aponta para B. A afirmação III também é falsa.",
    "Está correto apenas o que se afirma em I: **alternativa A**",
  ],
  // FUVEST 2000
  "800005545": [
    "A lâmpada acende por indução: o que gera corrente na bobina não é o campo do ímã em si, e sim a rapidez com que o fluxo magnético através dela varia, $|\\varepsilon|=\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$.",
    "No gráfico $x\\times t$, o movimento do ímã é oscilatório: nos extremos $x=+x_0$ e $x=-x_0$ ele para instantaneamente para inverter o sentido — velocidade nula, fluxo parado, lâmpada apagada, mesmo estando mais perto do carretel.",
    "A velocidade do ímã é máxima ao passar pelo centro da oscilação, próximo de $x=0$ (é onde a curva $x\\times t$ está mais inclinada), e é aí que o fluxo varia mais depressa.",
    "Portanto, a luminosidade depende da velocidade do ímã e é máxima quando seu ponto médio passa próximo a $x=0$: **alternativa E**",
  ],
  // FUVEST 2000
  "800015739": [
    "Desenhe a pista: A é o fundo de um vale (centro de curvatura acima do carrinho) e B é o topo de uma lombada (centro de curvatura abaixo dele).",
    "Em A, a resultante centrípeta aponta para o centro da curva, ou seja, para cima: a normal vence o peso. A afirmação I, que diz resultante para baixo, é falsa.",
    "Descendo até A o carrinho ganha velocidade e subindo até B ele perde; como os raios de curvatura são iguais, $F_{cp}=\\dfrac{mv^2}{R}$ é maior onde a velocidade é maior, em A. A afirmação II é verdadeira.",
    "Em B, quem faz o papel de centrípeta é a diferença $P-N=\\dfrac{mv^2}{R}>0$, logo o peso é maior que a normal. A afirmação III também é verdadeira.",
    "Estão corretas II e III: **alternativa E**",
  ],
  // FUVEST 2000
  "800015789": [
    "O consumo extra de oxigênio é a área do gráfico que fica acima da linha de base da caminhada, $1\\ \\ell/\\text{min}$: é o que ele consumiu a mais por ter corrido.",
    "Do gráfico, o consumo sobe de $1$ para $2\\ \\ell/\\text{min}$ entre os minutos $2$ e $3$, fica em $2$ até o minuto $12$ e volta a $1$ no minuto $13$. A região extra é um trapézio de altura $1\\ \\ell/\\text{min}$, base maior $11\\ \\text{min}$ (de $2$ a $13$) e base menor $9\\ \\text{min}$ (de $3$ a $12$).",
    "Área extra: $\\dfrac{(11+9)}{2}\\cdot 1=10\\ \\ell$ de oxigênio consumidos a mais.",
    "Como cada litro de $\\text{O}_2$ fornece $20\\ \\text{kJ}$, a energia extra foi $10\\cdot 20=200\\ \\text{kJ}$: **alternativa C**",
  ],
  // FUVEST 1999
  "800003612": [
    "Separe o movimento em duas partes: sobre a rampa (sem atrito, a normal não realiza trabalho e vale a conservação da energia) e no voo entre A e C, que é um lançamento oblíquo comum.",
    "No voo, a componente horizontal da velocidade nunca muda: $V_{Ax}=V_{Bx}=V_{Cx}$, e em B, ponto mais alto, a componente vertical some, logo $V_B=V_{Ax}$. Isso torna a afirmação II verdadeira; já a I é falsa, pois ao subir a rampa o corpo perde velocidade e $V_{Ax}<V_0$.",
    "Conservando a energia entre A e B: $\\dfrac{mV_B^2}{2}=\\dfrac{mV_A^2}{2}-mg(h_B-h_A)$ — afirmação III verdadeira.",
    "A IV é falsa: em B o corpo ainda se move na horizontal, então nem toda a energia cinética inicial virou altura, $\\dfrac{mV_0^2}{2}>mgh_B$.",
    "E a V é verdadeira: é só a componente vertical que 'paga' a subida de A até B, $\\dfrac{mV_{Ay}^2}{2}=mg(h_B-h_A)$, enquanto a horizontal segue intacta.",
    "São corretas somente II, III e V: **alternativa E**",
  ],
  // FUVEST 1999
  "800003613": [
    "Desenhe as forças no objeto descendo com velocidade constante (adotando $g=10\\ \\text{m/s}^2$): peso para baixo, empuxo e resistência viscosa para cima, tudo se equilibrando.",
    "Peso: $P=mg=8{,}0\\cdot 10=80\\ \\text{N}$. Empuxo: o objeto desloca $1{,}0\\ \\ell$ de líquido com densidade da água, ou seja, $1{,}0\\ \\text{kg}$, logo $E=1{,}0\\cdot 10=10\\ \\text{N}$.",
    "Para equilibrar, a resistência viscosa vale $F=80-10=70\\ \\text{N}$ — é ela que 'freia' a descida e dissipa energia em calor.",
    "A potência dissipada é $F\\cdot v=70\\cdot 0{,}20=14\\ \\text{W}$, ou seja, $14\\ \\text{J}$ transformados em calor a cada segundo: **alternativa D**",
  ],
  // FUVEST 1999
  "800003707": [
    "Chame de $E$ o empuxo do ar sobre o balão (ele não muda com o lastro, pois o volume do balão é o mesmo) e de $M_B+M$ a massa total inicial.",
    "Ao soltar as cordas, o balão sobe com $a=0{,}2\\ \\text{m/s}^2$ (adotando $g=10\\ \\text{m/s}^2$): $E-(M_B+M)g=(M_B+M)a$, ou seja, sobra uma força para cima de $(M_B+M)\\cdot 0{,}2$.",
    "O lastro de massa $m$ precisa ter peso exatamente igual a essa sobra, para o balão ficar parado sem cordas: $mg=(M_B+M)a$.",
    "Logo $m=(M_B+M)\\dfrac{a}{g}=(M_B+M)\\dfrac{0{,}2}{10}=0{,}02\\,(M_B+M)$: **alternativa D**",
  ],
  // FUVEST 1999
  "800003875": [
    "No gráfico $v\\times t$, a distância percorrida é a área sob a curva. O treino A acelera até $11\\ \\text{m/s}$ em $4\\ \\text{s}$ e mantém; o B chega a $10\\ \\text{m/s}$ já em $3\\ \\text{s}$ e mantém.",
    "Treino A: na aceleração ele cobre $\\dfrac{4\\cdot 11}{2}=22\\ \\text{m}$; faltam $78\\ \\text{m}$ a $11\\ \\text{m/s}$, que levam $\\dfrac{78}{11}\\approx 7{,}1\\ \\text{s}$. Tempo total: $\\approx 11{,}1\\ \\text{s}$.",
    "Treino B: na aceleração cobre $\\dfrac{3\\cdot 10}{2}=15\\ \\text{m}$; faltam $85\\ \\text{m}$ a $10\\ \\text{m/s}$, que levam $8{,}5\\ \\text{s}$. Tempo total: $11{,}5\\ \\text{s}$.",
    "Ou seja, apesar de engrenar mais devagar, o treino A vence pela velocidade final maior: levou cerca de $0{,}4\\ \\text{s}$ a menos que o B: **alternativa B**",
  ],
  // FUVEST 1999
  "800004014": [
    "Cada curva do gráfico entrega a capacidade térmica de um dos corpos: basta ver quanto calor corresponde a uma variação de temperatura conhecida.",
    "Curva I (bloco): ao ceder $5\\ \\text{kJ}$, o bloco esfria de $180$ para $80\\ ^\\circ\\text{C}$, ou seja, $100\\ ^\\circ\\text{C}$. Logo $C_{bloco}=\\dfrac{5000}{100}=50\\ \\text{J/}^\\circ\\text{C}$.",
    "Curva II (líquido): ao receber $9\\ \\text{kJ}$, o líquido aquece de $0$ para $60\\ ^\\circ\\text{C}$. Logo $C_{líq}=\\dfrac{9000}{60}=150\\ \\text{J/}^\\circ\\text{C}$ — o líquido 'pesa' termicamente o triplo do bloco.",
    "No equilíbrio, o calor que o bloco perde é o que o líquido ganha: $50\\,(100-T)=150\\,(T-20)$, donde $100-T=3T-60$ e $T=40\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // FUVEST 1999
  "800004250": [
    "Conte o 'ar' em unidades de pressão vezes volume (processo isotérmico, então $PV$ mede a quantidade de gás): a bomba cheia tem $V=24\\ \\text{cm}^2\\cdot 30\\ \\text{cm}=720\\ \\text{cm}^3=0{,}72\\ \\ell$ a $1\\ \\text{atm}$.",
    "O pneu já tem $2{,}4\\ \\ell$ a $3\\ \\text{atm}$. Somando as quantidades: $1\\cdot 0{,}72+3\\cdot 2{,}4=0{,}72+7{,}2=7{,}92\\ \\text{atm}\\cdot\\ell$.",
    "Ao empurrar o êmbolo até o fim, todo esse gás fica confinado no volume do pneu, $2{,}4\\ \\ell$: $P_{final}=\\dfrac{7{,}92}{2{,}4}=3{,}3\\ \\text{atm}$.",
    "A pressão final do pneu será de aproximadamente $3{,}3\\ \\text{atm}$: **alternativa C**",
  ],
  // FUVEST 1998
  "800003708": [
    "Desenhe o sistema: A e C pendem de um lado de cada polia, e B, no meio, é segurado pelos outros dois lados. Se B desce um tanto, A e C sobem o mesmo tanto, e vice-versa — as acelerações têm o mesmo módulo, com B em sentido oposto ao de A e C.",
    "Por simetria, as duas trações sobre B são iguais, chame-as de $T$. Para o corpo A (descendo com aceleração $a$): $mg-T=ma$. Para B (subindo com a mesma aceleração $a$): $2T-mg=ma$.",
    "Somando as ideias: de A, $T=mg-ma$; substituindo em B, $2(mg-ma)-mg=ma$, ou seja, $mg=3ma$ e $a=\\dfrac{g}{3}$.",
    "O sinal confirma o desenho: A e C descem e B sobe, com aceleração $\\dfrac{g}{3}$ — repare que B é puxado para cima por dois fios, por isso ele é quem sobe.",
    "A aceleração do corpo B será para cima: **alternativa C**",
  ],
  // FUVEST 1998
  "800003780": [
    "A dilatação do líquido aparece como a coluninha que sobe no tubo: $\\Delta V=\\text{área}\\times\\text{altura}=1\\ \\text{mm}^2\\cdot 12\\ \\text{mm}=12\\ \\text{mm}^3=0{,}012\\ \\text{cm}^3$.",
    "Esse aumento ocorreu sobre um volume inicial de $1\\ \\text{cm}^3$ (o bulbo cheio) ao aquecer de $20$ para $50\\ ^\\circ\\text{C}$, ou seja, $\\Delta T=30\\ ^\\circ\\text{C}$.",
    "O coeficiente de dilatação volumétrica é $\\gamma=\\dfrac{\\Delta V}{V_0\\,\\Delta T}=\\dfrac{0{,}012}{1\\cdot 30}=0{,}0004\\ ^\\circ\\text{C}^{-1}$.",
    "Ou seja, $\\gamma=4\\times10^{-4}\\ ^\\circ\\text{C}^{-1}$: **alternativa B**",
  ],
  // FUVEST 1998
  "800003874": [
    "No gráfico $v\\times t$, o deslocamento de cada trem é a área sob sua curva, contando área abaixo do eixo como negativa (marcha à ré).",
    "Trem A: de $0$ a $50\\ \\text{s}$ anda para frente, $\\dfrac{50\\cdot 5}{2}=125\\ \\text{m}$; de $50$ a $100\\ \\text{s}$ volta $125\\ \\text{m}$; de $100$ a $150\\ \\text{s}$ volta outros $125\\ \\text{m}$. Deslocamento total: $125-125-125=-125\\ \\text{m}$.",
    "Trem B faz o caminho espelhado: volta $125\\ \\text{m}$ no primeiro trecho e avança $125+125\\ \\text{m}$ nos dois seguintes. Deslocamento total: $+125\\ \\text{m}$.",
    "Como partiram lado a lado e terminaram um $125\\ \\text{m}$ para trás e o outro $125\\ \\text{m}$ para frente, a distância entre eles é $125+125=250\\ \\text{m}$: **alternativa D**",
  ],
  // FUVEST 1998
  "800004015": [
    "Primeiro meça a 'força' do forno: ele aqueceu $3000\\ \\text{g}$ de água de $40\\ ^\\circ\\text{C}$ em $14\\ \\text{min}=840\\ \\text{s}$, entregando $Q=3000\\cdot 1\\cdot 40=120000\\ \\text{cal}$ nesse tempo.",
    "Ao colocar o corpo frio na água a $50\\ ^\\circ\\text{C}$, a temperatura do conjunto cai; para trazê-la de volta a $50\\ ^\\circ\\text{C}$, o forno precisa repor exatamente o calor que falta ao corpo para ir de $0$ a $50\\ ^\\circ\\text{C}$: $Q'=1000\\cdot 0{,}2\\cdot 50=10000\\ \\text{cal}$ (a água, no fim, volta ao estado inicial).",
    "Como a potência é a mesma, o tempo é proporcional ao calor: $\\Delta t=840\\cdot\\dfrac{10000}{120000}=70\\ \\text{s}$.",
    "Será necessário manter o forno ligado por mais $70\\ \\text{s}$: **alternativa C**",
  ],
  // FUVEST 1998
  "800004456": [
    "As duas rodas rolam sem deslizar com a mesma velocidade do velocípede: a borda de cada roda anda a $v=\\dfrac{2\\pi R}{T}$, onde $T$ é o tempo de uma volta.",
    "Com $v$ igual para as duas, o período é proporcional ao raio: roda menor gira mais rápido e completa a volta em menos tempo, $\\dfrac{T_{trás}}{T_{frente}}=\\dfrac{R_{trás}}{R_{frente}}$.",
    "Logo $T_{trás}=1\\ \\text{s}\\cdot\\dfrac{16\\ \\text{cm}}{24\\ \\text{cm}}=\\dfrac{2}{3}\\ \\text{s}$: **alternativa B**",
  ],
  // FUVEST 1997
  "800003863": [
    "Na figura da prova, $+Q$ e $q_1$ estão nos vértices de cima (esquerda e direita) e $-Q$ e $q_2$ nos de baixo, e a força sobre a carga de prova positiva, no centro, é horizontal, apontando para a direita. Todas as cargas estão à mesma distância do centro, então compare só as cargas.",
    "Trabalhe por diagonais. Na diagonal $+Q$–$q_2$: $+Q$ empurra a carga de prova para baixo e para a direita, e $q_2$ empurra ou puxa ao longo da mesma diagonal; o efeito líquido nessa diagonal é proporcional a $(Q-q_2)$, para baixo e para a direita.",
    "Na outra diagonal, $q_1$–$-Q$: $-Q$ puxa a carga de prova para baixo e para a esquerda, e $q_1$ atua ao longo da mesma diagonal; o efeito líquido é proporcional a $(q_1+Q)$, para baixo e para a esquerda.",
    "Para a resultante ser puramente horizontal para a direita, a componente horizontal da primeira diagonal tem de vencer a da segunda: $(Q-q_2)>(q_1+Q)$, o que simplifica para $q_1+q_2<0$.",
    "Portanto, podemos afirmar que $q_1+q_2<0$: **alternativa D**",
  ],
  // FUVEST 1997
  "800003873": [
    "A inclinação do gráfico $v\\times t$ é a aceleração: de $t=10\\ \\text{s}$ a $t=15\\ \\text{s}$ a velocidade vai de $3$ para $8\\ \\text{m/s}$, logo $a=\\dfrac{8-3}{15-10}=1\\ \\text{m/s}^2$, constante desde a partida do repouso.",
    "Partindo do repouso com $a=1\\ \\text{m/s}^2$, o carro atinge $6\\ \\text{m/s}$ em $\\Delta t=\\dfrac{6}{1}=6\\ \\text{s}$.",
    "Nesse intervalo a velocidade média é a média entre $0$ e $6\\ \\text{m/s}$, ou seja, $3\\ \\text{m/s}$; a distância percorrida é $\\Delta s=3\\cdot 6=18\\ \\text{m}$ (o mesmo que a área do triângulo sob o gráfico).",
    "A distância desde a partida até atingir $6\\ \\text{m/s}$ vale $18{,}0\\ \\text{m}$: **alternativa B**",
  ],
  // FUVEST 1997
  "800004016": [
    "Compare as capacidades térmicas: a água de cada recipiente tem $10\\ \\text{g}$ com calor específico $10c$, logo $C_{água}=100c$; o bloco tem $100\\ \\text{g}$ com calor específico $c$, logo $C_{bloco}=100c$. Elas são iguais — cada grau que o bloco perde aquece a água de um grau.",
    "Chame de $T$ a temperatura final comum dos dois recipientes e de $T_x$ a temperatura do bloco na transferência. No segundo recipiente, o bloco esfria de $T_x$ até $T$ e a água aquece de $0$ até $T$: como as capacidades são iguais, $T_x-T=T$, ou seja, $T_x=2T$.",
    "No primeiro recipiente, o bloco esfriou de $90$ até $T_x$ e a água aqueceu de $0$ até o mesmo $T$: $90-T_x=T$.",
    "Juntando: $90-2T=T$, donde $T=30\\ ^\\circ\\text{C}$ e $T_x=60\\ ^\\circ\\text{C}$.",
    "A temperatura do bloco na transferência deve ser $60\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // FUVEST 1997
  "800004052": [
    "Desenhe o gráfico na cabeça: enquanto a substância está fundindo, ela 'segura' a temperatura de equilíbrio no valor da fusão, por mais quente que o ferro chegue. O patamar horizontal está em $T_e=60\\ ^\\circ\\text{C}$, logo $T_{\\text{fusão}}=60\\ ^\\circ\\text{C}$.",
    "O patamar começa quando o ferro chega a $T=200\\ ^\\circ\\text{C}$: nesse ponto a substância só esquentou de $20$ até $60\\ ^\\circ\\text{C}$, sem ainda fundir. Igualando o calor cedido pelo ferro ao recebido pela substância, $m_f\\cdot 0{,}1\\cdot(200-60)=m_s\\,c_s\\cdot(60-20)$.",
    "Com $\\dfrac{m_f}{m_s}=0{,}8$, fica $0{,}8\\cdot 0{,}1\\cdot 140=40\\,c_s$, ou seja, $c_s=\\dfrac{11{,}2}{40}=0{,}28\\ \\text{cal/(g}\\ ^\\circ\\text{C)}$.",
    "O patamar termina com o ferro a $T=450\\ ^\\circ\\text{C}$: agora a substância esquentou e fundiu por completo. O ferro cede, por grama de substância, $0{,}8\\cdot 0{,}1\\cdot(450-60)=31{,}2\\ \\text{cal/g}$.",
    "Desse total, $0{,}28\\cdot 40=11{,}2\\ \\text{cal/g}$ foram para esquentar o sólido; o restante é a fusão: $L=31{,}2-11{,}2=20\\ \\text{cal/g}$. Portanto, $T_{\\text{fusão}}=60\\ ^\\circ\\text{C}$, $c_s=0{,}28\\ \\text{cal/(g}\\ ^\\circ\\text{C)}$ e $L=20\\ \\text{cal/g}$: **alternativa D**",
  ],
  // FUVEST 1997
  "800004506": [
    "Separe os dois referenciais, que é o coração da questão: dentro do elevador, o atleta só levanta a massa de $2{,}0\\ \\text{m}$ em relação ao piso; para a Terra, a massa sobe os $27{,}0\\ \\text{m}$ do elevador mais esses $2{,}0\\ \\text{m}$.",
    "O esforço do atleta é sustentar o peso $mg=100\\cdot 10=1.000\\ \\text{N}$ ao longo dos $2{,}0\\ \\text{m}$ que ele levanta a massa em relação ao elevador: $W=1.000\\cdot 2{,}0=2.000\\ \\text{J}$.",
    "Já a energia potencial gravitacional é medida em relação à Terra, e a altura total ganha é $27{,}0+2{,}0=29{,}0\\ \\text{m}$: $\\Delta U=mg\\Delta h=100\\cdot 10\\cdot 29{,}0=29.000\\ \\text{J}$.",
    "A diferença não vem dos músculos do atleta: quem fornece essa parte é o motor do elevador, que empurra o piso (e o atleta com a massa) para cima. Logo, $W=2.000\\ \\text{J}$ e $\\Delta U=29.000\\ \\text{J}$: **alternativa B**",
  ],
  // FUVEST 1997 · Q20
  "800054523": [
    "Numa perseguição no mesmo sentido, o que importa é a velocidade com que a distância entre os carros diminui: a velocidade relativa.",
    "Convertendo para $\\text{m/s}$ (dividir por $3{,}6$): $72\\ \\text{km/h}=20\\ \\text{m/s}$ e $54\\ \\text{km/h}=15\\ \\text{m/s}$, logo o primeiro se aproxima a $20-15=5\\ \\text{m/s}$.",
    "Para fechar os $200\\ \\text{m}$ de distância inicial a $5\\ \\text{m/s}$: $t=\\dfrac{200}{5}=40\\ \\text{s}$.",
    "Portanto, o primeiro fica ao lado do segundo em $t=40\\ \\text{s}$: **alternativa D**",
  ],
  // FUVEST 1996
  "800003711": [
    "Desenhe o corpo no plano de $30^\\circ$ (ângulo dado na figura): ao longo do plano, quem puxa o corpo para baixo é a componente do peso $mg\\,\\text{sen}\\,30^\\circ$, e quem segura é a tração do fio, igual à força da mola.",
    "Em equilíbrio, $F_{\\text{mola}}=mg\\,\\text{sen}\\,30^\\circ$. Adotando $g=10\\ \\text{m/s}^2$: $F_{\\text{mola}}=3\\cdot 10\\cdot 0{,}5=15\\ \\text{N}$.",
    "A mola esticou de $L_0=1{,}2\\ \\text{m}$ para $L=1{,}5\\ \\text{m}$, ou seja, $\\Delta L=0{,}3\\ \\text{m}$. Pela lei de Hooke, $k=\\dfrac{F}{\\Delta L}=\\dfrac{15}{0{,}3}=50\\ \\text{N/m}$.",
    "Portanto, a constante elástica vale $50\\ \\text{N/m}$: **alternativa C**",
  ],
  // FUVEST 1996
  "800003872": [
    "No gráfico $v\\times t$, a área sob a curva é a distância percorrida. Os veículos voltam a ficar lado a lado quando as áreas acumuladas de A e de B se igualarem.",
    "Até $400\\ \\text{s}$, A anda $30\\cdot 300+\\dfrac{30+20}{2}\\cdot 100=11.500\\ \\text{m}$, enquanto B anda $10\\cdot 300+\\dfrac{10+20}{2}\\cdot 100=4.500\\ \\text{m}$: A está $7.000\\ \\text{m}$ na frente.",
    "De $400$ a $500\\ \\text{s}$ os papéis se invertem: B ganha $1.000\\ \\text{m}$ sobre A, restando $6.000\\ \\text{m}$ de vantagem para A.",
    "De $500\\ \\text{s}$ em diante, B vai a $30\\ \\text{m/s}$ e A a $10\\ \\text{m/s}$: B desconta $20\\ \\text{m}$ por segundo, e $\\dfrac{6.000}{20}=300\\ \\text{s}$ depois, isto é, em $t=800\\ \\text{s}$, as distâncias se igualam pela primeira vez.",
    "Portanto, eles ficam novamente lado a lado em $800\\ \\text{s}$: **alternativa D**",
  ],
  // FUVEST 1996
  "800004017": [
    "Pense no corpo como uma máquina ligada o dia inteiro: a energia consumida num dia é a potência multiplicada pelo tempo.",
    "Um dia tem $24\\cdot 3.600=86.400\\ \\text{s}$, logo $E=120\\cdot 86.400\\approx 1{,}04\\times 10^7\\ \\text{J}$ por dia.",
    "Cada 'caloria alimentar' vale cerca de $4\\times 10^3\\ \\text{J}$, então o número necessário é $\\dfrac{1{,}04\\times 10^7}{4\\times 10^3}\\approx 2{,}6\\times 10^3$.",
    "Portanto, devemos ingerir cerca de $2{,}6\\times 10^3$ calorias alimentares por dia: **alternativa C**",
  ],
  // FUVEST 1996
  "800004024": [
    "Compare as duas 'contas' de energia: fundir o gelo custa o mesmo que esquentar a mesma massa de água de $80\\ ^\\circ\\text{C}$, pois fundir $1\\ \\text{g}$ exige $80$ vezes a energia de elevar $1\\ \\text{g}$ de água de $1\\ ^\\circ\\text{C}$.",
    "O aquecedor entrega calor a taxa constante, então em metade do tempo ele entrega metade da energia da fusão.",
    "Metade da energia de fusão, aplicada agora só para esquentar a água já líquida, eleva sua temperatura de metade de $80\\ ^\\circ\\text{C}$, isto é, $40\\ ^\\circ\\text{C}$.",
    "Como a água parte de $0\\ ^\\circ\\text{C}$, ela chega a $40\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // FUVEST 1996
  "800004041": [
    "Olhe o trecho inicial do gráfico: até $t=50\\ \\text{s}$ a temperatura da liga fica constante em $307\\ ^\\circ\\text{C}$, mesmo recebendo calor do aquecedor.",
    "Temperatura constante significa que a liga não está acumulando energia: tudo o que entra do aquecedor sai para o ambiente, no mesmo ritmo.",
    "Nesse trecho a potência recebida é $P_0=30\\ \\text{W}$, ou seja, entram $30\\ \\text{J}$ a cada segundo — e são esses $30\\ \\text{J}$ que a liga perde por segundo, taxa que o enunciado diz ser constante durante todo o processo.",
    "Portanto, a liga perde $30\\ \\text{J}$ a cada segundo: **alternativa D**",
  ],
  // FUVEST 1996
  "800004252": [
    "Depois de fechado, o ar do freezer está preso num volume fixo: é uma transformação a volume constante, em que pressão e temperatura absoluta variam na mesma proporção.",
    "O ar entrou à temperatura ambiente, $27\\ ^\\circ\\text{C}=300\\ \\text{K}$, com pressão igual à atmosférica; ao esfriar até $-18\\ ^\\circ\\text{C}=255\\ \\text{K}$, a pressão cai na razão $\\dfrac{255}{300}=0{,}85$.",
    "Ou seja, a pressão interna fica em torno de $85\\%$ da pressão atmosférica — é por isso que a porta do freezer 'gruda' um pouco ao fechar.",
    "Portanto, a pressão será cerca de $85\\%$ da atmosférica: **alternativa D**",
  ],
  // FUVEST 1996
  "800004455": [
    "A fita sai do carretel A com velocidade linear constante $v=4{,}80\\ \\text{cm/s}$; o que muda é o raio do rolo, que encolhe conforme a fita se desenrola. Quanto menor o rolo, mais voltas por segundo para manter a mesma velocidade da fita.",
    "A frequência de rotação é $f=\\dfrac{v}{\\pi D}$, usando o diâmetro $D$ do rolo e $\\pi\\approx 3$. No início, com o rolo cheio, $D=5{,}0\\ \\text{cm}$: $f=\\dfrac{4{,}80}{3\\cdot 5{,}0}=0{,}32\\ \\text{rps}$.",
    "No fim, resta só o núcleo, $D=2{,}0\\ \\text{cm}$: $f=\\dfrac{4{,}80}{3\\cdot 2{,}0}=0{,}80\\ \\text{rps}$.",
    "Portanto, a rotação do carretel A varia de $0{,}32$ a $0{,}80\\ \\text{rps}$: **alternativa A**",
  ],
  // FUVEST 1996
  "800015800": [
    "Faça o balanço de energia da descida: o corpo perde energia potencial $mgh$ (sendo $h$ o desnível entre A e B), parte vira energia cinética e parte é 'gasta' vencendo o atrito ao longo da distância $d$.",
    "Em B a velocidade é $v=\\sqrt{gh}$, logo a energia cinética final é $\\dfrac{1}{2}mv^2=\\dfrac{1}{2}mgh$ — só metade do $mgh$ inicial.",
    "A outra metade foi dissipada pelo trabalho da força de atrito, suposta constante: $F_{\\text{at}}\\,d=mgh-\\dfrac{1}{2}mgh=\\dfrac{mgh}{2}$.",
    "Isolando, $F_{\\text{at}}=\\dfrac{mgh}{2d}$: **alternativa D**",
  ],
  // FUVEST 1995
  "800003871": [
    "As gotas saem em intervalos de tempo iguais, digamos $\\tau$: no instante da figura, a gota mais nova acabou de se soltar, a seguinte já caiu durante $\\tau$ e a outra durante $2\\tau$.",
    "Em queda livre a partir do repouso, a distância caída cresce com o quadrado do tempo: $h=\\dfrac{1}{2}gt^2$. Dobrar o tempo quadruplica a distância.",
    "Na figura, $B$ é a distância da torneira até a gota que caiu por um intervalo, e $A$ até a que caiu por dois intervalos: $\\dfrac{A}{B}=\\dfrac{(2\\tau)^2}{\\tau^2}=4$.",
    "Portanto, a razão entre as distâncias vale $4$: **alternativa C**",
  ],
  // FUVEST 1995
  "800003992": [
    "Quem empurra o sistema é o atrito estático entre as rodas da locomotiva e os trilhos — repare que só o peso da locomotiva 'aperta' essas rodas, pois o vagão não traciona.",
    "A força máxima de atrito, sem patinar, é $F_{\\text{máx}}=\\mu Mg$, e ela precisa acelerar o conjunto inteiro, de massa $M+\\dfrac{2M}{3}=\\dfrac{5M}{3}$.",
    "Pela segunda lei de Newton, $a_{\\text{máx}}=\\dfrac{\\mu Mg}{5M/3}=\\dfrac{3\\mu g}{5}$.",
    "Portanto, a máxima aceleração do sistema é $\\dfrac{3\\mu g}{5}$: **alternativa A**",
  ],
  // FUVEST 1995
  "800004253": [
    "O êmbolo desliza livremente, então a pressão do gás fica constante (pressão atmosférica mais o peso do êmbolo): é uma expansão a pressão constante, e o volume cresce na mesma proporção da temperatura absoluta.",
    "Como o cilindro tem seção constante, a altura $h$ acompanha o volume: $\\dfrac{h_2}{h_1}=\\dfrac{T_2}{T_1}$, com as temperaturas em kelvin.",
    "De $30\\ ^\\circ\\text{C}=303\\ \\text{K}$ para $60\\ ^\\circ\\text{C}=333\\ \\text{K}$: $\\dfrac{333}{303}\\approx 1{,}10$, ou seja, $h$ cresce cerca de $10\\%$ (de $20\\ \\text{cm}$ para uns $22\\ \\text{cm}$).",
    "Portanto, $h$ varia de aproximadamente $10\\%$: **alternativa B**",
  ],
  // FUVEST 1995
  "800004572": [
    "Imagine o Sol não como um ponto, mas como um disco: cada ponto do disco projeta a sombra da esfera numa posição ligeiramente deslocada, e a sombra total é a superposição de todas elas.",
    "Perto do chão, esses deslocamentos são minúsculos e a sombra fica bem definida; afastando a esfera, a região de penumbra — onde só parte do Sol é encoberta — cresce e 'borra' as bordas.",
    "É o efeito de uma fonte extensa de luz, e não de difração, cores ou refração do ar, que seriam desprezíveis nessa escala.",
    "Portanto, a causa é o Sol ser uma fonte extensa de luz: **alternativa A**",
  ],
  // FUVEST 1995
  "800005737": [
    "Os dois trechos longos do circuito são percorridos pela mesma corrente $I$, mas em sentidos opostos: a corrente vai por um fio e volta pelo outro.",
    "Fios paralelos com correntes em sentidos opostos se repelem magneticamente (correntes no mesmo sentido se atrairiam).",
    "A força entre fios é proporcional ao produto das correntes, $F\\propto I_1 I_2$; como $I_1=I_2=I$, resulta $F\\propto I^2$.",
    "Portanto, a força é repulsiva e proporcional a $I^2$: **alternativa E**",
  ],
  // FUVEST 1994
  "800003636": [
    "Nos três gráficos, o corpo parte da origem e termina na mesma posição $a/2$ no mesmo instante $b$: o deslocamento total e o tempo total são idênticos nas três situações.",
    "A velocidade média é $v_m=\\dfrac{\\Delta x}{\\Delta t}=\\dfrac{a/2}{b}$, a mesma nos três casos — o que muda é apenas o instante do pico ($b/3$, $b/2$ ou $2b/3$).",
    "Como o pico acontece em tempos diferentes, as inclinações dos trechos — velocidades inicial, máxima e final — são diferentes em cada gráfico.",
    "Portanto, o que é igual nas três situações são as velocidades médias: **alternativa A**",
  ],
  // FUVEST 1994
  "800003924": [
    "Sob ação exclusiva da gravidade, todo corpo tem a mesma aceleração $g$, qualquer que seja a massa: no gráfico $v\\times t$, isso significa que as curvas de A e de B devem ter a mesma inclinação, e descendo (velocidade diminuindo na subida, no referencial adotado).",
    "De $0$ a $T_1$ as duas velocidades são constantes (aceleração nula), e nos intervalos seguintes as inclinações de A e B são diferentes — em alguns até com sinais opostos.",
    "Só de $T_1$ a $T_2$ as duas retas descem paralelas, com a mesma inclinação negativa: mesma aceleração para os dois corpos, apesar de B ter massa $3M$ e A massa $M$.",
    "Portanto, o intervalo em que ambos estão só sob a gravidade é de $T_1$ a $T_2$: **alternativa B**",
  ],
  // FUVEST 1994
  "800004256": [
    "A bola é impermeável: a quantidade de ar dentro dela não muda, nem o seu peso. O que muda é o volume, que cresce conforme o ar de fora é retirado e a bola recupera a forma esférica.",
    "À temperatura constante, vale a lei de Boyle: $PV=\\text{constante}$. Se o volume do ar interno aumenta, a pressão interna diminui.",
    "Com a mesma massa ocupando volume maior, a densidade do ar dentro da bola também diminui — e não aumenta.",
    "Portanto, a pressão do ar dentro da bola diminuiu: **alternativa A**",
  ],
  // FUVEST 1994
  "800004800": [
    "A mola empurra os dois corpos com forças iguais e opostas, e não há forças externas horizontais: a quantidade de movimento total, inicialmente nula, continua nula.",
    "Logo, $Mv_A=3Mv_B$, ou seja, o corpo leve sai três vezes mais rápido: $v_A=3v_B$.",
    "Comparando as energias cinéticas: $T_A=\\dfrac{1}{2}M(3v_B)^2=\\dfrac{9}{2}Mv_B^2$ e $T_B=\\dfrac{1}{2}(3M)v_B^2=\\dfrac{3}{2}Mv_B^2$.",
    "Dividindo, $\\dfrac{T_A}{T_B}=3$, isto é, $T_A=3T_B$: **alternativa D**",
  ],
  // FUVEST 1993
  "800003844": [
    "A luz violeta arranca elétrons da placa M (efeito fotoelétrico): as 'partículas elementares' retiradas são elétrons, e a placa, perdendo carga negativa, fica eletrizada positivamente.",
    "A esferinha P, neutra, é atraída pela placa positiva — é a situação (3), em que P encosta em M.",
    "Ao tocar a placa, P cede elétrons para M e fica também positiva; com cargas de mesmo sinal, passa a ser repelida, como mostra a situação (4).",
    "Portanto, na situação (4), M e P estão eletrizadas positivamente: **alternativa A**",
  ],
  // FUVEST 1993
  "800004257": [
    "Numa transformação isotérmica de um gás perfeito, a temperatura não muda e o produto $PV$ fica constante (lei de Boyle): basta multiplicar cada par e procurar produtos iguais.",
    "Na primeira opção, $4\\cdot 2=8$ e $8\\cdot 1=8$: produtos iguais. Nas demais, $3\\cdot 9\\ne 4\\cdot 16$, $2\\cdot 2\\ne 6\\cdot 6$, $3\\cdot 1\\ne 6\\cdot 2$ e $1\\cdot 2\\ne 2\\cdot 8$.",
    "Portanto, o par que representa a isoterma é $P=4$, $V=2$ e $P=8$, $V=1$: **alternativa A**",
  ],
  // FUVEST 1993
  "800004573": [
    "Mesmo um vidro transparente não deixa passar toda a luz: uma parte da radiação solar é refletida nas superfícies do vidro (e outra pequena parte é absorvida).",
    "Ao abrir a janela, essa reflexão deixa de acontecer no caminho da luz que entra, e uma fração maior da radiação solar penetra na sala.",
    "Não se trata de difração nem de concentração dos raios pelo vidro plano, que não funciona como lente.",
    "Portanto, a intensidade aumenta, porque parte da luz solar não mais se reflete na janela: **alternativa E**",
  ],
  // FUVEST 1993
  "800015799": [
    "Desenhe a cena: o corpo desce de A (altura $h$) até B sem atrito, ganhando velocidade, e depois o atrito vai 'gastando' essa energia ao longo dos $5\\ \\text{m}$ até parar em C.",
    "Como ele parte do repouso em A e para em C, toda a energia potencial inicial vira trabalho do atrito: $mgh=F\\cdot 5$.",
    "Com $g=10\\ \\text{m/s}^2$: $F=\\dfrac{mgh}{5}=\\dfrac{m\\cdot 10\\cdot h}{5}=2mh$, em newtons com $m$ em kg e $h$ em m.",
    "Portanto, a força de atrito vale $2mh$: **alternativa C**",
  ],
  // FUVEST 1992
  "800003637": [
    "Pense no elevador como um relógio de andares: se ele leva $36\\ \\text{s}$ para subir 20 andares com velocidade constante, cada andar 'custa' $\\dfrac{36}{20}=1{,}8\\ \\text{s}$.",
    "A pessoa chama no andar X e desce até o térreo: o elevador faz o trajeto duas vezes, subindo X andares e descendo X andares, num total de $2X$ andares em $39{,}6\\ \\text{s}$.",
    "Logo $2X\\cdot 1{,}8=39{,}6$, ou seja, $X=\\dfrac{39{,}6}{3{,}6}=11$.",
    "O andar da chamada é o 11º: **alternativa B**",
  ],
  // FUVEST 1992
  "800003638": [
    "Acompanhe o som pelo desenho do triângulo: ele sai de A, reflete em B, depois em C e volta a A, percorrendo os três lados: $3\\cdot 340=1020\\ \\text{m}$.",
    "Com a velocidade do som de $340\\ \\text{m/s}$ (dada na figura), esse passeio dura $\\Delta t=\\dfrac{1020}{340}=3\\ \\text{s}$.",
    "É exatamente o tempo que o corredor tem para chegar a A correndo a $10\\ \\text{m/s}$: $AX=10\\cdot 3=30\\ \\text{m}$.",
    "Portanto, a distância AX é de $30\\ \\text{m}$: **alternativa C**",
  ],
  // FUVEST 1992
  "800003763": [
    "Ao esfriar, o fio encolhe: a variação de comprimento é proporcional ao comprimento inicial, ao coeficiente de dilatação e à variação de temperatura, $\\Delta L=L_0\\,\\alpha\\,\\Delta\\theta$.",
    "A temperatura caiu de $35\\ ^\\circ\\text{C}$ para $10\\ ^\\circ\\text{C}$, ou seja, $\\Delta\\theta=-25\\ ^\\circ\\text{C}$ (o sinal negativo já avisa que é contração).",
    "Então $\\Delta L=2000\\cdot 2\\times10^{-5}\\cdot(-25)=-1{,}0\\ \\text{m}$: o fio mede $1{,}0\\ \\text{m}$ a menos.",
    "A nova medição indica $1999\\ \\text{m}$, isto é, $1{,}0\\ \\text{m}$ a menos: **alternativa A**",
  ],
  // FUVEST 1992
  "800003826": [
    "A regra do contato entre esferas idênticas é simples: somam-se as cargas e divide-se meio a meio. Começamos com A $=+Q$, B $=-Q$ e C neutra.",
    "1ª operação, C toca B: $(0-Q)/2=-Q/2$ para cada uma. Ficamos com A $=+Q$, B $=-Q/2$, C $=-Q/2$.",
    "2ª operação, C toca A: $(+Q-Q/2)/2=+Q/4$ para cada uma. Ficamos com A $=+Q/4$, B $=-Q/2$, C $=+Q/4$.",
    "3ª operação, A toca B: $(+Q/4-Q/2)/2=-Q/8$ para cada uma.",
    "A carga final da esfera A é $-\\dfrac{Q}{8}$: **alternativa E**",
  ],
  // FUVEST 1992
  "800003993": [
    "Leia a figura: o bloco de $10\\ \\text{kg}$ é puxado para a esquerda pelo peso do corpo de $4\\ \\text{kg}$ e para a direita pelo peso do corpo de $6\\ \\text{kg}$ (polias ideais só mudam a direção da tração).",
    "Adotando $g=10\\ \\text{m/s}^2$, as puxadas valem $4\\cdot 10=40\\ \\text{N}$ para a esquerda e $6\\cdot 10=60\\ \\text{N}$ para a direita: sobra uma tendência de $20\\ \\text{N}$ para a direita.",
    "Como o sistema está em repouso, o atrito precisa cancelar exatamente essa sobra, agindo para a esquerda com $60-40=20\\ \\text{N}$.",
    "O valor da força de atrito é $20\\ \\text{N}$: **alternativa A**",
  ],
  // FUVEST 1992
  "800004018": [
    "Primeiro, quanta energia a água entrega ao esfriar $1\\ ^\\circ\\text{C}$: $Q=mc\\Delta\\theta=1000\\cdot 1{,}0\\cdot 1=1000\\ \\text{cal}$.",
    "Essa mesma energia aquece o bloco de $2{,}0\\ \\text{kg}=2000\\ \\text{g}$ em $10\\ ^\\circ\\text{C}$: $Q=m_{\\text{bloco}}\\,c_{\\text{bloco}}\\,\\Delta\\theta$.",
    "Isolando o calor específico: $c_{\\text{bloco}}=\\dfrac{1000}{2000\\cdot 10}=0{,}05\\ \\text{cal/(g}\\cdot^\\circ\\text{C)}$. Repare que ele esquenta muito com pouca energia: calor específico pequeno.",
    "O calor específico do bloco é $0{,}05\\ \\text{cal/(g}\\cdot^\\circ\\text{C)}$: **alternativa D**",
  ],
  // FUVEST 1992
  "800004377": [
    "Numa esfera condutora, a carga fica na superfície e o potencial é o mesmo em todo o interior: $V=\\dfrac{kQ}{R}$, como se a carga estivesse no centro.",
    "Queremos $V=0{,}90\\ \\text{V}$ com $R=1{,}6\\ \\text{cm}=1{,}6\\times10^{-2}\\ \\text{m}$: $Q=\\dfrac{VR}{k}=\\dfrac{0{,}90\\cdot 1{,}6\\times10^{-2}}{9\\times10^{9}}=1{,}6\\times10^{-12}\\ \\text{C}$ (positiva, pois retiramos elétrons).",
    "Cada elétron retirado deixa $1{,}6\\times10^{-19}\\ \\text{C}$ de carga positiva, então $n=\\dfrac{1{,}6\\times10^{-12}}{1{,}6\\times10^{-19}}=10^{7}$ elétrons. A massa da esfera é só um distrator.",
    "Devem ser retirados $n=10^{7}$ elétrons: **alternativa D**",
  ],
  // FUVEST 1992
  "800004454": [
    "Desenhe o disco de frente: a marca A parte do ponto B (extremidade esquerda) e, quando a esfera chega à periferia, a marca está em C (extremidade direita) — ou seja, o disco deu meia volta mais voltas inteiras.",
    "Esse giro todo leva $6\\ \\text{s}$, o tempo da esfera: $6=\\left(n+\\dfrac{1}{2}\\right)T$, com $n$ voltas inteiras.",
    "O enunciado diz que $6\\ \\text{s}$ é mais que um período e menos que dois: $T<6<2T$, isto é, $3\\ \\text{s}<T<6\\ \\text{s}$. Testando $n=1$: $T=\\dfrac{6}{1{,}5}=4\\ \\text{s}$, que está no intervalo ($n=0$ daria $12\\ \\text{s}$ e $n=2$ daria $2{,}4\\ \\text{s}$, ambos fora).",
    "O período de rotação do disco é de $4\\ \\text{s}$: **alternativa C**",
  ],
  // FUVEST 1992
  "800015782": [
    "Lado a lado e com a mesma velocidade, pai e filho sobem a mesma altura no mesmo tempo — o que muda é só a massa: $70\\ \\text{kg}$ contra $50\\ \\text{kg}$.",
    "O trabalho contra a gravidade é $W=mgh$ e a energia cinética é $E_c=\\dfrac{1}{2}mv^2$: com $h$ e $v$ iguais, ambos são maiores para quem tem mais massa, o pai. Logo o filho fez menos trabalho e tinha menos energia cinética.",
    "A potência é $P=\\dfrac{W}{t}$: mesmo tempo de subida e trabalho menor para o filho significam potência mecânica menor.",
    "Em relação ao pai, o filho desenvolveu potência mecânica menor: **alternativa E**",
  ],
  // FUVEST 1991
  "800004019": [
    "Primeiro, a energia guardada no bujão: cada quilo de gás libera $6000\\ \\text{kcal}$, então $13\\ \\text{kg}$ liberam $13\\cdot 6000=78000\\ \\text{kcal}$.",
    "Agora o 'preço' de aquecer um litro de água (cerca de $1\\ \\text{kg}$) de $20\\ ^\\circ\\text{C}$ a $100\\ ^\\circ\\text{C}$: $Q=mc\\Delta\\theta=1\\cdot 1\\cdot 80=80\\ \\text{kcal}$ por litro.",
    "Dividindo o total pelo preço por litro: $\\dfrac{78000}{80}=975$ litros, aproximadamente $1000$ litros.",
    "Dá para aquecer cerca de $1000$ litros de água: **alternativa D**",
  ],
  // FUVEST 1991
  "800004026": [
    "A água ferve quando a pressão de vapor dela consegue vencer a pressão externa — é por isso que, no alto de uma montanha, a água ferve abaixo de $100\\ ^\\circ\\text{C}$.",
    "Ao puxar o êmbolo com o bico fechado, o volume aumenta e a pressão dentro da seringa cai bruscamente.",
    "Com a pressão menor, a temperatura de ebulição também cai e fica abaixo da temperatura em que a água já estava (um pouco abaixo da ebulição normal): ela entra em ebulição sem precisar esquentar.",
    "A explicação é a queda da temperatura de ebulição com a diminuição da pressão: **alternativa B**",
  ],
  // FUVEST 1991
  "800004814": [
    "Leia os gráficos: antes da colisão (por volta de $t=2{,}5$), o objeto A anda com velocidade $v$ e o B está parado; depois, os dois andam juntos com $v/2$. As massas são iguais, chame de $m$.",
    "Quantidade de movimento: antes $p=mv$; depois $p=m\\cdot\\dfrac{v}{2}+m\\cdot\\dfrac{v}{2}=mv$. Conservou-se.",
    "Energia cinética: antes $E=\\dfrac{1}{2}mv^2$; depois $E=2\\cdot\\dfrac{1}{2}m\\left(\\dfrac{v}{2}\\right)^2=\\dfrac{1}{4}mv^2$, metade da inicial — parte virou calor, deformação e som.",
    "Na colisão, $p$ se conservou e $E$ não se conservou: **alternativa A**",
  ],
  // FUVEST 1990
  "800003865": [
    "Na descida, A está positiva e B, neutra: por indução, cargas negativas de B são atraídas para o lado voltado para A, e surge uma atração elétrica puxando A para baixo, somando-se ao peso.",
    "Descendo com velocidade constante, a tração equilibra peso mais atração: $T_1=P+F_{\\text{el}}$, ou seja, $T_1>P$.",
    "Após o toque, as esferas idênticas dividem a carga e as duas ficam positivas: agora há repulsão, que empurra A para cima e ajuda a sustentá-la.",
    "Subindo com velocidade constante: $T_2+F_{\\text{el}}'=P$, ou seja, $T_2<P$. Juntando tudo: $T_2<P<T_1$.",
    "Portanto, vale $T_2<P<T_1$: **alternativa D**",
  ],
  // FUVEST 1990
  "800004020": [
    "A água esfriou de $90\\ ^\\circ\\text{C}$ para $42\\ ^\\circ\\text{C}$, uma queda de $48\\ ^\\circ\\text{C}$: a energia perdida é $Q=mc\\Delta\\theta=600\\cdot 1{,}0\\cdot 48=28800\\ \\text{cal}$.",
    "Essa perda se espalhou por $4$ horas $=4\\cdot 3600=14400\\ \\text{s}$.",
    "A perda média por segundo é $\\dfrac{28800}{14400}=2{,}0\\ \\text{cal/s}$.",
    "A perda média de energia é de $2{,}0\\ \\text{cal/s}$: **alternativa A**",
  ],
  // FUVEST 1990
  "800004815": [
    "Sem atrito com o gelo, não há impulso externo horizontal: a quantidade de movimento total dos dois se conserva no 'abraço'.",
    "Antes: $p=m\\cdot 3{,}5+m\\cdot 1{,}5=5{,}0\\,m$ (massas iguais). Depois, os dois juntos, massa $2m$, com velocidade $v$: $p=2m\\,v$.",
    "Igualando: $2v=5{,}0$, logo $v=2{,}5\\ \\text{m/s}$ — bem no meio das duas velocidades, como manda a média de massas iguais.",
    "A velocidade final dos dois é $v=2{,}5\\ \\text{m/s}$: **alternativa C**",
  ],
  // FUVEST 1989
  "800003610": [
    "Faça o balanço de energia da descida: o bloco começa com energia cinética mais potencial e termina parado, pois o atrito 'come' tudo ao longo dos $10\\ \\text{m}$ da rampa (figura).",
    "Energia inicial: $\\dfrac{1}{2}mv^2+mgH=\\dfrac{1}{2}\\cdot 2{,}0\\cdot 5{,}0^2+2{,}0\\cdot 10\\cdot H=25+20H$ (adotando $g=10\\ \\text{m/s}^2$).",
    "Trabalho do atrito: $F_{\\text{at}}\\cdot d=7{,}5\\cdot 10=75\\ \\text{J}$. Igualando: $25+20H=75$, donde $20H=50$ e $H=2{,}50\\ \\text{m}$.",
    "A altura é $H=2{,}50\\ \\text{m}$: **alternativa C**",
  ],
  // FUVEST 1989
  "800004021": [
    "Em contato e isolados, o calor que A cede é exatamente o calor que B absorve — ninguém 'fica' com calor a mais.",
    "A esfriou de $90\\ ^\\circ\\text{C}$ para $45\\ ^\\circ\\text{C}$ (queda de $45\\ ^\\circ\\text{C}$) e B esquentou de $20\\ ^\\circ\\text{C}$ para $45\\ ^\\circ\\text{C}$ (subida de $25\\ ^\\circ\\text{C}$).",
    "Como $Q=C\\,\\Delta\\theta$ é o mesmo para os dois, quem variou mais a temperatura tem menor capacidade térmica: $C_A\\cdot 45=C_B\\cdot 25$, logo $C_A<C_B$. (Sobre massa e calor específico separados, nada se pode concluir.)",
    "O corpo A tem capacidade térmica menor que a de B: **alternativa B**",
  ],
  // FUVEST 1989
  "800005739": [
    "Corrente saindo do papel (em direção ao leitor) gera campo magnético circular em torno do fio, no sentido anti-horário — regra da mão direita: polegar para você, dedos enrolando no sentido anti-horário.",
    "Desenhe as tangentes desse círculo: em A (à esquerda) o campo do fio aponta para baixo; em B (em cima), para a esquerda; em C (à direita), para cima; em D (embaixo), para a direita.",
    "As agulhas apontavam inicialmente para cima (norte terrestre, como na figura). Só em C o campo do fio aponta também para cima, reforçando o campo terrestre sem girar a agulha; nas demais, o campo do fio é perpendicular ou contrário e desvia a bússola.",
    "Permanece praticamente inalterada somente a posição da bússola C: **alternativa D**",
  ],
  // FUVEST 1989
  "800015676": [
    "Subindo com velocidade praticamente constante, o macaco puxa a tira com força igual ao próprio peso o tempo todo: a tensão na tira não muda, e por isso as alternativas sobre a força no teto estão erradas.",
    "O truque está no comprimento esticado: à medida que o macaco sobe pela tira, o trecho de borracha acima das mãos dele fica cada vez mais curto.",
    "Trecho mais curto, sob a mesma tensão, alonga menos no total — então a extremidade inferior da tira vai sendo 'puxada para cima' e se afasta do chão.",
    "A distância da extremidade inferior da tira ao chão aumenta: **alternativa C**",
  ],
  // FUVEST 1987
  "800004022": [
    "Primeiro, quanta água há na piscina: volume $=40\\ \\text{m}^2\\cdot 1{,}0\\ \\text{m}=40\\ \\text{m}^3$, ou seja, $40000\\ \\text{kg}=4\\times10^{7}\\ \\text{g}$.",
    "Para aquecê-la de $17\\ ^\\circ\\text{C}$ a $19\\ ^\\circ\\text{C}$ ($\\Delta\\theta=2\\ ^\\circ\\text{C}$), com $c=1\\ \\text{cal/(g}\\cdot^\\circ\\text{C)}$: $Q=4\\times10^{7}\\cdot 1\\cdot 2=8\\times10^{7}\\ \\text{cal}\\approx 8\\times10^{7}\\cdot 4{,}2=3{,}36\\times10^{8}\\ \\text{J}$.",
    "O Sol entrega $836\\ \\text{W/m}^2$ sobre $40\\ \\text{m}^2$: potência total $P=836\\cdot 40\\approx 3{,}3\\times10^{4}\\ \\text{W}$.",
    "O tempo é $\\Delta t=\\dfrac{Q}{P}\\approx\\dfrac{3{,}36\\times10^{8}}{3{,}3\\times10^{4}}\\approx 10000\\ \\text{s}$.",
    "O tempo de exposição necessário é de aproximadamente $10.000$ segundos: **alternativa B**",
  ],
  // FUVEST 1987
  "800004051": [
    "Faça as contas por etapas, como um orçamento de calor. Para o gelo chegar a $0\\ ^\\circ\\text{C}$: $Q=150\\cdot 0{,}50\\cdot 20=1500\\ \\text{cal}$. Para derreter todo ele: $Q=150\\cdot 80=12000\\ \\text{cal}$.",
    "Quem paga a conta é a água, esfriando até $0\\ ^\\circ\\text{C}$: $Q=400\\cdot 1{,}0\\cdot 22=8800\\ \\text{cal}$ disponíveis.",
    "Pagando o aquecimento do gelo ($1500\\ \\text{cal}$), sobram $8800-1500=7300\\ \\text{cal}$, que derretem só $\\dfrac{7300}{80}\\approx 91\\ \\text{g}$ dos $150\\ \\text{g}$ de gelo.",
    "Como sobra gelo sem derreter, o equilíbrio fica travado em $0\\ ^\\circ\\text{C}$: mistura de sólido e líquido a $0\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // AFA 2023 · Q17
  "800073711": [
    "Desenhe a trajetória: A sai da origem para a direita e B vem de $3{,}0\\ \\text{m}$ para a esquerda; eles se encontram após $2\\ \\text{s}$, com B tendo percorrido o dobro da distância de A.",
    "Somando os percursos, eles fecham os $3{,}0\\ \\text{m}$ iniciais: se A andou $d$, B andou $2d$, e $d+2d=3{,}0$, logo A percorreu $d=1{,}0\\ \\text{m}$ em $2\\ \\text{s}$.",
    "A partiu do repouso em movimento uniformemente variado: sua velocidade média foi $\\dfrac{1{,}0}{2}=0{,}50\\ \\text{m/s}$, e no MUV a velocidade final é o dobro da média, $v=2\\cdot 0{,}50=1{,}0\\ \\text{m/s}$.",
    "No encontro, a velocidade de A é $1{,}0\\ \\text{m/s}$: **alternativa C**",
  ],
  // AFA 2023 · Q18
  "800073712": [
    "Pense no nível da água como um medidor de volume deslocado: se um corpo flutuante desloca um volume $V_{desl}$, o nível sobe $V_{desl}/S$; e corpo flutuando desloca um volume de água cujo peso é o peso dele, $V_{desl}=\\dfrac{m}{\\mu_A}$.",
    "Na Figura B flutuam barquinho e esfera juntos: $y-x=\\dfrac{m_{barco}+m_{esfera}}{\\mu_A S}$, com $m_{esfera}=\\mu_E V$.",
    "Na Figura C o barquinho flutua sozinho, deslocando $\\dfrac{m_{barco}}{\\mu_A}$, e a esfera afundada ocupa simplesmente o seu volume $V$ dentro da água: $z-x=\\dfrac{1}{S}\\left(\\dfrac{m_{barco}}{\\mu_A}+V\\right)$.",
    "Subtraindo, o barquinho cancela e sobra $y-z=\\dfrac{1}{S}\\left(\\dfrac{\\mu_E V}{\\mu_A}-V\\right)=\\left(\\dfrac{\\mu_E}{\\mu_A}-1\\right)\\dfrac{V}{S}$ — o nível cai, pois a esfera é mais densa que a água: **alternativa B**",
  ],
  // AFA 2023 · Q19
  "800073713": [
    "Desenhe o balanço de energia do gás: o calor recebido vira variação de energia interna mais o trabalho da expansão, e esse trabalho fica guardado como energia elástica da mola, $\\dfrac{1}{2}k(\\text{deformação})^2$.",
    "Na primeira expansão: $Q=\\Delta U+\\dfrac{1}{2}k\\Delta x^2$.",
    "Na segunda, com o dobro do calor e o dobro da deformação, mas a mesma variação de energia interna: $2Q=\\Delta U+\\dfrac{1}{2}k(2\\Delta x)^2=\\Delta U+2k\\Delta x^2$.",
    "Subtraindo as duas, o $\\Delta U$ cancela: $Q=\\dfrac{3}{2}k\\Delta x^2$, ou seja, $k=\\dfrac{2Q}{3\\Delta x^2}$: **alternativa C**",
  ],
  // AFA 2023 · Q20
  "800073714": [
    "A espira entra no campo de ponta, pelo vértice E: quando E está em $x=15\\ \\text{cm}$, só a parte do triângulo com $x>0$ está dentro do campo, pois a altura do triângulo é $\\ell\\dfrac{\\sqrt{3}}{2}=10\\sqrt{3}\\ \\text{cm}\\approx17{,}3\\ \\text{cm}$ e o lado CD ainda está fora.",
    "Por semelhança de triângulos, o trecho cortado pela fronteira $x=0$ — o 'comprimento útil' que varre o campo — vale $L_{ef}=\\ell\\cdot\\dfrac{15}{10\\sqrt{3}}=10\\sqrt{3}\\ \\text{cm}=0{,}1\\sqrt{3}\\ \\text{m}$.",
    "A força eletromotriz induzida é $\\varepsilon=BL_{ef}v=2\\cdot0{,}1\\sqrt{3}\\cdot0{,}30=0{,}06\\sqrt{3}\\ \\text{V}\\approx0{,}104\\ \\text{V}$, e a corrente na espira, $i=\\dfrac{\\varepsilon}{R}\\approx0{,}104\\ \\text{A}$.",
    "Essa corrente sofre a força magnética de frenagem $F=BiL_{ef}=2\\cdot0{,}06\\sqrt{3}\\cdot0{,}1\\sqrt{3}=0{,}036\\ \\text{N}=36\\ \\text{mN}$; para manter a velocidade constante, o agente externo precisa aplicar exatamente isso: **alternativa D**",
  ],
  // AFA 2023 · Q22
  "800073716": [
    "Sem atrito com a água, não há força horizontal externa: o centro de massa do conjunto fica parado e a prancha recua enquanto o carrinho avança, e vice-versa.",
    "O carrinho vai de uma extremidade à outra da prancha, logo o movimento dele em relação à prancha tem amplitude $\\dfrac{L}{2}$; repartindo pelo centro de massa parado ($mA_{carrinho}=MA_{prancha}$), a amplitude do carrinho em relação à terra é $A=\\dfrac{M}{M+m}\\cdot\\dfrac{L}{2}$.",
    "No MHS, a aceleração máxima do carrinho é $a_{máx}=\\omega^2A$, e quem a fornece é o atrito com a prancha, limitado a $\\mu g$ (pois $ma\\leq\\mu mg$).",
    "No limite do escorregamento, $\\omega^2\\dfrac{ML}{2(M+m)}=\\mu g$, donde $f=\\dfrac{\\omega}{2\\pi}=\\dfrac{1}{\\pi}\\sqrt{\\dfrac{\\mu g(M+m)}{2ML}}$: **alternativa D**",
  ],
  // AFA 2023 · Q23
  "800073717": [
    "Os fios e a barra têm inicialmente o mesmo comprimento $\\ell$; ao aquecer, o fio B dilata mais que o A (é o que inclina a barra), e a diferença de alongamentos sobre o comprimento da barra dá a inclinação: $\\tan\\varphi=\\dfrac{\\Delta L_B-\\Delta L_A}{\\ell}=(\\alpha_B-\\alpha_A)\\Delta\\theta$.",
    "Para o paralelepípedo, tombar na iminência significa que a vertical pelo centro de massa passa exatamente pela quina da base: $\\tan\\varphi=\\dfrac{b/2}{h/2}=\\dfrac{b}{h}$ (a iminência de escorregar apenas confirma que esse é o ângulo limite).",
    "Igualando as duas expressões do mesmo $\\tan\\varphi$: $\\dfrac{b}{h}=(\\alpha_B-\\alpha_A)\\Delta\\theta$, ou seja, $\\dfrac{h}{b}=\\dfrac{1}{(\\alpha_B-\\alpha_A)\\Delta\\theta}$: **alternativa D**",
  ],
  // AFA 2023 · Q24
  "800073718": [
    "Troque a reflexão pela imagem virtual: a lâmpada L tem imagem $L'$ simétrica atrás do espelho, e os raios refletidos são como se viessem de $L'$ em linha reta, passando pelas bordas A e B do espelho até a parede.",
    "Por semelhança de triângulos, $L'$ está a $2x$ da parede e o espelho a $x$, logo a mancha iluminada é a projeção ampliada do espelho: $A'B'=2\\cdot AB$, qualquer que seja $x$.",
    "Como o espelho só se move perpendicularmente à parede, sem deslocamento lateral, as bordas da mancha nem sequer mudam de lugar: A' e B' permanecem parados, com a mesma velocidade (nula).",
    "Portanto, a velocidade de A' em relação a B' tem módulo nulo: **alternativa A**",
  ],
  // AFA 2023 · Q25
  "800073719": [
    "Sem atrito, a energia mecânica se conserva: subindo, a partícula troca velocidade por altura; descendo abaixo do nível de lançamento, ganha velocidade. Do gráfico, $v_A=3\\ \\text{m/s}$, no topo B $v_B=1\\ \\text{m/s}$ e no fundo C $v_C=7\\ \\text{m/s}$.",
    "Tomando o nível de A como referência, entre A e o topo: $\\dfrac{1}{2}m\\cdot3^2=\\dfrac{1}{2}m\\cdot1^2+mgh_1$, donde $gh_1=\\dfrac{9-1}{2}=4$.",
    "Entre A e o fundo, que está $h_2$ abaixo do nível de referência: $\\dfrac{1}{2}m\\cdot3^2+mgh_2=\\dfrac{1}{2}m\\cdot7^2$, donde $gh_2=\\dfrac{49-9}{2}=20$.",
    "Dividindo, o $g$ cancela: $\\dfrac{h_2}{h_1}=\\dfrac{20}{4}=5$: **alternativa C**",
  ],
  // AFA 2023 · Q26
  "800073720": [
    "O fator relativístico aparece direto nos tempos: $\\gamma=\\dfrac{\\Delta t}{\\Delta t'}=\\dfrac{15{,}9\\,\\Delta t'}{\\Delta t'}=15{,}9$ — é a dilatação do tempo de vida do méson vista da Terra.",
    "Os $660\\ \\text{m}$ são a distância méson–superfície medida no referencial do méson, já contraída pelo movimento; no referencial da Terra essa distância é maior pelo mesmo fator $\\gamma$: $L=\\gamma\\cdot660\\ \\text{m}$.",
    "Logo $L=15{,}9\\cdot660=10\\,494\\ \\text{m}$: **alternativa D**",
  ],
  // AFA 2023 · Q27
  "800073723": [
    "Desenhe as forças no gelo submerso e preso ao fundo: empuxo para cima, peso e tração para baixo, $E=P+T$. Como $E=\\mu_A\\dfrac{m}{\\mu_g}g$, vem $T=mg\\left(\\dfrac{\\mu_A}{\\mu_g}-1\\right)$; com $T=1{,}0\\ \\text{N}$, $\\mu_A=1{,}0\\ \\text{g/cm}^3$, $\\mu_g=0{,}92\\ \\text{g/cm}^3$ e $g=10\\ \\text{m/s}^2$, a massa inicial do gelo é $m=1{,}15\\ \\text{kg}$.",
    "A água esfriando de $16\\ ^\\circ\\text{C}$ até $0\\ ^\\circ\\text{C}$ libera $3450\\cdot1\\cdot16=55\\,200\\ \\text{cal}$, que derrete $\\dfrac{55\\,200}{80}=690\\ \\text{g}$ de gelo; sobram $1{,}15-0{,}69=0{,}46\\ \\text{kg}$ de gelo, e o equilíbrio fica em $0\\ ^\\circ\\text{C}$.",
    "A tração é proporcional à massa de gelo que resta, então $T'=\\dfrac{0{,}46}{1{,}15}\\cdot1{,}0=0{,}4\\ \\text{N}$: **alternativa B**",
  ],
  // AFA 2023 · Q28
  "800073724": [
    "Numa esfera metálica carregada, campo e potencial na superfície andam juntos: $E=\\dfrac{kQ}{R^2}$ e $V=\\dfrac{kQ}{R}$, ou seja, $V=ER$ — basta multiplicar o campo máximo pelo raio.",
    "O raio é metade do diâmetro: $R=5\\ \\text{cm}=0{,}05\\ \\text{m}$; com a rigidez dielétrica do ar, $E_{máx}=3\\cdot10^6\\ \\text{N/C}$, vem $V_{máx}=3\\cdot10^6\\cdot0{,}05=1{,}5\\cdot10^5\\ \\text{V}$.",
    "Em quilovolts, $V_{máx}=150\\ \\text{kV}$: **alternativa D**",
  ],
  // AFA 2023 · Q29
  "800073725": [
    "Acompanhe as direções nas canaletas: A parte para cima, faz a semicircunferência e chega a B descendo com velocidade $v$; a colisão com B, de mesma massa e perfeitamente elástica, troca as velocidades — A para e B sai descendo com $v$.",
    "B faz a semicircunferência inferior e chega a C subindo com $v$; na colisão com C, de massa $2m$ e restituição $0{,}5$, conservação da quantidade de movimento e restituição dão $mv=mv_B'+2mv_C'$ e $v_C'-v_B'=0{,}5v$, donde $v_C'=\\dfrac{v}{2}$ e $v_B'=0$.",
    "C percorre o quarto de circunferência e sai na horizontal com $\\dfrac{v}{2}$; assim, a quantidade de movimento final do conjunto é $2m\\cdot\\dfrac{v}{2}=mv$ na horizontal, enquanto a inicial era $mv$ na vertical.",
    "O impulso total é a variação vetorial $\\Delta\\vec{p}$, de módulo $\\sqrt{(mv)^2+(mv)^2}=\\sqrt{2}\\,mv$: **alternativa C**",
  ],
  // AFA 2023 · Q30
  "800073726": [
    "No ponto mais alto, a partícula subiu $H_{máx}=\\dfrac{(v_0\\sin\\theta)^2}{2g}$ e avançou na horizontal durante a subida, que dura $t_s=\\dfrac{v_0\\sin\\theta}{g}$.",
    "O avanço até o topo é $\\Delta x=v_0\\cos\\theta\\cdot t_s=\\dfrac{v_0^2\\sin\\theta\\cos\\theta}{g}$.",
    "O vetor posição $\\vec{H}$ aponta para esse ponto, logo $\\tan\\alpha=\\dfrac{H_{máx}}{\\Delta x}=\\dfrac{\\sin\\theta}{2\\cos\\theta}=\\dfrac{\\tan\\theta}{2}$.",
    "Portanto $\\dfrac{\\tan\\theta}{\\tan\\alpha}=2{,}0$: **alternativa B**",
  ],
  // AFA 2023 · Q31
  "800073727": [
    "Subindo o plano, o bloco é freado pela componente do peso ao longo do plano e pelo atrito cinético, ambos contrários ao movimento: $a=g(\\sin\\theta+\\mu_c\\cos\\theta)$, com $\\mu_c=\\dfrac{\\sqrt{3}}{2}$; o tempo até parar é $t=\\dfrac{v_0}{a}$.",
    "Para $\\theta=30^\\circ$: $a=g\\left(\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{\\sqrt{3}}{2}\\right)=g\\left(\\dfrac{1}{2}+\\dfrac{3}{4}\\right)=\\dfrac{5g}{4}$.",
    "Para $\\theta=60^\\circ$: $a'=g\\left(\\dfrac{\\sqrt{3}}{2}+\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{1}{2}\\right)=\\dfrac{3\\sqrt{3}\\,g}{4}$ — freia mais, para em menos tempo.",
    "Como $t$ é inversamente proporcional à desaceleração, $\\dfrac{t}{t'}=\\dfrac{a'}{a}=\\dfrac{3\\sqrt{3}/4}{5/4}=\\dfrac{3\\sqrt{3}}{5}$: **alternativa A**",
  ],
  // AFA 2023 · Q32
  "800073728": [
    "O comprimento de onda na cuba é $\\lambda=\\dfrac{v}{f}=\\dfrac{10\\ \\text{cm/s}}{5\\ \\text{Hz}}=2\\ \\text{cm}$.",
    "Em P, a diferença de caminho entre as fontes é $70-40=30\\ \\text{cm}=15\\lambda$, um número inteiro de comprimentos de onda — pelo caminho, as ondas chegariam em fase.",
    "Mas os estiletes vibram em oposição de fase, o que inverte uma delas: o resultado em P é interferência destrutiva total, com amplitude resultante nula, e a rolha fica parada na superfície.",
    "Medindo $y$ a partir do fundo, a rolha permanece na altura da água, $y=20\\ \\text{cm}$ para todo $t$: **alternativa A**",
  ],
  // AFA 2022 · Q17
  "800063957": [
    "As partículas se mantêm sempre alinhadas com o centro C, ou seja, giram juntas, com a mesma velocidade angular $\\omega$; quem está mais longe do centro anda mais rápido: $v=\\omega R$.",
    "Como $R_B=4R_A$, a velocidade de lançamento de B é o quádruplo da de A: $v_B=4v_A$.",
    "Ao cair da mesa, as duas têm o mesmo tempo de queda (mesma altura, lançamento horizontal), e o alcance horizontal é $X=v\\cdot t_{queda}$, proporcional à velocidade de saída.",
    "Logo $\\dfrac{X_B}{X_A}=\\dfrac{v_B}{v_A}=4$: **alternativa D**",
  ],
  // AFA 2022 · Q18
  "800063959": [
    "Leia cada gráfico pela sua inclinação: em (I), espaço × tempo é uma reta, logo a velocidade é constante e a aceleração é nula — é um movimento uniforme.",
    "Em (II), velocidade × tempo é uma reta inclinada: a velocidade cresce uniformemente, com aceleração constante e não nula.",
    "Em (III), a aceleração é constante e não nula, exatamente o que o gráfico (II) descreve; já o gráfico (I), de aceleração nula, é incompatível com os dois.",
    "Podem representar o mesmo movimento apenas os gráficos II e III: **alternativa C**",
  ],
  // AFA 2022 · Q19
  "800063960": [
    "Cada volta tem $400\\ \\text{m}$ (são $2\\,000\\ \\text{m}$ em 5 voltas): $2L+2\\pi R=400$.",
    "O tempo da volta soma os trechos: retas a $\\dfrac{3}{2}v$ e semicircunferências a $v$, ou seja, $t=\\dfrac{2L}{3v/2}+\\dfrac{2\\pi R}{v}=\\dfrac{1}{v}\\left(\\dfrac{4L}{3}+2\\pi R\\right)$.",
    "A velocidade média dada, $\\dfrac{6}{5}v=\\dfrac{400}{t}$, fixa $t=\\dfrac{1000}{3v}$, donde $\\dfrac{4L}{3}+2\\pi R=\\dfrac{1000}{3}$; usando $2\\pi R=400-2L$, vem $\\dfrac{4L}{3}+400-2L=\\dfrac{1000}{3}$, isto é, $\\dfrac{2L}{3}=\\dfrac{200}{3}$.",
    "Portanto $L=100\\ \\text{m}$: **alternativa B**",
  ],
  // AFA 2022 · Q20
  "800063984": [
    "Os dois blocos partem do repouso e são observados após o mesmo tempo: como a distância é $\\dfrac{1}{2}at^2$, quem andou mais tem aceleração proporcionalmente maior. Pela figura, A andou $L$ e B andou $L+\\dfrac{L}{3}=\\dfrac{4L}{3}$, logo $\\dfrac{a_B}{a_A}=\\dfrac{4}{3}$.",
    "No plano inclinado, $a=g(\\sin30^\\circ-\\mu\\cos30^\\circ)=g\\left(\\dfrac{1}{2}-\\mu\\dfrac{\\sqrt{3}}{2}\\right)$: mais atrito, menos aceleração.",
    "Com $\\mu_A=2\\mu_B$, escrevendo $\\mu_B=\\mu$: $\\dfrac{1/2-\\mu\\sqrt{3}/2}{1/2-\\sqrt{3}\\mu}=\\dfrac{4}{3}$, donde $3\\left(\\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{2}\\mu\\right)=4\\left(\\dfrac{1}{2}-\\sqrt{3}\\mu\\right)$ e $\\dfrac{5\\sqrt{3}}{2}\\mu=\\dfrac{1}{2}$.",
    "Logo $\\mu_B=\\dfrac{1}{5\\sqrt{3}}=\\dfrac{\\sqrt{3}}{15}$: **alternativa A**",
  ],
  // AFA 2022 · Q21
  "800064003": [
    "Equilíbrio de torques em torno da articulação A (o peso da viga não é dado, então é desprezado): a mola 1, horizontal e a $2\\ \\text{m}$ de A, tem braço vertical $2\\cos\\theta$; a carga em C, a $3\\ \\text{m}$ de A, tem braço horizontal $3\\sin\\theta$. Assim, $kx\\cdot2\\cos\\theta=P\\cdot3\\sin\\theta$, ou seja, $kx\\cdot1{,}6=P\\cdot1{,}8$ e $kx=\\dfrac{9}{8}P$.",
    "Na queda, a carga desce $2\\ \\text{m}$ até o aparador e mais $0{,}40\\ \\text{m}$ comprimindo a mola 2 até parar: $P(2+0{,}40)=\\dfrac{1}{2}k(0{,}40)^2$, donde $k=30P$ (com $P$ em newtons, $k$ em N/m).",
    "Juntando as duas: $x=\\dfrac{9P/8}{30P}=0{,}0375\\ \\text{m}=3{,}75\\ \\text{cm}$.",
    "Esse valor não aparece entre as alternativas ($7{,}5$ é o dobro dele): a questão, como está, não tem alternativa válida — foi anulada na prova original — e o resultado correto, desprezando a massa da viga, é $x=3{,}75\\ \\text{cm}$",
  ],
  // AFA 2022 · Q22
  "800064008": [
    "Com a tração nula, a barra está em equilíbrio só com peso e empuxo, e o empuxo soma as duas partes submersas: chamando de $V_A$ o volume da barra no líquido de cima (densidade $\\rho_A$) e de $V$ o volume total, a parte no líquido de baixo é $V-V_A$.",
    "O equilíbrio $E=P$ fica $\\rho_A V_A g+\\rho_B(V-V_A)g=\\rho V g$, e o $g$ cancela.",
    "Isolando: $(\\rho_A-\\rho_B)V_A=(\\rho-\\rho_B)V$, ou seja, $\\dfrac{V_A}{V}=\\dfrac{\\rho-\\rho_B}{\\rho_A-\\rho_B}$: **alternativa D**",
  ],
  // AFA 2022 · Q23
  "800064012": [
    "A umidade relativa compara o vapor presente com o máximo que o ar suporta naquela temperatura: a $32\\ ^\\circ\\text{C}$, a tabela dá concentração máxima $35$, e com UR de $40\\%$ o vapor presente é $0{,}40\\cdot35=14$ (nas unidades da tabela).",
    "O copo 'sua' quando o ar encostado nele, resfriado até a temperatura do copo, fica saturado com esse vapor: é a temperatura em que a concentração máxima da tabela vale $14$.",
    "Pela tabela, concentração máxima $14$ corresponde a $15\\ ^\\circ\\text{C}$; copo mais quente que isso não condensa, logo essa é a temperatura máxima do copo: **alternativa C**",
  ],
  // AFA 2022 · Q24
  "800064015": [
    "O calor atravessa a porta de vidro por condução, e o aquecedor precisa repor exatamente esse fluxo para manter a temperatura: $\\Phi=\\dfrac{kA\\Delta\\theta}{e}$.",
    "A área da porta é $A=2\\cdot1=2\\ \\text{m}^2$, a diferença de temperatura é $\\Delta\\theta=20-(-4)=24\\ ^\\circ\\text{C}$ e a espessura, $e=12\\ \\text{mm}=0{,}012\\ \\text{m}$.",
    "Logo $\\Phi=\\dfrac{0{,}8\\cdot2\\cdot24}{0{,}012}=3\\,200\\ \\text{W}$: **alternativa C**",
  ],
  // AFA 2022 · Q25
  "800064017": [
    "Cada bombeada empurra para o pneu o ar contido no cilindro: $V_{bomba}=A\\cdot H=20\\ \\text{cm}^2\\cdot36\\ \\text{cm}=720\\ \\text{cm}^3=0{,}72\\ \\text{L}$, à pressão de $1\\ \\text{atm}$.",
    "No processo isotérmico, o que se conserva é o produto pressão × volume do ar transferido: elevar o pneu, de volume fixo $2{,}4\\ \\text{L}$, de $0{,}3$ para $6{,}3\\ \\text{atm}$ exige um acréscimo de $(6{,}3-0{,}3)\\cdot2{,}4=14{,}4\\ \\text{atm}\\cdot\\text{L}$.",
    "Cada repetição entrega $1\\ \\text{atm}\\cdot0{,}72\\ \\text{L}=0{,}72\\ \\text{atm}\\cdot\\text{L}$, logo o número de repetições é $n=\\dfrac{14{,}4}{0{,}72}=20$: **alternativa A**",
  ],
  // AFA 2022 · Q26
  "800064019": [
    "Na colisão elástica frontal, quem está parado recebe velocidade $v_m=\\dfrac{2(2m)}{2m+m}v$: o numerador traz a massa de quem bate, o denominador soma as duas. Logo, o pêndulo sai com $v_m=\\dfrac{4v}{3}$.",
    "Depois disso ele oscila como um MHS de amplitude $A$: no ponto mais baixo, onde a velocidade é máxima, vale $v_{\\text{máx}}=A\\omega$. Igualando, $A\\omega=\\dfrac{4v}{3}$, ou seja, $\\omega=\\dfrac{4v}{3A}$.",
    "O período é o tempo de uma volta completa dessa oscilação, $T=\\dfrac{2\\pi}{\\omega}=\\dfrac{2\\pi\\cdot 3A}{4v}=\\dfrac{3\\pi A}{2v}$: **alternativa C**",
  ],
  // AFA 2022 · Q27
  "800063998": [
    "Primeiro classifique cada imagem da Figura 2 pelo desenho: $I_1$ é invertida e menor, $I_2$ e $I_3$ são direitas e menores, $I_4$ é direita e do mesmo tamanho do objeto e $I_5$ é invertida e maior.",
    "Imagem invertida é imagem real, e só lente convergente ($L_1$) e espelho côncavo ($E_2$) formam imagem real de objeto real: são eles os candidatos a $I_1$ e $I_5$.",
    "Imagem direita e menor, para objeto real, é a assinatura da lente divergente ($L_2$) e do espelho convexo ($E_1$): são eles os candidatos a $I_2$ e $I_3$.",
    "Imagem direita e exatamente do mesmo tamanho só o espelho plano ($E_3$) produz, logo $I_4$ corresponde a $E_3$.",
    "Confrontando com as sequências oferecidas, só uma respeita os três grupos ao mesmo tempo: $L_1, L_2, E_1, E_3$ e $E_2$: **alternativa A**",
  ],
  // AFA 2022 · Q28
  "800063991": [
    "Compare com o molde $y=A\\cos(\\omega t-kx)$: lendo os coeficientes, $\\omega=80\\pi\\ \\text{rad/s}$ e $k=2\\pi\\ \\text{rad/m}$, e o sinal de menos entre os termos indica propagação para a direita.",
    "Da parte temporal, $f=\\dfrac{\\omega}{2\\pi}=\\dfrac{80\\pi}{2\\pi}=40\\ \\text{Hz}$ e $T=\\dfrac{1}{f}=\\dfrac{1}{40}=2{,}5\\times10^{-2}\\ \\text{s}$: a afirmativa III está errada e a IV está certa.",
    "Da parte espacial, $\\lambda=\\dfrac{2\\pi}{k}=\\dfrac{2\\pi}{2\\pi}=1\\ \\text{m}$, e não $2\\ \\text{m}$: a afirmativa I está errada.",
    "A velocidade da onda é $v=\\lambda f=1\\times40=40\\ \\text{m/s}$, confirmando a afirmativa II; já a amplitude é o coeficiente que multiplica o cosseno, diferente de $\\pi\\ \\text{m}$, o que derruba a V.",
    "Restam corretas apenas II e IV: **alternativa D**",
  ],
  // AFA 2022 · Q29
  "800063979": [
    "Com a velocidade do som de $340\\ \\text{m/s}$ e $f=340\\ \\text{Hz}$, o comprimento de onda é $\\lambda=\\dfrac{v}{f}=\\dfrac{340}{340}=1{,}0\\ \\text{m}$: é essa régua que mede as franjas.",
    "Sobre o segmento $F_1F_2$, afastar-se $s$ do ponto médio $O$ cria diferença de caminho $\\Delta=2s$ entre as duas fontes, pois um caminho encurta $s$ e o outro alonga $s$.",
    "Linha nodal pede $\\Delta$ igual a meio comprimento de onda ímpar: a primeira nodal tem $\\Delta=\\dfrac{\\lambda}{2}$, logo $s_Q=\\dfrac{\\lambda}{4}=0{,}25\\ \\text{m}$ à esquerda de $O$; a segunda, $\\Delta=\\dfrac{3\\lambda}{2}$, fica a $0{,}75\\ \\text{m}$ de $O$, conferindo os $0{,}50\\ \\text{m}$ entre $C$ e $Q$.",
    "Máximo pede $\\Delta$ múltiplo inteiro de $\\lambda$: o máximo central está em $O$, o primeiro secundário a $\\dfrac{\\lambda}{2}$ de $O$ e o segundo secundário, o ponto $R$, a $s_R=\\dfrac{2\\lambda}{2}=1{,}00\\ \\text{m}$ à direita de $O$.",
    "Como $Q$ está $0{,}25\\ \\text{m}$ à esquerda de $O$ e $R$ está $1{,}00\\ \\text{m}$ à direita, a distância entre eles é $x=0{,}25+1{,}00=1{,}25\\ \\text{m}$: **alternativa B**",
  ],
  // AFA 2022 · Q30
  "800063977": [
    "As duas partículas entram com a mesma velocidade horizontal e percorrem a mesma distância até o anteparo, então passam o mesmo tempo $t$ sob a ação do campo: o que muda é só o desvio vertical.",
    "Na vertical, cada uma cai (ou sobe) como em queda livre, com aceleração $a=\\dfrac{|q|E}{m}$ e desvio $y=\\dfrac{1}{2}at^2=\\dfrac{|q|Et^2}{2m}$: o desvio é proporcional a $\\dfrac{|q|}{m}$.",
    "Pela figura, $P_1$ desvia $2\\ \\text{m}$ até $S$ e $P_2$ desvia $1\\ \\text{m}$ até $R$, ou seja, o desvio de $P_1$ é o dobro: $\\dfrac{|q_1|/m_1}{|q_2|/m_2}=\\dfrac{2}{1}$.",
    "Isolando a razão pedida, $\\dfrac{|q_1|}{|q_2|}=2\\dfrac{m_1}{m_2}$: **alternativa A**",
  ],
  // AFA 2022 · Q31
  "800063973": [
    "A resistência dissipa $P=Ui=20\\times2=40\\ \\text{W}$. Nos $8\\ \\text{min}=480\\ \\text{s}$ lidos nos gráficos, a energia entregue é $Q=Pt=40\\times480=19\\,200\\ \\text{J}$, a mesma nas duas etapas.",
    "Na 1ª etapa, só a água esquenta e o gráfico mostra $\\Delta\\theta=10\\ ^\\circ\\text{C}$: a capacidade térmica da água é $C_{\\text{água}}=\\dfrac{Q}{\\Delta\\theta}=\\dfrac{19\\,200}{10}=1\\,920\\ \\text{J}/^\\circ\\text{C}$.",
    "Na 2ª etapa, a mesma energia esquenta água mais objeto e a temperatura sobe só $\\Delta\\theta=8\\ ^\\circ\\text{C}$: $C_{\\text{total}}=\\dfrac{19\\,200}{8}=2\\,400\\ \\text{J}/^\\circ\\text{C}$. A diferença é a capacidade térmica do objeto, $C_{\\text{obj}}=2\\,400-1\\,920=480\\ \\text{J}/^\\circ\\text{C}$.",
    "Dividindo pela massa, $c=\\dfrac{C_{\\text{obj}}}{m}=\\dfrac{480}{600}=0{,}80\\ \\text{J}/(\\text{g}\\cdot^\\circ\\text{C})$, e com $1\\ \\text{cal}=4\\ \\text{J}$ isso vira $c=\\dfrac{0{,}80}{4}=0{,}20\\ \\text{cal}/(\\text{g}\\cdot^\\circ\\text{C})$: **alternativa B**",
  ],
  // AFA 2022 · Q32
  "800063965": [
    "O fóton mais energético nasce quando um elétron entrega de uma só vez toda a energia que ganhou na aceleração: $E_{\\text{máx}}=eU$, com $U=25\\ \\text{kV}$, ou seja, $25\\,000\\ \\text{eV}$.",
    "Para o fóton, $E=\\dfrac{hc}{\\lambda}$, de modo que o maior $E$ corresponde ao menor $\\lambda$: $\\lambda_{\\text{mín}}=\\dfrac{hc}{eU}$.",
    "Usando $hc\\approx1\\,240\\ \\text{eV}\\cdot\\text{nm}$, vem $\\lambda_{\\text{mín}}\\approx\\dfrac{1\\,240}{25\\,000}\\approx0{,}050\\ \\text{nm}=0{,}50\\ \\text{Å}$, pois $1\\ \\text{nm}=10\\ \\text{Å}$: **alternativa D**",
  ],
  // AFA 2021 · Q1
  "800055600": [
    "Pense no gráfico velocidade × tempo: o deslocamento é a área sob a curva, e em cada trecho a velocidade média é a média entre a inicial e a final.",
    "De $0$ a $t$, a velocidade vai de $v_0$ a $v$: deslocamento $\\dfrac{v_0+v}{2}t$. De $t$ a $2t$, ela fica constante em $v$: deslocamento $vt$.",
    "De $2t$ a $4t$, a velocidade vai de $v$ até $-v$, com média zero: a partícula avança e depois volta o mesmo tanto, e o deslocamento nesse trecho é nulo.",
    "Somando, $\\Delta x=\\dfrac{v_0+v}{2}t+vt=\\dfrac{(v_0+3v)t}{2}$, e a velocidade média nos $4t$ é $v_m=\\dfrac{\\Delta x}{4t}=\\dfrac{3v+v_0}{8}$: **alternativa B**",
  ],
  // AFA 2021 · Q7
  "800055613": [
    "O recipiente cheio se comporta como uma massa pontual igual à massa do líquido, $m_X=\\rho V$, pendurada na mola de constante $k$.",
    "O período do sistema massa-mola é $T=2\\pi\\sqrt{\\dfrac{m_X}{k}}=2\\pi\\sqrt{\\dfrac{\\rho V}{k}}$, enquanto o do pêndulo simples é $T=2\\pi\\sqrt{\\dfrac{L}{g}}$.",
    "Igualando os períodos, os $2\\pi$ cancelam e sobra $\\dfrac{\\rho V}{k}=\\dfrac{L}{g}$.",
    "Isolando a densidade, $\\rho=\\dfrac{kL}{gV}$ (a massa $m$ do pêndulo é só distração, pois o período do pêndulo não depende dela): **alternativa B**",
  ],
  // AFA 2021 · Q8
  "800055624": [
    "Num ciclo desenhado no diagrama $p\\times V$, o trabalho total é a área cercada pelo ciclo: positivo se o percurso é horário (o gás entrega trabalho) e negativo se é anti-horário.",
    "Na transformação I, o ciclo é o retângulo de lados $4p-p=3p$ e $4v-v=3v$, percorrido no sentido horário: $T_I=3p\\times3v=9pv>0$.",
    "Na transformação II, o ciclo é o triângulo $1\\to3\\to4\\to1$, também horário, com área metade da do retângulo: $T_{II}=\\dfrac{3p\\times3v}{2}=4{,}5pv>0$.",
    "Na transformação III, o triângulo $1\\to4\\to2\\to1$ é percorrido no sentido anti-horário: $T_{III}=-4{,}5pv$, ou seja, trabalho é convertido em calor.",
    "Assim, em I e II há conversão de calor em trabalho pelo gás, com $T_I>T_{II}$: **alternativa A**",
  ],
  // AFA 2021 · Q18
  "800070345": [
    "Imediatamente antes de tocar a fita, a velocidade é horizontal: a bola está no ponto mais alto da trajetória, exatamente sobre a rede, a $x=2{,}5\\ \\text{m}$ do lançamento a $45^\\circ$.",
    "No lançamento a $45^\\circ$, as componentes são iguais, $v_x=v_y$, e a distância até o ponto mais alto é $x=\\dfrac{v_xv_y}{g}=\\dfrac{v_x^2}{g}$; com $g=10\\ \\text{m/s}^2$, $v_x^2=25$, logo $v_x=5\\ \\text{m/s}$.",
    "A altura da fita é a altura máxima, $h=\\dfrac{v_y^2}{2g}=\\dfrac{25}{20}=1{,}25\\ \\text{m}$, e a bola cai a $x'=\\dfrac{h}{2}=0{,}625\\ \\text{m}$ da rede.",
    "Depois do toque, ela sai horizontalmente com velocidade $v'$ e cai de $h$: o tempo de queda é $t=\\sqrt{\\dfrac{2h}{g}}=\\sqrt{\\dfrac{2{,}5}{10}}=0{,}50\\ \\text{s}$, então $v'=\\dfrac{x'}{t}=\\dfrac{0{,}625}{0{,}50}=1{,}25\\ \\text{m/s}$.",
    "O impulso da fita é a variação da quantidade de movimento horizontal: $I=m(v_x-v')=0{,}200\\times(5-1{,}25)=0{,}75\\ \\text{N}\\cdot\\text{s}$: **alternativa B**",
  ],
  // AFA 2021 · Q19
  "800070346": [
    "No ponto mais alto, a partícula só tem velocidade horizontal, $v_0\\cos30^\\circ$, e é com ela que bate no bloco do pêndulo balístico.",
    "Após a colisão inelástica, partícula e bloco seguem juntos, com massa $6M$ e velocidade $V$: conservando a quantidade de movimento horizontal, $Mv_0\\cos30^\\circ=6MV$.",
    "O conjunto sobe até o fio fazer $30^\\circ$ com a horizontal, isto é, $60^\\circ$ com a vertical: a elevação é $\\Delta h=L(1-\\cos60^\\circ)=1{,}2\\times0{,}5=0{,}60\\ \\text{m}$.",
    "Convertendo energia cinética em potencial, $\\dfrac{1}{2}V^2=g\\Delta h=10\\times0{,}60=6$, logo $V=\\sqrt{12}=2\\sqrt{3}\\ \\text{m/s}$.",
    "Voltando à colisão, $v_0\\cdot\\dfrac{\\sqrt{3}}{2}=6\\times2\\sqrt{3}$, donde $v_0=24\\ \\text{m/s}$: **alternativa D**",
  ],
  // AFA 2021 · Q20
  "800070347": [
    "Na figura, $B$ e $C$ pendem de fios que puxam $A$ para a direita: quando $A$ avança, os dois descem, todos com a mesma aceleração $a$, e as massas são iguais a $m$.",
    "Para $B$ e para $C$, $mg-T_B=ma$ e $mg-T_C=ma$, logo $T_B=T_C$; para $A$, sobre a mesa sem atrito, $T_B+T_C=ma$, ou seja, $2T_B=ma$.",
    "Juntando, $mg-T_B=2T_B$, donde $T_B=\\dfrac{mg}{3}$.",
    "Quando $C$ apoia na cadeira, sobra só $B$ puxando $A$: $mg-T'_B=ma'$ e $T'_B=ma'$, donde $T'_B=\\dfrac{mg}{2}$.",
    "A razão pedida é $\\dfrac{T'_B}{T_B}=\\dfrac{mg/2}{mg/3}=\\dfrac{3}{2}$: **alternativa C**",
  ],
  // AFA 2021 · Q21
  "800070348": [
    "Antes da colisão, $A$ anda a $2\\ \\text{m/s}$ e $B$ a $1\\ \\text{m/s}$: $A$ alcança $B$ quando $2t=4+t$, ou seja, em $t=4\\ \\text{s}$, na posição $x=8\\ \\text{m}$.",
    "Na colisão, as partículas são idênticas e o sistema é isolado, então a soma das velocidades se conserva: $v'_A+v'_B=2+1=3\\ \\text{m/s}$.",
    "O coeficiente de restituição $e=0{,}5$ diz que a velocidade de afastamento é metade da de aproximação: $v'_B-v'_A=0{,}5\\times(2-1)=0{,}5\\ \\text{m/s}$. Resolvendo o sistema, $v'_B=1{,}75\\ \\text{m/s}$ e $v'_A=1{,}25\\ \\text{m/s}$.",
    "Para $A$ ir de $8\\ \\text{m}$ a $28\\ \\text{m}$, percorre $20\\ \\text{m}$ a $1{,}25\\ \\text{m/s}$, levando $\\Delta t=\\dfrac{20}{1{,}25}=16\\ \\text{s}$.",
    "Nesse tempo, $B$ avança $1{,}75\\times16=28\\ \\text{m}$ a partir dos $8\\ \\text{m}$, chegando à posição $8+28=36\\ \\text{m}$: **alternativa C**",
  ],
  // AFA 2021 · Q22
  "800070349": [
    "O torque de uma força vertical em relação a $O$ é a força vezes a distância horizontal entre $O$ e a linha de ação da força: é o braço que importa, não o comprimento da barra.",
    "Na Figura 1, a barra é reta e horizontal, com $P$ a uma distância $x$ de $O$: $M_1=Fx$.",
    "Na Figura 2, a barra dobrada tem um trecho horizontal de $\\dfrac{x}{2}$, um trecho vertical de $\\dfrac{x}{4}$ e outro horizontal de $\\dfrac{x}{4}$: a distância horizontal de $O$ até $P$ é $\\dfrac{x}{2}+\\dfrac{x}{4}=\\dfrac{3x}{4}$ (o trecho vertical não entra no braço).",
    "Assim, $M_2=F\\cdot\\dfrac{3x}{4}$ e a razão é $\\dfrac{M_1}{M_2}=\\dfrac{Fx}{3Fx/4}=\\dfrac{4}{3}$: **alternativa D**",
  ],
  // AFA 2021 · Q26
  "800070355": [
    "Num dioptro plano, a imagem aparece a uma distância da superfície igual à distância real multiplicada pela razão entre o índice do meio do observador e o do meio do objeto: $d_{\\text{imagem}}=d_{\\text{objeto}}\\cdot\\dfrac{n_{\\text{obs}}}{n_{\\text{obj}}}$.",
    "Para $A$, que está no meio $n_2=\\dfrac{4}{3}$ e é visto do meio $n_1=1$: a imagem fica a $d\\cdot\\dfrac{1}{4/3}=\\dfrac{3d}{4}$ da superfície; aproximando $A$ de $\\dfrac{d}{2}$, ela passa a $\\dfrac{d}{2}\\cdot\\dfrac{3}{4}=\\dfrac{3d}{8}$, deslocando-se $d_A=\\dfrac{3d}{4}-\\dfrac{3d}{8}=\\dfrac{3d}{8}$.",
    "Para $B$, que está no meio $n_1=1$ e é visto do meio $n_2=\\dfrac{4}{3}$: a imagem fica a $d\\cdot\\dfrac{4/3}{1}=\\dfrac{4d}{3}$; aproximando $B$ de $\\dfrac{d}{2}$, ela passa a $\\dfrac{2d}{3}$, deslocando-se $d_B=\\dfrac{4d}{3}-\\dfrac{2d}{3}=\\dfrac{2d}{3}$.",
    "A razão entre os deslocamentos das imagens é $\\dfrac{d_A}{d_B}=\\dfrac{3d/8}{2d/3}=\\dfrac{9}{16}$: **alternativa A**",
  ],
  // AFA 2021 · Q27
  "800070356": [
    "A partícula lançada perde energia cinética conforme se aproxima da outra, de mesma carga: a força é máxima na maior aproximação, quando ela para por um instante e toda a energia cinética virou energia potencial elétrica.",
    "Nesse ponto, $\\dfrac{kq^2}{r_{\\text{mín}}}=3\\ \\text{J}$, com $k=9\\times10^9$ e $q=5\\times10^{-6}\\ \\text{C}$: $kq^2=9\\times10^9\\times25\\times10^{-12}=0{,}225$, logo $r_{\\text{mín}}=\\dfrac{0{,}225}{3}=0{,}075\\ \\text{m}$.",
    "A força nesse instante é $F_{\\text{máx}}=\\dfrac{kq^2}{r_{\\text{mín}}^2}=\\dfrac{0{,}225}{(0{,}075)^2}=\\dfrac{0{,}225}{0{,}005625}=40\\ \\text{N}$: **alternativa C**",
  ],
  // AFA 2021 · Q28
  "800070357": [
    "Na figura, a lâmpada $L$, de resistência $2r$, está em paralelo com o reostato $R$, e esse conjunto está em série com a resistência interna $r$ da bateria. Ao levar o cursor de $A$ até $B$, $R$ cresce de $2r$ até $4r$.",
    "A resistência equivalente do paralelo, $\\dfrac{2r\\cdot R}{2r+R}$, cresce junto: de $r$ (com $R=2r$) até $\\dfrac{4r}{3}$ (com $R=4r$). Com isso, cai a queda de tensão na resistência interna e sobe a tensão sobre a lâmpada, de $\\dfrac{\\varepsilon}{2}$ para $\\dfrac{4\\varepsilon}{7}$: o brilho de $L$ aumenta.",
    "Para a potência no reostato, escrevendo $x=\\dfrac{R}{r}$ (entre $2$ e $4$), a tensão do paralelo é $V=\\varepsilon\\cdot\\dfrac{2x}{2+3x}$ e $P_R=\\dfrac{V^2}{R}=\\dfrac{\\varepsilon^2}{r}\\cdot\\dfrac{4x}{(2+3x)^2}$.",
    "Derivando o fator em $x$, o sinal é o de $(2-3x)$, negativo para $x\\geq2$: $P_R$ diminui durante todo o deslocamento (de $\\dfrac{\\varepsilon^2}{8r}$ até $\\dfrac{4\\varepsilon^2}{49r}$).",
    "Portanto, o brilho de $L$ aumenta enquanto a potência dissipada por $R$ diminui: **alternativa A**",
  ],
  // AFA 2021 · Q29
  "800070358": [
    "Um gerador entrega potência máxima ao resistor externo quando a resistência dele iguala a resistência interna equivalente da associação, e essa potência máxima vale $P_{\\text{máx}}=\\dfrac{\\varepsilon_{\\text{eq}}^2}{4r_{\\text{eq}}}$.",
    "No recipiente 1, os dois geradores estão em série: $\\varepsilon_{\\text{eq}}=2\\varepsilon$ e $r_{\\text{eq}}=2r$, logo $P_1=\\dfrac{(2\\varepsilon)^2}{4\\cdot2r}=\\dfrac{\\varepsilon^2}{2r}$.",
    "No recipiente 2, os dois geradores estão em paralelo: $\\varepsilon_{\\text{eq}}=\\varepsilon$ e $r_{\\text{eq}}=\\dfrac{r}{2}$, logo $P_2=\\dfrac{\\varepsilon^2}{4\\cdot r/2}=\\dfrac{\\varepsilon^2}{2r}$: exatamente a mesma potência.",
    "Como as quantidades de água são iguais e o tempo é o mesmo, a variação de temperatura também é a mesma: $20\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // AFA 2021 · Q30
  "800070359": [
    "A superfície do circuito é fixa, então o fluxo magnético só muda porque $B$ muda: pela lei de Faraday-Lenz, a corrente induzida é proporcional à taxa de variação do campo, com sinal trocado, $i\\propto-\\dfrac{dB}{dt}$.",
    "No início do gráfico, $B$ cresce até um máximo: $\\dfrac{dB}{dt}>0$ e a corrente é negativa, anulando-se no instante do máximo, onde a inclinação é zero.",
    "Depois $B$ diminui até zero: $\\dfrac{dB}{dt}<0$ e a corrente fica positiva, com pico onde a descida é mais inclinada e voltando a zero quando $B$ toca o eixo com inclinação nula.",
    "Em seguida $B$ volta a crescer até o patamar, tornando a corrente negativa outra vez; no patamar, $B$ é constante, $\\dfrac{dB}{dt}=0$ e a corrente cai bruscamente a zero.",
    "A sequência negativa, positiva com pico, negativa e depois nula, com salto final para zero, é a do gráfico da **alternativa C**",
  ],
  // AFA 2021 · Q31
  "800070360": [
    "Em cada fusão, a massa que some vira energia: $\\Delta m=4m_H-m_{He}=4\\times1{,}67\\times10^{-27}-6{,}65\\times10^{-27}=(6{,}68-6{,}65)\\times10^{-27}=3\\times10^{-29}\\ \\text{kg}$.",
    "Pela relação de Einstein, a energia por reação é $E=\\Delta mc^2=3\\times10^{-29}\\times(3\\times10^8)^2=3\\times10^{-29}\\times9\\times10^{16}=2{,}7\\times10^{-12}\\ \\text{J}$.",
    "Com $10^{38}$ reações por segundo, a potência liberada pelo Sol é $P=10^{38}\\times2{,}7\\times10^{-12}=2{,}7\\times10^{26}\\ \\text{W}$.",
    "Dividindo pela potência de cada lâmpada, o número delas é $N=\\dfrac{2{,}7\\times10^{26}}{100}=2{,}7\\times10^{24}$, cuja ordem de grandeza é $10^{24}$: **alternativa C**",
  ],
  // AFA 2021 · Q32
  "800070361": [
    "Pense no fóton como um pacote que precisa entregar, de uma só vez, a energia da ligação: $E=3{,}75\\ \\text{eV}$.",
    "A energia de um fóton é $E=\\dfrac{hc}{\\lambda}$, ou seja, quanto maior a energia pedida, menor o comprimento de onda: $\\lambda=\\dfrac{hc}{E}$.",
    "Usando $hc\\approx1240\\ \\text{eV}\\cdot\\text{nm}$, vem $\\lambda\\approx\\dfrac{1240}{3{,}75}\\approx331\\ \\text{nm}$, valor mais próximo de $300\\ \\text{nm}$ entre as opções: **alternativa D**",
  ],
  // AFA 2020 · Q49
  "800042112": [
    "Desenhe o triângulo retângulo em $C$: a partícula 1 sobe o plano de $30^\\circ$ e a 2, o de $60^\\circ$, e as duas chegam juntas a $C$ no tempo $t$.",
    "No plano inclinado, quem freia é a componente do peso ao longo do plano: $a_1=g\\sin30^\\circ=\\dfrac{g}{2}$ para a 1 e $a_2=g\\sin60^\\circ=\\dfrac{\\sqrt{3}\\,g}{2}$ para a 2.",
    "Os comprimentos percorridos são $AC=v_1t-\\dfrac{1}{2}a_1t^2$ e $BC=v_0t-\\dfrac{1}{2}a_2t^2$; pela geometria do triângulo, $\\dfrac{AC}{BC}=\\tan60^\\circ=\\sqrt{3}$.",
    "Substituindo, $v_1t-\\dfrac{gt^2}{4}=\\sqrt{3}\\left(v_0t-\\dfrac{\\sqrt{3}\\,gt^2}{4}\\right)=\\sqrt{3}\\,v_0t-\\dfrac{3gt^2}{4}$, donde $v_1=\\sqrt{3}\\,v_0-\\dfrac{gt}{2}$: **alternativa A**",
  ],
  // AFA 2020 · Q50
  "800042135": [
    "Pela figura, $A$ descendo com $a$ arrasta $B$ para a direita com $a$, enquanto $D$ descendo com $2a$ arrasta $C$ para a esquerda com $2a$; chame de $m$ a massa de $A$, $B$ e $D$, logo $C$ tem $3m$.",
    "Os atritos: entre $C$ e $B$, $f=\\mu(3mg)=3\\mu mg$; entre $B$ e a mesa, a normal sustenta $B$ e $C$, $f'=\\mu(4mg)=4\\mu mg$. Repare que, sobre $B$, os dois atritos apontam para a esquerda.",
    "Somando as equações de $A$ (descendo) e de $B$ (para a direita), a tração se cancela: $mg-7\\mu mg=2ma$.",
    "Para $C$ (para a esquerda, $2a$) e $D$ (descendo, $2a$), cancelando a outra tração: $mg-3\\mu mg=8ma$.",
    "Dividindo as duas relações para eliminar $a$: de $1-7\\mu=\\dfrac{2a}{g}$ e $1-3\\mu=\\dfrac{8a}{g}$ sai $\\mu=\\dfrac{3}{25}$ e $\\dfrac{a}{g}=\\dfrac{2}{25}$, ou seja, $\\mu=\\dfrac{3a}{2g}$: **alternativa D**",
  ],
  // AFA 2020 · Q52
  "800042131": [
    "Chame de $m$ a massa da partícula 2; as partículas 1 e 3 têm $2m$. Na colisão elástica em $A$, a 2 sai com $v_2=\\dfrac{2(2m)}{2m+m}\\cdot6{,}0=8{,}0\\ \\text{m/s}$.",
    "Em $M$, no topo do arco e na iminência de perder contato, só o peso faz o papel de centrípeta: $mg=\\dfrac{mv_M^2}{R}$, com $R=1{,}0\\ \\text{m}$ e $g=10\\ \\text{m/s}^2$, logo $v_M^2=10\\ \\text{m}^2/\\text{s}^2$. Pela figura, $M$ está $2R=2{,}0\\ \\text{m}$ acima do nível de $A$ e $D$.",
    "A energia da 2 cai de $\\dfrac{1}{2}m(8{,}0)^2=32m$ em $A$ para $\\dfrac{1}{2}m(10)+mg(2{,}0)=25m$ em $M$: perdeu $7m$ no trecho $ABM$ e, pelo enunciado, outros $7m$ em $MCD$.",
    "Chega a $D$ com $32m-14m=18m=\\dfrac{1}{2}mv_D^2$, ou seja, $v_D=6{,}0\\ \\text{m/s}$.",
    "Na colisão elástica em $D$ com a partícula 3, de massa $2m$ em repouso, esta sai com $v_3=\\dfrac{2m}{m+2m}\\cdot6{,}0=4{,}0\\ \\text{m/s}$: **alternativa B**",
  ],
  // AFA 2020 · Q53
  "800042156": [
    "Primeiro, as acelerações: descendo $0{,}60\\ \\text{m}$ em $1{,}0\\ \\text{s}$ a partir do repouso, $0{,}60=\\dfrac{1}{2}a_d(1{,}0)^2$, logo $a_d=1{,}2\\ \\text{m/s}^2$; subindo os mesmos $0{,}60\\ \\text{m}$ em $0{,}5\\ \\text{s}$, $0{,}60=\\dfrac{1}{2}a_s(0{,}5)^2$, logo $a_s=4{,}8\\ \\text{m/s}^2$.",
    "O desenho mental é uma gangorra entre peso e empuxo da bolha: na descida, $mg-\\rho V_0g=ma_d$; na subida, $\\rho Vg-mg=ma_s$, com $m=50\\ \\text{g}$, $\\rho=1{,}0\\ \\text{g/cm}^3$ e $g=10\\ \\text{m/s}^2$.",
    "Da descida: $50-V_0=50\\cdot\\dfrac{1{,}2}{10}=6$, ou seja, $V_0=44\\ \\text{cm}^3$.",
    "Da subida: $V-50=50\\cdot\\dfrac{4{,}8}{10}=24$, ou seja, $V=74\\ \\text{cm}^3$. A variação é $\\Delta V=74-44=30\\ \\text{cm}^3$: **alternativa A**",
  ],
  // AFA 2020 · Q55
  "800042163": [
    "Num gráfico de energia potencial, a força aponta para onde $E_p$ diminui: a partícula é empurrada para os fundos do gráfico, como uma bolinha numa tigela.",
    "Os fundos (mínimos de $E_p$) estão em $x_2$ e $x_4$: deslocada um pouco dali, a força a traz de volta, e ela oscila em torno dessas posições.",
    "Já $x_3$ é um topo (máximo), de onde ela escapa, e $x_1$ e $x_5$ são trechos planos, sem força restauradora. Logo, oscila em torno de $x_2$ e $x_4$: **alternativa C**",
  ],
  // AFA 2020 · Q56 (adaptada_AFA_2020)
  "800042164": [
    "Para a máquina de Carnot $M$, entre $T$ e $T/2$, o rendimento é $\\eta=1-\\dfrac{T/2}{T}=\\dfrac{1}{2}$; como $\\dfrac{Q_2}{Q}=\\dfrac{T/2}{T}$, tem-se $Q_2=\\dfrac{Q}{2}$ e o trabalho é $\\tau=Q-Q_2=\\dfrac{Q}{2}$.",
    "Confira cada projeto pelo balanço de energia, $\\tau=Q_{\\text{entra}}-Q_{\\text{sai}}$: em $A$, $\\dfrac{5Q}{6}-\\dfrac{2Q_2}{3}=\\dfrac{5Q}{6}-\\dfrac{Q}{3}=\\dfrac{Q}{2}$; em $C$, $\\dfrac{3Q}{2}-2Q_2=\\dfrac{Q}{2}$; em $D$, $\\dfrac{5Q}{8}-\\dfrac{Q_2}{4}=\\dfrac{Q}{2}$. Já em $B$, $2Q-\\dfrac{3Q_2}{2}=\\dfrac{5Q}{4}\\neq\\tau$: viola a conservação de energia.",
    "Agora o rendimento de cada uma, que não pode passar dos $50\\%$ de Carnot: $\\eta_A=\\dfrac{Q/2}{5Q/6}=\\dfrac{3}{5}$, $\\eta_C=\\dfrac{Q/2}{3Q/2}=\\dfrac{1}{3}$ e $\\eta_D=\\dfrac{Q/2}{5Q/8}=\\dfrac{4}{5}$. $A$ e $D$ superam Carnot e são impossíveis.",
    "Sobra apenas a máquina $C$, com balanço correto e rendimento abaixo do limite: **alternativa C**",
  ],
  // AFA 2020 · Q57
  "800047677": [
    "A oscilação é transversal ao eixo, então a amplitude da imagem é a amplitude do objeto multiplicada pelo aumento linear: $A_{\\text{imagem}}=|m|\\,A$.",
    "Espelho côncavo de raio $8A$: foco $f=4A$ e objeto a $p=3A$, entre o foco e o vértice. Por Gauss, $\\dfrac{1}{4A}=\\dfrac{1}{3A}+\\dfrac{1}{p'}$, donde $p'=-12A$ (imagem virtual) e $m=-\\dfrac{p'}{p}=4$; logo $A_1=4A$.",
    "Lente convergente de foco $f=A$, com o mesmo $p=3A$: $\\dfrac{1}{A}=\\dfrac{1}{3A}+\\dfrac{1}{p'}$, donde $p'=\\dfrac{3A}{2}$ e $m=-\\dfrac{p'}{p}=-\\dfrac{1}{2}$; logo $A_2=\\dfrac{A}{2}$.",
    "A razão pedida é $\\dfrac{A_2}{A_1}=\\dfrac{A/2}{4A}=\\dfrac{1}{8}$: **alternativa A**",
  ],
  // AFA 2020 · Q58
  "800042121": [
    "Entre as fontes forma-se uma onda estacionária com 5 nós, dois deles sobre as próprias fontes: são 4 intervalos de meio comprimento de onda em $2\\ \\text{m}$, ou seja, $2=4\\cdot\\dfrac{\\lambda}{2}$ e $\\lambda=1\\ \\text{m}$.",
    "A linha central $C$ é nodal e $P$ está na primeira linha nodal depois dela; passar de uma linha nodal à vizinha muda a diferença de caminhos de um comprimento de onda: $d_1-d_2=\\lambda=1\\ \\text{m}$.",
    "Pela figura, o ângulo em $P$ é reto, então $d_1^2+d_2^2=(2\\ \\text{m})^2=4\\ \\text{m}^2$.",
    "Combinando: $(d_1-d_2)^2=d_1^2+d_2^2-2d_1d_2$, isto é, $1=4-2d_1d_2$, donde $d_1d_2=\\dfrac{3}{2}\\ \\text{m}^2$: **alternativa B**",
  ],
  // AFA 2020 · Q59
  "800042161": [
    "Some as vergências das duas lentes justapostas. A biconvexa, de raios $R$, tem $V_2=(n_2-1)\\left(\\dfrac{1}{R}+\\dfrac{1}{R}\\right)=\\dfrac{2(n_2-1)}{R}$; a convexo-côncava, com face côncava de raio $R$ e convexa de raio $2R$, é divergente: $V_1=(n_1-1)\\left(\\dfrac{1}{2R}-\\dfrac{1}{R}\\right)=-\\dfrac{n_1-1}{2R}$.",
    "A objetiva tem $V_{\\text{ob}}=V_1+V_2=\\dfrac{4n_2-n_1-3}{2R}$, ou seja, distância focal $f_{\\text{ob}}=\\dfrac{2R}{4n_2-n_1-3}$.",
    "Num telescópio com imagem final imprópria, o aumento angular é $|M|=\\dfrac{f_{\\text{ob}}}{f_{\\text{oc}}}=5$, logo $f_{\\text{oc}}=\\dfrac{f_{\\text{ob}}}{5}$.",
    "O comprimento mínimo é a soma dos focos: $L=f_{\\text{ob}}+f_{\\text{oc}}=\\dfrac{6}{5}f_{\\text{ob}}=\\dfrac{12R}{20n_2-5(n_1+3)}$: **alternativa D**",
  ],
  // AFA 2020 · Q60
  "800042116": [
    "Se a partícula abandonada em $P$, sobre o eixo, depois passa pelo centro $C$, ela foi atraída pelo anel positivo: sua carga $q$ é negativa.",
    "Sobre o eixo, o campo do anel aponta para longe de $C$ dos dois lados; como $q<0$, a força $\\vec{F}=q\\vec{E}$ aponta sempre de volta para $C$, como uma mola puxando para o centro.",
    "Em $C$ o campo é nulo e, deslocada ao longo do eixo, a partícula é trazida de volta: ao longo dessa trajetória, o equilíbrio em $C$ é estável. (Ao se aproximar de $C$, o potencial cresce e, com $q<0$, a energia potencial $qV$ diminui, o que elimina as demais afirmações.)",
    "Portanto, no centro do anel a partícula está em equilíbrio estável: **alternativa B**",
  ],
  // AFA 2020 · Q61
  "800042114": [
    "Na figura 2, as duas lâmpadas $L_F$ estão em série num ramo de $6+6=12\\ \\Omega$ e as duas $L_M$ em série num ramo de $3+3=6\\ \\Omega$; o fusível está em série com a bateria, enxergando a corrente total.",
    "Ao fechar a chave, o ramo das $L_M$ entra em paralelo com o das $L_F$: $R_{\\text{eq}}=\\dfrac{12\\cdot6}{12+6}=4\\ \\Omega$.",
    "A corrente pelo fusível passa a ser $i=\\dfrac{\\varepsilon}{R_{\\text{eq}}}=\\dfrac{12}{4}=3\\ \\text{A}$.",
    "No gráfico da figura 1, para $i=3\\ \\text{A}$ lê-se $t=1{,}0\\ \\text{s}$: passado esse tempo o fusível derrete, abre o circuito e as lâmpadas $L_F$ apagam: **alternativa A**",
  ],
  // AFA 2020 · Q62
  "800042111": [
    "Pense na conta de energia: a bateria empurra a carga total $Q$ através da fem $\\varepsilon$, realizando trabalho $W=Q\\varepsilon$.",
    "Com o capacitor totalmente carregado, $Q=C\\varepsilon$, logo a bateria forneceu $W=C\\varepsilon^2$.",
    "Desse total, ficou guardado no capacitor $E_C=\\dfrac{1}{2}C\\varepsilon^2$; o restante virou calor no resistor: $E_R=W-E_C=\\dfrac{1}{2}C\\varepsilon^2$.",
    "Portanto $\\dfrac{E_R}{E_C}=1$, qualquer que seja $R$ (ele só muda o tempo de carga): **alternativa D**",
  ],
  // AFA 2020 · Q63
  "800042140": [
    "O movimento é a soma de um arrasto lateral com um giro: a velocidade de deriva dos campos cruzados é $v_d=\\dfrac{E}{B}=\\dfrac{2}{1}=2\\ \\text{m/s}$, ao longo de $x$, como mostra a cicloide da figura.",
    "No referencial que se move com essa deriva, a partícula parte com velocidade $2\\ \\text{m/s}$ e descreve um círculo sob o campo magnético, de raio $r=\\dfrac{mv_d}{|q|B}$.",
    "Com $m=1\\ \\text{g}=10^{-3}\\ \\text{kg}$ e $|q|=4\\ \\text{mC}=4\\times10^{-3}\\ \\text{C}$: $r=\\dfrac{10^{-3}\\cdot2}{4\\times10^{-3}\\cdot1}=0{,}50\\ \\text{m}$.",
    "A altura máxima da cicloide é o diâmetro desse círculo: $H=2r=1{,}0\\ \\text{m}=100\\ \\text{cm}$: **alternativa C**",
  ],
  // AFA 2020 · Q64
  "800042160": [
    "A lâmpada só acende com corrente induzida, e pela lei de Faraday a fem induzida mede a rapidez da variação do fluxo: $|\\varepsilon|=\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$. Não basta o campo ser forte; ele precisa estar mudando.",
    "O fluxo através da espira depende da distância $d$ do ímã, pois $B$ varia com $\\dfrac{1}{d^2}$; logo, a variação do fluxo é proporcional à velocidade do ímã.",
    "No MHS, a velocidade é nula justamente nos extremos da oscilação, $x=\\pm1\\ \\text{m}$: ali o fluxo para de variar por um instante, a fem se anula e a lâmpada apaga.",
    "Portanto, a luminosidade é nula quando o centro do ímã está em $x=\\pm1\\ \\text{m}$: **alternativa C**",
  ],
  // AFA 2019
  "800040781": [
    "Com a corrente $i$ descendo pelo fio $AB$, o campo magnético na região da espira, à direita do fio, sai do plano da figura (regra da mão direita).",
    "Se a resistência do reostato aumenta, a corrente $i$ diminui e o fluxo desse campo através da espira diminui; pela lei de Lenz, a corrente induzida tenta manter o fluxo, circulando no sentido anti-horário.",
    "No lado da espira mais próximo do fio, essa corrente induzida desce, no mesmo sentido da corrente do fio.",
    "Correntes paralelas e de mesmo sentido se atraem: a espira é atraída pelo fio $AB$: **alternativa B**",
  ],
  // AFA 2019 · Q49
  "800045065": [
    "Trabalhe com velocidades com sinal, ao longo da mesma direção. Ponha $A$ na origem: $B$ começa em $x$ e $C$ em $x+y$, conforme a figura.",
    "$A$ cruza com $B$ em $t=2\\ \\text{s}$: $2v_A=x+2v_B$, ou seja, $v_A-v_B=\\dfrac{x}{2}$.",
    "$A$ cruza com $C$ em $t=3\\ \\text{s}$: $3v_A=x+y+3v_C$, ou seja, $v_A-v_C=\\dfrac{x+y}{3}$. Subtraindo as duas relações, $v_B-v_C=\\dfrac{x+y}{3}-\\dfrac{x}{2}=\\dfrac{2y-x}{6}$.",
    "$C$ alcança $B$ quando a distância inicial $y$ entre eles é vencida com essa velocidade relativa: $y=(v_B-v_C)t$, donde $t=\\dfrac{6y}{2y-x}$: **alternativa C**",
  ],
  // AFA 2019 · Q50
  "800045071": [
    "No movimento circular uniformemente variado, a aceleração tem duas componentes perpendiculares: a tangencial, que muda o módulo da velocidade, e a centrípeta, que muda sua direção.",
    "Partindo do repouso e chegando a $6\\ \\text{m/s}$ em $2\\ \\text{s}$, a aceleração tangencial é $a_t=\\dfrac{6}{2}=3\\ \\text{m/s}^2$; em $t=1\\ \\text{s}$, a velocidade vale $v=3\\ \\text{m/s}$.",
    "Nesse instante, a aceleração centrípeta é $a_c=\\dfrac{v^2}{R}=\\dfrac{3^2}{2{,}25}=4\\ \\text{m/s}^2$.",
    "A resultante é a hipotenusa do triângulo $3$-$4$-$5$: $a=\\sqrt{3^2+4^2}=5\\ \\text{m/s}^2$, e a força resultante vale $F=ma=1\\cdot5=5\\ \\text{N}$: **alternativa B**",
  ],
  // AFA 2019 · Q51
  "800047538": [
    "Calcule a capacidade térmica $C=mc$ de cada esfera. No sistema $A$, gotas de água ($c=1\\ \\text{cal/g}^\\circ\\text{C}$) de $1$, $2$, $4$ e $8\\ \\text{g}$ têm capacidades $1$, $2$, $4$ e $8\\ \\text{cal/}^\\circ\\text{C}$.",
    "No sistema $B$, as massas são $m=\\rho V=2{,}5V$: para volumes $4$, $5$, $7$ e $16\\ \\text{cm}^3$, massas $10$, $12{,}5$, $17{,}5$ e $40\\ \\text{g}$; com $c=0{,}2\\ \\text{cal/g}^\\circ\\text{C}$, as capacidades são $2$, $2{,}5$, $3{,}5$ e $8\\ \\text{cal/}^\\circ\\text{C}$.",
    "Permutar $k$ esferas mantendo o número de esferas e a capacidade total de cada sistema exige que a soma das capacidades que saem de $A$ seja igual à soma das que vêm de $B$.",
    "Com $k=4$, os totais são $15$ e $16$, diferentes. Com $k=3$, funciona: saem de $A$ as capacidades $2+4+8=14$ e entram de $B$ as capacidades $2{,}5+3{,}5+8=14$. O número máximo é $3$: **alternativa C**",
  ],
  // AFA 2019 · Q52
  "800047539": [
    "Na figura 1, a esfera pendurada equilibra o peso com a mola deformada de $x$: $kx=mg$. Guarde isso como a \"régua\" do peso.",
    "Na figura 2, deslizando com velocidade constante, a resultante é nula. A mola, inclinada de $\\theta$ com a horizontal e deformada de $y$, puxa com $ky$: a componente vertical $ky\\sin\\theta$ alivia a normal, $N=mg-ky\\sin\\theta$.",
    "Na horizontal, a componente $ky\\cos\\theta$ equilibra o atrito cinético: $ky\\cos\\theta=\\mu N=\\mu(mg-ky\\sin\\theta)$.",
    "Trocando $mg$ por $kx$ e cancelando $k$: $y\\cos\\theta=\\mu(x-y\\sin\\theta)$, donde $\\mu=\\dfrac{\\cos\\theta}{x/y-\\sin\\theta}$: **alternativa A**",
  ],
  // AFA 2019 · Q53
  "800047540": [
    "Descendo de $A$ até $B$, a partícula 1 troca altura $H$ por velocidade: $mgH=\\dfrac{1}{2}mv_B^2$, logo $v_B=\\sqrt{2gH}$, lançada a $45^\\circ$.",
    "No ponto mais alto da parábola, só resta a componente horizontal: $v_x=v_B\\cos45^\\circ=\\sqrt{2gH}\\cdot\\dfrac{\\sqrt{2}}{2}=\\sqrt{gH}$.",
    "Ali ela se acopla à partícula 2, de massa $2m$ em repouso; conservando a quantidade de movimento horizontal, $m\\sqrt{gH}=3mV$, ou seja, o conjunto sai com $V=\\dfrac{\\sqrt{gH}}{3}$.",
    "O pêndulo sobe convertendo essa energia cinética em altura: $\\dfrac{1}{2}(3m)V^2=3mgh$, donde $h=\\dfrac{V^2}{2g}=\\dfrac{gH/9}{2g}=\\dfrac{H}{18}$: **alternativa D**",
  ],
  // AFA 2019 · Q54
  "800040008": [
    "Imagine empurrar cada vez mais alto: o empurrão tende a girar o armário para a frente, e a normal do piso vai se deslocando para a borda dianteira. O limite de não tombar é a normal concentrada nessa borda, a uma distância $\\ell$ da vertical do CM (a base tem $2\\ell$).",
    "Na iminência de escorregar, o atrito está no máximo e equilibra o empurrão: $F=f_{at}=\\mu N=\\mu mg$.",
    "No limite do tombamento, os torques em relação à borda dianteira se equilibram: o torque do empurrão, $FH$, iguala o torque restaurador do peso, $mg\\ell$. Logo $FH=mg\\ell$.",
    "Substituindo $F=\\mu mg$: $\\mu mgH=mg\\ell$, ou seja, $H=\\dfrac{\\ell}{\\mu}$ — **alternativa B**",
  ],
  // AFA 2019 · Q55 (adaptada_AFA_2019)
  "800071672": [
    "Como não há absorção, tudo que não é refletido é transmitido: $I+I'=1$ em cada incidência. A pergunta é só como a fração refletida muda ao inclinar mais o feixe.",
    "Para polarização perpendicular ao plano de incidência, a refletância de Fresnel é $I=\\left(\\dfrac{n_1\\cos\\theta_i-n_2\\cos\\theta_t}{n_1\\cos\\theta_i+n_2\\cos\\theta_t}\\right)^2$, com $\\sin\\theta_t=\\dfrac{n_1}{n_2}\\sin\\theta_i$ e $n_2=1{,}5n_1$. Ela cresce com o ângulo de incidência.",
    "Nos extremos: perto da normal, $I\\approx\\left(\\dfrac{1-1{,}5}{1+1{,}5}\\right)^2=0{,}04$; a $30^\\circ$, $I\\approx0{,}058$; a $60^\\circ$, $I\\approx0{,}18$. Ou seja, mesmo no maior ângulo reflete-se bem menos da metade: $I_1<I_1'$ e $I_2<I_2'$ (afirmativa V).",
    "Como $\\theta_2>\\theta_1$, reflete mais e transmite menos: $I_1<I_2$ e $I_1'>I_2'$ (afirmativa IV). Valem IV e V — **alternativa C**",
  ],
  // AFA 2019 · Q57
  "800040306": [
    "Pense no capacitor como um reservatório de carga: carregado a $12\\ \\text{V}$, ao passar a chave para a posição 2 ele se esvazia pelo resistor de $1\\ \\Omega$, com a ddp caindo exponencialmente, $U(t)=12e^{-t/RC}$. A afirmativa I é verdadeira.",
    "Na carga (posição 1), a corrente também varia exponencialmente com o tempo, e não linearmente. A afirmativa II é falsa.",
    "A energia guardada no capacitor carregado é $E=\\dfrac{1}{2}CU^2=\\dfrac{1}{2}(2{,}5\\times10^{-3})(12)^2=\\dfrac{1}{2}(2{,}5\\times10^{-3})(144)=0{,}18\\ \\text{J}$. A afirmativa III é verdadeira.",
    "São verdadeiras I e III, apenas — **alternativa C**",
  ],
  // AFA 2019 · Q60
  "800047545": [
    "Com B em repouso, quem segura a partícula contra a repulsão elétrica é o fio: a força elétrica de repulsão vale $F_e=9\\ \\text{N}$, igual à tensão inicial.",
    "Girando em MCU de raio $\\ell=3\\ \\text{cm}$, a tensão sobe para $15\\ \\text{N}$ para dentro e a repulsão continua $9\\ \\text{N}$ para fora (a distância não muda). A resultante centrípeta é $15-9=6\\ \\text{N}=\\dfrac{mv^2}{\\ell}$.",
    "A energia cinética sai direto daí: $E_c=\\dfrac{1}{2}mv^2=\\dfrac{6\\cdot0{,}03}{2}=0{,}09\\ \\text{J}$.",
    "A energia potencial elétrica é $U=\\dfrac{kq_Aq_B}{\\ell}=F_e\\ell=9\\cdot0{,}03=0{,}27\\ \\text{J}$, pois $F_e=\\dfrac{kq_Aq_B}{\\ell^2}$.",
    "Energia total do sistema: $E=0{,}09+0{,}27=0{,}36\\ \\text{J}$ — **alternativa D**",
  ],
  // AFA 2019 · Q61
  "800040121": [
    "Mesmo material e mesmo comprimento: só muda a área da seção. Quanto mais 'cheia' a seção, mais caminho para a corrente e menor a resistência, $R=\\rho\\dfrac{L}{A}$.",
    "Áreas: condutor 1, $A_1=\\pi r^2$; condutor 2 (anel de raios $r$ e $2r$), $A_2=\\pi(2r)^2-\\pi r^2=3\\pi r^2$; condutor 3 (anel de raios $2r$ e $3r$), $A_3=\\pi(3r)^2-\\pi(2r)^2=5\\pi r^2$.",
    "Como $A_3>A_2>A_1$, as resistências ficam na ordem inversa: $R_3<R_2<R_1$ — **alternativa B**",
  ],
  // AFA 2019 · Q62
  "800040120": [
    "O contato da árvore com a terra divide o laço dos dois cabos em dois trechos: o trecho direto, de comprimento $d$, e o trecho que contorna a estação E2 (C e D unidos), de comprimento $L+(L-d)=2L-d$. A resistência de cada trecho é proporcional ao seu comprimento.",
    "Amperímetro marcando zero é a assinatura de uma ponte de Wheatstone equilibrada: as razões dos braços se igualam, $\\dfrac{d}{2L-d}=\\dfrac{R_2}{R_1}=\\dfrac{1{,}5}{4{,}5}=\\dfrac{1}{3}$.",
    "Com $L=30\\ \\text{km}$: $3d=60-d$, donde $4d=60$ e $d=15\\ \\text{km}$ — **alternativa C**",
  ],
  // AFA 2019 · Q64
  "800040815": [
    "O eletroscópio está carregado positivamente: as lâminas se repelem e ficam abertas. Para a abertura mudar, a luz precisaria arrancar elétrons da placa de zinco (aumentando a carga positiva) — é o efeito fotoelétrico, que só ocorre se cada fóton tiver energia pelo menos igual à função trabalho do metal.",
    "A função trabalho do zinco é alta, cerca de $4{,}3\\ \\text{eV}$, e exige luz ultravioleta. Fótons de luz vermelha têm só cerca de $1{,}8\\ \\text{eV}$: por mais intensa que seja a luz, nenhum elétron é arrancado.",
    "Sem perda de elétrons, a carga do eletroscópio não muda e a abertura das lâminas não se altera — **alternativa D**",
  ],
  // AFA 2018
  "800022099": [
    "Nuvem e solo funcionam como as placas de um capacitor gigante: a energia do raio é a energia eletrostática armazenada nesse 'capacitor', com carga $Q=2{,}0\\times10^2\\ \\text{C}$ e distância entre placas $d=500\\ \\text{m}$.",
    "Com campo uniforme $E=5{,}00\\times10^6\\ \\text{V/m}$, a ddp entre nuvem e solo é $U=Ed=(5{,}00\\times10^6)(500)=2{,}5\\times10^9\\ \\text{V}$.",
    "A energia de um capacitor é $E_p=\\dfrac{QU}{2}$ (o fator $1/2$ aparece porque a ddp cai à medida que a carga escoa): $E_p=\\dfrac{(2{,}0\\times10^2)(2{,}5\\times10^9)}{2}=2{,}50\\times10^{11}\\ \\text{J}$. A duração de $0{,}10\\ \\text{s}$ não entra no cálculo da energia.",
    "Energia liberada de $2{,}50\\times10^{11}\\ \\text{J}$ — **alternativa C**",
  ],
  // AFA 2018 (adaptada_AFA_2018)
  "800022101": [
    "Pela figura, o campo resultante em M é vertical e para baixo, ou seja, sua componente horizontal é nula (geometricamente, o ângulo com o lado do triângulo equilátero é $30^\\circ$). É essa condição que amarra as cargas desconhecidas.",
    "Com lado $L$, M dista $L/2$ de $q_2=+Q$ e de $q_3$, e $\\dfrac{\\sqrt{3}L}{2}$ de $q_1$. Anulando a componente horizontal dos três campos, obtém-se $q_3-\\dfrac{q_1}{\\sqrt{3}}=Q$.",
    "Substituindo essa relação na componente vertical, ela fica proporcional a $\\dfrac{8}{3}q_1$; como o campo aponta para baixo, $q_1<0$.",
    "A condição sobre as forças, $|q_1|Q<Q|q_3|$, dá $|q_1|<|q_3|$. Se $q_3$ fosse negativa, teríamos $|q_3|=\\dfrac{|q_1|}{\\sqrt{3}}-Q<|q_1|$, contradição. Logo $q_3>0$.",
    "O potencial em M é $V_M=\\dfrac{2k}{L}\\left(\\dfrac{q_1}{\\sqrt{3}}+Q+q_3\\right)=\\dfrac{4k}{L}q_3>0$: o potencial em M é positivo — **alternativa B**",
  ],
  // AFA 2018
  "800023736": [
    "O voltímetro mede a ddp nos terminais da bateria: $U=\\varepsilon-ri$, ou seja, $9{,}0=12-1\\cdot i$, donde a corrente no circuito é $i=3\\ \\text{A}$.",
    "A resistência externa total é $\\dfrac{U}{i}=\\dfrac{9}{3}=3\\ \\Omega$. Como o resistor fixo vale $R=2\\ \\Omega$, sobra $1\\ \\Omega$ para o trecho do reostato entre a boia e o terminal B.",
    "O reostato inteiro vale $4\\ \\Omega$ para a altura máxima de $4\\ \\text{m}$; $1\\ \\Omega$ corresponde a um quarto da altura, isto é, o reservatório está com um quarto do volume máximo.",
    "Volume de água: $\\dfrac{1}{4}\\cdot20=5\\ \\text{m}^3$ — **alternativa D**",
  ],
  // AFA 2018
  "800025188": [
    "Cada colisão é perfeitamente inelástica: a partícula gruda no conjunto. O que se conserva é a quantidade de movimento, e as partículas vêm em sentido contrário ao do corpo M.",
    "Após $N$ colisões, $v_f=\\dfrac{MV-Nmv}{M+Nm}$. Do gráfico, para $N=10$ tem-se $v_f=40\\ \\text{m/s}$: $40=\\dfrac{10V-10\\cdot1\\cdot20}{10+10}$, donde $10V=1000$ e $V=100\\ \\text{m/s}$.",
    "O conjunto para quando o numerador se anula, isto é, quando a quantidade de movimento inicial de M é cancelada pela das partículas: $MV=N_0mv$.",
    "$N_0=\\dfrac{10\\cdot100}{1\\cdot20}=50$ — **alternativa B**",
  ],
  // AFA 2018
  "800037674": [
    "Os dois processos ligam os mesmos estados x e y. A energia interna é função de estado: sua variação $\\Delta U$ é a mesma nos dois caminhos, qualquer que seja o trajeto no diagrama $p\\times V$.",
    "No processo 2, $\\Delta U=Q-W=500-200=300\\ \\text{J}$ (calor absorvido menos trabalho realizado).",
    "Conferindo as demais: voltar de y para x daria $\\Delta U=-300\\ \\text{J}$ (não $-700\\ \\text{J}$); os trabalhos dos processos 1 e 2 diferem, pois as áreas sob as curvas são diferentes; e se $W_1=400\\ \\text{J}$, então $Q_1=\\Delta U+W_1=700\\ \\text{J}$ (não $1.000\\ \\text{J}$).",
    "A variação da energia interna é a mesma nos processos 1 e 2 — **alternativa B**",
  ],
  // AFA 2017
  "800015762": [
    "MHS de verdade exige força restauradora proporcional ao deslocamento, $F=-kx$, para qualquer amplitude — é o que garante o gráfico senoidal da posição.",
    "Nos experimentos II e IV há molas ideais: a força elástica é exatamente proporcional à deformação (em IV, a gravidade só desloca a posição de equilíbrio). II e IV são MHS certamente.",
    "Em I (superfície côncava) e em III (pêndulo), a força restauradora só é aproximadamente proporcional ao deslocamento para oscilações pequenas; para amplitudes grandes, o movimento deixa de ser harmônico simples.",
    "Oscilam certamente em MHS apenas II e IV — **alternativa D**",
  ],
  // AFA 2017
  "800022401": [
    "Olhe as diagonais do quadrado: o campo em O aponta ao longo da diagonal $+Q$–$q_2$. Logo, a componente ao longo da outra diagonal, $-Q$–$q_1$, tem de se anular.",
    "Na diagonal $-Q$–$q_1$, os dois campos têm a mesma distância até O; para se cancelarem, precisam ter o mesmo módulo e sentidos opostos, o que exige $q_1=-Q$.",
    "Na diagonal do campo resultante, $+Q$ produz campo no sentido de $q_2$ e $q_2$ produz campo contrário se for positiva. Resultante nesse sentido significa $Q-q_2>0$, ou seja, $q_2<Q$.",
    "O potencial em O é $V_O=\\dfrac{k}{d}(Q-Q+q_1+q_2)=\\dfrac{k}{d}(q_2-Q)<0$: o potencial em O é negativo — **alternativa B**",
  ],
  // AFA 2017
  "800024293": [
    "A corda rompe no ponto mais alto, onde a partícula é lançada horizontalmente de uma altura $2R$ e cai a $4R$ de distância horizontal. Primeiro achamos a velocidade de lançamento pelo alcance.",
    "Tempo de queda: $2R=\\dfrac{1}{2}gt^2$, donde $t=2\\sqrt{\\dfrac{R}{g}}$. Velocidade horizontal: $v=\\dfrac{4R}{t}=2\\sqrt{gR}$, logo $v^2=4gR$.",
    "No topo do círculo, tensão e peso apontam para o centro e fazem o papel de resultante centrípeta: $T+mg=\\dfrac{mv^2}{R}=\\dfrac{m\\cdot4gR}{R}=4mg$.",
    "Portanto $T=3mg$ — **alternativa C**",
  ],
  // AFA 2017
  "800024750": [
    "Com o prato vazio, o cursor a $4\\ \\text{cm}$ do apoio já equilibra o prato: esse é o 'zero' da balança. Ao colocar massa no prato, só precisamos equilibrar o torque extra dela deslocando o cursor.",
    "A massa de $1\\ \\text{kg}$ a $10\\ \\text{cm}$ do apoio cria torque extra proporcional a $1\\cdot10$. O cursor, de $0{,}5\\ \\text{kg}$, precisa se afastar $\\Delta x$ tal que $0{,}5\\cdot\\Delta x=1\\cdot10$, ou seja, $\\Delta x=20\\ \\text{cm}$.",
    "Nova posição do cursor: $4+20=24\\ \\text{cm}$ do apoio — **alternativa D**",
  ],
  // AFA 2017
  "800025482": [
    "A lente S tem bordas finas: no ar ($n$ maior que o do ar) ela é convergente. Imersa num meio, quem manda é a comparação entre $n$ e o índice do meio: se o meio tiver índice menor que $n$, ela continua convergente; se tiver índice maior, ela inverte e fica divergente.",
    "No experimento 1, S se comporta como uma côncavo-convexa no ar, que é convergente (bordas finas): logo $n>n_1$. No experimento 2, comporta-se como convexo-côncava no ar, divergente (bordas grossas): logo $n_2>n$. Vale $n_2>n>n_1$ (I verdadeira).",
    "II é falsa: plano-côncava tem bordas grossas, e S tem bordas finas. IV é falsa: as distâncias focais dependem do meio e em geral diferem.",
    "III é verdadeira: as vergências nos dois experimentos têm sinais opostos (uma positiva, outra negativa), então a razão entre elas é negativa e não pode ser $1$. São corretas I e III — **alternativa C**",
  ],
  // AFA 2017
  "800028488": [
    "Ao romper o fio, a mola empurra os blocos em sentidos opostos. Sem forças externas horizontais, a quantidade de movimento total continua nula: $2m\\,v_A=m\\,v_B$, com $v_B=80\\ \\text{m/s}$ para a direita, donde $v_A=40\\ \\text{m/s}$ para a esquerda.",
    "O observador está à direita: a fonte 2 (bloco B) se aproxima dele a $80\\ \\text{m/s}$ e a fonte 1 (bloco A) se afasta a $40\\ \\text{m/s}$. Pelo efeito Doppler com observador parado, $f'=f\\,\\dfrac{v_{som}}{v_{som}\\mp v_{fonte}}$.",
    "Fonte 2: $f_2'=390\\cdot\\dfrac{340}{340-80}=390\\cdot\\dfrac{340}{260}=510\\ \\text{Hz}$. Fonte 1: $f_1'=570\\cdot\\dfrac{340}{340+40}=570\\cdot\\dfrac{340}{380}=510\\ \\text{Hz}$.",
    "As frequências percebidas são iguais, e a razão $f_2'/f_1'$ vale $1$ — **alternativa A**",
  ],
  // AFA 2017
  "800037672": [
    "O ciclo A→B→C→D→A é percorrido no sentido anti-horário no diagrama $p\\times V$: o trabalho é negativo, com módulo igual à área do retângulo, $|\\,W\\,|=\\Delta p\\,\\Delta V=(2{,}0\\times10^5)(4{,}0\\times10^{-3})=800\\ \\text{J}$, realizado sobre o sistema.",
    "Num ciclo, $\\Delta U=0$, então $Q=W=-800\\ \\text{J}$: em cada ciclo o sistema libera $800\\ \\text{J}$ de calor para o meio ambiente.",
    "As demais falham: o trabalho não é realizado pelo sistema; o sentido anti-horário é justamente o de uma máquina frigorífica; e a energia interna, proporcional a $pV$, é máxima em C e mínima em A, não em D e B.",
    "O sistema libera $800\\ \\text{J}$ de calor por ciclo — **alternativa D**",
  ],
  // AFA 2017
  "800037771": [
    "Para B não escorregar sobre A, o atrito estático precisa conseguir acelerar B junto com o conjunto. O limite é $a_{máx}=\\mu_e g=0{,}4\\cdot10=4\\ \\text{m/s}^2$.",
    "Quem acelera o conjunto de massa $m_A+m_B=4{,}0\\ \\text{kg}$ é a mola: $a=\\dfrac{Kx}{m_A+m_B}=\\dfrac{160x}{4}=40x$ (com $x$ em metros).",
    "Igualando ao limite: $40x=4$, donde $x=0{,}10\\ \\text{m}=10\\ \\text{cm}$ — **alternativa C**",
  ],
  // AFA 2017
  "800040383": [
    "Repare nos nós: os dois ramos centrais, idênticos ($4\\ \\Omega$ e fem $\\varepsilon$), ligam os mesmos dois nós — o nó da esquerda, entre $10\\ \\Omega$ e $20\\ \\Omega$, e o da direita, entre $5\\ \\Omega$ e $10\\ \\Omega$. Entre esses nós, a rede externa é uma ponte.",
    "Na ponte, $\\dfrac{10}{20}=\\dfrac{5}{10}$: ela está equilibrada e o resistor de $15\\ \\Omega$ não conduz corrente. Restam $(10+5)\\ \\Omega$ em paralelo com $(20+10)\\ \\Omega$, ou seja, $15\\ \\Omega\\parallel30\\ \\Omega=10\\ \\Omega$ entre os nós.",
    "Os dois ramos com bateria em paralelo equivalem a uma fem $\\varepsilon$ com $2\\ \\Omega$ em série com a carga de $10\\ \\Omega$: corrente total $\\dfrac{\\varepsilon}{12}$ e ddp entre os nós de $\\dfrac{10\\varepsilon}{12}=\\dfrac{5\\varepsilon}{6}$. Daí, o ramo superior ($15\\ \\Omega$) conduz $\\dfrac{\\varepsilon}{18}$, o inferior ($30\\ \\Omega$) conduz $\\dfrac{\\varepsilon}{36}$ e cada resistor de $4\\ \\Omega$ conduz $\\dfrac{\\varepsilon}{24}$.",
    "A maior potência é a do resistor de $10\\ \\Omega$ superior: $P=10\\left(\\dfrac{\\varepsilon}{18}\\right)^2=\\dfrac{10\\varepsilon^2}{324}$. Impondo $P\\leq10\\ \\text{W}$: $\\varepsilon^2\\leq324$, ou seja, $\\varepsilon_{máx}=18\\ \\text{V}$ — **alternativa C**",
  ],
  // AFA 2017
  "800040816": [
    "Pense nas cores como uma escada de energia do fóton: quanto maior a frequência, maior o salto do elétron, pois $E=hf$.",
    "Na ordem de frequência crescente, as cores são vermelho, azul, anil e violeta; logo, o anil é o segundo salto mais energético.",
    "Na Figura 2, os saltos diminuem de I para IV, e o segundo maior é a transição II (do nível 4 para o nível 1).",
    "Portanto, o anil corresponde à transição II: **alternativa B**",
  ],
  // AFA 2016
  "800005315": [
    "Desenhe a esfera um pouquinho deslocada de O: a atração para Q fica inclinada e só a componente ao longo do eixo puxa a esfera de volta para O.",
    "Para $x\\ll D$, essa componente vale aproximadamente $F\\approx-\\dfrac{k|qQ|}{D^3}x$, ou seja, a esfera se comporta como uma mola de constante $k_{\\text{ef}}=\\dfrac{k|qQ|}{D^3}$.",
    "Substituindo, $k_{\\text{ef}}=\\dfrac{9\\times10^9\\cdot2{,}0\\times10^{-5}\\cdot3{,}0\\times10^{-6}}{3^3}=0{,}020\\ \\text{N/m}$.",
    "Com $m=0{,}080\\ \\text{kg}$, a pulsação é $\\omega=\\sqrt{\\dfrac{k_{\\text{ef}}}{m}}=\\sqrt{\\dfrac{0{,}020}{0{,}080}}=0{,}50\\ \\text{rad/s}=\\dfrac{1}{2}\\ \\text{rad/s}$: **alternativa C**",
  ],
  // AFA 2016
  "800005840": [
    "Olhe primeiro para a direção do campo: os lados CD e EF são paralelos a $\\vec B$, então a força magnética sobre eles é nula, pois $F=Bi\\ell\\operatorname{sen}0^\\circ=0$.",
    "Os outros dois lados, DE e CF, são perpendiculares a $\\vec B$ e conduzem correntes opostas; recebem forças verticais de mesmo módulo $Bi\\ell$ e sentidos contrários.",
    "Essas duas forças atuam à mesma distância média do eixo de rotação CD, logo seus torques em torno de CD se cancelam, qualquer que seja o valor instantâneo de $i$.",
    "Sem torque magnético resultante, a mola não é solicitada além do equilíbrio inicial e a espira permanece onde estava: **alternativa B**",
  ],
  // AFA 2016
  "800015794": [
    "O gráfico de energia cinética contra a queda $(h-y)$ é uma reta: o valor em $(h-y)=0$ é a energia do lançamento, e a subida da reta é a energia potencial perdida.",
    "Para a partícula 1, o gráfico dá $E_{c0}=2\\ \\text{J}$; com $m_1=1\\ \\text{kg}$, $v_1=\\sqrt{\\dfrac{2E_{c0}}{m_1}}=2\\ \\text{m/s}$, e como o raio é $2R$, $\\omega_1=\\dfrac{v_1}{2R}=\\dfrac{1}{R}$.",
    "Para a partícula 2, o gráfico marca $E_c=416\\ \\text{J}$ quando ela já caiu $20\\ \\text{m}$; descontando $m_2g\\cdot20=2\\cdot10\\cdot20=400\\ \\text{J}$, sobra $E_{c0}=16\\ \\text{J}$ no lançamento.",
    "Assim, $v_2=\\sqrt{\\dfrac{2\\cdot16}{2}}=4\\ \\text{m/s}$ e, com raio $R$, $\\omega_2=\\dfrac{4}{R}$; a razão é $\\dfrac{\\omega_2}{\\omega_1}=\\dfrac{4/R}{1/R}=4$: **alternativa D**",
  ],
  // AFA 2016
  "800022124": [
    "O coeficiente $\\alpha=13\\times10^{-6}\\ ^\\circ\\text{C}^{-1}$ diz, por definição, quanto cada metro de ferro cresce para cada grau de variação, pela relação $\\Delta L=\\alpha L\\Delta T$.",
    "Para $L=1{,}0\\ \\text{m}$ e $\\Delta T=1\\ ^\\circ\\text{C}$, vem $\\Delta L=13\\times10^{-6}\\ \\text{m}$, exatamente o que afirma a terceira opção.",
    "As demais erram nas contas: a barra de $10{,}0\\ \\text{m}$ com $\\Delta T=20\\ ^\\circ\\text{C}$ varia $2{,}6\\ \\text{mm}$ (não $2{,}6\\ \\text{cm}$), e $\\beta=2\\alpha=26\\times10^{-6}\\ ^\\circ\\text{C}^{-1}$, $\\gamma=3\\alpha=39\\times10^{-6}\\ ^\\circ\\text{C}^{-1}$.",
    "Logo, a afirmação correta é a da variação de $13\\times10^{-6}\\ \\text{m}$ por metro e por grau: **alternativa C**",
  ],
  // AFA 2016
  "800037682": [
    "Em gráfico $v\\times t$, quem está na frente é quem acumulou maior área sob a curva, pois a área é o deslocamento.",
    "De $t_0$ a $t_1$, B anda com a velocidade maior e abre uma vantagem igual à área do retângulo entre as duas curvas nesse intervalo.",
    "De $t_1$ a $t_3$, as curvas se cruzam simetricamente em $t_2$: o que A ganha depois do cruzamento compensa o que perdeu antes, e a vantagem de B continua a mesma.",
    "A partir de $t_3$, A passa a andar mais rápido que B exatamente com a mesma diferença de velocidades do primeiro trecho, gastando um intervalo igual para descontar a vantagem; o encontro ocorre em $t_4$: **alternativa A**",
  ],
  // AFA 2016
  "800040101": [
    "Imagine o balão como um 'buraco' no ar: o empuxo é o peso do ar deslocado, $E=d_{\\text{ar}}Vg$, enquanto o peso do balão é $P=mg$.",
    "Numericamente, $E=1{,}3\\cdot2{,}0\\cdot10=26\\ \\text{N}$ e $P=1{,}6\\cdot10=16\\ \\text{N}$; o empuxo vence por $10\\ \\text{N}$ para cima.",
    "Essa resultante acelera a massa de $1{,}6\\ \\text{kg}$: $a=\\dfrac{26-16}{1{,}6}=6{,}25\\ \\text{m/s}^2$, para cima.",
    "Portanto, ao ser liberado, o balão sobe com aceleração de $6{,}25\\ \\text{m/s}^2$: **alternativa B**",
  ],
  // AFA 2016
  "800040119": [
    "A energia que entra no gás é a dissipada no resistor: $Q=Ri^2t=1\\cdot(0{,}40)^2\\cdot750=120\\ \\text{J}$, pois $12{,}5\\ \\text{min}=750\\ \\text{s}$.",
    "Numa expansão isobárica de gás ideal, o trabalho é $W=nR\\Delta T$ e, para gás monoatômico, $\\Delta U=\\dfrac{3}{2}nR\\Delta T$; somando, $Q=\\dfrac{5}{2}nR\\Delta T$.",
    "Com $n=2\\ \\text{mol}$ e $R\\approx8\\ \\text{J/(mol K)}$, fica $120=\\dfrac{5}{2}\\cdot2\\cdot8\\cdot\\Delta T=40\\,\\Delta T$.",
    "Logo, $\\Delta T=3{,}0\\ ^\\circ\\text{C}$ (confere com o trabalho de levantar o êmbolo: $W=mg\\Delta h=6\\cdot10\\cdot0{,}80=48\\ \\text{J}=nR\\Delta T$): **alternativa C**",
  ],
  // AFA 2016
  "800040302": [
    "No pêndulo simples, quem manda no período é só o comprimento do fio, não a massa: $T=2\\pi\\sqrt{\\dfrac{L}{g}}$.",
    "Lendo os gráficos $x\\times t$, os períodos são $T_1=1\\ \\text{s}$, $T_2=2\\ \\text{s}$ e $T_3=4\\ \\text{s}$: cada pêndulo demora o dobro do anterior.",
    "Como $L=\\dfrac{gT^2}{4\\pi^2}$ e $g=\\pi^2\\ \\text{m/s}^2$, obtemos $L_1=\\dfrac{1}{4}\\ \\text{m}$, $L_2=1\\ \\text{m}$ e $L_3=4\\ \\text{m}$: dobrar o período quadruplica o comprimento.",
    "Assim, $L_1=\\dfrac{L_2}{4}$, $L_2=\\dfrac{L_3}{4}$ e $L_3=16L_1$: **alternativa C**",
  ],
  // AFA 2016 · Q50
  "800047567": [
    "Faça o balanço de energia da primeira descida: o bloco para na metade da rampa, então sua energia cinética inicial mais a potencial perdida na meia descida foram consumidas pelo atrito nesse trecho.",
    "Escrevendo $\\dfrac{mv_0^2}{2}+\\dfrac{mgh}{2}=W_{\\text{at, metade}}$, o trabalho do atrito na rampa inteira é o dobro: $W_{\\text{at}}=mv_0^2+mgh$.",
    "Para chegar ao fim parando, a nova energia cinética deve pagar o atrito total menos a ajuda da gravidade na descida completa: $\\dfrac{mv^2}{2}=W_{\\text{at}}-mgh=mv_0^2$.",
    "Logo, $v^2=2v_0^2$, ou seja, a velocidade mínima de lançamento é $\\sqrt{2}\\,v_0$: **alternativa A**",
  ],
  // AFA 2016 · Q55
  "800047569": [
    "A água precisa receber $Q=mc\\Delta T=1000\\cdot1\\cdot90=9{,}0\\times10^4\\ \\text{cal}$ para ir de $10\\ ^\\circ\\text{C}$ a $100\\ ^\\circ\\text{C}$.",
    "Como só $20\\%$ do calor da queima é aproveitado, o carvão deve liberar $\\dfrac{9{,}0\\times10^4}{0{,}20}=4{,}5\\times10^5\\ \\text{cal}$; a $6000\\ \\text{cal/g}$, são $\\dfrac{4{,}5\\times10^5}{6000}=75\\ \\text{g}$ de carvão.",
    "A potência média emitida pelo braseiro é esse calor total dividido pelo tempo: $P=\\dfrac{4{,}5\\times10^5\\ \\text{cal}\\cdot4\\ \\text{J/cal}}{600\\ \\text{s}}=3000\\ \\text{W}$.",
    "Portanto, massa de $75\\ \\text{g}$ e potência de $3000\\ \\text{W}$: **alternativa D**",
  ],
  // AFA 2015 · Q50
  "800038680": [
    "Na curva, é o atrito estático com o assoalho que 'segura' a caixa e faz o papel de força centrípeta: $F_{\\text{at}}=\\dfrac{mv^2}{R}$.",
    "O atrito estático tem teto $F_{\\text{at, máx}}=\\mu_e mg$; no limite do escorregamento, $\\dfrac{mv^2}{R}=\\mu_e mg$, e a massa cancela: $v=\\sqrt{\\mu_e gR}$.",
    "Usando o coeficiente estático $\\mu_e=0{,}5$ (o cinético só valeria depois de escorregar), $v=\\sqrt{0{,}5\\cdot10\\cdot51{,}2}=\\sqrt{256}=16\\ \\text{m/s}$.",
    "Logo, a velocidade máxima sem a caixa escorregar é $16{,}0\\ \\text{m/s}$: **alternativa B**",
  ],
  // AFA 2015 · Q52
  "800004808": [
    "Como as rampas estão livres sobre o piso sem atrito, cada conjunto esfera–rampa conserva a quantidade de movimento horizontal e também a energia mecânica: a esfera não chega à base com $\\sqrt{2gR}$, porque parte da energia $mgR$ vira energia cinética da rampa que recua.",
    "Para uma esfera de massa $m$ numa rampa de massa $M$ que sai com velocidade $V$, as duas conservações dão $mv=MV$ e $mgR=\\dfrac{mv^2}{2}+\\dfrac{MV^2}{2}$, de onde $V^2=\\dfrac{2mgR}{M(M+m)}$: a razão $m_1/m_2$ depende dos valores das velocidades das rampas lidas nos gráficos $x\\times t$, e não apenas de elas serem iguais ou não.",
    "Mesmo supondo, como sugere a leitura usual dos gráficos, que as duas rampas saiam com a mesma velocidade $V$, a relação acima daria $\\dfrac{m_1}{m_2}=\\dfrac{200-2V^2}{4(200-V^2)}\\leq\\dfrac{1}{4}$, valor que não aparece entre as opções $\\dfrac{1}{2}$, $1$, $2$ e $\\dfrac{3}{2}$.",
    "Portanto, do jeito que está enunciada (e sem os gráficos $x\\times t$ na figura), a questão não tem alternativa fisicamente válida e precisa ser adaptada antes de entrar no acervo.",
  ],
  // AFA 2015 · Q53
  "800004499": [
    "No macaco hidráulico, a pressão se transmite igual aos dois pistões; a força cresce na proporção das áreas, e área cresce com o quadrado do raio.",
    "O fator de multiplicação é $\\dfrac{A_B}{A_A}=\\left(\\dfrac{R_B}{R_A}\\right)^2=\\left(\\dfrac{240}{60}\\right)^2=16$.",
    "Levantando devagar, sem atrito, o trabalho da força $F$ vira energia potencial do veículo: $W=mgh=1000\\cdot10\\cdot2=2{,}0\\times10^4\\ \\text{J}$ (a força menor apenas percorre uma distância $16$ vezes maior).",
    "Logo, fator $16$ e trabalho de $2{,}0\\times10^4\\ \\text{J}$: **alternativa C**",
  ],
  // AFA 2015 · Q54
  "800022125": [
    "A água é a exceção que organiza a questão: aquecendo de $1\\ ^\\circ\\text{C}$ a $7\\ ^\\circ\\text{C}$, ela primeiro contrai até $4\\ ^\\circ\\text{C}$ e depois dilata, então (01) é falsa e, como a densidade faz o caminho inverso, (05) também é falsa.",
    "A proposição (02) é verdadeira: o orifício dilata como se fosse feito do material da placa, e sua área aumenta.",
    "A (03) é falsa, porque o volume transbordado mede a dilatação aparente, já que o frasco também dilata; a (04) é verdadeira, pois o pirex, de menor coeficiente, sofre menos tensão no choque térmico.",
    "A (06) é verdadeira: os três lados crescem na mesma proporção, o triângulo fica semelhante a si mesmo e os ângulos não mudam. Somando as corretas, $02+04+06=12$: **alternativa D**",
  ],
  // AFA 2015 · Q55
  "800037693": [
    "Antes de montar a equação, teste a hipótese de o gelo derreter por completo e tudo terminar a $0\\ ^\\circ\\text{C}$.",
    "Para levar $600\\ \\text{g}$ de gelo de $-10\\ ^\\circ\\text{C}$ a $0\\ ^\\circ\\text{C}$ e derretê-lo: $Q=600\\cdot0{,}5\\cdot10+600\\cdot80=3000+48000=51000\\ \\text{cal}$.",
    "Quem fornece esse calor é o refrigerante ($2000\\ \\text{g}$) mais o recipiente ($40\\ \\text{cal/}^\\circ\\text{C}$), esfriando de $25\\ ^\\circ\\text{C}$ a $0\\ ^\\circ\\text{C}$: $Q=(2000\\cdot1+40)\\cdot25=51000\\ \\text{cal}$, exatamente o necessário.",
    "As contas fecham no limite: o gelo acaba de derreter e o equilíbrio fica a $0{,}0\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // AFA 2015 · Q56
  "800022411": [
    "Em gás ideal, a temperatura absoluta acompanha o produto $pV$; basta seguir o diagrama estado a estado, sempre em kelvin.",
    "No estado A, $T_A=27+273=300\\ \\text{K}$. De A para B o volume é constante e a pressão dobra ($2{,}0\\to4{,}0\\ \\text{atm}$), logo $T_B=600\\ \\text{K}$.",
    "De B para C a pressão é constante e o volume dobra ($4{,}0\\to8{,}0\\ \\text{L}$), logo $T_C=1200\\ \\text{K}$.",
    "De C para D a transformação é isotérmica, então $T_D=T_C=1200\\ \\text{K}=927\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // AFA 2015 · Q59
  "800004514": [
    "A esfera desliza sempre à mesma distância $R$ da carga fixa no centro, então a força elétrica é radial e não realiza trabalho; quem acelera a esfera de A até D é só a gravidade.",
    "Caindo a altura $R=0{,}60\\ \\text{m}$, $mgR=\\dfrac{mv^2}{2}$ dá $v^2=2gR=12\\ \\text{m}^2/\\text{s}^2$.",
    "No ponto mais baixo, a resultante para o centro (para cima) é $N-mg-F_e=\\dfrac{mv^2}{R}$, com $F_e=\\dfrac{kqQ}{R^2}=\\dfrac{9\\times10^9\\cdot1\\times10^{-6}\\cdot4\\times10^{-6}}{0{,}60^2}=0{,}10\\ \\text{N}$ apontando para baixo, pois as cargas se repelem.",
    "Assim, $N=mg+F_e+\\dfrac{mv^2}{R}=0{,}10+0{,}10+\\dfrac{0{,}010\\cdot12}{0{,}60}=0{,}40\\ \\text{N}$: **alternativa B**",
  ],
  // AFA 2015 · Q60
  "800040118": [
    "Primeiro redesenhe o circuito pelos nós: o fio diagonal liga o canto superior direito ao terminal inferior, colocando o resistor de cima ($11\\ \\Omega$) em paralelo com o da esquerda ($11\\ \\Omega$), enquanto os resistores da direita e de baixo ficam entre pontos de mesmo potencial e não conduzem.",
    "A resistência equivalente é, então, $R_{\\text{eq}}=\\dfrac{11\\cdot11}{11+11}=5{,}5\\ \\Omega$, e a potência dissipada vale $P=\\dfrac{U^2}{R_{\\text{eq}}}=\\dfrac{110^2}{5{,}5}=2200\\ \\text{W}$.",
    "A vazão de $1{,}32\\ \\text{L/min}$ corresponde a $22\\ \\text{g}$ de água por segundo; em cada segundo, $2200\\ \\text{J}=550\\ \\text{cal}$ aquecem essa massa.",
    "Logo, $\\Delta T=\\dfrac{Q}{mc}=\\dfrac{550}{22\\cdot1{,}0}=25\\ ^\\circ\\text{C}$: **alternativa A**",
  ],
  // AFA 2015 · Q63
  "800040784": [
    "A espira girando no campo funciona como um gerador: o fluxo é $\\Phi=BA\\cos(\\omega_p t)$ e a tensão induzida tem amplitude $\\varepsilon_{\\text{máx}}=BA\\omega_p$, onde $\\omega_p$ é a velocidade angular da polia (e da espira).",
    "O voltímetro marca o valor eficaz, $\\varepsilon_{\\text{ef}}=\\dfrac{\\varepsilon_{\\text{máx}}}{\\sqrt{2}}=10\\ \\text{V}$; assim, $\\omega_p=\\dfrac{10\\sqrt{2}}{BA}=\\dfrac{10\\sqrt{2}}{1{,}0\\cdot0{,}5}=20\\sqrt{2}\\ \\text{rad/s}$.",
    "Sem deslizamento, a velocidade tangencial no contato é a mesma para roda e polia: $\\omega R=\\omega_p r$, ou seja, $\\omega=\\omega_p\\dfrac{r}{R}=\\dfrac{20\\sqrt{2}}{\\sqrt{2}}=20\\ \\text{rad/s}$.",
    "Portanto, a velocidade angular da roda é $20\\ \\text{rad/s}$: **alternativa C**",
  ],
  // AFA 2015 · Q64
  "800040818": [
    "Cada comprimento de onda emitido corresponde a um salto entre dois dos três níveis, com $\\dfrac{hc}{\\lambda}=\\Delta E$: salto maior, comprimento de onda menor.",
    "O maior salto é $E_3-E_1$, que gera o menor comprimento, $\\lambda_A$; o menor salto é $E_3-E_2$ (níveis 3 e 2 bem próximos no diagrama), que gera o maior comprimento, $\\lambda_C$.",
    "Escrevendo $\\lambda_A=\\dfrac{hc}{E_3-E_1}$ e $\\lambda_C=\\dfrac{hc}{E_3-E_2}$, o fator $hc$ cancela na razão.",
    "Logo, $\\dfrac{\\lambda_A}{\\lambda_C}=\\dfrac{E_3-E_2}{E_3-E_1}$: **alternativa C**",
  ],
  // AFA 2014 · Q49
  "800038678": [
    "A ideia é usar o objeto como um relógio: ele é lançado para trás justamente para cancelar a velocidade horizontal que tinha junto com a moto. Em relação ao solo, ele só cai, na vertical, de A até B, ou seja, de uma altura igual ao diâmetro do looping, $2R$.",
    "Numa queda livre dessa altura, o tempo de queda sai de $2R=\\dfrac{1}{2}gt^{2}$, isto é, $t=2\\sqrt{\\dfrac{R}{g}}$. Nesse mesmo tempo, a moto, com velocidade constante $v$, percorre meia circunferência, de A até B: $\\pi R=vt$.",
    "Igualando os tempos, $\\dfrac{\\pi R}{v}=2\\sqrt{\\dfrac{R}{g}}$, o que dá $v^{2}=\\dfrac{\\pi^{2}Rg}{4}$. Com $\\pi^{2}=10$, fica $v^{2}=2{,}5\\,Rg$: a moto está bem mais rápida que o mínimo do looping.",
    "No ponto mais alto, peso e normal apontam para o centro e juntos fazem o papel de resultante centrípeta: $N+P=\\dfrac{mv^{2}}{R}=2{,}5\\,mg=2{,}5\\,P$. Logo $N=1{,}5\\,P$ e $\\dfrac{N}{P}=1{,}5$, **alternativa C**.",
  ],
  // AFA 2014 · Q51
  "800040007": [
    "Desenhe o triângulo formado pelas duas articulações e pela junção barra–mola: a base mede $2L_{0}$, a barra mede $L_{0}$ e, na posição de equilíbrio da figura, a mola fica perpendicular à barra. Um triângulo retângulo de hipotenusa $2L_{0}$ e cateto $L_{0}$ tem o outro cateto, o comprimento da mola, igual a $\\sqrt{(2L_{0})^{2}-L_{0}^{2}}=\\sqrt{3}\\,L_{0}$.",
    "Como o comprimento natural da mola é $L_{0}$, ela está esticada de $\\Delta x=\\sqrt{3}\\,L_{0}-L_{0}=(\\sqrt{3}-1)L_{0}$, e puxa a extremidade da barra com força $F=k(\\sqrt{3}-1)L_{0}$, perpendicular à barra.",
    "Para a barra não girar, os torques em relação à sua articulação se cancelam. O torque da mola é $F\\cdot L_{0}$. O peso $mg$ atua no meio da barra; nesse triângulo a barra faz $60^{\\circ}$ com a horizontal, então o braço horizontal do peso é $\\dfrac{L_{0}}{2}\\cos 60^{\\circ}=\\dfrac{L_{0}}{4}$, e o torque do peso é $mg\\dfrac{L_{0}}{4}$.",
    "Igualando: $k(\\sqrt{3}-1)L_{0}\\cdot L_{0}=mg\\dfrac{L_{0}}{4}$, ou seja, $k=\\dfrac{mg}{4L_{0}(\\sqrt{3}-1)}=\\dfrac{mgL_{0}^{-1}}{4(\\sqrt{3}-1)}$, **alternativa A**.",
  ],
  // AFA 2014 · Q52
  "800037671": [
    "O rendimento de Carnot só depende das temperaturas absolutas: quanto maior o salto entre fonte quente e fria, melhor. Convertendo a máquina 1: $227^{\\circ}\\text{C}=500\\ \\text{K}$ e $527^{\\circ}\\text{C}=800\\ \\text{K}$, logo $\\eta_{1}=1-\\dfrac{500}{800}=0{,}375$. A máquina 2 já está em kelvin: $\\eta_{2}=1-\\dfrac{227}{527}\\approx 0{,}57$. A máquina 2 rende mais: afirmativa I verdadeira.",
    "Na II, trabalho é a fração aproveitada do calor retirado: $W=\\eta_{1}Q_{q}$, então $Q_{q}=\\dfrac{2000}{0{,}375}\\approx 5333\\ \\text{J}$, e não $6000\\ \\text{J}$. Afirmativa II falsa.",
    "Na III, o calor rejeitado guarda a mesma proporção das temperaturas: $\\dfrac{Q_{f}}{Q_{q}}=\\dfrac{T_{f}}{T_{q}}=\\dfrac{227}{527}$. Com $Q_{q}=4000\\ \\text{J}$, vem $Q_{f}=4000\\cdot\\dfrac{227}{527}\\approx 1723\\ \\text{J}$, aproximadamente $1720\\ \\text{J}$. Afirmativa III verdadeira.",
    "Na IV, para o mesmo calor retirado, quem rende mais rejeita menos, pois sobra menos desperdício. Como $\\eta_{2}>\\eta_{1}$, a máquina 2 rejeita menos calor que a 1: afirmativa IV falsa. São corretas apenas I e III, **alternativa B**.",
  ],
  // AFA 2014 · Q53
  "800041681": [
    "A balança compara o peso aparente do corpo com o peso da massa do outro prato. O que a balança 'desconta' é o empuxo, igual ao peso do líquido deslocado. A $0^{\\circ}\\text{C}$, portanto, $m_{1}=M-\\mu_{0}V_{0}$, ou seja, a massa de líquido deslocado é $M-m_{1}=\\mu_{0}V_{0}$.",
    "Ao aquecer até $x$, duas coisas mudam ao mesmo tempo: o corpo incha, $V=V_{0}(1+\\gamma x)$, e o líquido fica menos denso, $\\mu=\\dfrac{\\mu_{0}}{1+\\gamma_{\\ell}x}$, onde $\\gamma_{\\ell}$ é a dilatação real do líquido que queremos achar.",
    "A nova massa deslocada é $M-m_{2}=\\mu V=(M-m_{1})\\dfrac{1+\\gamma x}{1+\\gamma_{\\ell}x}$. Repare que numerador e denominador competem: se o líquido dilatasse igual ao corpo, $m_{2}$ seria igual a $m_{1}$.",
    "Isolando $\\gamma_{\\ell}$: $(M-m_{2})(1+\\gamma_{\\ell}x)=(M-m_{1})(1+\\gamma x)$, donde $\\gamma_{\\ell}x=\\dfrac{m_{2}-m_{1}}{M-m_{2}}+\\dfrac{M-m_{1}}{M-m_{2}}\\gamma x$. Dividindo por $x$, $\\gamma_{\\ell}=\\left(\\dfrac{m_{2}-m_{1}}{M-m_{2}}\\right)\\dfrac{1}{x}+\\left(\\dfrac{M-m_{1}}{M-m_{2}}\\right)\\gamma$, **alternativa A**.",
  ],
  // AFA 2014 · Q54
  "800039015": [
    "A ideia de Joule é transformar energia mecânica em calor: cada queda entrega à água a energia potencial perdida pelos dois corpos. Adotando $g=10\\ \\text{m/s}^{2}$, numa queda a perda é $(M_{1}+M_{2})g h=(6{,}0+4{,}0)\\cdot 10\\cdot 2{,}0=200\\ \\text{J}$; como a queda é com velocidade constante, nada vira energia cinética, tudo vai para as pás.",
    "Repetindo 40 vezes, a água recebe $Q=40\\cdot 200=8000\\ \\text{J}$.",
    "Para aquecer $1{,}0\\ \\text{kg}=1000\\ \\text{g}$ de água com $c=4{,}0\\ \\text{J/g}^{\\circ}\\text{C}$, cada grau custa $1000\\cdot 4{,}0=4000\\ \\text{J}$. Logo $\\Delta\\theta=\\dfrac{8000}{4000}=2{,}0^{\\circ}\\text{C}$, **alternativa A**.",
  ],
  // AFA 2014 · Q55
  "800037659": [
    "Leia o diagrama: cada ciclo de Carnot tem duas isotermas e duas adiabáticas. No ciclo 1, AB é isoterma a $T_{1}=500\\ \\text{K}$, CD é isoterma a $T_{2}=400\\ \\text{K}$ e BC e DA são adiabáticas. No ciclo 2, EF está a $T_{3}=300\\ \\text{K}$, GH a $T_{4}=100\\ \\text{K}$ e FG e HE são adiabáticas.",
    "Numa adiabática reversível não há troca de calor, então a variação de entropia é nula: BC, DA, FG e HE têm $\\Delta S=0$, o que derruba a alternativa a. Nas isotermas, expandir (AB e EF) aumenta a entropia e comprimir (CD e GH) diminui — o contrário do que diz a alternativa b.",
    "Num ciclo completo o gás volta ao estado inicial, logo $\\Delta S=0$ nos dois ciclos. Para o ciclo 1 vale $\\dfrac{Q_{1}}{Q_{2}}=\\dfrac{T_{1}}{T_{2}}=\\dfrac{500}{400}=\\dfrac{5}{4}$, mas a alternativa c erra ao afirmar variação de entropia não nula no ciclo.",
    "Para o ciclo 2, $\\Delta S=0$ e $\\dfrac{Q'_{1}}{Q'_{2}}=\\dfrac{T_{3}}{T_{4}}=\\dfrac{300}{100}=3$, isto é, $Q'_{1}=3Q'_{2}$, **alternativa D**.",
  ],
  // AFA 2014 · Q56
  "800040301": [
    "Os dois sistemas têm a mesma massa e a mesma amplitude, mas o gráfico mostra que B oscila mais rápido: o período de B (curva tracejada) é menor, logo $\\omega_{B}>\\omega_{A}$. Como a energia total do MHS é $\\dfrac{1}{2}m\\omega^{2}A^{2}$, o sistema B guarda mais energia no total.",
    "Em $t_{1}$ os dois estão na mesma posição $x$, perto do extremo. A energia potencial, $\\dfrac{1}{2}m\\omega^{2}x^{2}$, já é maior para B; e a cinética, que é o que resta da total, $\\dfrac{1}{2}m\\omega^{2}(A^{2}-x^{2})$, também é maior para B. Portanto $E_{CA}<E_{CB}$, eliminando as alternativas a e c.",
    "Em $t_{2}$ os dois voltam a estar na mesma posição, agora perto do extremo negativo, com o mesmo $|x|$. A energia potencial depende de $\\omega^{2}x^{2}$: com o mesmo $x$ e $\\omega_{B}$ maior, $E_{PB}>E_{PA}$, **alternativa D**.",
  ],
  // AFA 2014 · Q59
  "800039073": [
    "Desenhe o triângulo da figura: A e C são os vértices da base, B é o topo, e os ângulos da base valem $\\alpha$, maior que $45^{\\circ}$. Sobre $q_{C}$ atuam duas forças: a de $q_{A}$, ao longo da base AC, e a de $q_{B}$, ao longo do lado BC. A resultante deve ser perpendicular ao lado AB e apontar para dentro do triângulo.",
    "Para a resultante ser perpendicular a AB, a componente dela ao longo de AB tem que se anular. Projetando as duas forças na direção de AB: a força de A contribui com $\\pm F_{A}\\cos\\alpha$ e a de B com $\\pm F_{B}\\cos 2\\alpha$. Como $\\alpha>45^{\\circ}$, $\\cos 2\\alpha$ é negativo, e o cancelamento só acontece se os sinais forem iguais: $q_{A}$ e $q_{B}$ têm o mesmo sinal em relação a $q_{C}$, ou seja, $\\dfrac{q_{A}}{q_{B}}>0$ (na verdade, o sentido para dentro mostra que ambos têm sinal oposto ao de $q_{C}$).",
    "Do cancelamento, em módulo, $F_{A}\\cos\\alpha=F_{B}|\\cos 2\\alpha|$. Agora entra a geometria das distâncias: a base vale $AC=2\\cdot BC\\cos\\alpha$, então, pela lei de Coulomb, $\\dfrac{F_{A}}{F_{B}}=\\dfrac{|q_{A}|}{|q_{B}|}\\cdot\\dfrac{BC^{2}}{AC^{2}}=\\dfrac{|q_{A}|/|q_{B}|}{4\\cos^{2}\\alpha}$.",
    "Juntando: $\\dfrac{q_{A}}{q_{B}}=4\\cos^{2}\\alpha\\cdot\\dfrac{F_{A}}{F_{B}}$. Como $\\cos^{2}\\alpha<1$, resulta $0<\\dfrac{q_{A}}{q_{B}}<4\\dfrac{F_{A}}{F_{B}}$, **alternativa C**.",
  ],
  // AFA 2014 · Q63
  "800005652": [
    "Quem está dentro da nave mede o tempo próprio do balanço, $T_{0}$, e o comprimento próprio da nave. Romeu, vendo a nave passar a $0{,}5c$, mede o relógio de bordo andando mais devagar e a nave encurtada na direção do movimento — os dois efeitos são governados pelo mesmo fator $\\gamma$.",
    "Calculando o fator: $\\gamma=\\dfrac{1}{\\sqrt{1-(0{,}5)^{2}}}=\\dfrac{1}{\\sqrt{0{,}75}}=\\dfrac{2}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}}{3}\\approx 1{,}15$.",
    "O período medido por Romeu é dilatado: $T=\\gamma T_{0}=\\dfrac{2\\sqrt{3}}{3}T_{0}$. Já o comprimento que Romeu mede, $L$, é o comprimento próprio contraído, $L=\\dfrac{L_{\\text{Julieta}}}{\\gamma}$; logo o comprimento medido por Julieta é $L_{\\text{Julieta}}=\\gamma L=\\dfrac{2\\sqrt{3}}{3}L$.",
    "Portanto, respectivamente, $T=\\dfrac{2\\sqrt{3}}{3}T_{0}$ e comprimento de Julieta $\\dfrac{2\\sqrt{3}}{3}L$, **alternativa A**.",
  ],
  // AFA 2014 · Q64
  "800040819": [
    "No efeito fotoelétrico, o fóton precisa pagar a função trabalho $\\omega$ para arrancar o elétron: só funciona se a energia do fóton, $E=hf$, for pelo menos $\\omega$. Para luz visível, a maior energia é a do violeta, com $f\\approx 7{,}5\\times 10^{14}\\ \\text{Hz}$ (o vermelho, de menor energia, tem $f\\approx 4{,}0\\times 10^{14}\\ \\text{Hz}$).",
    "Com $h=4{,}1\\times 10^{-15}\\ \\text{eV}\\cdot\\text{s}$, o fóton violeta carrega $E=4{,}1\\times 10^{-15}\\cdot 7{,}5\\times 10^{14}\\approx 3{,}1\\ \\text{eV}$, e o vermelho, $E\\approx 1{,}6\\ \\text{eV}$. Ou seja, com luz visível só dá para vencer funções trabalho de até cerca de $3{,}1\\ \\text{eV}$.",
    "Da tabela: platina $6{,}4\\ \\text{eV}$, prata $4{,}7\\ \\text{eV}$ e chumbo $4{,}1\\ \\text{eV}$ estão acima do limite — precisariam de ultravioleta. Só o sódio, com $\\omega=2{,}3\\ \\text{eV}$, é arrancado por luz visível (azul/violeta). **alternativa B**.",
  ],
  // AFA 2013
  "800003759": [
    "No gráfico, as duas retas são paralelas: para o mesmo aquecimento $\\Delta\\theta$, as duas barras alongam exatamente o mesmo tanto, $\\Delta L$. O que muda é o comprimento inicial: a barra A parte de $\\ell$ e a barra B, de $2\\ell$, como mostra o eixo vertical.",
    "O alongamento é proporcional ao comprimento inicial: $\\Delta L=L_{0}\\alpha\\Delta\\theta$. Igualando os alongamentos, $\\ell\\,\\alpha_{A}\\Delta\\theta=2\\ell\\,\\alpha_{B}\\Delta\\theta$.",
    "Cancelando $\\ell$ e $\\Delta\\theta$, sobra $\\alpha_{A}=2\\alpha_{B}$, ou seja, $\\dfrac{\\alpha_{A}}{\\alpha_{B}}=2{,}00$, **alternativa D**. A intuição: a barra mais curta precisa dilatar 'o dobro por unidade de comprimento' para acompanhar a outra.",
  ],
  // AFA 2013
  "800003896": [
    "No gráfico $S\\times t$, a inclinação da curva é a velocidade. A partícula b descreve uma parábola com vértice em $t=4\\ \\text{s}$: ali a velocidade dela é zero. Como ela partiu com $8\\ \\text{m/s}$ e parou em $4\\ \\text{s}$ com aceleração constante, $a_{b}=\\dfrac{0-8}{4}=-2\\ \\text{m/s}^{2}$.",
    "Em $t=3\\ \\text{s}$, a velocidade de b vale $v_{b}=8-2\\cdot 3=2\\ \\text{m/s}$. É nesse instante que a reta de a tangencia a parábola de b: tangenciar significa ter a mesma inclinação, logo a partícula a, que anda com velocidade constante, tem $v_{a}=2\\ \\text{m/s}$.",
    "De $t=0$ até $t=4\\ \\text{s}$, a partícula a percorre $\\Delta S=v_{a}\\Delta t=2\\cdot 4=8{,}0\\ \\text{m}$, **alternativa D**.",
  ],
  // AFA 2013
  "800005448": [
    "A fase de uma onda se repete a cada comprimento de onda: superfícies separadas por $\\lambda$ (ou múltiplo inteiro) vibram juntas, em fase; separadas por $\\lambda/2$ (ou múltiplo ímpar de $\\lambda/2$), vibram em oposição de fase. Na figura, $\\beta$ está a $\\lambda$ de $\\alpha$ e a $\\lambda/2$ de $\\gamma$.",
    "Então $\\alpha$ e $\\beta$, separadas por $\\lambda$, estão em fase. Já $\\beta$ e $\\gamma$, separadas por $\\lambda/2$, estão em oposição; e $\\alpha$ e $\\gamma$, separadas por $\\lambda+\\lambda/2=\\dfrac{3\\lambda}{2}$, também estão em oposição.",
    "Conferindo: I é falsa (nem todas estão em oposição, pois $\\alpha$ e $\\beta$ estão em fase); II é falsa ($\\alpha$ e $\\gamma$ estão em oposição); III é verdadeira (só $\\alpha$ e $\\beta$ estão em fase); IV é falsa (a oposição não é só entre $\\gamma$ e $\\beta$, também há entre $\\alpha$ e $\\gamma$). Verdadeira apenas a III, **alternativa C**.",
  ],
  // AFA 2013
  "800005850": [
    "Os termômetros são idênticos — mesmo tubo, mesmo álcool —, só muda a graduação pintada no vidro. Medindo o mesmo sistema, a coluna de álcool sobe exatamente até a mesma altura nos dois; o que muda é o número que se lê nessa altura. Isso elimina as alternativas c (na parte do 'sempre diferentes') e d.",
    "Os valores numéricos podem até coincidir: a $-40^{\\circ}\\text{C}$ corresponde $-40^{\\circ}\\text{F}$, então a alternativa a, que diz 'nunca', é falsa.",
    "Resta comparar o tamanho do grau: entre o gelo e o vapor são $100$ graus Celsius e $180$ graus Fahrenheit para a mesma subida da coluna. Cada grau Celsius corresponde a $\\dfrac{180}{100}=1{,}8$ grau Fahrenheit, ou seja, a unidade Celsius é $1{,}8$ vez maior, **alternativa B**.",
  ],
  // AFA 2013
  "800040099": [
    "Na figura 1, sem líquido, quem segura a esfera é só o fundo do recipiente: $N_{1}$ equilibra o peso, $N_{1}=\\mu_{1}Vg$.",
    "Conforme o líquido entra, o empuxo vai aliviando o apoio. Na figura 2, com metade da esfera submersa, ela está em equilíbrio já sem precisar do fundo — o empuxo de meio volume equilibra o peso inteiro: $\\mu\\dfrac{V}{2}g=\\mu_{1}Vg$, o que revela que o líquido é o dobro mais denso que a esfera, $\\mu=2\\mu_{1}$.",
    "Com o recipiente cheio (figura 3), o empuxo sobre o volume todo é $\\mu Vg=2\\mu_{1}Vg$, o dobro do peso. A esfera é empurrada contra a superfície superior, que precisa segurar o excesso: $N_{2}=2\\mu_{1}Vg-\\mu_{1}Vg=\\mu_{1}Vg=N_{1}$.",
    "Portanto $\\dfrac{N_{2}}{N_{1}}=1$, **alternativa B**.",
  ],
  // AFA 2013 · Q41
  "800003696": [
    "Organize os dados: $|\\vec{A}|=6u$, $|\\vec{B}|=8u$, $\\vec{S}=\\vec{A}+\\vec{B}$ com $|\\vec{S}|=10u$, e $\\vec{D}=\\vec{A}+\\vec{C}$ com módulo nulo. Queremos $|\\vec{F}|$, onde $\\vec{R}=\\vec{B}+\\vec{C}$ e $\\vec{F}=\\vec{S}+\\vec{R}$.",
    "Se $\\vec{A}+\\vec{C}$ é o vetor nulo, então $\\vec{C}$ é exatamente o oposto de $\\vec{A}$: $\\vec{C}=-\\vec{A}$. É essa a chave da questão — o resto é só substituir.",
    "Substituindo: $\\vec{F}=\\vec{S}+\\vec{R}=(\\vec{A}+\\vec{B})+(\\vec{B}+\\vec{C})=\\vec{A}+2\\vec{B}+\\vec{C}=2\\vec{B}$, pois $\\vec{A}+\\vec{C}$ se cancela. Logo $|\\vec{F}|=2|\\vec{B}|=2\\cdot 8u=16u$, **alternativa A**. (O dado $|\\vec{S}|=10u$ só confirma que $\\vec{A}\\perp\\vec{B}$, pelo triângulo 6–8–10, mas nem é necessário.)",
  ],
  // AFA 2013 · Q42
  "800041273": [
    "Primeiro conte as voltas enquanto o fio desenrola: o fio tem $10\\pi\\ \\text{m}$ e cada volta da polia A (raio $1\\ \\text{m}$) desenrola $2\\pi\\cdot 1=2\\pi\\ \\text{m}$. São $\\dfrac{10\\pi}{2\\pi}=5$ voltas de A nessa fase.",
    "Depois que o fio solta, a polia C ainda dá $n$ voltas até parar. A correia transmite o mesmo arco para B: C desenrola $n\\cdot 2\\pi\\cdot 10$ de correia, e B, de raio $2\\ \\text{m}$, gira $\\dfrac{n\\cdot 2\\pi\\cdot 10}{2\\pi\\cdot 2}=5n$ voltas. Como A e B são coaxiais, A também dá $5n$ voltas nessa fase. Total de A: $5+5n=5(n+1)$ voltas.",
    "Para a aceleração, leia o gráfico da figura 3: no instante em que o fio solta, a polia D tem $\\omega_{D}=2\\pi\\ \\text{rad/s}$. D e C são coaxiais, logo $\\omega_{C}=2\\pi\\ \\text{rad/s}$ e a correia anda a $v=\\omega_{C}R_{C}=2\\pi\\cdot 10=20\\pi\\ \\text{m/s}$.",
    "Essa é a velocidade da borda de B, então $\\omega_{B}=\\dfrac{20\\pi}{2}=10\\pi\\ \\text{rad/s}$, e A, coaxial com B, termina a fase de puxada com $\\omega_{A}=10\\pi\\ \\text{rad/s}$, ou seja, borda a $v_{A}=10\\pi\\cdot 1=10\\pi\\ \\text{m/s}$. Partindo do repouso e percorrendo o comprimento do fio, $10\\pi\\ \\text{m}$, com aceleração constante: $v_{A}^{2}=2a\\cdot 10\\pi$, isto é, $100\\pi^{2}=20\\pi a$, donde $a=5\\pi\\ \\text{m/s}^{2}$. Resposta: $5(n+1)$ voltas e $5\\pi\\ \\text{m/s}^{2}$, **alternativa A**.",
  ],
  // AFA 2013 · Q46
  "800004212": [
    "Na iminência de perder o contato, a normal da pista some: sobram só o peso e a tração do fio, que é paralelo à superfície inclinada. Da figura, o fio de comprimento $\\ell$ sobe $\\ell/2$ até a articulação, então $\\sin\\theta=\\dfrac{\\ell/2}{\\ell}=\\dfrac{1}{2}$, ou seja, $\\theta=30^{\\circ}$, e o raio da trajetória circular é a projeção horizontal do fio, $R=\\ell\\cos 30^{\\circ}=\\dfrac{\\sqrt{3}}{2}\\ell$.",
    "Na vertical, nada acelera: a componente vertical da tração segura o peso, $T\\sin 30^{\\circ}=mg$, logo $T=2mg$.",
    "Na horizontal, a componente da tração aponta para o centro C e faz o papel de resultante centrípeta: $T\\cos 30^{\\circ}=\\dfrac{mv^{2}}{R}$. Substituindo $T=2mg$ e $R=\\dfrac{\\sqrt{3}}{2}\\ell$: $2mg\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{mv^{2}}{\\sqrt{3}\\ell/2}$, o que dá $v^{2}=\\dfrac{3}{2}g\\ell$.",
    "Portanto $v=\\sqrt{\\dfrac{3g\\ell}{2}}$, **alternativa A**.",
  ],
  // AFA 2013 · Q48
  "800048136": [
    "Leia o gráfico como um retângulo: em $A$, $p=1{,}0\\times10^{5}\\ \\text{N/m}^{2}$ e $V=0{,}2\\ \\text{m}^{3}$; em $B$ a pressão dobra sem mudar o volume; em $C$ o volume dobra para $0{,}4\\ \\text{m}^{3}$; em $D$ volta-se à pressão inicial. O trabalho do ciclo é a área interna desse retângulo: $\\tau=(2{,}0-1{,}0)\\times10^{5}\\times(0{,}4-0{,}2)=2{,}0\\times10^{4}\\ \\text{J}$.",
    "A temperatura em $A$ é $T_A=227+273=500\\ \\text{K}$. De $A$ para $B$, o volume fica fixo e a pressão dobra, logo a temperatura também dobra: $T_B=1000\\ \\text{K}$. De $B$ para $C$, a pressão fica fixa e o volume dobra, então $T_C=2000\\ \\text{K}$.",
    "O calor absorvido é o das etapas em que o gás esquenta, $AB$ e $BC$. Pense em cada mol recebendo $C_V\\Delta T$ a volume constante e $C_P\\Delta T$ a pressão constante: $Q_{AB}=5\\times\\dfrac{3}{2}\\times8\\times500=3{,}0\\times10^{4}\\ \\text{J}$ e $Q_{BC}=5\\times\\dfrac{5}{2}\\times8\\times1000=1{,}0\\times10^{5}\\ \\text{J}$. Assim, $Q_{\\text{absorvido}}=1{,}3\\times10^{5}\\ \\text{J}$.",
    "Rendimento é a fração do calor absorvido que vira trabalho: $\\eta=\\dfrac{\\tau}{Q_{\\text{absorvido}}}=\\dfrac{2{,}0\\times10^{4}}{1{,}3\\times10^{5}}\\approx0{,}15$, ou seja, cerca de $15\\%$. **alternativa B**",
  ],
  // AFA 2013 · Q50
  "800038670": [
    "Na figura, o raio sai de $P$ a $45^{\\circ}$ da horizontal e atravessa a interface horizontal entre os meios sem mudar de direção. A normal à interface é vertical, portanto o ângulo de incidência e o de refração valem ambos $45^{\\circ}$. Pela lei de Snell, $n_1\\sin45^{\\circ}=n_2\\sin45^{\\circ}$, o que dá $n_1=n_2$.",
    "Com o líquido novo, de índice $n_3$ na parte de baixo, o raio chega integralmente a $D$, o canto inferior direito. Pela geometria do quadrado, isso só acontece se ele refletir totalmente na interface do meio: sobe a $45^{\\circ}$, reflete e desce a $45^{\\circ}$ até $D$. Logo, houve reflexão total, e para isso é preciso $n_3>n_2$.",
    "Na reflexão total, o ângulo de incidência deve superar o ângulo limite $L$, dado por $\\sin L=\\dfrac{n_2}{n_3}$. Como a incidência é de $45^{\\circ}$, precisamos de $L<45^{\\circ}$, isto é, $\\dfrac{n_2}{n_3}<\\sin45^{\\circ}=\\dfrac{\\sqrt{2}}{2}$.",
    "Invertendo a desigualdade, $n_3>\\sqrt{2}\\,n_2\\approx1{,}41\\,n_2$. Como $n_2=n_1$, fica $n_3>1{,}41\\,n_1$. Entre as opções, só $1{,}5\\,n_1$ satisfaz essa condição. **alternativa A**",
  ],
  // AFA 2013 · Q52
  "800005720": [
    "Batimento é a diferença entre as frequências: ouve-se $x=|f_A-f_B|$ batimentos por segundo. Ao aumentar a tensão na corda $A$, sua frequência sobe até igualar a de $B$, quando o batimento some e ouve-se a frequência única $f$. Isso mostra que, no início, $A$ era a mais grave: $f_{A,\\text{inicial}}=f-x$ e $f_B=f$.",
    "Numa corda fixa nas extremidades, o modo fundamental tem $\\lambda=2L$ e a velocidade da onda cresce com a raiz da tensão. Como comprimento e densidade linear não mudam, a frequência acompanha a raiz da tensão: $f\\propto\\sqrt{T}$.",
    "Portanto, a razão entre as tensões é o quadrado da razão entre as frequências correspondentes. A maior tensão é a final, associada a $f$, e a menor é a inicial, associada a $f-x$: $\\dfrac{T_{\\text{maior}}}{T_{\\text{menor}}}=\\left[\\dfrac{f}{(f-x)}\\right]^{2}$. **alternativa C**",
  ],
  // AFA 2013 · Q53
  "800040298": [
    "No plano inclinado, a componente do peso ao longo do plano apenas desloca o ponto de equilíbrio da mola: a massa para um pouco mais esticada ou menos esticada, mas continua oscilando em torno desse novo equilíbrio.",
    "Em torno do equilíbrio, quem manda na oscilação é só a força elástica adicional: afastando a massa de $x$ do equilíbrio, surge uma força restauradora $-kx$, igual à do sistema vertical. A gravidade, constante, não entra nessa força de retorno.",
    "Assim, nos dois casos o período é o mesmo do oscilador massa-mola, $T=2\\pi\\sqrt{\\dfrac{m}{k}}$, e $T'=T$. Logo, $\\dfrac{T'}{T}=1$. **alternativa A**",
  ],
  // AFA 2013 · Q55
  "800004980": [
    "Com as chaves abertas, a corrente do amperímetro percorre em série os resistores de $300\\ \\Omega$, $100\\ \\Omega$ e $50\\ \\Omega$: $i_A=\\dfrac{1{,}5}{300+100+50}=\\dfrac{1}{300}\\ \\text{A}$. Esse valor não muda quando as chaves fecham.",
    "Ao fechar $C_2$, um fio ideal fica em paralelo com o resistor de $50\\ \\Omega$, curto-circuitando-o: ele sai do jogo. Ao fechar $C_1$, o resistor $R$ fica em paralelo com o ramo do amperímetro e do resistor de $100\\ \\Omega$.",
    "A ddp sobre esse paralelo é a do ramo conhecido: $U=100\\times\\dfrac{1}{300}=\\dfrac{1}{3}\\ \\text{V}$. Sobram para o resistor de $300\\ \\Omega$ os outros $1{,}5-\\dfrac{1}{3}=\\dfrac{7}{6}\\ \\text{V}$, de modo que a corrente total que sai da fonte é $i_{\\text{total}}=\\dfrac{7/6}{300}=\\dfrac{7}{1800}\\ \\text{A}$.",
    "Essa corrente se divide entre o amperímetro, com $\\dfrac{1}{300}=\\dfrac{6}{1800}\\ \\text{A}$, e o resistor $R$, que fica com $i_R=\\dfrac{7}{1800}-\\dfrac{6}{1800}=\\dfrac{1}{1800}\\ \\text{A}$. Como $R$ está sob $\\dfrac{1}{3}\\ \\text{V}$, $R=\\dfrac{1/3}{1/1800}=600\\ \\Omega$. **alternativa D**",
  ],
  // AFA 2013 · Q56
  "800005191": [
    "Os capacitores estão em série e, depois de carregados, a chave é aberta. Sem caminho fechado, a carga de cada capacitor fica presa nas placas: $Q$ não muda durante a inclinação da armadura.",
    "Ao inclinar a armadura $A$ de $C_2$, um lado se aproxima de $B$ e o outro se afasta. O efeito não se cancela: a capacitância de cada faixa é inversamente proporcional à distância, e o ganho da parte que aproxima é maior que a perda da parte que afasta. Por exemplo, distâncias $0{,}9d$ e $1{,}1d$ dão fatores $\\dfrac{1}{0{,}9}\\approx1{,}11$ e $\\dfrac{1}{1{,}1}\\approx0{,}91$, cuja média passa de $1$. Logo, a capacitância $C_2$ aumenta.",
    "Com carga fixa, a ddp de cada capacitor é $U=\\dfrac{Q}{C}$. Em $C_1$, nada mudou: nem $Q$, nem $C_1$, então sua ddp fica constante.",
    "Em $C_2$, a capacitância aumentou com a mesma carga, portanto sua ddp diminui. Ou seja: constante em $C_1$ e diminui em $C_2$. **alternativa B**",
  ],
  // AFA 2013 · Q58
  "800005587": [
    "No átomo de hidrogênio, as energias dos níveis são $E_n=-\\dfrac{13{,}6}{n^{2}}\\ \\text{eV}$. Ao cair de $n=2$ para $n=1$, o elétron perde $\\Delta E=13{,}6\\left(1-\\dfrac{1}{4}\\right)=10{,}2\\ \\text{eV}$, e é essa energia que o fóton carrega.",
    "Para transformar energia de fóton em comprimento de onda, usa-se $E=\\dfrac{hc}{\\lambda}$, com $hc\\approx1240\\ \\text{eV}\\cdot\\text{nm}$. Assim, $\\lambda\\approx\\dfrac{1240}{10{,}2}\\approx122\\ \\text{nm}=1{,}22\\times10^{-7}\\ \\text{m}$.",
    "No diagrama do espectro, comprimentos da ordem de $10^{-7}\\ \\text{m}$, um pouco menores que os da luz visível, ficam na faixa do ultravioleta. **alternativa C**",
  ],
  // AFA 2013 · Q60
  "800005608": [
    "O elétron acelerado pela ddp de $4{,}0\\times10^{4}\\ \\text{V}$ ganha energia cinética $E_c=eU$, ou seja, $4{,}0\\times10^{4}\\ \\text{eV}$. Ao frear no alvo, no máximo toda essa energia pode virar um único fóton de raios X.",
    "Fóton mais energético significa menor comprimento de onda possível: $\\lambda_{\\text{mín}}=\\dfrac{hc}{E_{\\text{máx}}}$, com $hc\\approx1240\\ \\text{eV}\\cdot\\text{nm}$. Logo, $\\lambda_{\\text{mín}}\\approx\\dfrac{1240}{4{,}0\\times10^{4}}\\approx0{,}031\\ \\text{nm}=0{,}31\\ \\text{angstrons}$.",
    "Na prática, quase sempre o elétron perde a energia em várias etapas, gerando fótons menos energéticos e de comprimento de onda maior que esse mínimo. Portanto, só são possíveis valores acima de $0{,}31$ angstrons, e a única opção assim é $0{,}35$. **alternativa D**",
  ],
  // AFA 2012
  "800004279": [
    "O volume do pneu é praticamente fixo, mas duas coisas mudam: a temperatura sobe e $10\\%$ do ar escapa, restando $90\\%$ da massa inicial. Pressão maior com o aquecimento, menor com a perda de ar.",
    "Primeiro, passe as temperaturas para kelvin: $27^{\\circ}\\text{C}=300\\ \\text{K}$ e $47^{\\circ}\\text{C}=320\\ \\text{K}$. A volume constante, a pressão acompanha o produto da quantidade de gás pela temperatura absoluta: $p\\propto nT$.",
    "Aplicando os dois fatores sobre os $30$ libras/pol$^{2}$ iniciais: $p_2=30\\times0{,}90\\times\\dfrac{320}{300}=28{,}8$ libras/pol$^{2}$, aproximadamente $29$ libras/pol$^{2}$. **alternativa C**",
  ],
  // AFA 2012
  "800004904": [
    "Na figura 1, a letra E vista através da lente aparece direita e bem ampliada, como numa lupa. Imagem virtual, direita e maior que o objeto é a assinatura de uma lente convergente com o objeto entre o foco e a lente. A afirmativa I é correta.",
    "Ao justapor a segunda lente, a imagem continua direita, mas fica duas vezes menor: a associação ficou menos convergente que a primeira lente sozinha. Para enfraquecer a convergência, a segunda lente deve ser divergente, e uma lente plano-côncava, no ar, é divergente. A afirmativa II é correta.",
    "Vergências de lentes justapostas se somam: $V_{\\text{eq}}=V_1+V_2$. Como $V_2$ é negativa, $V_{\\text{eq}}<V_1$, ou seja, a associação converge menos e sua distância focal é maior que a da primeira lente, não menor. A afirmativa III é falsa.",
    "São corretas apenas I e II. **alternativa A**",
  ],
  // AFA 2012
  "800004981": [
    "Aquecer no menor tempo é entregar a maior potência possível ao resistor de imersão. Com pilhas reais, isso acontece quando a resistência interna equivalente da associação iguala a resistência da carga, $2{,}5\\ \\Omega$: é o casamento de impedâncias da máxima transferência de potência.",
    "Monte a associação com $m$ pilhas em série por ramo e $n$ ramos em paralelo, usando todas: $mn=40$. A fem equivalente é $1{,}5m$ e a resistência interna equivalente é $r_{\\text{eq}}=\\dfrac{0{,}25m}{n}=\\dfrac{0{,}25m^{2}}{40}$. Igualando a $2{,}5\\ \\Omega$: $m^{2}=400$, ou seja, $m=20$ pilhas em série e $n=2$ ramos em paralelo.",
    "A associação equivale a uma fonte de $30\\ \\text{V}$ com $2{,}5\\ \\Omega$ internos ligada ao resistor de $2{,}5\\ \\Omega$. A corrente é $i=\\dfrac{30}{2{,}5+2{,}5}=6\\ \\text{A}$ e a potência entregue ao líquido é $P=i^{2}R=6^{2}\\times2{,}5=90\\ \\text{W}$.",
    "O calor necessário é $Q=mc\\Delta\\theta=1000\\times4{,}5\\times10=45000\\ \\text{J}$. O tempo sai de $P=\\dfrac{Q}{\\Delta t}$: $\\Delta t=\\dfrac{45000}{90}=500\\ \\text{s}\\approx8{,}3\\ \\text{min}$, aproximadamente $8$ minutos. **alternativa B**",
  ],
  // AFA 2012
  "800005334": [
    "Da tabela, o que importa para a órbita é o raio médio: Io está a $4{,}20\\times10^{5}\\ \\text{km}$ do centro de Júpiter e Europa, a $6{,}72\\times10^{5}\\ \\text{km}$. Os diâmetros dos satélites são apenas distração.",
    "Pela terceira lei de Kepler, satélites do mesmo planeta obedecem a $T^{2}\\propto R^{3}$: quem está mais longe demora mais, e a razão dos períodos é a razão dos raios elevada a $3/2$.",
    "A razão dos raios é $\\dfrac{6{,}72}{4{,}20}=1{,}6$. Então $\\dfrac{T_{\\text{Europa}}}{T_{\\text{Io}}}=1{,}6^{3/2}\\approx2{,}02$ e $T_{\\text{Europa}}\\approx2{,}02\\times1{,}8\\approx3{,}6$ dias terrestres. **alternativa C**",
  ],
  // AFA 2012
  "800005456": [
    "Na interferência de duas fendas, as franjas claras vizinhas distam $\\Delta y=\\dfrac{\\lambda D}{d}$ uma da outra. A franja escura fica bem no meio do caminho entre duas claras, logo a distância $x$ entre o centro de uma clara e o da escura adjacente é metade desse espaçamento: $x=\\dfrac{\\lambda D}{2d}$.",
    "Isolando o comprimento de onda, $\\lambda=\\dfrac{2xd}{D}$. A afirmativa I é correta.",
    "Os máximos ficam em $y_m=m\\dfrac{\\lambda D}{d}=2mx$. O segundo máximo secundário, $m=2$, está a $4x$ do máximo central, e não a $3x$. A afirmativa II é falsa.",
    "No primeiro mínimo, as ondas chegam em oposição de fase, com diferença de caminho de meio comprimento de onda: $\\dfrac{\\lambda}{2}=\\dfrac{xd}{D}$, e não $\\dfrac{xd}{2D}$. A afirmativa III é falsa. É correta apenas a I. **alternativa A**",
  ],
  // AFA 2012
  "800005716": [
    "Na figura 1, a corda vibra com dois ventres ao longo do comprimento $L$: cabem dois meios comprimentos de onda, $L=2\\times\\dfrac{\\lambda_1}{2}$, ou seja, $\\lambda_1=L$. Na figura 2, com o corpo submerso, são quatro ventres: $L=4\\times\\dfrac{\\lambda_2}{2}$, ou seja, $\\lambda_2=\\dfrac{L}{2}$.",
    "A frequência da fonte não muda, e $v=\\lambda f$. Como o comprimento de onda caiu pela metade, a velocidade da onda na corda também caiu pela metade.",
    "A velocidade na corda cresce com a raiz da tensão, $v=\\sqrt{\\dfrac{T}{\\mu}}$. Velocidade metade significa tensão um quarto da inicial: $\\dfrac{T_2}{T_1}=\\dfrac{1}{4}$.",
    "Inicialmente a tensão é o peso do corpo, $T_1=\\rho Vg$. Submerso, o empuxo alivia a corda: $T_2=(\\rho-\\delta)Vg$. Logo, $\\dfrac{\\rho-\\delta}{\\rho}=\\dfrac{1}{4}$, donde $\\dfrac{\\delta}{\\rho}=\\dfrac{3}{4}$ e $\\dfrac{\\rho}{\\delta}=\\dfrac{4}{3}$. **alternativa B**",
  ],
  // AFA 2012
  "800005823": [
    "Quando o ímã se aproxima, o fluxo magnético através da espira muda de um valor inicial para um final. Pela lei de Faraday, a fem induzida é a taxa dessa mudança: aproximar mais rápido gera fem maior, mas por um tempo proporcionalmente menor.",
    "A carga que atravessa o circuito é a corrente acumulada no tempo. Como $i=\\dfrac{\\varepsilon}{R}$ e $\\varepsilon=-\\dfrac{\\Delta\\Phi}{\\Delta t}$, os tempos se cancelam: $\\Delta Q=i\\,\\Delta t=\\dfrac{|\\Delta\\Phi|}{R}$.",
    "Ou seja, a carga total em cada aproximação depende só da variação de fluxo e da resistência, e não de quão rápido o ímã oscila. O número de elétrons, $N=\\dfrac{\\Delta Q}{e}$, também não depende do período $T$. **alternativa D**",
  ],
  // AFA 2012
  "800037654": [
    "A afirmativa I inverte o papel da máquina térmica: ela converte energia térmica em energia mecânica, realizando trabalho, e não o contrário. É falsa.",
    "A afirmativa II traz o enunciado de Clausius da Segunda Lei: o calor não passa espontaneamente do corpo frio para o quente; para isso, como na geladeira, é preciso um agente externo realizando trabalho. É correta.",
    "A afirmativa III viola o enunciado de Kelvin-Planck: nenhuma máquina cíclica transforma integralmente em trabalho o calor de uma única fonte; sempre há calor rejeitado para uma fonte fria. É falsa.",
    "A afirmativa IV é o teorema de Carnot: entre duas temperaturas fixas, nenhuma máquina supera o rendimento da máquina ideal de Carnot. É correta. São corretas apenas II e IV. **alternativa D**",
  ],
  // AFA 2012
  "800039601": [
    "Descendo a rampa sem atrito, a partícula $A$, de massa $m$, troca altura por velocidade: chega embaixo com $v=\\sqrt{2gH}$, pela conservação da energia mecânica.",
    "Na colisão perfeitamente elástica com $B$, de massa $2m$ em repouso, conservam-se a quantidade de movimento e a energia cinética. Resolvendo as duas conservações, a velocidade de $A$ depois do choque é $v_A'=\\dfrac{m-2m}{m+2m}v=-\\dfrac{v}{3}$: ela volta com um terço da velocidade com que chegou.",
    "Subindo a rampa de volta, a altura alcançada é proporcional ao quadrado da velocidade. Com velocidade $3$ vezes menor, a altura é $9$ vezes menor: $H'=\\dfrac{H}{9}$. **alternativa D**",
  ],
  // AFA 2012
  "800040385": [
    "Um passarinho só recebe corrente se houver diferença de potencial entre seus dois pés, isto é, se os pés estiverem em pontos do circuito com potenciais diferentes. Pés sobre um mesmo fio ideal, sem nada entre eles, estão no mesmo potencial.",
    "O passarinho I tem os pés um de cada lado de uma lâmpada do fio superior: há ddp entre os pés e corrente pode passar por ele. Já II e IV apoiam os dois pés sobre trechos de fio ideal sem lâmpada entre eles, logo estão em pontos equipotenciais e não recebem corrente.",
    "O passarinho III está sobre a lâmpada do fio diagonal, mas esse fio liga os pontos médios de dois caminhos simétricos formados por lâmpadas idênticas: é uma ponte de Wheatstone equilibrada. Os extremos do fio diagonal estão no mesmo potencial, não circula corrente por ele nem pelo passarinho III.",
    "Portanto, certamente não passa corrente pelos passarinhos II, III e IV. **alternativa C**",
  ],
  // AFA 2012 · Q46
  "800047757": [
    "Rendimento é a fração da energia do combustível que vira trabalho útil: primeiro achamos quanta energia química entra por hora e depois comparamos com a energia mecânica entregue.",
    "A massa queimada em uma hora vem do volume: $8{,}0\\ \\text{L}=8000\\ \\text{cm}^3$ e $m=0{,}675\\times 8000=5400\\ \\text{g}$.",
    "Cada grama libera $10000\\ \\text{cal}$, logo a energia de entrada é $5400\\times 10000=5{,}4\\times 10^7\\ \\text{cal}=2{,}16\\times 10^8\\ \\text{J}$ em $3600\\ \\text{s}$, ou seja, potência térmica de $\\dfrac{2{,}16\\times 10^8}{3600}=60000\\ \\text{W}=60\\ \\text{kW}$.",
    "O motor entrega $24\\ \\text{kW}$ dos $60\\ \\text{kW}$ recebidos: $\\eta=\\dfrac{24}{60}=0{,}40=40\\%$ — **alternativa C**.",
  ],
  // AFA 2011
  "800004509": [
    "As duas saem do mesmo ponto P com a mesma energia cinética e caem a mesma altura até o solo; a diferença está em como a massa entra em cada parcela de energia.",
    "Pela conservação da energia, a energia cinética final é a inicial mais a potencial perdida: para A, $E_{cA}=E_{c0}+2mgh$; para B, $E_{cB}=E_{c0}+mgh$.",
    "Mas velocidade se obtém dividindo a energia pela massa: $v_A^2=\\dfrac{2(E_{c0}+2mgh)}{2m}=\\dfrac{E_{c0}}{m}+2gh$ e $v_B^2=\\dfrac{2(E_{c0}+mgh)}{m}=\\dfrac{2E_{c0}}{m}+2gh$.",
    "Comparando, $v_B^2$ tem um termo $\\dfrac{E_{c0}}{m}$ a mais, portanto $v_B>v_A$ e a razão $\\dfrac{v_A}{v_B}$ é menor que 1 — **alternativa D**.",
  ],
  // AFA 2011 · Q41
  "800021883": [
    "Velocidade média do percurso todo não é média das velocidades: é distância total dividida pelo tempo total, então precisamos do comprimento de cada trecho.",
    "Na figura o triângulo é retângulo e os catetos B e C têm o mesmo comprimento, digamos $L$; a hipotenusa A mede, por Pitágoras, $L\\sqrt{2}$. A distância total é $(2+\\sqrt{2})L$.",
    "Os tempos são distância sobre velocidade em cada trecho: $t_A=\\dfrac{L\\sqrt{2}}{v}$, $t_B=\\dfrac{L}{2v}$ e $t_C=\\dfrac{L}{v}$, somando $t=\\left(\\sqrt{2}+\\dfrac{3}{2}\\right)\\dfrac{L}{v}$.",
    "Dividindo distância por tempo, $v_m=\\dfrac{2+\\sqrt{2}}{\\sqrt{2}+3/2}\\,v=(4-2\\sqrt{2})\\,v\\approx 1{,}17\\,v$ — **alternativa D**.",
  ],
  // AFA 2011 · Q42
  "800003651": [
    "Pense em fotografar a estrada 2 h depois que A saiu: onde cada um está nessa foto revela quanto tempo B realmente viajou.",
    "A andou o tempo todo a $80\\ \\text{km/h}$: $\\Delta s_A=80\\times 2=160\\ \\text{km}$.",
    "B está $10\\ \\text{km}$ atrás, ou seja, percorreu $150\\ \\text{km}$ a $100\\ \\text{km/h}$, o que leva $\\dfrac{150}{100}=1{,}5\\ \\text{h}$ de viagem.",
    "Se nas 2 h B só viajou $1{,}5\\ \\text{h}$, ele ficou parado $\\Delta t=2-1{,}5=0{,}50\\ \\text{h}$ — **alternativa B**.",
  ],
  // AFA 2011 · Q43
  "800003894": [
    "No gráfico, A começa a $+50\\ \\text{m/s}$ freando e B começa a $-50\\ \\text{m/s}$ acelerando no sentido positivo, ambos com aceleração de módulo $0{,}2\\ \\text{m/s}^2$: eles se movem em sentidos opostos no início e depois invertem.",
    "Escrevendo as posições a partir do mesmo ponto: $s_A=50t-0{,}1t^2$ e $s_B=-50t+0{,}1t^2$, pois a aceleração de A é $-0{,}2\\ \\text{m/s}^2$ e a de B é $+0{,}2\\ \\text{m/s}^2$.",
    "O reencontro é $s_A=s_B$: $100t=0{,}2t^2$, ou seja, $t(100-0{,}2t)=0$.",
    "Descartando o encontro inicial $t=0$, resta $t=\\dfrac{100}{0{,}2}=500\\ \\text{s}$, quando o gráfico mostra A a $-50\\ \\text{m/s}$ e B a $+50\\ \\text{m/s}$ — **alternativa D**.",
  ],
  // AFA 2011 · Q44
  "800004214": [
    "A figura mostra o rompimento no topo do círculo, com lançamento horizontal: a queda até o solo e o alcance horizontal contam qual era a velocidade nesse ponto.",
    "O topo está a $2R$ do solo (o círculo tangencia o chão), então o tempo de queda sai de $2R=\\dfrac{1}{2}gt^2$, isto é, $t=2\\sqrt{\\dfrac{R}{g}}$.",
    "Nesse tempo a pedra avança $x=4R$ com velocidade horizontal constante: $v=\\dfrac{4R}{t}=2\\sqrt{gR}$, logo $v^2=4gR$.",
    "No topo, tração e peso apontam para o centro e fazem o papel de resultante centrípeta: $T+mg=\\dfrac{mv^2}{R}=4mg$, donde $T=3mg$ — **alternativa C**.",
  ],
  // AFA 2011 · Q46
  "800004789": [
    "I é verdadeira: quantidade de movimento é massa vezes velocidade, $p=mv$; com o mesmo $p$ e massa dobrada, a velocidade cai à metade.",
    "II é verdadeira: se a força de atrito atua durante um intervalo de tempo, ela entrega impulso $I=F_{at}\\,\\Delta t$ ao corpo, alterando sua quantidade de movimento.",
    "III é verdadeira: quantidade de movimento depende do referencial — para o passageiro a luminária está parada ($p=0$), mas para quem está na plataforma ela se move com o trem ($p\\neq 0$).",
    "IV é falsa: puxar os próprios cabelos é força interna do sistema jovem, que não desloca seu centro de massa nem o salva. Corretas: I, II e III — **alternativa B**.",
  ],
  // AFA 2011 · Q48
  "800037701": [
    "I é verdadeira: o termômetro só marca a temperatura do corpo quando os dois entram em equilíbrio térmico, e essa troca de calor leva algum tempo.",
    "II é verdadeira: o vidro do bulbo recebe o calor primeiro e se dilata antes de o mercúrio aquecer; o volume interno aumenta e o nível da coluna desce um pouco no início.",
    "III é verdadeira: em seguida o mercúrio aquece e se dilata mais que o vidro, a coluna sobe e estabiliza quando o equilíbrio térmico é atingido.",
    "As três proposições descrevem corretamente o processo — **alternativa D**.",
  ],
  // AFA 2011 · Q49
  "800004728": [
    "Na figura, com o neutro íntegro, $R_1$, $R_2$, $R_3$ e $R_4$ estão cada um sob $110\\ \\text{V}$ (fase-neutro) e $R_5$ está entre as duas fases, sob $220\\ \\text{V}$.",
    "Ao romper o neutro em A, o lado direito ($R_1$ e $R_2$) continua ligado ao neutro e nada muda para eles; $R_5$ também continua entre as fases, sem alteração.",
    "Já $R_3=220\\ \\Omega$ e $R_4=110\\ \\Omega$ ficam em série entre a fase 1 ($+110\\ \\text{V}$) e a fase 2 ($-110\\ \\text{V}$), dividindo $220\\ \\text{V}$ na proporção das resistências: $R_3$ fica com $220\\times\\dfrac{220}{330}\\approx 147\\ \\text{V}$ e $R_4$ com cerca de $73\\ \\text{V}$.",
    "Como a potência vai com o quadrado da tensão, só $R_3$ passa a dissipar mais que antes — **alternativa C**.",
  ],
  // AFA 2011 · Q50
  "800037702": [
    "I é verdadeira: entre as partículas da serragem há ar aprisionado, isolante melhor que a madeira maciça, por isso a serragem isola mais.",
    "II é falsa: a água tem densidade máxima a $4\\ ^\\circ\\text{C}$; sob o gelo da superfície, a água do fundo pode chegar a $4\\ ^\\circ\\text{C}$, e não no máximo a $2\\ ^\\circ\\text{C}$.",
    "III é falsa porque troca os papéis: a radiação solar que atravessa o vidro é sobretudo visível (e ultravioleta), e os corpos aquecidos emitem infravermelho, que o vidro não deixa sair — é isso que aquece a estufa.",
    "IV é verdadeira: a lã é isolante térmico e, sob a túnica clara que reflete o sol, reduz a entrada de calor do ambiente quente para o corpo. Verdadeiras: I e IV — **alternativa B**.",
  ],
  // AFA 2011 · Q51
  "800037652": [
    "Num diagrama $p\\times V$, o trabalho do ciclo é a área cercada pela curva; o sentido horário indica trabalho positivo, realizado pelo gás.",
    "O retângulo da figura tem altura $\\Delta p=(2{,}0-1{,}0)\\times 10^5=1{,}0\\times 10^5\\ \\text{N/m}^2$ e largura $\\Delta V=0{,}6-0{,}2=0{,}4\\ \\text{L}=0{,}4\\times 10^{-3}\\ \\text{m}^3$.",
    "A área vale $\\tau=1{,}0\\times 10^5\\times 0{,}4\\times 10^{-3}=40\\ \\text{J}$ por ciclo, positivo — o que já elimina as opções do trabalho $-40\\ \\text{J}$ e do calor nulo, pois num ciclo $\\Delta U=0$ e $Q=\\tau$.",
    "Com 40 ciclos por segundo, a potência é $P=40\\times 40=1600\\ \\text{W}$ — **alternativa A**.",
  ],
  // AFA 2011 · Q52
  "800037943": [
    "Com a chave em A e o capacitor totalmente carregado, não circula corrente: não há queda nos resistores de $2\\ \\Omega$ e $3\\ \\Omega$ e o capacitor fica com os $100\\ \\text{V}$ da fonte.",
    "A energia guardada nele é $E=\\dfrac{1}{2}CV^2=\\dfrac{1}{2}\\times 13\\times 10^{-6}\\times 100^2=65\\times 10^{-3}\\ \\text{J}=65\\ \\text{mJ}$.",
    "Ao passar a chave para B, essa energia se dissipa nos resistores de $10\\ \\Omega$, $5\\ \\Omega$ e $1\\ \\Omega$ em paralelo; como todos veem a mesma tensão, cada um dissipa em proporção à sua condutância $\\dfrac{1}{R}$.",
    "As condutâncias são $0{,}1$, $0{,}2$ e $1{,}0\\ \\text{S}$, somando $1{,}3\\ \\text{S}$; o resistor de $1\\ \\Omega$ fica com a fração $\\dfrac{1{,}0}{1{,}3}$ da energia: $\\dfrac{65}{1{,}3}=50\\ \\text{mJ}$ — **alternativa D**.",
  ],
  // AFA 2011 · Q53
  "800038674": [
    "Os três raios chegam com o mesmo ângulo em relação à superfície, ou seja, com o mesmo ângulo de incidência em relação à normal; o que muda de cor para cor é o índice de refração da água.",
    "Na água, o índice cresce do vermelho para o violeta (dispersão): $n_{Vi}>n_{Am}>n_{Vm}$. Pela lei de Snell, $\\sin r=\\dfrac{\\sin i}{n}$, índice maior significa desvio maior e ângulo de refração menor.",
    "Logo o violeta refrata mais perto da normal e o vermelho, mais longe: $\\alpha>\\beta>\\gamma$, com $\\alpha$ do vermelho, $\\beta$ do amarelo e $\\gamma$ do violeta — **alternativa A**.",
  ],
  // AFA 2011 · Q57
  "800005824": [
    "Ao se aproximar da bobina, o ímã faz crescer o fluxo magnético através dela, qualquer que seja o polo que vem na frente.",
    "Pela lei de Lenz, a corrente induzida na bobina cria um campo que se opõe a esse aumento de fluxo, ou seja, a bobina se comporta como um ímã com polo de mesmo nome voltado para o polo que se aproxima.",
    "Polos de mesmo nome se repelem, e isso vale tanto se A for Norte quanto se for Sul: durante a aproximação, a bobina sempre repele o ímã — **alternativa B**.",
  ],
  // AFA 2011 · Q58
  "800040564": [
    "Sobre a partícula atuam duas forças verticais e constantes na região R: o peso, para baixo, e a força elétrica $qE$, para cima, pois a carga é positiva e o campo aponta para cima na figura.",
    "A resultante é vertical e constante, então a aceleração vetorial é $\\vec{a}=\\vec{g}+\\dfrac{q}{m}\\vec{E}$, a mesma em todos os pontos da região — o que elimina a ideia de variar de ponto para ponto.",
    "Ela pode até ser nula, se $qE=mg$, e o ângulo com a velocidade muda ao longo da trajetória, pois a velocidade muda de direção.",
    "O que ela certamente não depende é do ângulo de lançamento $\\theta_0$, que só fixa a velocidade inicial — **alternativa C**.",
  ],
  // AFA 2011 · Q60
  "800040565": [
    "Primeiro o campo elétrico acelera o elétron: a energia que ele ganha da ddp vira energia cinética, $qU=\\dfrac{1}{2}mv^2$, donde $v=\\sqrt{\\dfrac{2qU}{m}}$.",
    "Depois, no campo magnético, a força magnética é sempre perpendicular à velocidade e faz o papel de resultante centrípeta: $qvB=\\dfrac{mv^2}{R}$, ou seja, $R=\\dfrac{mv}{qB}$.",
    "Substituindo a velocidade da primeira etapa, $R=\\dfrac{m}{qB}\\sqrt{\\dfrac{2qU}{m}}=\\dfrac{1}{B}\\sqrt{\\dfrac{2mU}{q}}$ — **alternativa C**.",
  ],
  // AFA 2010 · Q1
  "800061916": [
    "Num gráfico $S\\times t$, a velocidade é a inclinação da curva em cada instante: curva descendo significa velocidade negativa, curva subindo, positiva.",
    "No primeiro segundo a posição diminui, logo o movimento é retrógrado, e não progressivo; entre $1\\ \\text{s}$ e $3\\ \\text{s}$ a concavidade é para cima, o que indica aceleração positiva.",
    "Em $t=2\\ \\text{s}$ a curva atinge seu ponto mais baixo, com tangente horizontal: a inclinação é zero e a velocidade do móvel é nula nesse instante.",
    "Em $1\\ \\text{s}$ e $3\\ \\text{s}$ as inclinações têm sinais opostos, portanto as velocidades não são iguais. Correta é a afirmação do instante $2\\ \\text{s}$ — **alternativa C**.",
  ],
  // AFA 2010 · Q2
  "800070256": [
    "Aceleração média é a variação do vetor velocidade dividida pelo tempo — e aqui a velocidade muda de direção, mesmo com módulo constante.",
    "Na figura o carro entra na curva com velocidade horizontal de $15\\ \\text{m/s}$ e sai com velocidade vertical, também de $15\\ \\text{m/s}$: os dois vetores são perpendiculares.",
    "A variação $\\Delta\\vec{v}=\\vec{v}_{final}-\\vec{v}_{inicial}$ é a hipotenusa de um triângulo de catetos $15$ e $15$: $|\\Delta\\vec{v}|=15\\sqrt{2}\\ \\text{m/s}$.",
    "Dividindo pelo tempo do trecho, $|\\vec{a}_m|=\\dfrac{15\\sqrt{2}}{5\\sqrt{2}}=3{,}0\\ \\text{m/s}^2$ — **alternativa C**.",
  ],
  // AFA 2010 · Q3 (adaptada_AFA_2010)
  "800070259": [
    "Desenhe mentalmente duas subidas: A avança na horizontal sempre do mesmo jeito, enquanto B só sobe e desce na vertical do ponto de encontro. Primeiro ache quando A chega à vertical de B: sua velocidade horizontal é $v_{Ax}=80\\cos 30^\\circ=40\\sqrt{3}\\ \\text{m/s}$.",
    "O tempo para A percorrer $200\\sqrt{3}\\ \\text{m}$ nessa direção é $t=\\dfrac{200\\sqrt{3}}{40\\sqrt{3}}=5\\ \\text{s}$. Nesse instante, a componente vertical de A, que começou com $80\\sin 30^\\circ=40\\ \\text{m/s}$ e perde $10\\ \\text{m/s}$ a cada segundo, vale $v_{Ay}=40-10\\cdot5=-10\\ \\text{m/s}$: o sinal negativo diz que A já está descendo.",
    "B só foi lançado em $t=2\\ \\text{s}$, logo voou por $5-2=3\\ \\text{s}$ até o encontro. Sua velocidade vertical é $v_B=40-10\\cdot3=+10\\ \\text{m/s}$: sinal positivo, B ainda está subindo. Conferindo as alturas, $y_A=40\\cdot5-5\\cdot5^2=75\\ \\text{m}$ e $y_B=40\\cdot3-5\\cdot3^2=75\\ \\text{m}$, como deve ser numa colisão.",
    "Portanto, no encontro B está subindo e A descendo: **alternativa C**.",
  ],
  // AFA 2010 · Q4
  "800070263": [
    "Pense no satélite como preso só pela gravidade: é ela que faz o papel de força centrípeta, puxando o satélite para o centro da órbita circular.",
    "Traduzindo essa ideia, $\\dfrac{GMm}{R^2}=m\\omega^2R$, ou seja, $\\omega^2=\\dfrac{GM}{R^3}$. Logo, quanto maior o raio, menor a velocidade angular, na proporção $\\omega\\propto R^{-3/2}$.",
    "Ao dobrar o raio, a nova velocidade angular fica $\\omega'=\\omega\\cdot2^{-3/2}=\\dfrac{\\omega}{2\\sqrt{2}}$. Invertendo para a razão pedida, $\\dfrac{\\omega}{\\omega'}=2\\sqrt{2}$.",
    "A razão vale $2\\sqrt{2}$: **alternativa A**.",
  ],
  // AFA 2010 · Q5
  "800070271": [
    "Primeiro leia o movimento do vagão: comparando $S=20t-5t^2$ com a forma geral, a velocidade é $v=20-10t$ e a aceleração é constante, $a=-10\\ \\text{m/s}^2$, sempre apontando para a esquerda no desenho.",
    "Nos instantes pedidos: em $t=1\\ \\text{s}$, $v=20-10=+10\\ \\text{m/s}$ (para a direita); em $t=2\\ \\text{s}$, $v=0$; em $t=3\\ \\text{s}$, $v=20-30=-10\\ \\text{m/s}$ (para a esquerda). A aceleração, porém, é a mesma nos três instantes.",
    "É a aceleração que inclina o pêndulo: como o vagão acelera para a esquerda, a esfera fica 'para trás', deslocada para a direita do ponto de suspensão, com o fio inclinado — e isso vale nos três instantes, mesmo quando a velocidade se anula ou troca de sentido.",
    "A sequência é: $\\vec{v}$ para a direita, $\\vec{v}=\\vec{0}$ e $\\vec{v}$ para a esquerda, sempre com $\\vec{a}$ para a esquerda e a esfera deslocada para a direita: **alternativa A**.",
  ],
  // AFA 2010 · Q6
  "800070281": [
    "Sem atrito, toda a energia cinética que o bloco ganha vem do trabalho da força aplicada ao longo da mesma distância $d$. O que importa é quanto da força aponta de fato na direção do deslocamento horizontal.",
    "Na situação (1), a força é toda horizontal, então o trabalho é o maior possível: $\\tau_1=F\\,d$. Nas situações (2) e (3), a força é inclinada de $\\theta$, e só a componente horizontal empurra o bloco: $F\\cos\\theta$, dando $\\tau_2=\\tau_3=F\\cos\\theta\\,d$. A componente vertical não realiza trabalho, pois não há deslocamento vertical.",
    "Como $\\cos\\theta<1$, os trabalhos inclinados são menores e iguais entre si. Pelo teorema da energia cinética, partindo do repouso, $E_1>E_2=E_3$.",
    "Logo, $E_1>E_2=E_3$: **alternativa B**.",
  ],
  // AFA 2010 · Q7
  "800070286": [
    "A velocidade final do bloco depende do empurrão acumulado no tempo, isto é, do impulso da força resultante. No gráfico $F\\times t$, esse impulso é simplesmente a área sob a curva até $t=2\\ \\text{s}$.",
    "Na situação (1), a área é um triângulo mais um retângulo: $I_1=\\dfrac{1\\cdot4}{2}+1\\cdot4=2+4=6\\ \\text{N}\\cdot\\text{s}$. Na (2), é um retângulo cheio: $I_2=2\\cdot4=8\\ \\text{N}\\cdot\\text{s}$. Na (3), é só um triângulo: $I_3=\\dfrac{2\\cdot4}{2}=4\\ \\text{N}\\cdot\\text{s}$.",
    "Como o bloco parte do repouso e a massa é a mesma, a velocidade final é proporcional ao impulso: $v=\\dfrac{I}{m}$. Assim, $I_3<I_1<I_2$ implica $v_3<v_1<v_2$.",
    "Portanto, $v_3<v_1<v_2$: **alternativa C**.",
  ],
  // AFA 2010 · Q8
  "800070295": [
    "Imagine a esfera pendurada: o peso puxa para baixo, o empuxo do líquido empurra para cima e o dinamômetro segura o que sobra. No equilíbrio, a leitura é o peso menos o empuxo.",
    "Escrevendo isso nos dois líquidos, com o mesmo volume $V$ submerso: $F_1=mg-\\mu_A Vg$ e $F_2=mg-\\mu_B Vg$, onde $\\mu_A$ e $\\mu_B$ são as massas específicas procuradas.",
    "Isolando o termo de cada líquido, $mg-F_1=\\mu_A Vg$ e $mg-F_2=\\mu_B Vg$. Dividindo uma equação pela outra, $V$ e $g$ cancelam: $\\dfrac{\\mu_A}{\\mu_B}=\\dfrac{mg-F_1}{mg-F_2}$.",
    "A razão pedida é $\\dfrac{mg-F_1}{mg-F_2}$: **alternativa D**.",
  ],
  // AFA 2010 · Q9
  "800070298": [
    "A curva conta uma história: a água esfria abaixo de $0\\ ^\\circ\\text{C}$ sem congelar (super-resfriamento) até $-5\\ ^\\circ\\text{C}$ no ponto $M$; aí a solidificação começa de repente e a temperatura salta de volta a $0\\ ^\\circ\\text{C}$ no ponto $N$.",
    "Nesse salto $MN$ praticamente não há troca de calor com o exterior: quem aquece os $160\\ \\text{g}$ de água de $-5\\ ^\\circ\\text{C}$ até $0\\ ^\\circ\\text{C}$ é o calor liberado pela parte que se solidifica. Chamando essa massa de $m$, o balanço é: calor liberado ao solidificar = calor absorvido ao aquecer.",
    "Traduzindo, $m\\cdot80=160\\cdot1{,}0\\cdot5$, ou seja, $80m=800$ e $m=10\\ \\text{g}$.",
    "Solidificam-se $10\\ \\text{g}$ no trecho $MN$: **alternativa B**.",
  ],
  // AFA 2010 · Q10
  "800070300": [
    "O que transborda é o excesso de dilatação do líquido em relação ao recipiente: é exatamente a dilatação aparente, medida pelo volume derramado de $27\\ \\text{cm}^3$.",
    "A ideia é repartir esse excesso pelo volume inicial e pelo aquecimento: o conjunto aqueceu de $20\\ ^\\circ\\text{C}$ a $120\\ ^\\circ\\text{C}$, ou seja, $\\Delta\\theta=100\\ ^\\circ\\text{C}$, partindo de $V_0=3000\\ \\text{cm}^3$.",
    "Logo, $\\gamma_{\\text{ap}}=\\dfrac{\\Delta V_{\\text{ap}}}{V_0\\,\\Delta\\theta}=\\dfrac{27}{3000\\cdot100}=\\dfrac{27}{300000}=9{,}0\\cdot10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "O coeficiente aparente é $9{,}0\\cdot10^{-5}\\ ^\\circ\\text{C}^{-1}$: **alternativa B**.",
  ],
  // AFA 2010 · Q11
  "800070301": [
    "Conte os quadradinhos da figura, cada um de $1\\ \\text{cm}$: o objeto $AB$ tem $2\\ \\text{cm}$, a imagem $A'B'$ tem $1\\ \\text{cm}$ e é invertida, e as bases $B$ e $B'$ distam $3\\ \\text{cm}$. Imagem real, invertida e menor: espelho côncavo, com o objeto mais longe do espelho que a imagem.",
    "O aumento inicial é $A=-\\dfrac{1}{2}$ (negativo pela inversão), e como $A=-\\dfrac{p'}{p}$, temos $p'=\\dfrac{p}{2}$. A distância entre objeto e imagem é $p-p'=3\\ \\text{cm}$, logo $\\dfrac{p}{2}=3$, isto é, $p=6\\ \\text{cm}$ e $p'=3\\ \\text{cm}$.",
    "Com esses valores, ache a distância focal do espelho: $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}=\\dfrac{1}{6}+\\dfrac{1}{3}=\\dfrac{1}{2}$, portanto $f=2\\ \\text{cm}$.",
    "Agora o objeto vai para uma posição com aumento igual a $+2$ (positivo: imagem direita e virtual, objeto entre o foco e o espelho). De $A=-\\dfrac{p'}{p}=2$ vem $p'=-2p$; substituindo na equação do espelho, $\\dfrac{1}{2}=\\dfrac{1}{p}-\\dfrac{1}{2p}=\\dfrac{1}{2p}$, donde $p=1\\ \\text{cm}$.",
    "A nova posição do objeto é $p=1\\ \\text{cm}$: **alternativa A**.",
  ],
  // AFA 2010 · Q12
  "800070302": [
    "Leia o diagrama $V\\times T$ trecho a trecho. Em $AB$, a temperatura fica constante e o volume aumenta: é uma expansão isotérmica. Em $BC$, o volume fica constante e a temperatura diminui: é um resfriamento isocórico.",
    "No diagrama $P\\times V$, a expansão isotérmica aparece como uma hipérbole descendo para a direita: o volume cresce e, para manter $PV$ constante, a pressão cai. É o trecho $AB$ partindo do volume menor e da pressão maior.",
    "Já o trecho $BC$, com volume fixo e temperatura caindo, vira um segmento vertical para baixo no diagrama $P\\times V$: mesmo volume, pressão menor no fim, pois a pressão acompanha a temperatura absoluta.",
    "Assim, $AB$ é uma hipérbole de expansão e $BC$ é um segmento vertical descendente: **alternativa A**.",
  ],
  // AFA 2010 · Q13
  "800070303": [
    "Olhe a figura: através da lente, as letras MIA aparecem direitas e ampliadas em relação às letras fora dela. Imagem direita e maior, vista através da lente, é o comportamento de uma lente convergente funcionando como lupa, com o objeto entre a lente e seu foco.",
    "Lente convergente no ar é a de bordos finos. Entre as opções, plano-côncava e bicôncava são divergentes, e a convexo-côncava é o menisco divergente, de bordos grossos.",
    "Resta o menisco convergente, de bordos finos: a lente côncavo-convexa.",
    "A lente é côncavo-convexa: **alternativa B**.",
  ],
  // AFA 2010 · Q14
  "800070304": [
    "No padrão de Young, máximos e mínimos se alternam com espaçamento regular. Chame de $\\Delta$ a distância entre dois mínimos consecutivos: é o 'passo' do desenho das franjas.",
    "Na figura, $A$ é o primeiro mínimo à direita do máximo central e $B$ é o segundo mínimo à direita; entre eles há exatamente um passo, $\\overline{AB}=\\Delta$. Já $C$ é o segundo mínimo à esquerda, simétrico de $B$ em relação ao centro.",
    "A distância de $B$ até $C$ atravessa o centro e soma três passos: $\\overline{BC}=3\\Delta$. Portanto, $\\dfrac{\\overline{AB}}{\\overline{BC}}=\\dfrac{\\Delta}{3\\Delta}=\\dfrac{1}{3}$.",
    "A razão vale $\\dfrac{1}{3}$: **alternativa B**.",
  ],
  // AFA 2010 · Q15
  "800070306": [
    "Compare os potenciais dos dois pontos. O ponto $A$ está no plano médio entre os anéis: fica à mesma distância do anel positivo e do anel negativo, de cargas de mesmo módulo. As contribuições se cancelam e $V_A=0$, onde quer que $A$ esteja nesse plano.",
    "O ponto $B$ está no eixo, além do anel positivo $O'$: está mais perto das cargas positivas do que das negativas, então o potencial ali é positivo, $V_B>0$.",
    "Um agente externo move a carga de prova negativa com velocidade constante, sem variar a energia cinética; seu trabalho é a variação da energia potencial elétrica: $\\tau_{\\text{ext}}=q\\,(V_B-V_A)$. Como $q<0$ e $V_B-V_A>0$, o produto é negativo — a força elétrica é quem faz o trabalho positivo no deslocamento.",
    "O trabalho do agente externo será negativo: **alternativa D**.",
  ],
  // AFA 2010 · Q16
  "800070309": [
    "Desenhe os pontos $A$ e $B$: são simétricos em relação à vertical, logo estão à mesma altura. Ao ir de $A$ até $B$, o peso não realiza trabalho líquido, pois a esfera desce e volta a subir até a mesma cota.",
    "Quem realiza trabalho é a força elétrica: a carga é positiva e o campo $\\vec{E}$ aponta para a esquerda, então a força $q\\vec{E}$ empurra a esfera justamente no sentido do deslocamento, de $A$ para $B$.",
    "O deslocamento horizontal entre os dois pontos é a soma dos afastamentos de cada lado: $2\\,l\\sin\\theta$. O trabalho elétrico é força vezes esse deslocamento, $\\tau=qE\\cdot2\\,l\\sin\\theta$, e, partindo do repouso, ele vira energia cinética em $B$: $E_c=2qEl\\sin\\theta$.",
    "A energia cinética em $B$ vale $2qEl\\sin\\theta$: **alternativa A**.",
  ],
  // AFA 2010 · Q17
  "800070311": [
    "Desenhe o circuito pelos nós: as três pilhas somam $3\\cdot1{,}5=4{,}5\\ \\text{V}$. A corrente sai do polo positivo, atravessa $R_1$ e depois se divide entre dois ramos em paralelo: um com $R_3$ e outro com $R_2$ em série com o amperímetro. O voltímetro $V_1$ está sobre $R_1$ e $V_2$ sobre $R_2$, indicando $2{,}0\\ \\text{V}$.",
    "Como o amperímetro ideal não tem resistência, a tensão do ramo de $R_2$ é a própria tensão do paralelo, $2{,}0\\ \\text{V}$, que também é a tensão sobre $R_3$. Sobra para $R_1$ o restante da fonte: $V_1=4{,}5-2{,}0=2{,}5\\ \\text{V}=\\dfrac{5}{2}\\ \\text{V}$.",
    "A corrente total, que atravessa $R_1$, é $i=\\dfrac{V_1}{R_1}=\\dfrac{2{,}5}{2{,}5}=1{,}0\\ \\text{A}$. A corrente em $R_3$ é $i_3=\\dfrac{2{,}0}{3{,}0}=\\dfrac{2}{3}\\ \\text{A}$; o que sobra vai pelo ramo do amperímetro: $i_2=1-\\dfrac{2}{3}=\\dfrac{1}{3}\\ \\text{A}$.",
    "Por fim, $R_2$ tem $2{,}0\\ \\text{V}$ com corrente de $\\dfrac{1}{3}\\ \\text{A}$, logo $R_2=\\dfrac{2{,}0}{1/3}=6\\ \\Omega$. As indicações são $\\dfrac{5}{2}$, $\\dfrac{1}{3}$ e $6$: **alternativa C**.",
  ],
  // AFA 2010 · Q18
  "800070313": [
    "Olhe o fio de baixo da figura: ele liga diretamente os dois polos da fonte de $12\\ \\text{V}$, formando um curto-circuito. Um fio ideal em paralelo com todo o restante do circuito impõe diferença de potencial nula entre seus extremos.",
    "Com os dois lados do circuito no mesmo potencial, não há tensão disponível para carregar o capacitor: a ddp entre suas placas é $U=0$, independentemente dos resistores desenhados.",
    "A carga de um capacitor é $Q=CU$; com $U=0$, vem $Q=1\\ \\mu\\text{F}\\cdot0=0\\ \\mu\\text{C}$.",
    "A carga do capacitor é $0\\ \\mu\\text{C}$: **alternativa D**.",
  ],
  // AFA 2010 · Q19
  "800070314": [
    "A partícula cai sob duas forças: o peso, que a acelera para baixo, e a força magnética, que surge quando ela ganha velocidade e desvia sua trajetória. A pergunta é só sobre energia, e aí há um atalho importante.",
    "A força magnética é sempre perpendicular à velocidade, então ela muda a direção do movimento, mas nunca realiza trabalho nem altera o módulo da velocidade. Quem entrega energia cinética é apenas a gravidade, na queda de altura $h$.",
    "Partindo do repouso, pelo teorema da energia cinética, $E_c=\\tau_{\\text{peso}}=mgh$, qualquer que seja o desvio causado pelo campo $\\vec{B}$.",
    "A energia cinética ao atingir o plano $xy$ vale $mgh$: **alternativa A**.",
  ],
  // AFA 2010 · Q20
  "800070316": [
    "Imagine os elétrons livres do condutor sendo arrastados junto com a barra que se move para a direita num campo $\\vec{B}$ saindo da página. A força magnética sobre cada carga empurra os portadores ao longo da barra, separando cargas nas extremidades — é a afirmação I.",
    "Essa separação cria um campo elétrico $\\vec{E}$ dentro do condutor, cuja força sobre os portadores aponta contra a força magnética. A separação cresce até as duas forças se equilibrarem, $qE=qvB$: é a afirmação II.",
    "Com o equilíbrio, resta uma diferença de potencial permanente entre as extremidades, a força eletromotriz de movimento $\\varepsilon=BLv$, sendo $L$ o comprimento da barra: é a afirmação III.",
    "As três afirmações estão corretas, I, II e III: **alternativa D**.",
  ],
  // AFA 2009 · Q1
  "800070448": [
    "Leia o gráfico como duas retas de posição: B parte de $40\\ \\text{m}$ e chega a $0$ em $10\\ \\text{s}$, enquanto A só sai da origem depois, subindo até $20\\ \\text{m}$ em $10\\ \\text{s}$.",
    "A velocidade de B é $v_B=\\dfrac{0-40}{10}=-4\\ \\text{m/s}$. As retas se cruzam em $s=10\\ \\text{m}$, o que para B ocorre quando $40-4t=10$, isto é, $t=7{,}5\\ \\text{s}$.",
    "Para A, entre o cruzamento $(7{,}5\\ \\text{s};\\ 10\\ \\text{m})$ e o ponto $(10\\ \\text{s};\\ 20\\ \\text{m})$, a velocidade é $v_A=\\dfrac{20-10}{10-7{,}5}=4\\ \\text{m/s}$.",
    "Voltando essa reta até $s=0$: A estava na origem $\\dfrac{10\\ \\text{m}}{4\\ \\text{m/s}}=2{,}5\\ \\text{s}$ antes do cruzamento, ou seja, em $t=7{,}5-2{,}5=5{,}0\\ \\text{s}$. A iniciou $5{,}0\\ \\text{s}$ depois de B: **alternativa B**",
  ],
  // AFA 2009 · Q2
  "800070449": [
    "A projeção é ortogonal ao vidro, então a sombra acompanha a bola na horizontal: em cada trecho, ela avança a mesma distância horizontal $d$ no mesmo tempo que a bola, $\\Delta t=\\dfrac{d}{v}$.",
    "Mas a sombra anda sobre um plano inclinado: o caminho percorrido no trecho é a hipotenusa, maior que $d$. Logo a velocidade escalar média da sombra, caminho dividido pelo tempo, é maior que $v$.",
    "Os dois trechos têm a mesma inclinação em módulo e o mesmo comprimento, e a bola tem velocidade constante; portanto a sombra se move uniformemente nos dois, com $v_1=v_2>v$.",
    "Movimento uniforme nos dois trechos, com $v_1=v_2>v$: **alternativa C**",
  ],
  // AFA 2009 · Q3
  "800070450": [
    "Separe o lançamento em horizontal e vertical, como no quadro: a componente horizontal não muda e vale $6{,}0\\ \\text{m/s}$; como a velocidade total é $10\\ \\text{m/s}$, a vertical inicial é $v_{0y}=\\sqrt{10^2-6^2}=8\\ \\text{m/s}$.",
    "Na figura, a bola sai de $2{,}0\\ \\text{m}$ e a cesta está a $5{,}0\\ \\text{m}$: ela precisa subir $3{,}0\\ \\text{m}$ no saldo. Escrevendo $3=8t-5t^2$, vem $5t^2-8t+3=0$, com raízes $t=0{,}6\\ \\text{s}$ (subindo) e $t=1{,}0\\ \\text{s}$ (descendo).",
    "A bola cai na cesta, ou seja, está descendo: vale $t=1{,}0\\ \\text{s}$.",
    "Na horizontal, $x=v_x t=6{,}0\\cdot 1{,}0=6{,}0\\ \\text{m}$: **alternativa D**",
  ],
  // AFA 2009 · Q4
  "800070451": [
    "Em relação ao solo, a bola sobe na vertical com velocidade inicial $v$ e só sofre a gravidade. A pessoa, na roda-gigante, vai do ponto mais alto ao mais baixo em meia volta: o tempo de voo é $t=\\dfrac{T}{2}$.",
    "Nesse tempo, a bola termina um diâmetro abaixo do lançamento. O raio da roda sai de $v=\\dfrac{2\\pi R}{T}$, com $\\pi=3$: $R=\\dfrac{vT}{6}$, logo o diâmetro é $2R=\\dfrac{vT}{3}$.",
    "O deslocamento vertical da bola é, então, $-\\dfrac{vT}{3}=v\\cdot\\dfrac{T}{2}-\\dfrac{g}{2}\\left(\\dfrac{T}{2}\\right)^2$.",
    "Dividindo por $T$ e isolando: $\\dfrac{gT}{8}=\\dfrac{v}{2}+\\dfrac{v}{3}=\\dfrac{5v}{6}$, donde $T=\\dfrac{20}{3}\\dfrac{v}{g}$: **alternativa C**",
  ],
  // AFA 2009 · Q5
  "800070452": [
    "Na figura, os três loopings têm raios $R$, $2R$ e $3R$. Quem manda é o maior, o terceiro: para não perder contato no topo dele, a gravidade sozinha precisa fornecer a aceleração centrípeta, $mg=\\dfrac{mv_{\\text{topo}}^2}{3R}$, ou seja, $v_{\\text{topo}}^2=3Rg$ no mínimo.",
    "Do topo do terceiro looping até o fim dele, a partícula desce $6R$ e a energia potencial vira cinética, sem atrito: $v^2=v_{\\text{topo}}^2+2g(6R)$.",
    "Substituindo o mínimo: $v^2=3Rg+12Rg=15Rg$.",
    "A menor velocidade ao terminar o terceiro looping é $\\sqrt{15Rg}$: **alternativa D**",
  ],
  // AFA 2009 · Q6
  "800070453": [
    "Pense em duas regras: polias no mesmo eixo têm a mesma frequência; polias ligadas por correia têm a mesma velocidade na borda, então a frequência é inversamente proporcional ao raio.",
    "Na combinação da figura, o motor gira junto com A ($R_A=R$) e a correia liga A a B ($R_B=3R$): $f_B=f\\cdot\\dfrac{R}{3R}=\\dfrac{f}{3}$.",
    "B e C ($R_C=\\dfrac{R}{2}$) estão no mesmo eixo, logo $f_C=\\dfrac{f}{3}$. A correia de C para D ($R_D=\\dfrac{R}{10}$) multiplica a frequência por $\\dfrac{R/2}{R/10}=5$.",
    "Como D e a serra S estão no mesmo eixo, $f_S=5\\cdot\\dfrac{f}{3}=\\dfrac{5}{3}f$, exatamente o pedido: **alternativa A**",
  ],
  // AFA 2009 · Q7
  "800070467": [
    "É a segunda lei de Kepler desenhada: o raio vetor varre áreas iguais em tempos iguais, ou seja, a área varrida é proporcional ao tempo gasto.",
    "Os trajetos de 1 a 2 e de 2 a 3 duram o mesmo $\\Delta t$, portanto $A_1=A_2$.",
    "O trajeto de 4 a 5 dura $\\Delta t'<\\Delta t$, logo varre uma área menor: $A_3<A_2$ (e também $A_3<A_1$).",
    "A afirmação correta é $A_3<A_2$: **alternativa D**",
  ],
  // AFA 2009 · Q8
  "800070468": [
    "No ponto P, as atrações de A e de B se cancelam: $\\dfrac{Gm_A}{d^2}=\\dfrac{Gm_B}{(x-d)^2}$, com P a uma distância $d$ de A e $x-d$ de B.",
    "Como $m_A=16m_B$, tirando a raiz dos dois lados: $\\dfrac{4}{d}=\\dfrac{1}{x-d}$, ou seja, $4(x-d)=d$ e $d=\\dfrac{4}{5}x$.",
    "Repare que $d$ é proporcional a $x$: se os corpos se afastam e $x$ cresce, o ponto de força nula se afasta de A na mesma proporção, sempre a quatro quintos da separação.",
    "O gráfico é uma reta pela origem, de inclinação $\\dfrac{4}{5}$: **alternativa A**",
  ],
  // AFA 2009 · Q9
  "800070469": [
    "Siga o fio na figura: ele sai de A, passa pelas polias fixas e sustenta a polia móvel de B, com a outra ponta presa no teto. É um fio só, com a mesma tração $T$ em todo ele.",
    "A polia móvel de B é segurada por dois trechos de fio: $2T=m_Bg$, ou seja, $T=\\dfrac{m_Bg}{2}$.",
    "Em A, a tração puxa para a direita e quem segura é o atrito estático, no máximo $\\mu_e m_Ag$. No limite do equilíbrio, $T=\\mu_e m_Ag$.",
    "Igualando: $\\dfrac{m_Bg}{2}=\\mu_e m_Ag$, donde a maior massa de B é $m_B=2\\mu_e m_A$: **alternativa C**",
  ],
  // AFA 2009 · Q10
  "800070470": [
    "Com o vagão acelerando para a direita, tudo dentro dele sente uma 'gravidade efetiva' inclinada para trás, como num carro que arranca: a vertical aparente tomba para a esquerda.",
    "A bolinha de ferro do pêndulo, mais densa que o ar, se alinha com essa vertical aparente e fica deslocada para a esquerda, para trás.",
    "A bolinha de isopor é menos densa que a água: o empuxo aponta contra a gravidade efetiva, e ela se desloca para o lado oposto ao do pêndulo, para a direita, para a frente — como um balão de hélio num carro acelerando.",
    "Pêndulo inclinado para trás e isopor inclinado para a frente: **alternativa B**",
  ],
  // AFA 2009 · Q11
  "800070471": [
    "Leia o gráfico: às $10\\ \\text{h}$ a temperatura é $40\\ ^\\circ\\text{C}$, às $11\\ \\text{h}$ é $38\\ ^\\circ\\text{C}$ e às $12\\ \\text{h}$ chega a $36\\ ^\\circ\\text{C}$, caindo em linha reta $2\\ ^\\circ\\text{C}$ por hora.",
    "Às $11\\ \\text{h}\\ 30\\ \\text{min}$, meia hora depois das $11\\ \\text{h}$, caiu mais $1\\ ^\\circ\\text{C}$: $\\theta=37\\ ^\\circ\\text{C}$.",
    "Convertendo para Fahrenheit: $\\theta_F=\\dfrac{9}{5}\\cdot 37+32=66{,}6+32=98{,}6\\ ^\\circ\\text{F}$.",
    "A temperatura às $11\\ \\text{h}\\ 30\\ \\text{min}$ é $98{,}6\\ ^\\circ\\text{F}$: **alternativa B**",
  ],
  // AFA 2009 · Q12
  "800070472": [
    "O mercúrio que entorna é o que ele dilatou a mais em relação ao frasco: é a dilatação aparente, diferença entre a dilatação do líquido e a do recipiente.",
    "O mercúrio dilata $\\Delta V_{\\text{Hg}}=2000\\cdot 1{,}8\\times10^{-4}\\cdot 100=36\\ \\text{cm}^3$.",
    "O frasco também cresce: seu coeficiente volumétrico é $3\\alpha=3\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$, logo $\\Delta V_{\\text{frasco}}=2000\\cdot 3\\times10^{-5}\\cdot 100=6\\ \\text{cm}^3$ de espaço novo.",
    "Entornam $36-6=30\\ \\text{cm}^3$ de mercúrio: **alternativa C**",
  ],
  // AFA 2009 · Q13
  "800065386": [
    "Chame de $E$ o equivalente em água do calorímetro: ele se comporta como se fossem $E$ gramas de água a mais, já em equilíbrio com os $250\\ \\text{g}$ de água fria a $20\\ ^\\circ\\text{C}$.",
    "Ao juntar os $300\\ \\text{g}$ a $45\\ ^\\circ\\text{C}$, o calor que a água morna perde ao cair para $30\\ ^\\circ\\text{C}$ é o que o conjunto frio ganha ao subir de $20$ para $30\\ ^\\circ\\text{C}$.",
    "Como é tudo água, o calor específico cancela: $(250+E)(30-20)=300(45-30)$, ou seja, $(250+E)\\cdot 10=4500$.",
    "Daí $250+E=450$ e $E=200\\ \\text{g}$: **alternativa C**",
  ],
  // AFA 2009 · Q14
  "800070473": [
    "O ciclo da figura é um triângulo no diagrama $p\\times V$: de A $(p,V)$ expande a pressão constante até $3V$, sobe a volume constante até $2p$ e volta pela diagonal até A.",
    "Trabalho é a área sob cada trecho, com sinal. Na expansão isobárica: $W_1=p(3V-V)=2pV$. No trecho vertical, o volume não muda: $W_2=0$.",
    "Na volta pela diagonal, o gás é comprimido de $3V$ para $V$ com pressão média $\\dfrac{p+2p}{2}=1{,}5p$: $W_3=1{,}5p(V-3V)=-3pV$. No ciclo, $W=2pV-3pV=-pV$; o sinal negativo diz que o trabalho é feito sobre o gás.",
    "Em A, $pV=nRT=3\\cdot 8\\cdot 250=6000\\ \\text{J}$ (pois $-23\\ ^\\circ\\text{C}=250\\ \\text{K}$), logo $W=-6000\\ \\text{J}$: **alternativa B**",
  ],
  // AFA 2009 · Q15
  "800070474": [
    "A temperatura não muda e a quantidade de gás é a mesma; o que muda é o volume disponível: o gás que ocupava só o balão A, de volume $V$, passa a ocupar A mais os quatro balões menores, cada um de volume $v$.",
    "Na expansão isotérmica, $pV$ se conserva: $pV=\\dfrac{p}{3}(V+4v)$.",
    "Cancelando $p$: $3V=V+4v$, donde $v=\\dfrac{V}{2}$ para cada balão menor.",
    "Dois balões menores somam $2v=1{,}0\\,V$: **alternativa B**",
  ],
  // AFA 2009 · Q16
  "800070475": [
    "Objeto muito distante sobre o eixo óptico manda raios praticamente paralelos ao eixo, e uma lente convergente reúne todos eles num único ponto: o foco, no anteparo.",
    "A tinta com o recorte em F só seleciona quais raios passam: cada pedacinho da lente forma a imagem inteira, então a abertura não desenha um F na tela — ela apenas deixa passar menos luz.",
    "O resultado é um ponto luminoso no plano focal, menos brilhante do que seria com a lente toda descoberta, e não a letra F projetada.",
    "A imagem é um ponto luminoso: **alternativa D**",
  ],
  // AFA 2009 · Q17
  "800070476": [
    "Num espelho plano, a imagem é simétrica do objeto em relação ao espelho: se P está a uma distância $d$ na frente, P' está a $d$ atrás do espelho, na mesma perpendicular.",
    "Isso não depende de onde está o observador: A, a $d/2$ do espelho, e B, a $d/4$, enxergam a imagem no mesmo lugar, apenas por ângulos diferentes.",
    "A distância entre P e sua imagem é $d+d=2d$ para os dois.",
    "Ambos visualizam P' a uma distância $2d$ do ponto P: **alternativa D**",
  ],
  // AFA 2009 · Q18
  "800070477": [
    "Chame de $L$ a distância entre os pássaros e de $v$ a velocidade do pulso no fio. Ele vai de A até B em $\\Delta t$, logo $v=\\dfrac{L}{\\Delta t}$.",
    "Na figura, $d$ é a distância de B até o poste, onde o fio está preso. Para voltar à posição de A, o pulso anda $L+d$ até o poste, reflete e anda outros $L+d$ de volta: $2(L+d)$ no total.",
    "Esse percurso deve durar $3\\Delta t$: $\\dfrac{2(L+d)}{v}=3\\Delta t$. Com $v=\\dfrac{L}{\\Delta t}$, vem $2(L+d)=3L$, ou seja, $L=2d$ e $v=\\dfrac{2d}{\\Delta t}$.",
    "A velocidade de um pulso numa corda é $v=\\sqrt{\\dfrac{T}{\\mu}}$, logo $T=\\mu v^2=\\dfrac{4\\mu d^2}{(\\Delta t)^2}$: **alternativa B**",
  ],
  // AFA 2009 · Q19
  "800070478": [
    "Na figura, B está preso entre duas molas de constante $K$: quando o conjunto se desloca $x$, uma mola estica e a outra comprime, e as duas puxam de volta. A constante efetiva é $K_{\\text{eq}}=2K=100\\ \\text{N/m}$, e a massa que oscila é $m_A+m_B=12\\ \\text{kg}$.",
    "A energia mecânica de $50\\ \\text{J}$ é a energia elástica máxima: $50=\\dfrac{1}{2}\\cdot 100\\cdot A^2$, donde a amplitude é $A=1\\ \\text{m}$.",
    "A aceleração máxima do conjunto é $a_{\\text{máx}}=\\dfrac{K_{\\text{eq}}A}{m_A+m_B}=\\dfrac{100\\cdot 1}{12}=\\dfrac{25}{3}\\ \\text{m/s}^2$. É o atrito com B que precisa acelerar A junto, sem escorregar: $\\mu_e m_Ag\\geq m_Aa_{\\text{máx}}$.",
    "Logo $\\mu_e\\geq\\dfrac{a_{\\text{máx}}}{g}=\\dfrac{25/3}{10}=\\dfrac{5}{6}$, e o mínimo é $\\dfrac{5}{6}$: **alternativa C**",
  ],
  // AFA 2009 · Q20
  "800070479": [
    "Coloque os vértices da figura nas coordenadas: A em $(0,a)$, B em $(a,2a)$, C em $(2a,a)$ e D em $(a,0)$, com potenciais $0$, $5\\ \\text{V}$, $10\\ \\text{V}$ e $5\\ \\text{V}$, respectivamente.",
    "Repare no padrão: o potencial só depende da coordenada $x$ — vale $0$ em $x=0$, $5\\ \\text{V}$ em $x=a$ (B e D, em alturas diferentes, têm o mesmo potencial) e $10\\ \\text{V}$ em $x=2a$.",
    "Potencial variando linearmente com $x$ e sem depender de $y$ é a assinatura de um campo elétrico uniforme ao longo do eixo $x$ (apontando no sentido de $x$ decrescente, do maior para o menor potencial).",
    "O campo é uniforme, na direção do eixo $x$: **alternativa A**",
  ],
  // AFA 2009 · Q21
  "800070480": [
    "Separe os movimentos: na vertical só age a gravidade, então o tempo de voo é o do lançamento oblíquo comum, $t=\\dfrac{2v_0\\sin\\theta}{g}$, até voltar à altura inicial.",
    "Na horizontal, além da velocidade inicial $v_0\\cos\\theta$, a carga positiva é acelerada pelo campo da figura, que aponta para a direita: $a_x=\\dfrac{qE}{m}$.",
    "O alcance é $\\Delta x=v_0\\cos\\theta\\cdot t+\\dfrac{1}{2}\\dfrac{qE}{m}t^2$. Substituindo $t$, o primeiro termo dá o alcance sem campo, $\\dfrac{v_0^2}{g}\\sin 2\\theta$, e o segundo entra como uma correção proporcional a ele.",
    "Fatorando: $\\Delta x=\\dfrac{v_0^2}{g}\\sin 2\\theta\\left(1+\\dfrac{qE}{mg}\\tan\\theta\\right)$: **alternativa A**",
  ],
  // AFA 2009 · Q22
  "800070481": [
    "Com a chave aberta, os dois resistores de $R/2$ da figura estão em série entre A e B: resistência total $R$, potência $P=\\dfrac{U^2}{R}$, e é essa potência que aquece a água em $10\\ ^\\circ\\text{C}$.",
    "Fechando a chave C, o fio em paralelo curto-circuita o primeiro resistor de $R/2$: sobra só o segundo, e a resistência total cai para $R/2$.",
    "Com a mesma tensão, a potência dobra: $P'=\\dfrac{U^2}{R/2}=2P$. Com a mesma vazão, o dobro de potência significa o dobro de elevação de temperatura.",
    "A água passa a aquecer $20\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // AFA 2009 · Q23
  "800070482": [
    "Desenhe o circuito pelos nós da figura: A no topo, B à esquerda, e os nós da direita e de baixo. $R_3=2R$ liga A ao nó de baixo, que se liga a B por $R_5=4R$; pelo outro lado, A se liga ao nó da direita por $R_2=R$, e esse nó a B por $R_4=2R$.",
    "Os dois caminhos são divisores de tensão com a mesma proporção: no caminho de baixo, o nó fica a $U\\cdot\\dfrac{4R}{2R+4R}=\\dfrac{2U}{3}$ de B; no da direita, a $U\\cdot\\dfrac{2R}{R+2R}=\\dfrac{2U}{3}$ de B. Os dois nós estão no mesmo potencial, então $R_6$ não conduz corrente e pode ser ignorado.",
    "Assim, sobre $R_3$ cai a diferença entre A e o nó de baixo: $U-\\dfrac{2U}{3}=\\dfrac{U}{3}$.",
    "A potência dissipada em $R_3=2R$ é $P=\\dfrac{(U/3)^2}{2R}=\\dfrac{1}{2R}\\left(\\dfrac{U}{3}\\right)^2$: **alternativa A**",
  ],
  // AFA 2009 · Q24 (adaptada_AFA_2009)
  "800070483": [
    "Na figura, a lâmpada está em paralelo com o trecho do reostato entre o cursor e a extremidade inferior. Ao mover o cursor de A para B, esse trecho fica mais comprido: a resistência em paralelo com a lâmpada aumenta.",
    "A resistência equivalente do paralelo, portanto, aumenta continuamente. Como a bateria tem resistência interna $r$, a tensão nos terminais é $U=\\varepsilon\\cdot\\dfrac{R_{\\text{par}}}{r+R_{\\text{par}}}$: quanto maior $R_{\\text{par}}$, maior a fração da fem que sobra para o circuito externo.",
    "Com a resistência da lâmpada constante, sua potência $P=\\dfrac{U^2}{R_L}$ cresce junto com $U$, sem nunca diminuir no caminho.",
    "A potência dissipada pela lâmpada aumenta continuamente: **alternativa A**",
  ],
  // AFA 2009 · Q25
  "800070484": [
    "O trecho AB, de $30\\ \\text{cm}=0{,}30\\ \\text{m}$, é percorrido por corrente perpendicular ao campo de $4\\ \\text{T}$: a força magnética é $F=BiL$. Com $F=3\\ \\text{N}$, vem $i=\\dfrac{3}{4\\cdot 0{,}30}=2{,}5\\ \\text{A}$.",
    "Agora olhe o circuito da figura: com o capacitor completamente carregado, o ramo do capacitor não conduz corrente; toda a corrente de $2{,}5\\ \\text{A}$ passa pelo ramo entre C e D.",
    "Nesse ramo, o fio diagonal curto-circuita os dois resistores de $4\\ \\Omega$, que ficam sem corrente; sobra apenas o resistor de $2\\ \\Omega$ entre C e D.",
    "Logo $V_{CD}=2\\cdot 2{,}5=5\\ \\text{V}$, e os valores são $2{,}5$ e $5$: **alternativa C**",
  ],
  // AFA 2008 · Q1
  "800070652": [
    "Pense na velocidade como uma seta que precisa virar: ela sai de $+50\\ \\text{m/s}$ e chega a $-50\\ \\text{m/s}$, ou seja, a variação total é $\\Delta v=100\\ \\text{m/s}$ em módulo, e não apenas $50$.",
    "A aceleração de $0{,}2\\ \\text{m/s}^2$ 'apaga' $0{,}2\\ \\text{m/s}$ de velocidade a cada segundo: primeiro freia até parar e depois acelera no sentido contrário.",
    "Logo, $\\Delta t=\\dfrac{\\Delta v}{a}=\\dfrac{100}{0{,}2}=500\\ \\text{s}$.",
    "O tempo gasto é $500\\ \\text{s}$: **alternativa A**",
  ],
  // AFA 2008 · Q2
  "800070653": [
    "Desenhe o encontro no meio do caminho: o corpo que cai percorreu $h/2$ e o corpo lançado para cima também subiu até $h/2$, no mesmo tempo $t$.",
    "Para o que cai do repouso, $\\dfrac{h}{2}=\\dfrac{1}{2}gt^2$, donde $t=\\sqrt{\\dfrac{h}{g}}$.",
    "Para o que sobe, $\\dfrac{h}{2}=vt-\\dfrac{1}{2}gt^2$; como $\\dfrac{1}{2}gt^2=\\dfrac{h}{2}$, sobra $h=vt$, isto é, $h=v\\sqrt{\\dfrac{h}{g}}$.",
    "Dividindo os dois lados por $\\sqrt{h}$, vem $\\sqrt{h}=\\dfrac{v}{\\sqrt{g}}$, e elevando ao quadrado, $h=\\dfrac{v^2}{g}$: **alternativa B**",
  ],
  // AFA 2008 · Q3
  "800070654": [
    "Chame de $v$ a velocidade do avião em relação ao ar; o vento vale $0{,}75v$. A velocidade em relação ao solo é a soma vetorial das duas, como duas setas no quadro.",
    "A favor do vento, as setas se somam na mesma direção: $v_1=v+0{,}75v=1{,}75v$.",
    "Perpendicularmente ao vento, as setas formam um triângulo retângulo: $v_2=\\sqrt{v^2+(0{,}75v)^2}=v\\sqrt{1+0{,}5625}=1{,}25v$.",
    "Para a mesma distância, o tempo é inversamente proporcional à velocidade: $\\dfrac{\\Delta t_1}{\\Delta t_2}=\\dfrac{v_2}{v_1}=\\dfrac{1{,}25}{1{,}75}=\\dfrac{5}{7}$: **alternativa C**",
  ],
  // AFA 2008 · Q4
  "800070677": [
    "No pêndulo cônico, o corpo descreve um círculo horizontal: a tração do fio é inclinada e precisa fazer dois trabalhos ao mesmo tempo.",
    "A componente vertical da tração sustenta o peso, $T\\cos\\theta=mg$, e a componente horizontal aponta para o centro do círculo, fazendo o papel de resultante centrípeta: $T\\sin\\theta=\\dfrac{mv^2}{R}$.",
    "Dividindo uma equação pela outra, $T$ e $m$ cancelam: $\\operatorname{tg}\\theta=\\dfrac{v^2}{Rg}$.",
    "Isolando a velocidade, $v=\\sqrt{Rg\\operatorname{tg}\\theta}$: **alternativa D**",
  ],
  // AFA 2008 · Q5
  "800070679": [
    "Leia o gráfico $h\\times t$ pela inclinação: a inclinação da curva é a velocidade de descida, com sinal negativo porque a altura diminui.",
    "Na situação 1, com resistência do ar, a bola parte do repouso (curva inicialmente horizontal), acelera cada vez menos e, ao atingir a velocidade limite em $t_1$, passa a descer com velocidade constante: a curva vira um trecho reto inclinado.",
    "Na situação 2, a bola idêntica só é solta em $t_1$, da mesma altura, mas no vácuo: ela acelera o tempo todo, e sua curva é uma parábola cada vez mais inclinada, sem trecho reto.",
    "É esse par de curvas — trecho reto final na situação 1 e parábola a partir de $t_1$ na situação 2 — que representa as duas quedas: **alternativa B**",
  ],
  // AFA 2008 · Q6
  "800070680": [
    "Compare as energias na chegada ao solo, partindo da mesma altura: no vácuo nada se perde, então a energia inicial é a energia cinética final da situação 2.",
    "Chamando de $v_L$ a velocidade limite, a bola no vácuo chega com $2v_L$: sua energia cinética é $\\dfrac{1}{2}m(2v_L)^2=2mv_L^2$, que é a energia mecânica inicial das duas.",
    "Com resistência do ar, a bola chega com $v_L$, guardando só $\\dfrac{1}{2}mv_L^2$, ou seja, um quarto da energia inicial.",
    "Se restou $25\\%$, foram dissipados $100\\%-25\\%=75\\%$ da energia: **alternativa D**",
  ],
  // AFA 2008 · Q7
  "800070681": [
    "Pela figura, o corpo 1 gira a uma distância $R$ do centro e o corpo 2, a $2R$; o fio 2 liga os dois corpos e o fio 1 liga o corpo 1 ao centro.",
    "Para o corpo 2, só o fio 2 puxa para o centro: $T_2=\\dfrac{mv_2^2}{2R}$.",
    "Para o corpo 1, o fio 1 puxa para o centro e o fio 2 puxa para fora: $T_1-T_2=\\dfrac{mv_1^2}{R}$, logo $T_1=\\dfrac{mv_1^2}{R}+\\dfrac{mv_2^2}{2R}$.",
    "Dividindo, $\\dfrac{T_1}{T_2}=\\dfrac{v_1^2+v_2^2/2}{v_2^2/2}=\\dfrac{2v_1^2+v_2^2}{v_2^2}$: **alternativa A**",
  ],
  // AFA 2008 · Q8
  "800070682": [
    "Imagine a energia que a água entrega a cada segundo: são $700\\ \\text{m}^3$ de água, isto é, $700\\,000\\ \\text{kg}$ caindo de $112\\ \\text{m}$ por segundo.",
    "A potência hidráulica disponível é $P=\\dfrac{mgh}{\\Delta t}=700\\,000\\cdot10\\cdot112\\approx784\\cdot10^6\\ \\text{W}=784\\ \\text{MW}$, usando $g=10\\ \\text{m/s}^2$.",
    "A turbina entrega $700\\ \\text{MW}$ elétricos, então a perda é $784-700=84\\ \\text{MW}$.",
    "Em percentual, $\\dfrac{84}{784}\\approx0{,}11$, ou seja, cerca de $10\\%$: **alternativa B**",
  ],
  // AFA 2008 · Q9
  "800070683": [
    "No referencial da Terra, só contam forças de verdade, exercidas por algum corpo: a Terra puxa a pessoa para baixo com o peso $\\vec{P}$.",
    "A parede empurra a pessoa para o centro do cilindro com a força normal, que faz o papel de resultante centrípeta $\\vec{F}_{cp}$ e mantém o movimento circular.",
    "Como a pessoa não escorrega para baixo, o atrito estático com a parede aponta para cima, equilibrando o peso: $\\vec{F}_{at}$ para cima.",
    "A força centrífuga só aparece no referencial que gira junto com o brinquedo; para quem observa de fora, ela não existe. Restam peso, atrito para cima e normal para o centro: **alternativa D**",
  ],
  // AFA 2008 · Q10
  "800070684": [
    "No ponto mais baixo do loop, o centro da trajetória circular está acima do piloto: é para cima que aponta a resultante centrípeta.",
    "Desenhe as forças verticais no piloto: o assento empurra para cima com força $N$ e o peso puxa para baixo.",
    "A resultante para cima é $N-P=\\dfrac{mv^2}{R}>0$, logo $N=P+\\dfrac{mv^2}{R}$.",
    "Portanto, o assento exerce sobre o piloto uma força maior que o peso dele: **alternativa A**",
  ],
  // AFA 2008 · Q11
  "800070685": [
    "Pense nas colisões uma de cada vez, como no pêndulo de Newton: esferas idênticas em choque frontal perfeitamente elástico trocam de velocidade.",
    "A esfera A chega com velocidade $v$ e bate em B, parada: A para e B sai com $v$.",
    "Em seguida, B bate em C, parada: B para e C sai com $v$, levando adiante toda a quantidade de movimento e a energia cinética iniciais.",
    "Imediatamente após as colisões, $v_A=v_B=0$ e $v_C=v$: **alternativa B**",
  ],
  // AFA 2008 · Q12
  "800070693": [
    "Um satélite geoestacionário acompanha a rotação da Terra sobre o equador: seu período de translação é o período de rotação terrestre, $24$ horas — afirmação II correta.",
    "Quem o mantém em órbita circular é a atração gravitacional da Terra, que faz o papel de resultante centrípeta — afirmação I correta.",
    "Os objetos soltos em seu interior flutuam não por ausência de gravidade, mas porque estão em queda livre junto com o satélite, todos com a mesma aceleração centrípeta: a afirmação III está errada.",
    "Estão corretas apenas I e II: **alternativa B**",
  ],
  // AFA 2008 · Q13
  "800070694": [
    "Cada corpo suspenso nas pontas mantém a tração do fio igual ao seu peso, $T=mg$, pois as roldanas são ideais.",
    "No ponto médio $M$, o terceiro corpo, também de peso $mg$, é sustentado pelas componentes verticais dos dois trechos inclinados do fio: $2T\\sin\\theta=mg$, sendo $\\theta$ o ângulo de cada trecho com a horizontal.",
    "Com $T=mg$, vem $2\\sin\\theta=1$, ou seja, $\\sin\\theta=\\dfrac{1}{2}$ e $\\theta=30^\\circ$.",
    "A metade da distância entre as roldanas é $d/2$, e o afastamento vertical de $M$ é $y=\\dfrac{d}{2}\\operatorname{tg}30^\\circ=\\dfrac{d}{2}\\cdot\\dfrac{1}{\\sqrt{3}}=\\dfrac{d\\sqrt{3}}{6}$: **alternativa D**",
  ],
  // AFA 2008 · Q14
  "800070695": [
    "A viga é homogênea, então seu peso atua no centro, a $\\ell/2$ de cada extremidade. Pela figura, o fio A está a $\\ell/6$ da extremidade esquerda e o fio B, a $\\ell/4$ da extremidade direita.",
    "Meça as distâncias de cada fio ao centro: o fio A está a $\\dfrac{\\ell}{2}-\\dfrac{\\ell}{6}=\\dfrac{\\ell}{3}$ do centro, e o fio B, a $\\dfrac{3\\ell}{4}-\\dfrac{\\ell}{2}=\\dfrac{\\ell}{4}$ do centro.",
    "Para a viga não girar, os torques das trações em relação ao centro se equilibram: $T_A\\cdot\\dfrac{\\ell}{3}=T_B\\cdot\\dfrac{\\ell}{4}$ — quem está mais longe do centro precisa puxar menos.",
    "Logo, $\\dfrac{T_A}{T_B}=\\dfrac{3}{4}$: **alternativa C**",
  ],
  // AFA 2008 · Q15
  "800070696": [
    "No ar, a balança equilibra os pesos aparentes: peso menos empuxo do ar, de cada lado.",
    "As rolhas de cortiça ocupam um volume bem maior que as bolinhas de ferro, então o empuxo do ar sobre a cortiça é maior que sobre o ferro.",
    "Para os pesos aparentes empatarem mesmo recebendo um empurrão maior do ar, a cortiça precisa ter peso real maior que o do ferro.",
    "No vácuo o empuxo some e aparece essa diferença: a balança pende para o lado das rolhas de cortiça: **alternativa C**",
  ],
  // AFA 2008 · Q16
  "800070697": [
    "Leia a figura: a esfera A está pendurada por um fio vindo de cima, e a esfera B está presa por um fio ao fundo do vaso, querendo subir. As duas têm o mesmo volume e estão totalmente imersas.",
    "Mesmo volume imerso no mesmo líquido significa mesmo empuxo: $E_A=E_B$. Para A, $P_A=E_A+T_A$; para B, $E_B=P_B+T_B$. Como as trações são positivas, $P_A>E_A=E_B>P_B$, ou seja, $P_A>P_B$.",
    "Somando as trações, $T_A+T_B=(P_A-E_A)+(E_B-P_B)=P_A-P_B$, pois os empuxos se cancelam.",
    "Nada garante que $T_A<T_B$: cada tração depende de quanto o peso de cada esfera se afasta do empuxo. É incorreto afirmar $T_A<T_B$: **alternativa D**",
  ],
  // AFA 2008 · Q17
  "800070698": [
    "No diagrama, as curvas se encontram no ponto triplo, a $70\\ ^\\circ\\text{C}$ e $2\\ \\text{atm}$, e a curva líquido–vapor termina no ponto crítico, a $340\\ ^\\circ\\text{C}$ e $4\\ \\text{atm}$. Abaixo das curvas fica a região do vapor.",
    "A $0\\ ^\\circ\\text{C}$ e $0{,}5\\ \\text{atm}$, o ponto está bem abaixo da curva de sublimação: a substância está no estado de vapor.",
    "As demais falham: nas condições normais ($0\\ ^\\circ\\text{C}$, $1\\ \\text{atm}$) o ponto também está abaixo da curva, logo é vapor, e não sólido; vapor a $300\\ ^\\circ\\text{C}$, abaixo da temperatura crítica de $340\\ ^\\circ\\text{C}$, pode sim condensar por compressão; e aquecer a $70\\ ^\\circ\\text{C}$ sob $3\\ \\text{atm}$, acima da pressão do ponto triplo, leva à fusão, e não à sublimação.",
    "A afirmação correta é a do vapor a $0\\ ^\\circ\\text{C}$ e $0{,}5\\ \\text{atm}$: **alternativa C**",
  ],
  // AFA 2008 · Q18
  "800070699": [
    "O rendimento de uma máquina de Carnot só depende das temperaturas das fontes: $\\eta=1-\\dfrac{T_2}{T_1}=1-\\dfrac{300}{600}=0{,}5$, ou seja, metade do calor da fonte quente vira trabalho.",
    "Se o trabalho por ciclo é $1500\\ \\text{J}$, o calor retirado da fonte quente é $Q_1=\\dfrac{1500}{0{,}5}=3000\\ \\text{J}$.",
    "No diagrama, de A até B o gás se expande sobre a isoterma $T_1$, recebendo calor; de D até A ele é comprimido adiabaticamente, sem trocar calor, voltando à temperatura $T_1$.",
    "De B até C a expansão é adiabática: o gás esfria de $T_1$ para $T_2$ sem receber calor do meio externo. É incorreto dizer que ele se expande devido ao calor recebido: **alternativa D**",
  ],
  // AFA 2008 · Q19
  "800070700": [
    "O cilindro tem volume constante e a temperatura é mantida constante: pela equação do gás ideal, $pV=nRT$, a pressão acompanha diretamente a quantidade de gás, ou seja, a massa $m$ dentro do cilindro.",
    "Leia o gráfico: em $t=0$ a massa é $b$ e em $t=2a$ ela dobra para $2b$, crescendo linearmente porque o gás entra lentamente a uma taxa constante.",
    "Na metade do caminho, em $t=a$, a massa é a média entre $b$ e $2b$: $m=1{,}5b$, isto é, $50\\%$ a mais que a massa inicial.",
    "Com $50\\%$ a mais de gás no mesmo volume e na mesma temperatura, a pressão também cresce $50\\%$: $p=1{,}5p_0$: **alternativa A**",
  ],
  // AFA 2008 · Q20
  "800070701": [
    "Use o truque do espelho plano: o raio refletido se comporta como se viesse em linha reta da imagem $A'$ do objeto, simétrica atrás do espelho.",
    "O objeto A está a $8\\ \\text{m}$ do espelho, logo sua imagem $A'$ está a $8\\ \\text{m}$ atrás dele; o observador O está a $4\\ \\text{m}$ na frente. Na direção perpendicular ao espelho, $A'$ e O distam $8+4=12\\ \\text{m}$.",
    "Pela figura, na direção paralela ao espelho, A e O estão separados por $9\\ \\text{m}$. O trajeto total é a hipotenusa do triângulo de catetos $12\\ \\text{m}$ e $9\\ \\text{m}$.",
    "Assim, o percurso é $\\sqrt{12^2+9^2}=\\sqrt{225}=15\\ \\text{m}$: **alternativa C**",
  ],
  // AFA 2008 · Q21
  "800070702": [
    "A fonte em P emite luz só para a direita, em direção ao espelho côncavo E. Pela figura, os raios refletidos voltam passando pelo próprio ponto P: isso acontece quando P está no centro de curvatura do espelho.",
    "Como P dista $d$ do espelho e o centro de curvatura fica a $2f$ dele, temos $d=2f$.",
    "Depois da reflexão, a luz segue para a esquerda como se partisse de P, que funciona como objeto para a lente convergente L, a uma distância $p=d/2$ dela; a lente forma a imagem concentrada em Q, a $p'=d$ da lente, onde o palito acende.",
    "Pela equação da lente, $\\dfrac{1}{f_L}=\\dfrac{1}{p}+\\dfrac{1}{p'}=\\dfrac{2}{d}+\\dfrac{1}{d}=\\dfrac{3}{d}$, logo $f_L=\\dfrac{d}{3}=\\dfrac{2f}{3}$: **alternativa D**",
  ],
  // AFA 2008 · Q22
  "800070703": [
    "O observador recebe dois raios refletidos: um na face superior da película e outro que atravessa a película, reflete na face inferior e volta. Para ver brilho, os dois precisam chegar em fase.",
    "Na reflexão da face superior, a luz passa do ar para um meio mais refringente ($n$) e sofre inversão de fase, equivalente a meia onda, $\\lambda/2$. Na face inferior, do meio $n$ para o ar, não há inversão.",
    "Com incidência pouco inclinada, o raio interno percorre a espessura $e$ duas vezes dentro da película, com caminho óptico $2ne$. Para compensar a meia onda da inversão e chegar em fase, é preciso $2ne=\\dfrac{\\lambda}{2}$ no caso mínimo.",
    "Logo, a mínima espessura para a película parecer brilhante é $e=\\dfrac{\\lambda}{4n}$: **alternativa C**",
  ],
  // AFA 2008 · Q23
  "800070704": [
    "Separe o problema em duas etapas: primeiro a colisão, rapidíssima, em que a mola ainda não teve tempo de se deformar; depois a oscilação do conjunto.",
    "Na colisão, o projétil se aloja no bloco e a quantidade de movimento se conserva: $mv=(M+m)V$, donde a velocidade inicial do oscilador é $V=\\dfrac{mv}{M+m}$.",
    "Na oscilação, essa energia cinética vira energia potencial elástica máxima na amplitude $a$: $\\dfrac{1}{2}(M+m)V^2=\\dfrac{1}{2}Ka^2$, logo $a=V\\sqrt{\\dfrac{M+m}{K}}=\\dfrac{mv}{M+m}\\sqrt{\\dfrac{M+m}{K}}$.",
    "A frequência angular do sistema massa–mola é $\\omega=\\sqrt{\\dfrac{K}{M+m}}$. Portanto, $a$ e $\\omega$ são, respectivamente, $\\dfrac{mv}{M+m}\\sqrt{\\dfrac{M+m}{K}}$ e $\\sqrt{\\dfrac{K}{M+m}}$: **alternativa B**",
  ],
  // AFA 2008 · Q25
  "800070706": [
    "Desenhe as forças ao longo do plano inclinado: pela figura, o plano faz $60^\\circ$ com a vertical, ou seja, $30^\\circ$ com a horizontal. A tração do fio, igual à força da mola, puxa B para cima do plano; para baixo puxam a componente do peso e a atração elétrica do corpo A.",
    "A componente do peso ao longo do plano é $mg\\sin30^\\circ=4\\cdot10\\cdot0{,}5=20\\ \\text{N}$, usando $g=10\\ \\text{m/s}^2$.",
    "A atração elétrica entre $+6\\ \\mu\\text{C}$ e $-1\\ \\mu\\text{C}$, separados por $30\\ \\text{mm}=0{,}03\\ \\text{m}$, vale $F=\\dfrac{k|Qq|}{d^2}=\\dfrac{9\\cdot10^9\\cdot6\\cdot10^{-6}\\cdot1\\cdot10^{-6}}{(0{,}03)^2}=\\dfrac{5{,}4\\cdot10^{-2}}{9\\cdot10^{-4}}=60\\ \\text{N}$.",
    "No equilíbrio, a força da mola equilibra as duas: $k\\Delta L=20+60=80\\ \\text{N}$, com distensão $\\Delta L=L-L_0=1{,}6-1{,}2=0{,}4\\ \\text{m}$. Logo, $k=\\dfrac{80}{0{,}4}=200\\ \\text{N/m}$: **alternativa A**",
  ],
  // AFA 2008 · Q26
  "800070707": [
    "O resistor R recebe do gerador uma potência que depende de R: se R for pequeno, a corrente é grande, mas a tensão em R é pequena; se R for grande, a tensão é grande, mas a corrente é pequena. Existe um meio-termo ótimo.",
    "A corrente é $i=\\dfrac{\\varepsilon}{R+r}$ e a potência dissipada em R é $P=Ri^2=\\dfrac{R\\varepsilon^2}{(R+r)^2}$, máxima quando $R=r=3\\ \\Omega$.",
    "Nesse melhor caso, $P_{\\text{máx}}=\\dfrac{\\varepsilon^2}{4r}=\\dfrac{50^2}{4\\cdot3}=\\dfrac{2500}{12}\\approx208\\ \\text{W}$: nenhum valor de R entrega calor mais rápido que isso.",
    "Para fornecer $2\\cdot10^5\\ \\text{J}$ mesmo na potência máxima, o tempo seria $\\Delta t=\\dfrac{2\\cdot10^5}{208}\\approx960\\ \\text{s}=16$ minutos; com qualquer outro R, demora ainda mais. O tempo foi superior a 15 minutos: **alternativa D**",
  ],
  // AFA 2008 · Q27
  "800070708": [
    "Se a potência dissipada em $R_2$ é nula, a corrente que atravessa $R_2$ é zero — e é a mesma corrente de todo o ramo esquerdo, com $R_1$, $G_1$ e $R_2$ em série.",
    "Sem corrente nesse ramo, não há queda de tensão em $R_1$ nem em $R_2$: a tensão sobre $R_3$, que está em paralelo com esse ramo, é a própria f.e.m. de $G_1$, ou seja, $U_3=\\varepsilon_1$.",
    "No ramo direito, $G_2$ alimenta $R_4$ e $R_3$ em série, ambos de resistência R: a corrente é $i=\\dfrac{\\varepsilon_2}{2R}$ e a tensão sobre $R_3$ é $U_3=iR=\\dfrac{\\varepsilon_2}{2}$.",
    "Igualando as duas expressões de $U_3$, $\\varepsilon_1=\\dfrac{\\varepsilon_2}{2}$, logo $\\dfrac{\\varepsilon_1}{\\varepsilon_2}=\\dfrac{1}{2}$: **alternativa B**",
  ],
  // AFA 2008 · Q28
  "800070709": [
    "Pelo esquema, o capacitor está em paralelo com o gerador e também com o reostato: a tensão no capacitor é a tensão nos terminais do gerador, que é a mesma tensão sobre o reostato.",
    "Em regime estacionário o capacitor não conduz corrente; quem conduz é o reostato, com corrente $i=\\dfrac{\\varepsilon}{R+r}$, limitada pela resistência interna $r$ do gerador.",
    "A tensão sobre o reostato é $U=Ri=\\dfrac{\\varepsilon R}{R+r}$, e a carga do capacitor é $Q=CU=\\dfrac{C\\varepsilon R}{R+r}$.",
    "O gráfico de $Q$ em função de R parte de zero quando $R=0$, cresce cada vez mais devagar e se aproxima do teto $C\\varepsilon$ para R muito grande, sem nunca ultrapassá-lo: **alternativa A**",
  ],
  // AFA 2008 · Q29
  "800070710": [
    "Dentro da região de campo magnético uniforme, a força magnética é sempre perpendicular à velocidade: ela só curva a trajetória, sem mudar o módulo de $v$, e a partícula descreve um movimento circular uniforme.",
    "Igualando a força magnética à resultante centrípeta, $qvB=\\dfrac{mv^2}{R}$, o raio da trajetória é $R=\\dfrac{mv}{qB}$.",
    "O período de uma volta completa é $T=\\dfrac{2\\pi R}{v}=\\dfrac{2\\pi m}{qB}$ — repare que a velocidade cancela: partículas mais rápidas fazem círculos maiores, mas gastam o mesmo tempo por volta.",
    "De A até B a partícula descreve meia volta, gastando metade do período: $\\Delta t=\\dfrac{T}{2}=\\dfrac{\\pi m}{qB}$: **alternativa B**",
  ],
  // AFA 2008 · Q30
  "800070711": [
    "O condutor AB, percorrido por corrente, cria um campo magnético que atravessa a espira vizinha. Só há corrente induzida na espira se o fluxo desse campo através dela variar.",
    "Desligar o interruptor ou a lâmpada 'queimar' interrompe a corrente em AB: o campo some e o fluxo varia, induzindo corrente na espira.",
    "Mover a espira na direção x, afastando-a ou aproximando-a de AB, muda a intensidade do campo que a atravessa: o fluxo também varia e há indução.",
    "Já mover a espira na direção y, paralelamente ao condutor AB, mantém a distância e o fluxo constantes: não há corrente induzida. É a exceção: **alternativa D**",
  ],
  // AFA 2007 · Q1
  "800070894": [
    "Primeiro, quanto tempo o som leva para chegar ao espectador: ele percorre $170\\ \\text{m}$ a $340\\ \\text{m/s}$, ou seja, $\\Delta t=\\dfrac{170}{340}=0{,}5\\ \\text{s}$.",
    "O corredor, porém, só começa a correr depois do tempo de reação de $0{,}2\\ \\text{s}$; sobram $0{,}5-0{,}2=0{,}3\\ \\text{s}$ de corrida até o som chegar ao ouvido do espectador.",
    "Sua velocidade é $7{,}2\\ \\text{km/h}=\\dfrac{7{,}2}{3{,}6}=2\\ \\text{m/s}$, então ele avança $\\Delta s=2\\cdot0{,}3=0{,}6\\ \\text{m}$.",
    "Portanto, o atleta está a $0{,}6\\ \\text{m}$ da linha de largada: **alternativa B**",
  ],
  // AFA 2007 · Q2
  "800070895": [
    "Pense no que acontece com a velocidade vertical: o paraquedista sai do avião sem velocidade vertical, então a curva parte da origem.",
    "Com a queda, a resistência do ar cresce e a aceleração diminui: a velocidade continua aumentando, mas cada vez mais devagar — a inclinação do gráfico $v\\times t$, que é a aceleração, vai diminuindo.",
    "Quando a resistência iguala o peso, a aceleração se anula e a velocidade para de crescer: é a velocidade limite, e o gráfico vira uma reta horizontal.",
    "O gráfico correto sobe a partir de zero com inclinação decrescente até estabilizar num patamar: **alternativa B**",
  ],
  // AFA 2007 · Q3
  "800070896": [
    "Num gráfico $v\\times t$, a área sob a curva é o deslocamento. O foguete sobe em dois estágios: primeiro um triângulo de base $2\\ \\text{s}$ e altura $12\\ \\text{m/s}$, área $\\dfrac{2\\cdot12}{2}=12\\ \\text{m}$.",
    "No segundo estágio, outro triângulo, de base $3\\ \\text{s}$ (de $2$ a $5\\ \\text{s}$) e altura $22\\ \\text{m/s}$: área $\\dfrac{3\\cdot22}{2}=33\\ \\text{m}$. A altura máxima é $12+33=45\\ \\text{m}$.",
    "Na queda livre a partir do repouso, $h=\\dfrac{g t^2}{2}$; com $g=10\\ \\text{m/s}^2$, $45=\\dfrac{10t^2}{2}$, ou seja, $t^2=9$.",
    "Logo, o tempo de queda é $t=3\\ \\text{s}$: **alternativa C**",
  ],
  // AFA 2007 · Q4
  "800070897": [
    "Para o tempo de viagem não mudar, a componente da velocidade do avião para leste, em relação ao solo, precisa continuar sendo $120\\ \\text{km/h}$.",
    "Mas o vento empurra o avião para o sul a $50\\ \\text{km/h}$; para não sair da rota, o avião deve apontar um pouco para o norte, com componente norte de $50\\ \\text{km/h}$ que cancela o vento.",
    "As duas componentes são perpendiculares, então a velocidade do avião em relação ao ar é a hipotenusa: $v=\\sqrt{120^2+50^2}=\\sqrt{16900}=130\\ \\text{km/h}$.",
    "Portanto, o avião deve voar a $130\\ \\text{km/h}$, apontado para nordeste: **alternativa A**",
  ],
  // AFA 2007 · Q5
  "800070898": [
    "A aceleração média aponta no sentido da variação de velocidade, $\\vec a_m=\\dfrac{\\vec V_B-\\vec V_A}{\\Delta t}$: desenhe $\\vec V_B$ e subtraia $\\vec V_A$.",
    "Na figura, $\\vec V_A$ aponta para a direita (topo do círculo) e $\\vec V_B$ para baixo (lado direito). Subtrair $\\vec V_A$ equivale a somar um vetor para a esquerda.",
    "Somando 'para baixo' com 'para a esquerda', $\\Delta\\vec V$ fica na diagonal, apontando para baixo e para a esquerda — para dentro do círculo, no sentido do centro da região entre A e B.",
    "É esse vetor diagonal para baixo e para a esquerda que representa a aceleração média: **alternativa C**",
  ],
  // AFA 2007 · Q6
  "800070899": [
    "Desprezada a resistência do ar, a única força sobre cada projétil, em qualquer ponto da trajetória, é o peso.",
    "Logo, a aceleração resultante dos dois é a mesma: $\\vec a=\\vec g$, vertical para baixo, inclusive no ponto comum P.",
    "As velocidades em P são diferentes (as trajetórias chegam com inclinações distintas), e com isso também diferem a componente horizontal e a aceleração centrípeta de cada um.",
    "O que os dois têm igual em P é a aceleração resultante: **alternativa D**",
  ],
  // AFA 2007 · Q7
  "800070900": [
    "As bolinhas estão espaçadas de $d/2$ na esteira superior e se movem com velocidade $v$, então o intervalo entre duas quedas sucessivas é $\\Delta t=\\dfrac{d/2}{v}=\\dfrac{d}{2v}$.",
    "Como cada bolinha atinge o recipiente exatamente quando a seguinte é abandonada, esse intervalo é o próprio tempo de queda da bolinha.",
    "Caindo de uma altura $h$ a partir do repouso na vertical, $h=\\dfrac{g\\Delta t^2}{2}=\\dfrac{g}{2}\\left(\\dfrac{d}{2v}\\right)^2$.",
    "Simplificando, $h=\\dfrac{g}{8}\\left(\\dfrac{d}{v}\\right)^2$: **alternativa A**",
  ],
  // AFA 2007 · Q8
  "800070901": [
    "Na pista de gelo, quem faz o papel de força centrípeta é o atrito dos patins, horizontal; a normal equilibra o peso. O corpo inclinado se alinha com a resultante dessas forças.",
    "A inclinação é de $53^\\circ$ com a horizontal, então a razão entre a força centrípeta e o peso é $\\dfrac{F_{cp}}{mg}=\\dfrac{\\cos 53^\\circ}{\\text{sen}\\,53^\\circ}=\\dfrac{0{,}60}{0{,}80}=0{,}75$.",
    "Assim, a aceleração centrípeta vale $a_{cp}=0{,}75\\,g=7{,}5\\ \\text{m/s}^2$ (com $g=10\\ \\text{m/s}^2$).",
    "Como $a_{cp}=\\dfrac{v^2}{R}$, temos $v^2=7{,}5\\cdot10{,}8=81$, ou seja, $v=9\\ \\text{m/s}$: **alternativa D**",
  ],
  // AFA 2007 · Q9
  "800070902": [
    "Dentro da tábua, a força é constante, logo a aceleração também: o projétil atravessa a espessura $d$ em movimento uniformemente variado, de $v_1$ até $v_2$.",
    "Num MUV, a velocidade média é a média aritmética das velocidades inicial e final: $v_m=\\dfrac{v_1+v_2}{2}$.",
    "O tempo de perfuração é a espessura dividida por essa velocidade média: $\\Delta t=\\dfrac{d}{v_m}=\\dfrac{2d}{v_1+v_2}$.",
    "Portanto, $\\Delta t=\\dfrac{2d}{v_1+v_2}$: **alternativa A**",
  ],
  // AFA 2007 · Q10
  "800070903": [
    "Repare na polia móvel que sustenta C: quando C desce um tanto, os dois trechos de fio precisam ceder, e o fio que puxa B anda o dobro. Logo, $a_A=a_B=2a_C=2\\ \\text{m/s}^2$.",
    "Para C, sustentado por dois trechos com tração $T$: $2mg-2T=m_Ca_C=2m\\cdot1$; com $g=10\\ \\text{m/s}^2$, $20m-2T=2m$, donde $T=9m$ (em newtons, com $m$ em kg).",
    "Somando A e B como um conjunto puxado por $T$: $T-F_{at,A}-F_{at,B}=(m_A+m_B)a$, com $F_{at,B}=0{,}2\\,mg=2m$ e $F_{at,A}=\\mu_A mg=10\\mu_A m$.",
    "Substituindo: $9m-10\\mu_A m-2m=2m\\cdot2$, ou seja, $10\\mu_A=3$ e $\\mu_A=0{,}30$: **alternativa C**",
  ],
  // AFA 2007 · Q11
  "800070904": [
    "Afirmação 1, correta: na curva inclinada, a normal cresce com o peso do conjunto carro + passageiros, e a força de atrito disponível, limitada por $\\mu N$, também depende dessa massa — mais passageiros, maior a normal e maior o atrito envolvido.",
    "Afirmação 2, incorreta: no toboágua, a aceleração de cada criança ao descer é $a=g(\\text{sen}\\,\\theta-\\mu\\cos\\theta)$, que não depende da massa; as duas descem com a mesma aceleração e a de trás não empurra a da frente.",
    "Afirmação 3, correta: ao andar, a sola do sapato empurra o solo para trás, e o atrito sobre o sapato aponta para a frente — oposto ao sentido do movimento (ou da tendência de escorregamento) da sola em relação ao solo.",
    "Estão corretas as afirmações 1 e 3 apenas: **alternativa C**",
  ],
  // AFA 2007 · Q12
  "800070905": [
    "Flutuando, a vela fica submersa na fração dada pela razão das densidades: $\\dfrac{0{,}8}{1{,}0}=\\dfrac{4}{5}$ do seu comprimento debaixo d'água e $\\dfrac{1}{5}$ de fora.",
    "Conforme a vela queima e encurta, ela sobe para manter sempre essa mesma proporção: a parte exposta continua sendo $\\dfrac{1}{5}$ do que resta, e a chama vai se aproximando da água sem nunca tocá-la enquanto houver vela.",
    "No modelo ideal, esse processo só termina quando a vela se consome por inteiro: a fração que resta sem queimar tende a zero.",
    "Portanto, a fração restante é $0$: **alternativa A**",
  ],
  // AFA 2007 · Q13
  "800070906": [
    "Desenhe as forças na prancha: peso da prancha, $2\\cdot10=20\\ \\text{N}$, aplicado no centro (a $2\\ \\text{m}$ de A); peso do bloco, $10\\cdot10=100\\ \\text{N}$, a $x=1\\ \\text{m}$ da extremidade direita, ou seja, a $3\\ \\text{m}$ de A; e as reações dos apoios A e B nas extremidades.",
    "Para achar a reação em B, tome os torques em relação a A: assim a reação de A, aplicada no próprio eixo, não entra na conta.",
    "Equilíbrio de torques: $R_B\\cdot4=20\\cdot2+100\\cdot3=340$, donde $R_B=\\dfrac{340}{4}=85\\ \\text{N}$.",
    "A prancha exerce sobre o apoio B uma força de $85\\ \\text{N}$: **alternativa C**",
  ],
  // AFA 2007 · Q14
  "800070907": [
    "Comece pelo lado de $m_2$: ele é sustentado por uma polia móvel, então a tração no fio que a segura vale metade do peso, $\\dfrac{m_2g}{2}$; esse fio, por sua vez, é puxado pelo eixo de outra polia móvel, que divide a força outra vez por dois.",
    "Resultado: a tração $T$ no fio que vem de $m_1$, passando pela polia fixa, vale $T=\\dfrac{m_2g}{4}$.",
    "No nó que sustenta $m_1$, os dois fios formam $30^\\circ$ com a vertical e, por simetria horizontal, têm a mesma tração $T$; somando as componentes verticais: $2T\\cos30^\\circ=m_1g$.",
    "Substituindo $T$: $m_1g=2\\cdot\\dfrac{m_2g}{4}\\cdot\\dfrac{\\sqrt3}{2}$, ou seja, $\\dfrac{m_1}{m_2}=\\dfrac{\\sqrt3}{4}$: **alternativa A**",
  ],
  // AFA 2007 · Q15
  "800070914": [
    "A parte vazia é a diferença entre a capacidade do recipiente e o volume do líquido; se ela não muda com a temperatura, recipiente e líquido precisam dilatar exatamente o mesmo tanto em volume.",
    "Ou seja, $\\Delta V_{\\text{rec}}=\\Delta V_{\\text{líq}}$, isto é, $\\gamma_{\\text{rec}}V_{\\text{rec}}\\Delta\\theta=\\gamma_{\\text{líq}}V_{\\text{líq}}\\Delta\\theta$.",
    "Como o líquido ocupa $80\\%$ da capacidade, $V_{\\text{líq}}=0{,}80\\,V_{\\text{rec}}$, e a igualdade vira $\\gamma_{\\text{rec}}=0{,}80\\,\\gamma_{\\text{líq}}$.",
    "A razão pedida é $\\dfrac{\\gamma_{\\text{rec}}}{\\gamma_{\\text{líq}}}=0{,}80$: **alternativa D**",
  ],
  // AFA 2007 · Q16
  "800070915": [
    "Em regime estacionário, o mesmo fluxo de calor atravessa as três barras; como elas têm mesmo comprimento e secção, a queda de temperatura em cada uma é inversamente proporcional à condutividade.",
    "As condutividades são $k$, $k/2$ e $k/5$, então as quedas estão na razão $1:2:5$. Somando $8$ partes para os $100^\\circ\\text{C}$ entre as extremidades, cada parte vale $12{,}5^\\circ\\text{C}$.",
    "A partir da extremidade quente: na primeira junção, $\\theta_2=100-12{,}5=87{,}5^\\circ\\text{C}$; na segunda, $\\theta_1=87{,}5-25=62{,}5^\\circ\\text{C}$.",
    "A razão é $\\dfrac{\\theta_2}{\\theta_1}=\\dfrac{87{,}5}{62{,}5}=1{,}4$: **alternativa B**",
  ],
  // AFA 2007 · Q17
  "800070916": [
    "Leia o diagrama: a curva que termina em $T_C$ é a de vaporização, a curva íngreme é a de fusão e a curva da esquerda, a de sublimação; elas se encontram no ponto triplo $(T_T,P_T)$.",
    "À temperatura $T_3$, maior que a temperatura crítica $T_C$, não há como liquefazer o gás por compressão — a alternativa B é falsa; e em $(T_0,P_T)$, abaixo da curva de vaporização, a substância é só vapor, o que invalida a C.",
    "Mantendo a pressão em $P_1$ e aquecendo de $T_1$ até $T_2$, a trajetória horizontal cruza primeiro a curva de fusão (sólido $\\to$ líquido) e depois a de vaporização (líquido $\\to$ gás).",
    "São duas mudanças de estado nesse aquecimento: **alternativa D**",
  ],
  // AFA 2007 · Q18
  "800070917": [
    "Desenhe o ciclo no diagrama $p\\times V$: expansão a pressão $p$ de $V$ até $2V$, subida de pressão a volume constante até $3p$, compressão a $3p$ de volta a $V$ e queda de pressão até o início.",
    "O trabalho do ciclo é a área do retângulo cercado: base $V$ e altura $3p-p=2p$, área $2pV$.",
    "O sinal vem do sentido do percurso: o gás expande a pressão baixa e é comprimido a pressão alta, ou seja, o ciclo é anti-horário e o trabalho é realizado sobre o gás.",
    "Portanto, o trabalho trocado pelo gás é $-2pV$: **alternativa B**",
  ],
  // AFA 2007 · Q19
  "800070918": [
    "Do gráfico, indo de A para B o volume cresce de $2\\ \\text{m}^3$ para $4\\ \\text{m}^3$, uma variação $\\Delta V=2\\ \\text{m}^3$, à pressão constante de $6\\ \\text{N/m}^2$.",
    "O trabalho da expansão isobárica é $W=p\\Delta V=6\\cdot2=12\\ \\text{J}$: dos $20\\ \\text{J}$ de calor recebidos, $12\\ \\text{J}$ saem como trabalho.",
    "Pela primeira lei, $\\Delta U=Q-W=20-12=8\\ \\text{J}$.",
    "A variação da energia interna é $8\\ \\text{J}$: **alternativa D**",
  ],
  // AFA 2007 · Q20
  "800070919": [
    "Com o volume do pneu constante, a pressão do ar acompanha a temperatura absoluta: $p\\propto T$, com $T$ em kelvin.",
    "Convertendo: de manhã, $7^\\circ\\text{C}=280\\ \\text{K}$; à tarde, $37^\\circ\\text{C}=310\\ \\text{K}$.",
    "Então $\\dfrac{p_2}{28{,}0}=\\dfrac{310}{280}$, ou seja, $p_2=28{,}0\\cdot\\dfrac{31}{28}=31{,}0\\ \\text{lb/pol}^2$.",
    "A pressão nos pneus aquecidos passa a $31{,}0\\ \\text{lb/pol}^2$: **alternativa B**",
  ],
  // AFA 2007 · Q21
  "800070920": [
    "Num espelho plano, a imagem é sempre do mesmo tamanho do objeto, esteja ele perto ou longe do espelho — só muda a posição da imagem, simétrica em relação ao plano do espelho.",
    "Logo, o diâmetro $d'$ da imagem é igual ao diâmetro $d$ da bola para qualquer altura $y$: $d'=d$, constante.",
    "No gráfico $d'\\times y$, isso é uma reta horizontal, paralela ao eixo $y$.",
    "O gráfico correto é a reta horizontal $d'=d$: **alternativa C**",
  ],
  // AFA 2007 · Q22
  "800070921": [
    "Siga a luz passo a passo: a lâmpada está em P, exatamente sobre o foco da lente convergente (a $f$ dela), então os raios que atravessam a lente saem paralelos ao eixo, rumo ao espelho.",
    "O espelho esférico tem raio $2f$, logo distância focal $f$; recebendo um feixe paralelo, ele o concentra no seu foco, a $f$ do espelho — que fica a $2f$ à esquerda da lente.",
    "De volta, esse ponto funciona como objeto para a lente, a $2f$ dela; pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{2f}+\\dfrac{1}{p'}$, donde $p'=2f$: imagem real, a $2f$ à direita da lente.",
    "A imagem final é real e está localizada à direita da lente: **alternativa B**",
  ],
  // AFA 2007 · Q23
  "800071031": [
    "Nas linhas nodais, as ondas chegam em oposição de fase e se cancelam: a diferença de caminhos é um múltiplo ímpar de meio comprimento de onda.",
    "Para as três primeiras linhas nodais, as diferenças são $\\dfrac{\\lambda}{2}$, $\\dfrac{3\\lambda}{2}$ e $\\dfrac{5\\lambda}{2}$, cuja soma é $\\dfrac{9\\lambda}{2}$.",
    "Como $\\lambda=\\dfrac{v}{f}$, a soma vale $\\dfrac{9}{2}\\cdot\\dfrac{v}{f}=\\dfrac{9v}{2f}$.",
    "Portanto, a soma das diferenças de caminhos é $\\dfrac{9v}{2f}$: **alternativa A**",
  ],
  // AFA 2007 · Q24
  "800071032": [
    "As duas cordas têm o mesmo comprimento $\\ell$, a mesma tração $T$ e a mesma densidade linear ($\\mu_A=\\mu_B$), então a velocidade da onda e a frequência fundamental são iguais nas duas: $f_{0_A}=f_{0_B}$.",
    "A corda B vibra por ressonância com o som vindo de A, logo a frequência emitida por A é a frequência com que B vibra: $f_A=f_B$.",
    "Mas o som de B é o seu segundo harmônico, $f_B=2f_{0_B}=2f_{0_A}$.",
    "Assim, $\\dfrac{f_A}{f_{0_A}}=2$: **alternativa A**",
  ],
  // AFA 2007 · Q25
  "800070960": [
    "Na figura, a esfera A está afastada da esfera B, com o fio inclinado: há uma força elétrica de repulsão empurrando A para longe de B.",
    "Se apenas uma das esferas estivesse eletrizada, ela atrairia a outra por indução, e não haveria afastamento; repulsão só acontece entre cargas de mesma natureza, com as duas esferas eletrizadas.",
    "Os módulos das cargas não precisam ser iguais: as forças de ação e reação têm sempre a mesma intensidade, quaisquer que sejam as cargas.",
    "Portanto, A e B estão eletrizadas com cargas de mesma natureza: **alternativa B**",
  ],
  // AFA 2007 · Q26
  "800071033": [
    "Num campo elétrico uniforme, só conta o deslocamento ao longo do campo: de A para B, a partícula avança $x$ na direção de $\\vec E$, enquanto o deslocamento $y$, perpendicular ao campo, não altera a energia potencial.",
    "O trabalho da força elétrica é $W=qEx$; como esse trabalho vem da energia potencial, ela diminui exatamente desse tanto: $\\Delta U=-qEx$, ou seja, a variação em módulo é $qEx$.",
    "É esse módulo, $qEx$, que aparece nas alternativas.",
    "A variação da energia potencial, em módulo, é $qEx$: **alternativa B**",
  ],
  // AFA 2007 · Q27
  "800071034": [
    "O potencial no centro da esfera é o mesmo da superfície: $V_C=\\dfrac{kQ}{R}$. A $2R$ do centro, a esfera age como carga pontual, com campo $E=\\dfrac{kQ}{(2R)^2}$.",
    "A força elétrica sobre a carga $-q$ é de atração e faz o papel de força centrípeta: $\\dfrac{qkQ}{4R^2}=\\dfrac{mv^2}{2R}$.",
    "Multiplicando os dois lados por $R$, obtemos $mv^2=\\dfrac{qkQ}{2R}$, e a energia cinética é metade disso: $E_c=\\dfrac{1}{2}mv^2=\\dfrac{qkQ}{4R}$.",
    "Como $V_C=\\dfrac{kQ}{R}$, resulta $E_c=\\dfrac{qV_C}{4}$: **alternativa D**",
  ],
  // AFA 2007 · Q28
  "800070961": [
    "Olhe o circuito: o reostato $R$ está ligado em paralelo com a lâmpada L, e os dois estão diretamente sobre o gerador.",
    "Como a resistência interna do gerador é desprezível, a tensão nos terminais é sempre a força eletromotriz, qualquer que seja o valor de $R$: mexer no reostato só muda a corrente que passa por ele, não a tensão sobre a lâmpada.",
    "Com tensão constante sobre L, a potência dissipada, $P=\\dfrac{U^2}{R_L}$, também é constante.",
    "O gráfico de $P$ em função de $R$ é uma reta horizontal: **alternativa A**",
  ],
  // AFA 2007 · Q29
  "800070963": [
    "Primeiro, a resistência da lâmpada: de $P=\\dfrac{U^2}{R}$, $R_L=\\dfrac{24^2}{12}=\\dfrac{576}{12}=48\\ \\Omega$, e a corrente inicial é $i=\\dfrac{24}{48}=0{,}5\\ \\text{A}$.",
    "Para reduzir a corrente à metade, com a mesma bateria, a resistência total do circuito precisa dobrar: de $48\\ \\Omega$ para $96\\ \\Omega$.",
    "Isso se consegue associando em série um resistor de $96-48=48\\ \\Omega$; em paralelo, a resistência total diminuiria e a corrente aumentaria.",
    "Deve-se associar em série com a lâmpada um resistor de $48\\ \\Omega$: **alternativa D**",
  ],
  // AFA 2007 · Q30
  "800070964": [
    "O campo magnético entre os polos aponta do norte para o sul, isto é, na direção $+x$ da figura.",
    "Nos lados da espira paralelos ao eixo $y$, as correntes têm sentidos opostos; pela força magnética $\\vec F=i\\vec L\\times\\vec B$, um lado é empurrado para cima ($+z$) e o outro para baixo ($-z$).",
    "Esse par de forças produz um torque em torno do eixo $y$, fazendo a espira girar em torno dele; ao passar da posição de equilíbrio, o torque inverte o sentido e traz a espira de volta, sem completar voltas.",
    "A espira passa a oscilar em torno do eixo $y$: **alternativa C**",
  ],
  // UNESP 2024 · Q76
  "800082694": [
    "Pense no sinal de cada grandeza: a posição só cresce enquanto o carro avança, atinge o máximo quando ele para no trecho 3 e depois diminui na volta; a velocidade fica positiva, zera nessa parada e fica negativa na volta; a aceleração é constante em cada trecho, pois o movimento é uniforme ou uniformemente variado.",
    "O gráfico I é feito de patamares: positivo no trecho 1, nulo no trecho 2 (velocidade constante), negativo no trecho 3 (freia e depois acelera de volta, com a mesma aceleração escalar) e positivo no trecho 4 (freia o movimento de volta). Patamar é a cara da aceleração.",
    "O gráfico II sobe, chega ao topo bem no meio do trecho 3 — o ponto mais distante, onde o carro para e inverte — e depois desce: é a posição.",
    "O gráfico III sobe em reta no trecho 1, fica constante no trecho 2, desce em reta cruzando o zero no trecho 3 e volta a subir até zero no trecho 4: é a velocidade, com inclinação igual à aceleração de cada trecho.",
    "Logo, I, II e III são, respectivamente, aceleração, posição e velocidade: **alternativa D**",
  ],
  // UNESP 2024 · Q78
  "800082696": [
    "O ar aprisionado é apertado pela água: quanto maior a pressão sobre ele, menor o volume. Como a temperatura fica constante, vale a lei de Boyle, $p_1V_1=p_2V_2$ — pressão e volume são inversamente proporcionais.",
    "Na posição inicial, com a boca do copo na superfície, a pressão do ar é a atmosférica: $p_1=10^5\\ \\text{Pa}$.",
    "Na posição final, a interface água–ar dentro do copo está $2{,}5\\ \\text{m}$ abaixo da superfície, então a coluna de água acrescenta $\\rho gh=10^3\\cdot 10\\cdot 2{,}5=2{,}5\\times10^4\\ \\text{Pa}$, e $p_2=10^5+2{,}5\\times10^4=1{,}25\\times10^5\\ \\text{Pa}$.",
    "A pressão cresceu na razão $\\dfrac{p_2}{p_1}=1{,}25$, logo o volume cai na razão inversa: $\\dfrac{V_2}{V_1}=\\dfrac{p_1}{p_2}=\\dfrac{1}{1{,}25}=0{,}80$.",
    "Portanto, $\\dfrac{V_2}{V_1}=0{,}80$: **alternativa B**",
  ],
  // UNESP 2024 · Q79
  "800082697": [
    "O índice de refração diz quantas vezes a luz fica mais lenta no meio: $n=\\dfrac{c}{v}$, ou seja, $v=\\dfrac{c}{n}$. Primeiro é preciso ler o índice da solução no gráfico.",
    "No gráfico, a escala Brix está no eixo vertical e o índice de refração no horizontal: para $40\\ ^\\circ\\text{Bx}$, a reta marca $n\\approx 1{,}40$.",
    "Então a velocidade na solução é $v=\\dfrac{3\\times10^8}{1{,}40}\\approx 2{,}1\\times10^8\\ \\text{m/s}$ — repare que a luz perde cerca de um terço da velocidade, e não ordens de grandeza.",
    "A velocidade de propagação na solução é de aproximadamente $2{,}1\\times10^8\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNESP 2024 · Q80
  "800082698": [
    "A curva de absorção da bilirrubina tem o pico marcado na figura em $461\\ \\text{nm}$, bem no meio da faixa azul de $425$ a $475\\ \\text{nm}$ citada no texto: é essa luz que a molécula mais absorve.",
    "Comprimento de onda e frequência se ligam por $c=\\lambda f$, isto é, $f=\\dfrac{c}{\\lambda}$: onda curta, frequência alta.",
    "Para o pico, $f=\\dfrac{3\\times10^8}{461\\times10^{-9}}\\approx 6{,}5\\times10^{14}\\ \\text{Hz}$.",
    "As demais tropeçam nas unidades ou no sentido da comparação: o ultravioleta tem comprimento de onda menor e frequência maior que o azul, e comprimentos maiores que o verde (amarelo, vermelho) são pouco absorvidos, como mostra a curva caindo após o pico.",
    "Logo, a cor mais efetiva tem frequência aproximada de $6{,}5\\times10^{14}\\ \\text{Hz}$: **alternativa D**",
  ],
  // UNESP 2024 · Q81
  "800082699": [
    "Pense na mielina como a capa isolante de um fio elétrico: resistividade muito maior significa que ela praticamente não deixa a corrente passar.",
    "Na imagem, a mielina envolve o axônio como um anel; o sinal elétrico, sem conseguir vazar pela capa, fica confinado no axônio, o caminho de baixa resistividade.",
    "Confinado e sem perdas laterais, o sinal se propaga mais depressa ao longo da fibra, o que aumenta a velocidade de transmissão da informação.",
    "Portanto, o sinal mantém-se confinado no axônio, contribuindo para um aumento na velocidade de transmissão: **alternativa A**",
  ],
  // UNESP 2023 · Q51
  "800078911": [
    "Potência é energia por tempo: em cada trecho, a energia transformada é $E=P\\cdot\\Delta t$. Basta ler no gráfico a potência de andar a $1{,}5\\ \\text{m/s}$ e a de correr a $2{,}5\\ \\text{m/s}$.",
    "Na curva 'Andar', $1{,}5\\ \\text{m/s}$ corresponde a $P=480\\ \\text{W}$; na reta 'Correr', $2{,}5\\ \\text{m/s}$ corresponde a $P=880\\ \\text{W}$ (as curvas se cruzam em $2{,}0\\ \\text{m/s}$, onde correr passa a compensar).",
    "Caminhando: $E_1=480\\cdot 20=9\\,600\\ \\text{J}$. Correndo: $E_2=880\\cdot 10=8\\,800\\ \\text{J}$.",
    "Somando os dois trechos, $E=9\\,600+8\\,800=18\\,400\\ \\text{J}$: **alternativa A**",
  ],
  // UNESP 2023 · Q52
  "800078912": [
    "Antes de ferver, a água só esquenta: o calor fornecido vira aumento de temperatura, $Q=mc\\Delta\\theta$. É esse aumento que revela a temperatura de ebulição no local.",
    "Com $Q=65\\,000\\ \\text{cal}$, $m=1\\,000\\ \\text{g}$ e $c=1\\ \\text{cal/(g}\\cdot^\\circ\\text{C)}$: $\\Delta\\theta=\\dfrac{65\\,000}{1\\,000\\cdot 1}=65\\ ^\\circ\\text{C}$, e a ebulição começa a $15+65=80\\ ^\\circ\\text{C}$.",
    "No gráfico 1, a água ferve a $80\\ ^\\circ\\text{C}$ quando a pressão atmosférica é de $355\\ \\text{mmHg}$ (panela aberta: quem manda é a pressão do ar).",
    "No gráfico 2, $355\\ \\text{mmHg}$ é a pressão a cerca de $5\\ \\text{km}$ de altitude, ou seja, $5\\,000\\ \\text{m}$.",
    "Na tabela, a cidade a $5\\,000\\ \\text{m}$ é Wenquan: **alternativa C**",
  ],
  // UNESP 2023 · Q53
  "800078913": [
    "No olho míope, o sistema óptico converge demais (ou o globo é longo demais): sem correção, os raios de objetos distantes focalizariam antes da retina.",
    "Para compensar, a lente dos óculos precisa 'abrir' um pouco os raios antes de eles entrarem no olho — esse é o trabalho de uma lente divergente, como a representada por L na figura, que afasta os raios paralelos e empurra o foco para trás, até a retina.",
    "Uma vez projetada na retina, a imagem é formada pelo cruzamento real dos raios dentro do olho: imagens na retina são sempre reais (e invertidas), com ou sem óculos.",
    "Portanto, as imagens são sempre reais e L deve ser divergente: **alternativa D**",
  ],
  // UNESP 2023 · Q54
  "800078914": [
    "Ao puxar o fio para a direita, o professor encurta a parte suspensa: em $3\\ \\text{s}$ a $20\\ \\text{cm/s}$, ele puxa $20\\cdot 3=60\\ \\text{cm}$ de fio pelo pino.",
    "O comprimento do pêndulo cai de $80\\ \\text{cm}$ para $80-60=20\\ \\text{cm}$, ou seja, fica quatro vezes menor.",
    "Como $T=2\\pi\\sqrt{\\dfrac{L}{g}}$, o período é proporcional a $\\sqrt{L}$: comprimento dividido por $4$ faz o período cair pela metade, $T=\\dfrac{T_0}{2}$.",
    "Frequência é o inverso do período, $f=\\dfrac{1}{T}$; período pela metade significa frequência dobrada, $f=2f_0$: **alternativa B**",
  ],
  // UNESP 2023 · Q55
  "800078915": [
    "Leia o circuito pela figura: fonte, $R_1$, lâmpada e o trecho de $R_2$ entre o contato do ponteiro P e o extremo II estão em série. Com P em II, nada de $R_2$ entra no circuito (brilho máximo); com P em I, entra $R_2$ inteiro (brilho mínimo).",
    "Resistência de fio é proporcional ao comprimento, $R=\\rho\\dfrac{L}{A}$: mesmo material e mesma seção, com $R_2$ medindo $4L$ contra $L$ de $R_1$, logo $R_2=4R_1$.",
    "Com P em II: $R_{\\text{lâmpada}}+R_1=\\dfrac{120}{0{,}5}=240\\ \\Omega$. Com P em I: $R_{\\text{lâmpada}}+R_1+R_2=\\dfrac{120}{0{,}3}=400\\ \\Omega$.",
    "Subtraindo, $R_2=400-240=160\\ \\Omega$, donde $R_1=\\dfrac{160}{4}=40\\ \\Omega$.",
    "Da primeira conta, $R_{\\text{lâmpada}}=240-40=200\\ \\Omega$: **alternativa A**",
  ],
  // UNESP 2023 · Q56
  "800078916": [
    "Cada quadrícula do mapa vale $1\\ \\text{cm}$, ou seja, $5\\ \\text{km/h}$ de vento. O truque é medir cada vetor na malha: A avança $4$ quadrículas na horizontal e $3$ na vertical, logo seu comprimento é $\\sqrt{4^2+3^2}=5\\ \\text{cm}$; B sobe $4\\ \\text{cm}$; C anda $3\\ \\text{cm}$ na horizontal.",
    "As velocidades médias são, então, $v_A=5\\cdot 5=25\\ \\text{km/h}$, $v_B=4\\cdot 5=20\\ \\text{km/h}$ e $v_C=3\\cdot 5=15\\ \\text{km/h}$.",
    "Os tempos em $24\\ \\text{h}$ são $50\\%$ de $24=12\\ \\text{h}$ para A, $30\\%$ de $24=7{,}2\\ \\text{h}$ para B e $20\\%$ de $24=4{,}8\\ \\text{h}$ para C.",
    "Como a turbina gera uma unidade por hora para cada $1\\ \\text{km/h}$, a energia de cada vento é velocidade vezes tempo: $25\\cdot 12=300$, $20\\cdot 7{,}2=144$ e $15\\cdot 4{,}8=72$ unidades.",
    "Somando, $300+144+72=516$ unidades de energia no dia: **alternativa C**",
  ],
  // UNESP 2023 · Q70
  "800076838": [
    "Com o volume do pneu fixo e a quantidade de nitrogênio presa lá dentro, pressão e temperatura absoluta crescem juntas, na mesma proporção: $\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$.",
    "A temperatura vai de $300\\ \\text{K}$ para $1\\,200\\ \\text{K}$, ou seja, quadruplica — repare que é a temperatura em kelvin que entra na conta, não em graus Celsius.",
    "Logo a pressão também quadruplica: $p_2=200\\cdot\\dfrac{1\\,200}{300}=800\\ \\text{PSI}$.",
    "A pressão interna no pouso pode atingir $800\\ \\text{PSI}$: **alternativa E**",
  ],
  // UNESP 2023 · Q72
  "800076846": [
    "Primeiro, quanta energia o gerador entrega em uma hora: potência é energia por tempo, $E=P\\cdot\\Delta t=180\\ \\text{kW}\\cdot 3\\,600\\ \\text{s}=648\\,000\\ \\text{kJ}$.",
    "Se toda a energia da queima virasse eletricidade, a massa de diesel seria essa energia dividida pelo poder calorífico: $m=\\dfrac{648\\,000\\ \\text{kJ}}{45\\,000\\ \\text{kJ/kg}}=14{,}4\\ \\text{kg}$.",
    "Convertendo para mols com a massa molar média de $170\\ \\text{g/mol}$: $n=\\dfrac{14\\,400\\ \\text{g}}{170\\ \\text{g/mol}}\\approx 85\\ \\text{mol}$.",
    "O consumo em uma hora seria próximo de $85\\ \\text{mol}$: **alternativa D**",
  ],
  // UNESP 2023 · Q76
  "800076850": [
    "No gráfico $U\\times\\theta$, as três curvas partem da origem e ficam ordenadas: E é a mais inclinada e fica acima, K no meio e N abaixo. Sensibilidade é a inclinação da curva — quantos milivolts a tensão sobe por grau.",
    "Fixando uma temperatura (reta vertical), quem entrega a maior tensão é E, depois K, depois N: isso derruba a afirmação de que E daria tensão menor que K, e também a de que N seria o mais sensível.",
    "Fixando uma tensão (reta horizontal), a curva de E, mais íngreme, atinge esse valor com a menor temperatura; a de N, mais baixa, só chega lá com uma temperatura bem maior.",
    "Entre $600\\ ^\\circ\\text{C}$ e $1\\,200\\ ^\\circ\\text{C}$, as curvas de K e N sobem praticamente em paralelo, com sensibilidades quase iguais — a de K não é maior.",
    "Portanto, para uma mesma diferença de potencial, o termopar N indica uma temperatura maior que o E: **alternativa C**",
  ],
  // UNESP 2023 · Q77
  "800076851": [
    "Andando em sentidos opostos no mesmo circuito, os dois se encontram cada vez que, juntos, completam uma volta inteira: entre um encontro e outro, a soma das distâncias percorridas é o comprimento do circuito, $1\\,000\\ \\text{m}$.",
    "Como Bernardo corre três vezes mais rápido que Alberto, de cada $1\\,000\\ \\text{m}$ somados, Alberto fica com um quarto e Bernardo com três quartos: $250\\ \\text{m}$ e $750\\ \\text{m}$ por encontro.",
    "Até o terceiro encontro, são três voltas somadas: Alberto percorre $3\\cdot 250=750\\ \\text{m}$ e Bernardo, $3\\cdot 750=2\\,250\\ \\text{m}$.",
    "Portanto, terão percorrido $750\\ \\text{m}$ e $2\\,250\\ \\text{m}$, respectivamente: **alternativa D**",
  ],
  // UNESP 2023 · Q78
  "800076852": [
    "Primeiro, a velocidade com que o pacote chega ao prato: caindo $45\\ \\text{cm}=0{,}45\\ \\text{m}$ do repouso, $v=\\sqrt{2gh}=\\sqrt{2\\cdot 10\\cdot 0{,}45}=\\sqrt{9}=3\\ \\text{m/s}$.",
    "Na colisão inelástica, o pacote gruda no prato e os dois seguem juntos a $2\\ \\text{m/s}$; tratando o conjunto como isolado durante o choque, a quantidade de movimento se conserva.",
    "Chamando de $m$ a massa do pacote (em kg) e lembrando que o prato tem $200\\ \\text{g}=0{,}2\\ \\text{kg}$ e estava parado: $m\\cdot 3=(m+0{,}2)\\cdot 2$.",
    "Resolvendo, $3m=2m+0{,}4$, ou seja, $m=0{,}4\\ \\text{kg}=400\\ \\text{g}$: **alternativa E**",
  ],
  // UNESP 2023 · Q79
  "800076854": [
    "A velocidade de quem caminha é o tamanho do passo vezes quantos passos dá por segundo: $v=\\text{passo}\\times f$. O gráfico fornece a frequência natural dos passos para cada comprimento de perna.",
    "Para pernas de $1\\ \\text{m}=100\\ \\text{cm}$, a curva marca $f\\approx 1\\ \\text{passo/s}$.",
    "Com passos de $90\\ \\text{cm}=0{,}90\\ \\text{m}$, a velocidade é $v=0{,}90\\cdot 1=0{,}90\\ \\text{m/s}$.",
    "A energia cinética da pessoa de $80\\ \\text{kg}$ é $E_c=\\dfrac{1}{2}mv^2=\\dfrac{1}{2}\\cdot 80\\cdot 0{,}90^2=40\\cdot 0{,}81=32{,}4\\ \\text{J}$: **alternativa B**",
  ],
  // UNESP 2023 · Q81
  "800076856": [
    "Numa corda de extremidades fixas, o modo fundamental tem meia onda cabendo no comprimento: $L=\\dfrac{\\lambda}{2}$. Com a mesma tração e a mesma densidade linear, a velocidade da onda é a mesma nas duas cordas, então frequência e comprimento são inversamente proporcionais, $f=\\dfrac{v}{2L}$.",
    "A corda 1 vibra com frequência $150$ vezes maior que a corda 2; para baixar tanto a frequência sem mexer na tração nem na espessura, a corda 2 precisa ser $150$ vezes mais longa.",
    "Logo, $L_2=150\\cdot L_1=150\\cdot 5\\ \\text{cm}=750\\ \\text{cm}=7{,}5\\ \\text{m}$ — é exatamente o tamanho inviável que o enunciado quer ilustrar.",
    "O comprimento da corda 2 deve ser de $7{,}5\\ \\text{m}$: **alternativa A**",
  ],
  // UNESP 2023 · Q82
  "800076858": [
    "Os dois resistores estão no mesmo ramo PZ, em série: a mesma corrente de $2\\ \\text{A}$ indicada pelo amperímetro atravessa $R_1$ e $R_2$. O que o gráfico de potencial entrega é a queda de tensão em cada um.",
    "Lendo o gráfico ao longo do ramo, o potencial cai $50\\ \\text{V}$ ao atravessar $R_1$ (de $80\\ \\text{V}$ para $30\\ \\text{V}$) e cai $30\\ \\text{V}$ ao atravessar $R_2$ (de $30\\ \\text{V}$ para $0$): trechos sem resistor não têm queda.",
    "Pela primeira lei de Ohm, $U=Ri$, ou seja, $R=\\dfrac{U}{i}$: $R_1=\\dfrac{50}{2}=25\\ \\Omega$ e $R_2=\\dfrac{30}{2}=15\\ \\Omega$.",
    "Conferindo: a queda total é $50+30=80\\ \\text{V}$ sobre $25+15=40\\ \\Omega$, o que dá os $2\\ \\text{A}$ do amperímetro. Logo, $R_1=25\\ \\Omega$ e $R_2=15\\ \\Omega$: **alternativa D**",
  ],
  // UNESP 2022 · Q51
  "800073975": [
    "Depois que perde contato com a trave, a atleta vira um projétil: na horizontal, sem força atuando, ela mantém a velocidade $v_0$; na vertical, cai acelerada pela gravidade.",
    "Pela figura, o centro de massa desce de $1{,}8\\ \\text{m}$ para $1{,}0\\ \\text{m}$, ou seja, cai $\\Delta h=0{,}8\\ \\text{m}$ partindo sem velocidade vertical: $\\Delta h=\\dfrac{1}{2}gt^2$.",
    "Com $g=10\\ \\text{m/s}^2$: $0{,}8=5t^2$, logo $t^2=0{,}16$ e $t=0{,}4\\ \\text{s}$ de voo.",
    "Nesse tempo, ela avança $2{,}0\\ \\text{m}$ na horizontal: $v_0=\\dfrac{2{,}0}{0{,}4}=5{,}0\\ \\text{m/s}$.",
    "Portanto, a velocidade horizontal de saída é $5{,}0\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNESP 2022 · Q52
  "800073976": [
    "Leia o diagrama: o volume fica fixo em $V=20\\times10^{-3}\\ \\text{m}^3$ e a pressão sobe de $2\\times10^5$ para $6\\times10^5\\ \\text{Pa}$ — é o aquecimento a volume constante, sem trabalho realizado.",
    "Sem trabalho, todo o calor absorvido vira energia interna: $Q=\\Delta U=n\\,c_V\\,\\Delta T$. Falta achar quanto a temperatura subiu.",
    "Da equação dos gases, a volume constante: $\\Delta P\\cdot V=nR\\,\\Delta T$, ou seja, $\\Delta T=\\dfrac{(4\\times10^5)(20\\times10^{-3})}{4\\cdot 8}=\\dfrac{8000}{32}=250\\ \\text{K}$.",
    "Então $Q=4\\cdot 12\\cdot 250=12000\\ \\text{J}$.",
    "Portanto, o calor absorvido foi de $12000\\ \\text{J}$: **alternativa D**",
  ],
  // UNESP 2022 · Q53
  "800073977": [
    "O ângulo limite conta o índice do bloco: quando a luz sai do bloco para o ar raspando a superfície (refração a $90^\\circ$), a incidência interna é $30^\\circ$.",
    "Pela lei de Snell nesse caso-limite: $n_{\\text{bloco}}\\,\\text{sen}\\,30^\\circ=1\\cdot\\text{sen}\\,90^\\circ$, logo $n_{\\text{bloco}}=\\dfrac{1}{0{,}5}=2$.",
    "Agora no sentido contrário, do ar para o bloco com incidência de $60^\\circ$: $1\\cdot\\text{sen}\\,60^\\circ=2\\cdot\\text{sen}\\,r$, donde $\\text{sen}\\,r=\\dfrac{\\sqrt{3}/2}{2}=\\dfrac{\\sqrt{3}}{4}$.",
    "Na tabela, $\\text{sen}\\,r=\\dfrac{\\sqrt{3}}{4}$ corresponde a $r=25{,}6^\\circ$: **alternativa A**",
  ],
  // UNESP 2022 · Q54
  "800073978": [
    "Repare no que as duas figuras têm em comum: as pessoas estão à mesma distância $L$ da parede, começaram juntas e o intervalo de tempo é o mesmo.",
    "Nas duas configurações, a perturbação já percorreu toda a corda e chegou à parede. Ou seja, cada onda andou a mesma distância $L$ no mesmo tempo $\\Delta t$.",
    "Logo as velocidades são iguais: $v_1=v_2=\\dfrac{L}{\\Delta t}$. O que muda de uma figura para outra é a frequência com que cada pessoa balança a corda (e, com ela, o comprimento de onda), não a velocidade de propagação.",
    "Portanto, $v_2=1{,}0\\cdot v_1$: **alternativa A**",
  ],
  // UNESP 2022 · Q55
  "800073979": [
    "Pense no microfone como um gerador em miniatura: a bobina se move dentro do campo magnético do ímã, ora se aproximando, ora se afastando.",
    "Esse vaivém faz variar a quantidade de campo magnético que atravessa a bobina, isto é, o fluxo magnético através dela.",
    "Pela lei de Faraday, fluxo variando induz uma tensão elétrica na bobina — e, com o circuito fechado, uma corrente induzida que oscila junto com o som.",
    "Portanto, a corrente nasce da variação do fluxo magnético através da bobina: **alternativa B**",
  ],
  // UNESP 2022 · Q76
  "800067887": [
    "No gráfico velocidade × tempo, a distância percorrida é a área sob a curva — aqui, um triângulo de base $(T_1+T_2)$ e altura $V_{\\text{máx}}$.",
    "A velocidade máxima é atingida ao fim da aceleração: partindo do repouso, $V_{\\text{máx}}=a_1 T_1$.",
    "A distância entre os semáforos é $\\Delta s=\\dfrac{V_{\\text{máx}}(T_1+T_2)}{2}$, e o tempo total é $(T_1+T_2)$.",
    "Dividindo, o tempo total cancela: $v_{\\text{média}}=\\dfrac{\\Delta s}{T_1+T_2}=\\dfrac{V_{\\text{máx}}}{2}=\\dfrac{a_1 T_1}{2}$ — metade da velocidade máxima, como em qualquer gráfico triangular.",
    "Portanto, a velocidade escalar média foi $\\dfrac{a_1 T_1}{2}$: **alternativa D**",
  ],
  // UNESP 2022 · Q76
  "800067970": [
    "Os pontos A e B giram juntos, varrendo o mesmo ângulo de $30^\\circ$ no mesmo tempo — mas A está mais longe do centro, então descreve um arco maior e anda mais rápido.",
    "A diferença entre os arcos é proporcional à diferença entre os raios, que a figura dá: A está $18\\ \\text{cm}$ mais longe que B.",
    "Com $\\pi=3$, o ângulo vale $30^\\circ=\\dfrac{\\pi}{6}=0{,}5\\ \\text{rad}$, e a diferença de arco é $\\Delta s=18\\cdot 0{,}5=9\\ \\text{cm}$.",
    "Isso em $3\\ \\text{s}$: $v_A-v_B=\\dfrac{9}{3}=3{,}0\\ \\text{cm/s}$.",
    "Portanto, $v_A-v_B=3{,}0\\ \\text{cm/s}$: **alternativa C**",
  ],
  // UNESP 2022 · Q77
  "800067895": [
    "Desenhe o triângulo do fio: comprimento $65\\ \\text{cm}$, raio da trajetória $60\\ \\text{cm}$ — é o triângulo $5$-$12$-$13$ ampliado, então a altura vertical vale $25\\ \\text{cm}$.",
    "A tração é inclinada; sua componente vertical é quem segura o peso da esfera, pois ela não sobe nem desce.",
    "O cosseno do ângulo com a vertical é $\\dfrac{25}{65}=\\dfrac{5}{13}$, logo $T\\cdot\\dfrac{5}{13}=mg=0{,}5\\cdot 10=5\\ \\text{N}$.",
    "Donde $T=5\\cdot\\dfrac{13}{5}=13\\ \\text{N}$ (a componente horizontal, sozinha, faz o papel de força centrípeta).",
    "Portanto, a tração no fio é de $13\\ \\text{N}$: **alternativa C**",
  ],
  // UNESP 2022 · Q77
  "800067975": [
    "É a lei da gravitação de Newton aplicada a dois corpos bem pesados e bem distantes: $F=\\dfrac{G\\,M\\,m}{d^2}$.",
    "Monte as massas: a estrela tem $0{,}025\\cdot 2\\times10^{30}=5\\times10^{28}\\ \\text{kg}$ e o exoplaneta, $5\\cdot 2\\times10^{27}=1\\times10^{28}\\ \\text{kg}$; a distância é $40\\ \\text{UA}=40\\cdot 1{,}5\\times10^{11}=6\\times10^{12}\\ \\text{m}$.",
    "Substituindo: $F=\\dfrac{6\\times10^{-11}\\cdot 5\\times10^{28}\\cdot 1\\times10^{28}}{(6\\times10^{12})^2}=\\dfrac{3\\times10^{46}}{3{,}6\\times10^{25}}\\approx 8{,}3\\times10^{20}\\ \\text{N}$.",
    "Portanto, a atração gravitacional é de aproximadamente $8{,}3\\times10^{20}\\ \\text{N}$: **alternativa A**",
  ],
  // UNESP 2022 · Q78
  "800067901": [
    "Sem atrito, a energia mecânica se conserva do ponto 1 ao ponto 3 — e no ponto 3, o mais alto do voo, a velocidade vertical é zero: sobra só a componente horizontal, que é o que se pede.",
    "Do ponto 1 ($1{,}8\\ \\text{m}$) ao ponto 3 ($1{,}6\\ \\text{m}$), a esfera desce $0{,}2\\ \\text{m}$: a energia potencial perdida vira energia cinética.",
    "Logo $mg\\cdot 0{,}2=\\dfrac{1}{2}mv^2$, a massa cancela e $v=\\sqrt{2\\cdot 10\\cdot 0{,}2}=\\sqrt{4}=2{,}0\\ \\text{m/s}$.",
    "Portanto, no ponto 3 a componente horizontal vale $2{,}0\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNESP 2022 · Q78
  "800067978": [
    "Força aplicada durante um tempo entrega impulso, e impulso é variação da quantidade de movimento: no gráfico força × tempo, ele é a área sob a curva.",
    "Leia o gráfico em dois retângulos: força $F$ durante $T_1$ e força $2F$ durante $T_2$. O impulso total é $I=F T_1+2F T_2=F(T_1+2T_2)$.",
    "O veículo parte do repouso, então $I=Mv-0$, donde $v=\\dfrac{F(T_1+2T_2)}{M}$.",
    "Portanto, a velocidade final é $\\dfrac{F(T_1+2T_2)}{M}$: **alternativa B**",
  ],
  // UNESP 2022 · Q79
  "800067906": [
    "Primeiro, quanta energia a peça precisa receber para ir de $20$ a $80\\ ^\\circ\\text{C}$: $Q=m\\,c\\,\\Delta T$.",
    "Com $m=200\\ \\text{g}$, $c=0{,}03\\ \\text{cal/(g}\\cdot^\\circ\\text{C)}$ e $\\Delta T=60\\ ^\\circ\\text{C}$: $Q=200\\cdot 0{,}03\\cdot 60=360\\ \\text{cal}=1440\\ \\text{J}$.",
    "O gráfico mostra potência constante de $2\\ \\text{W}$, ou seja, $2$ joules por segundo entrando na peça.",
    "O tempo até juntar os $1440\\ \\text{J}$ é $t=\\dfrac{1440}{2}=720\\ \\text{s}=12\\ \\text{min}$.",
    "Portanto, o alarme dispara pela primeira vez em $t=12\\ \\text{min}$: **alternativa E**",
  ],
  // UNESP 2022 · Q79
  "800067982": [
    "A pergunta escondida é: a água tem calor suficiente para aquecer e derreter todo o gelo? Faça as contas dos dois lados, tomando $0\\ ^\\circ\\text{C}$ como referência.",
    "Para o gelo sair de $-40\\ ^\\circ\\text{C}$ e derreter por completo: aquecer custa $100\\cdot 0{,}5\\cdot 40=2000\\ \\text{cal}$ e fundir custa $100\\cdot 80=8000\\ \\text{cal}$, total $10000\\ \\text{cal}$.",
    "A água, esfriando até $0\\ ^\\circ\\text{C}$, pode ceder $600\\cdot 1\\cdot 10+800\\cdot 1\\cdot 5=6000+4000=10000\\ \\text{cal}$.",
    "Os valores batem exatamente: o gelo derrete inteiro e tudo para em $0\\ ^\\circ\\text{C}$, sem sobrar calor para aquecer a mistura.",
    "Portanto, restam $1500\\ \\text{g}$ de água líquida a $0\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // UNESP 2022 · Q80
  "800067915": [
    "Traduza a figura para a linguagem da equação de Gauss: a imagem A' está a uma distância $x$ do vértice, atrás do espelho (imagem virtual, $d'=-x$), e o centro de curvatura está a $y$, logo o raio é $R=y$ e o foco, num espelho convexo, é $f=-\\dfrac{y}{2}$.",
    "Aplique $\\dfrac{1}{f}=\\dfrac{1}{d}+\\dfrac{1}{d'}$: $-\\dfrac{2}{y}=\\dfrac{1}{d}-\\dfrac{1}{x}$.",
    "Isolando: $\\dfrac{1}{d}=\\dfrac{1}{x}-\\dfrac{2}{y}=\\dfrac{y-2x}{x\\,y}$.",
    "Invertendo, $d=\\dfrac{x\\,y}{y-2x}$: **alternativa D**",
  ],
  // UNESP 2022 · Q80
  "800067986": [
    "O Sol está tão longe que seus raios chegam paralelos: a imagem se forma no foco do espelho. Se ela apareceu a $40\\ \\text{cm}$, a distância focal é $f=40\\ \\text{cm}$.",
    "Imagem direita e ampliada em espelho côncavo só acontece com o rosto entre o vértice e o foco, formando imagem virtual atrás do espelho.",
    "Ampliação de $2$ vezes significa $A=-\\dfrac{d'}{d}=2$, ou seja, $d'=-2d$ (o sinal negativo marca a imagem virtual).",
    "Na equação de Gauss: $\\dfrac{1}{40}=\\dfrac{1}{d}-\\dfrac{1}{2d}=\\dfrac{1}{2d}$, donde $d=20\\ \\text{cm}$.",
    "Portanto, ela deve se posicionar a $20\\ \\text{cm}$ do espelho: **alternativa D**",
  ],
  // UNESP 2022 · Q81
  "800067923": [
    "Ao passar de uma região para outra, a onda muda de velocidade, mas a frequência é quem manda no ritmo e não muda — quem se ajusta é o comprimento de onda: $v=\\lambda f$.",
    "A velocidade em águas rasas é $v=\\sqrt{g h}$, proporcional à raiz da profundidade. A razão entre as velocidades é $\\dfrac{v_2}{v_1}=\\sqrt{\\dfrac{h_2}{h_1}}=\\sqrt{\\dfrac{0{,}9}{3{,}6}}=\\sqrt{\\dfrac{1}{4}}=\\dfrac{1}{2}$.",
    "Com a mesma frequência, o comprimento de onda cai na mesma proporção: $\\lambda_2=\\dfrac{12}{2}=6\\ \\text{m}$.",
    "Portanto, $\\lambda_2=6\\ \\text{m}$: **alternativa A**",
  ],
  // UNESP 2022 · Q81
  "800067987": [
    "Luz visível e raios gama são a mesma coisa em faixas diferentes: ondas eletromagnéticas. O que muda entre elas é a frequência (e, com ela, o comprimento de onda).",
    "No vácuo, toda onda eletromagnética se propaga com a mesma velocidade, a da luz — é por isso que as duas imagens da Lua, visível e gama, chegam juntas à Terra.",
    "Os raios gama têm frequência maior e comprimento de onda menor que a luz visível, o que os torna mais energéticos, e não inofensivos.",
    "Portanto, frequências e comprimentos de onda diferentes, mas mesma velocidade no vácuo: **alternativa E**",
  ],
  // UNESP 2022 · Q82
  "800067929": [
    "Energia consumida é potência vezes tempo. Leia as embalagens: chuveiro de $7500\\ \\text{W}$ e lâmpada de $20\\ \\text{W}$.",
    "No banho de $12$ minutos ($0{,}2\\ \\text{h}$), o chuveiro gasta $E=7500\\cdot 0{,}2=1500\\ \\text{Wh}$.",
    "Para a lâmpada gastar o mesmo: $t=\\dfrac{1500\\ \\text{Wh}}{20\\ \\text{W}}=75\\ \\text{h}$ — repare que o chuveiro tem $375$ vezes a potência da lâmpada, então o tempo dela é $375$ vezes os $12$ minutos.",
    "Portanto, a lâmpada precisa ficar acesa por $75$ horas: **alternativa B**",
  ],
  // UNESP 2022 · Q82
  "800068000": [
    "O manual informa potência de $7000\\ \\text{W}$ ($7\\ \\text{kW}$) e consumo mensal de $42\\ \\text{kWh}$: dividindo um pelo outro, sai o tempo total de banho no mês.",
    "Tempo mensal de uso: $t=\\dfrac{42\\ \\text{kWh}}{7\\ \\text{kW}}=6\\ \\text{h}$ por mês.",
    "Repartindo pelos $30$ dias: $\\dfrac{6\\ \\text{h}}{30}=0{,}2\\ \\text{h}$ por dia, ou seja, $12$ minutos diários de banho.",
    "Portanto, o manual supõe banhos médios de $12\\ \\text{min}$ por dia: **alternativa C**",
  ],
  // UNESP 2022 · Q83
  "800067877": [
    "Monte o custo do carro por quilômetro rodado, somando combustível e manutenção.",
    "Combustível: o litro custa R$ 5,60 e rende $14\\ \\text{km}$, logo são $\\dfrac{5{,}60}{14}=0{,}40$ real por quilômetro. Somando os $0{,}20$ de manutenção, cada quilômetro de carro custa R$ 0,60.",
    "Para o custo do carro igualar a passagem de R$ 108,00: $d=\\dfrac{108}{0{,}60}=180\\ \\text{km}$.",
    "Portanto, a distância considerada é de $180\\ \\text{km}$: **alternativa B**",
  ],
  // UNESP 2021 · Q41
  "800066221": [
    "Pense no grão de milho como uma 'panelinha de pressão' natural: dentro há água e amido, e por fora uma casca dura e bem fechada segura tudo.",
    "Botanicamente, o grão do milho é o fruto, e a casca rígida que precisa romper é a parede desse fruto (o pericarpo), não a casca de uma semente isolada.",
    "Quando o vapor vence essa casca, o que se expande e vira a parte branca e fofa da pipoca é o endosperma da semente, rico em amido, que estava guardado dentro do grão.",
    "Portanto, rompe-se a casca do fruto para a expansão do endosperma da semente: **alternativa C**",
  ],
  // UNESP 2021 · Q53
  "800066226": [
    "Na face plana o raio entra perpendicularmente, então não desvia: ele atravessa o semicilindro em linha reta até o ponto $B$ da superfície curva.",
    "Em $B$, a normal à superfície é o raio $CB$ que liga o centro $C$ ao ponto $B$. O triângulo mostra que a distância de $C$ à reta do raio interno é $\\dfrac{R}{2}$, logo o seno do ângulo de incidência vale $\\sin i=\\dfrac{R/2}{R}=0{,}5$.",
    "Na saída, o ângulo de refração com a normal é $37^\\circ$, com $\\sin 37^\\circ=0{,}6$. A lei de Snell fica $n\\cdot\\sin i=n_{Ar}\\cdot\\sin 37^\\circ$, ou seja, $n\\cdot 0{,}5=1\\cdot 0{,}6$.",
    "Logo $n=\\dfrac{0{,}6}{0{,}5}=1{,}2$: **alternativa A**",
  ],
  // UNESP 2021 · Q54
  "800066224": [
    "Primeiro descubra a resistência de cada lâmpada pelos valores nominais: se ela foi feita para $60\\ \\text{V}$ e $100\\ \\text{W}$, então $R=\\dfrac{U^2}{P}=\\dfrac{60^2}{100}=36\\ \\Omega$.",
    "No circuito montado, as duas lâmpadas iguais estão em paralelo, então o conjunto vale metade: $R_{par}=\\dfrac{36}{2}=18\\ \\Omega$.",
    "Somando a resistência interna do gerador, o circuito inteiro oferece $18+2=20\\ \\Omega$ para a força eletromotriz de $50\\ \\text{V}$.",
    "A corrente total, que é a que passa pelo amperímetro ideal no ramo principal, é $i=\\dfrac{E}{R_{total}}=\\dfrac{50}{20}=2{,}5\\ \\text{A}$: **alternativa C**",
  ],
  // UNESP 2021 · Q55
  "800066222": [
    "Cada fóton é um 'pacotinho' de energia: primeiro ache a frequência da radiação, $f=\\dfrac{c}{\\lambda}=\\dfrac{3\\times10^8}{4\\times10^{-7}}=7{,}5\\times10^{14}\\ \\text{Hz}$.",
    "A energia de cada fóton é $\\varepsilon=hf=6{,}4\\times10^{-34}\\cdot 7{,}5\\times10^{14}=4{,}8\\times10^{-19}\\ \\text{J}$.",
    "Compare com a tabela: a função trabalho do sódio é $3{,}7\\times10^{-19}\\ \\text{J}$ e a do alumínio é $6{,}5\\times10^{-19}\\ \\text{J}$. O fóton só consegue arrancar elétron se trouxer pelo menos esse mínimo — sobra energia no sódio, falta no alumínio.",
    "No sódio, o que sobra vira energia cinética: $E_{cin}=\\varepsilon-\\phi=(4{,}8-3{,}7)\\times10^{-19}=1{,}1\\times10^{-19}\\ \\text{J}$.",
    "Portanto, só a placa de sódio emite fotoelétrons, com $1{,}1\\times10^{-19}\\ \\text{J}$ cada um: **alternativa D**",
  ],
  // UNESP 2021 · Q66
  "800074510": [
    "A água esquentou de $20\\ ^\\circ\\text{C}$ para $38\\ ^\\circ\\text{C}$, ou seja, $\\Delta T=18\\ ^\\circ\\text{C}$. O calor que ela recebeu é $Q=mc\\Delta T=500\\cdot 1\\cdot 18=9000\\ \\text{cal}$.",
    "Repare no detalhe importante: o animal começou a $38\\ ^\\circ\\text{C}$, cedeu todo esse calor e mesmo assim terminou a $38\\ ^\\circ\\text{C}$, com a mesma taxa metabólica. Isso só acontece com quem produz calor próprio e regula a temperatura do corpo, um animal endotérmico.",
    "Peixe e sapo são ectotérmicos: ao ceder calor, esfriariam junto com a água até um equilíbrio intermediário. A galinha, ave endotérmica, mantém os $38\\ ^\\circ\\text{C}$.",
    "Logo, o animal era uma galinha e transferiu $9000$ calorias para a água: **alternativa B**",
  ],
  // UNESP 2021 · Q75
  "800074519": [
    "No diagrama de fases, o ponto triplo da água fica em $0{,}01\\ ^\\circ\\text{C}$ e $0{,}61\\ \\text{kPa}$: é o encontro das regiões do sólido, do líquido e do vapor.",
    "A sublimação é a passagem direta do sólido para o vapor, sem derreter. No diagrama, isso só é possível abaixo do ponto triplo, onde a fronteira entre sólido e vapor existe e a região do líquido nem aparece.",
    "Ou seja, é preciso pressão inferior a $0{,}61\\ \\text{kPa}$ e temperatura baixa, inferior a $0{,}0025\\ ^\\circ\\text{C}$ na leitura do diagrama — é assim que a liofilização retira a água congelada dos alimentos.",
    "Portanto, temperatura inferior a $0{,}0025\\ ^\\circ\\text{C}$ e pressão inferior a $0{,}61\\ \\text{kPa}$: **alternativa E**",
  ],
  // UNESP 2021 · Q76
  "800066080": [
    "A volta pedida não é o triângulo inteiro: é o trecho $BCDB$, formado pelos lados $BC$, $CD$ e $DB$, onde $D$ é o pé da perpendicular baixada de $B$ sobre $AC$.",
    "O triângulo tem lados $60$, $80$ e $100\\ \\text{m}$, um triângulo retângulo clássico ($60^2+80^2=100^2$). A altura relativa à hipotenusa vale $BD=\\dfrac{AB\\cdot BC}{AC}=\\dfrac{60\\cdot 80}{100}=48\\ \\text{m}$.",
    "Pela relação métrica da projeção, $CD=\\dfrac{BC^2}{AC}=\\dfrac{80^2}{100}=64\\ \\text{m}$. A distância da volta é $BC+CD+DB=80+64+48=192\\ \\text{m}$.",
    "Em $40\\ \\text{s}$, a velocidade escalar média é $v_m=\\dfrac{192}{40}=4{,}8\\ \\text{m/s}$: **alternativa D**",
  ],
  // UNESP 2021 · Q76
  "800074520": [
    "Num gráfico velocidade × tempo, a distância percorrida é a área sob a curva. As velocidades se igualam em $t=30\\ \\text{s}$, quando os dois passam a andar a $10\\ \\text{m/s}$.",
    "O veículo I parte do repouso e chega a $10\\ \\text{m/s}$ em $30\\ \\text{s}$: a área é um triângulo, $\\Delta s_I=\\dfrac{30\\cdot 10}{2}=150\\ \\text{m}$.",
    "O veículo II anda a $30\\ \\text{m/s}$ até $20\\ \\text{s}$ e depois freia até $10\\ \\text{m/s}$ em $30\\ \\text{s}$: $\\Delta s_{II}=20\\cdot 30+\\dfrac{(30+10)\\cdot 10}{2}=600+200=800\\ \\text{m}$.",
    "Como partiram do mesmo ponto, a separação é $800-150=650\\ \\text{m}$: **alternativa B**",
  ],
  // UNESP 2021 · Q77
  "800074521": [
    "Com a escada em equilíbrio, os momentos em relação ao ponto $B$ se cancelam — e escolher $B$ como eixo elimina a força de contato com o solo, que passa por ele e não produz momento.",
    "A tração $T$ é horizontal e atua a $6{,}4\\ \\text{m}$ de altura, então seu momento em relação a $B$ vale $T\\cdot 6{,}4$, tentando girar a escada num sentido.",
    "No sentido contrário atuam os pesos: a força do homem, $560\\ \\text{N}$, a $3{,}0\\ \\text{m}$ horizontais de $B$, e o peso da escada, $300\\ \\text{N}$, a $2{,}4\\ \\text{m}$ de $B$.",
    "Igualando os momentos: $T\\cdot 6{,}4=560\\cdot 3{,}0+300\\cdot 2{,}4=1680+720=2400$, logo $T=\\dfrac{2400}{6{,}4}=375\\ \\text{N}$: **alternativa A**",
  ],
  // UNESP 2021 · Q79
  "800066083": [
    "Sem resistência do ar, a única força é o peso, e a aceleração de queda é $g$ para qualquer massa: as duas esferas caem juntas e chegam ao solo ao mesmo tempo, com a mesma velocidade.",
    "O que muda com a massa é a energia: caindo da mesma altura $h$, cada esfera transforma $mgh$ de energia potencial em energia cinética.",
    "Como a esfera de aço tem massa maior, o produto $mgh$ dela é maior, mesmo com a mesma velocidade final.",
    "Portanto, a esfera de aço chega ao solo com mais energia cinética do que a de madeira: **alternativa D**",
  ],
  // UNESP 2021 · Q80
  "800066084": [
    "Espelho plano forma imagem simétrica: a mesma distância atrás do espelho que o objeto está na frente dele. O cliente está a $1\\ \\text{m}$ do espelho da frente, então a primeira imagem fica $1\\ \\text{m}$ atrás dele.",
    "Com dois espelhos frente a frente, a imagem de um vira objeto para o outro, e as imagens se repetem como um corredor infinito. A imagem indicada pela seta vermelha é a repetição seguinte nesse corredor.",
    "Cada repetição completa avança o dobro da distância entre os espelhos: $2\\cdot 3\\ \\text{m}=6\\ \\text{m}$ em relação ao cliente.",
    "Logo, a distância entre a cabeça do cliente e essa imagem é de $6\\ \\text{m}$: **alternativa E**",
  ],
  // UNESP 2021 · Q81
  "800074538": [
    "Num gráfico força × distância, o trabalho da força é a área sob a curva. A resultante cresce até $30\\ \\text{N}$ em $2\\ \\text{m}$ e depois cai a zero.",
    "Até $3{,}5\\ \\text{m}$, a área é só o triângulo inicial: $W=\\dfrac{2\\cdot 30}{2}=30\\ \\text{J}$; depois dos $2\\ \\text{m}$ a força é nula e não realiza mais trabalho.",
    "Esse trabalho vira energia cinética da garota, que partiu do repouso: $30=\\dfrac{1}{2}\\cdot 60\\cdot v^2$, ou seja, $v^2=1$.",
    "Portanto, $v=1{,}0\\ \\text{m/s}$: **alternativa E**",
  ],
  // UNESP 2021 · Q82
  "800066087": [
    "A troca economiza $100-60=40\\ \\text{W}$ sempre que o televisor está ligado. Em $5$ horas por dia, são $40\\cdot 5=200\\ \\text{Wh}=0{,}2\\ \\text{kWh}$ economizados por dia.",
    "Como cada kWh custa R$ 0,50, a economia diária é $0{,}2\\cdot 0{,}50=$ R$ 0,10 por dia.",
    "Num mês de $30$ dias, economizam-se R$ 3,00. Para juntar os R$ 1.200,00 do televisor novo, são $\\dfrac{1200}{3}=400$ meses.",
    "Portanto, o valor pago corresponde a aproximadamente $400$ meses de economia: **alternativa B**",
  ],
  // UNESP 2021 · Q82
  "800074537": [
    "O medidor marcava $320251\\ \\text{kWh}$ no dia 01.07 e $320287\\ \\text{kWh}$ no dia 30.07. Mesmo com a casa vazia, consumiram-se $320287-320251=36\\ \\text{kWh}$ em stand-by.",
    "O período foi de $30$ dias, ou seja, $30\\cdot 24=720\\ \\text{h}$ de aparelhos ligados em modo de espera, sem desligar um minuto sequer.",
    "A potência total é a energia dividida pelo tempo: $P=\\dfrac{36\\ \\text{kWh}}{720\\ \\text{h}}=0{,}05\\ \\text{kW}=50\\ \\text{W}$.",
    "Logo, os aparelhos em stand-by somavam $50\\ \\text{W}$: **alternativa B**",
  ],
  // UNESP 2021 · Q84
  "800066089": [
    "O quadro mostra que o VANT 14-X pode atingir $12000\\ \\text{km/h}$. Para comparar com a velocidade do som, passe para metros por segundo, dividindo por $3{,}6$: $v=\\dfrac{12000}{3{,}6}\\approx 3333\\ \\text{m/s}$.",
    "O número de Mach é quantas vezes essa velocidade contém a velocidade do som no ar, $340\\ \\text{m/s}$.",
    "Então $\\text{Mach}=\\dfrac{3333}{340}\\approx 9{,}8$, ou seja, aproximadamente $10$ vezes a velocidade do som.",
    "Portanto, o VANT atingirá cerca de Mach $10$: **alternativa E**",
  ],
  // UNESP 2020 · Q70
  "800048708": [
    "Operando na capacidade máxima por $1$ hora, o parque eólico entrega $150\\ \\text{MW}\\cdot 1\\ \\text{h}=150\\ \\text{MWh}$ de energia, que em joules é $150\\times10^6\\cdot 3600=5{,}4\\times10^{11}\\ \\text{J}=5{,}4\\times10^8\\ \\text{kJ}$.",
    "Cada mol de metano queimado libera cerca de $9\\times10^2\\ \\text{kJ}$. Com eficiência ideal, o número de mols necessário é $n=\\dfrac{5{,}4\\times10^8}{9\\times10^2}=6\\times10^5\\ \\text{mol}$.",
    "O metano, $CH_4$, tem massa molar de $16\\ \\text{g/mol}$, então a massa queimada é $6\\times10^5\\cdot 16=9{,}6\\times10^6\\ \\text{g}$, quase $10$ toneladas.",
    "Logo, a massa mínima de metano é da ordem de $10\\ \\text{t}$: **alternativa A**",
  ],
  // UNESP 2020 · Q76
  "800048764": [
    "Num gráfico velocidade × tempo, a distância de cada ciclo de braçadas é a área sob a curva. O ciclo dura $1{,}0\\ \\text{s}$ e a velocidade fica perto de $1{,}8\\ \\text{m/s}$, com um mergulho até quase zero entre $0{,}4\\ \\text{s}$ e $0{,}8\\ \\text{s}$.",
    "Estime a área como um retângulo de $1{,}8\\ \\text{m/s}$ por $1{,}0\\ \\text{s}$ menos o triângulo que falta no mergulho, de base $0{,}4\\ \\text{s}$ e altura $1{,}8\\ \\text{m/s}$: $\\Delta s\\approx 1{,}8\\cdot 1{,}0-\\dfrac{0{,}4\\cdot 1{,}8}{2}=1{,}8-0{,}36=1{,}44\\ \\text{m}$ por braçada.",
    "Para percorrer $36\\ \\text{m}$ nesse ritmo, o número de braçadas é $\\dfrac{36}{1{,}44}=25$.",
    "Portanto, foram em torno de $25$ braçadas completas: **alternativa E**",
  ],
  // UNESP 2020 · Q78
  "800048771": [
    "O perfil da pista é $y=\\cos x$, com $x$ e $y$ em metros. No trecho horizontal $A$, o carrinho está no topo, em $y=\\cos 0=1\\ \\text{m}$, andando a $4\\ \\text{m/s}$.",
    "Na posição $x=\\dfrac{5\\pi}{4}$, a altura é $y=\\cos\\dfrac{5\\pi}{4}=-\\dfrac{\\sqrt{2}}{2}\\approx -0{,}7\\ \\text{m}$. Ou seja, o carrinho desceu $1-(-0{,}7)=1{,}7\\ \\text{m}$ em relação ao ponto $A$.",
    "Sem atrito, a energia potencial dessa descida vira energia cinética: $\\dfrac{1}{2}mv^2=\\dfrac{1}{2}m\\cdot 4^2+mg\\cdot 1{,}7$, e a massa cancela.",
    "Logo $v^2=16+2\\cdot 10\\cdot 1{,}7=50$, donde $v\\approx 7\\ \\text{m/s}$: **alternativa E**",
  ],
  // UNESP 2020 · Q80
  "800048773": [
    "Numa lente, o tamanho da imagem comparado ao do objeto acompanha as distâncias: imagem $5000$ vezes menor significa que a distância da lente ao objeto é $5000$ vezes a distância da lente à imagem.",
    "A imagem se forma a $20\\ \\text{cm}=0{,}20\\ \\text{m}$ da lente, então o objeto — a superfície da Terra — está a $p=5000\\cdot 0{,}20=1000\\ \\text{m}$ da câmera.",
    "Como o balão está parado verticalmente sobre a região fotografada, essa distância é a própria altura $h$.",
    "Portanto, o balão se posicionou a $1000\\ \\text{m}$ de altura: **alternativa A**",
  ],
  // UNESP 2020 · Q81
  "800048805": [
    "A energia do fóton e o comprimento de onda estão ligados por $E=hf$ e $f=\\dfrac{c}{\\lambda}$, ou seja, $E=\\dfrac{hc}{\\lambda}$: fóton mais energético tem comprimento de onda menor.",
    "Isolando o comprimento de onda: $\\lambda=\\dfrac{hc}{E}=\\dfrac{6{,}6\\times10^{-34}\\cdot 3\\times10^8}{3{,}96\\times10^{-19}}=5{,}0\\times10^{-7}\\ \\text{m}=500\\ \\text{nm}$.",
    "Na tabela, $500\\ \\text{nm}$ cai na faixa de $495$ a $570\\ \\text{nm}$, que corresponde à cor verde.",
    "Logo, são fótons de luz verde: **alternativa B**",
  ],
  // UNESP 2020 · Q82
  "800048806": [
    "No poraquê, $5000$ eletroplacas em série somam suas tensões para dar $600\\ \\text{V}$. Cada eletroplaca, portanto, fornece $\\dfrac{600}{5000}=0{,}12\\ \\text{V}$.",
    "Na raia-torpedo, cada coluna tem $750$ eletroplacas em série, gerando $750\\cdot 0{,}12=90\\ \\text{V}$. Como as colunas estão em paralelo, a tensão total continua sendo $90\\ \\text{V}$ — o paralelo aumenta a corrente disponível, não a tensão.",
    "Com corrente total de $50\\ \\text{A}$, a potência gerada é $P=U\\cdot i=90\\cdot 50=4500\\ \\text{W}$.",
    "Portanto, a raia gera $4500\\ \\text{W}$ na descarga: **alternativa D**",
  ],
  // UNESP 2020 · Q85
  "800048810": [
    "Tempo de deslocamento menor significa velocidade média maior. Procure no gráfico a única série cuja velocidade aumenta ano após ano, sem nunca recuar: é o sentido bairro-centro pela manhã (BC–Manhã), que sobe de $18{,}4$ para $20{,}7$, $22{,}1$, $23{,}4$ e $23{,}5\\ \\text{km/h}$.",
    "Para um mesmo percurso, o tempo é inversamente proporcional à velocidade. Comparando 2017 com 2013, a razão entre os tempos é $\\dfrac{t_{2017}}{t_{2013}}=\\dfrac{v_{2013}}{v_{2017}}=\\dfrac{18{,}4}{23{,}5}\\approx 0{,}783$.",
    "Ou seja, o tempo de 2017 é cerca de $78{,}3\\%$ do tempo de 2013, uma redução de $100\\%-78{,}3\\%=21{,}7\\%$.",
    "Logo, a redução do tempo de deslocamento foi de aproximadamente $21{,}7\\%$: **alternativa C**",
  ],
  // UNESP 2020 · Q87
  "800048812": [
    "Primeiro o volume da taça, aproximada por um cilindro de raio $5\\ \\text{cm}$ e altura $36\\ \\text{cm}$: $V=\\pi r^2 h=3\\cdot 5^2\\cdot 36=2700\\ \\text{cm}^3$.",
    "O ouro $18$ quilates tem $\\dfrac{3}{4}$ de ouro e $\\dfrac{1}{4}$ de liga em massa. Como as frações são de massa, não dá para tirar a média simples das densidades: o volume de cada parte é a massa dividida pela sua densidade.",
    "Para uma massa total $m$, o volume é $V=\\dfrac{0{,}75m}{19{,}3}+\\dfrac{0{,}25m}{6{,}1}\\approx 0{,}0798m$, com $V$ em $\\text{cm}^3$ e $m$ em gramas. Isso dá uma densidade efetiva de cerca de $12{,}5\\ \\text{g/cm}^3$.",
    "A massa da taça maciça seria $m\\approx 12{,}5\\cdot 2700\\approx 33800\\ \\text{g}\\approx 34\\ \\text{kg}$, bem mais que os pouco mais de $6\\ \\text{kg}$ declarados.",
    "Portanto, a massa ficaria entre $30\\ \\text{kg}$ e $35\\ \\text{kg}$: **alternativa A**",
  ],
  // UNESP 2019 · Q74
  "800034728": [
    "Olhe primeiro o balanço de massa: entram 657 milhões de toneladas de hidrogênio por segundo e saem 653 milhões de toneladas de hélio; a diferença, 4 milhões de toneladas, não some — vira a energia que o Sol irradia.",
    "É exatamente a equivalência massa-energia de Einstein, $E=mc^2$, aplicada a essa massa que falta: a afirmação I está correta.",
    "Nas equações da figura, cada reação termina com '+ energia' do lado dos produtos, ou seja, a fusão libera energia em vez de absorvê-la: são reações exotérmicas, e a afirmação II está errada.",
    "Contando os símbolos: aparecem $^1\\text{H}$, $^2\\text{H}$ e $^3\\text{H}$ (três isótopos do hidrogênio) e $^3\\text{He}$ e $^4\\text{He}$ (dois isótopos do hélio), como diz a afirmação III.",
    "Portanto, estão corretas somente I e III: **alternativa E**",
  ],
  // UNESP 2019 · Q76
  "800034750": [
    "Imagine a superfície da água como uma película elástica segurando a agulha deitada: o contato acontece ao longo dos dois lados da agulha, e em cada lado a tensão superficial puxa com força $F=\\sigma L$.",
    "Com $\\sigma=0{,}073\\ \\text{N/m}$ e $L=5{,}0\\ \\text{cm}=0{,}050\\ \\text{m}$: $F=0{,}073\\cdot 0{,}050=0{,}00365\\ \\text{N}$ de cada lado.",
    "Na iminência de afundar, as duas forças ficam verticais, aproveitando o máximo para sustentar o peso: $P=2F=0{,}0073\\ \\text{N}$.",
    "Com $g=10\\ \\text{m/s}^2$, a massa máxima é $m=\\dfrac{P}{g}=\\dfrac{0{,}0073}{10}=0{,}00073\\ \\text{kg}=0{,}730\\ \\text{g}$.",
    "Portanto, a maior massa sem afundar é $0{,}730\\ \\text{g}$: **alternativa D**",
  ],
  // UNESP 2019 · Q77
  "800034754": [
    "Pense na barra como uma gangorra equilibrada: para não girar, o torque de um lado tem de cancelar o do outro, isto é, $N_A\\cdot x=N_B\\cdot y$ (a normal de cada caixa, que em equilíbrio iguala o peso dela, vezes sua distância ao ponto O).",
    "Agora calcule o determinante da matriz dada: $\\det M=N_A\\cdot x-N_B\\cdot y$, exatamente a diferença entre os dois torques.",
    "Equilíbrio de rotação significa essa diferença nula, $\\det M=0$; e como o determinante da transposta é igual ao da matriz original, $\\det(M^t)=\\det M=0$.",
    "Portanto, a condição de equilíbrio é $\\det(M^t)=0$: **alternativa A**",
  ],
  // UNESP 2019 · Q79
  "800034714": [
    "No modelo 1, o elétron em espiral irradia sem parar e despenca no núcleo: é o que a física clássica preveria para uma carga acelerada, mas assim o átomo não seria estável nem emitiria só certas cores.",
    "No modelo 2, de Bohr (1913), o elétron ocupa órbitas circulares estáveis sem irradiar, mesmo com aceleração centrípeta; a emissão só acontece no salto de uma órbita mais externa para uma mais interna, em pacotes de energia bem definidos.",
    "Isso explica por que o hidrogênio não emite radiação o tempo todo e por que seu espectro tem linhas discretas. As demais alternativas trocam os autores (Thomson não propôs núcleo com órbitas) ou negam o núcleo de Rutherford, que já existia no modelo de 1911.",
    "Portanto, o modelo 2 é o de Bohr e explica a ausência de emissão contínua: **alternativa E**",
  ],
  // UNESP 2019 · Q80
  "800034733": [
    "A 'meia-vida térmica' corta pela metade a diferença para o ambiente, não a temperatura em si: a panela começa $110-30=80\\ ^\\circ\\text{C}$ acima do ambiente.",
    "Após três meias-vidas, essa diferença cai para $80\\to 40\\to 20\\to 10\\ ^\\circ\\text{C}$, ou seja, a panela termina a $30+10=40\\ ^\\circ\\text{C}$.",
    "Ela esfriou, portanto, $\\Delta T=110-40=70\\ ^\\circ\\text{C}$. O calor cedido é $Q=mc\\Delta T=2000\\cdot 0{,}1\\cdot 70=14\\ 000\\ \\text{cal}$.",
    "Portanto, a panela cede $14\\ 000\\ \\text{cal}$ ao ambiente: **alternativa B**",
  ],
  // UNESP 2019 · Q81
  "800034694": [
    "Na miragem, o raio vai descendo por camadas de ar cada vez mais quentes (índice de refração menor) e se afasta cada vez mais da normal, até sofrer refração rasante e 'dobrar' de volta para cima, como num espelho.",
    "Como as interfaces são paralelas, a lei de Snell se encadeia de camada em camada sem mudar o produto $n\\cdot\\text{sen}(\\text{ângulo})$: $n_A\\,\\text{sen}\\,\\alpha=n_B\\,\\text{sen}\\,\\theta_B=n_C\\,\\text{sen}\\,\\theta_C$.",
    "Na refração rasante entre B e C, o raio refratado sai tangente à interface, com $\\theta_C=90^\\circ$ e $\\text{sen}\\,\\theta_C=1$.",
    "Logo $n_A\\,\\text{sen}\\,\\alpha=n_C$, ou seja, $\\text{sen}\\,\\alpha=\\dfrac{n_C}{n_A}$: **alternativa E**",
  ],
  // UNESP 2019 · Q82
  "800034697": [
    "A agulha da bússola é um pequeno ímã livre: ela se alinha tangente às linhas de indução do campo magnético da Terra, e não paralela ao eixo de rotação nem ao eixo magnético.",
    "Como essas linhas 'entram' e 'saem' da superfície inclinadas fora do equador, a agulha também inclina: em São Paulo, o polo norte da agulha aponta para cima; em Londres, para baixo.",
    "Isso acontece porque o polo norte magnético terrestre (o de polaridade norte) fica próximo ao polo sul geográfico, e o de polaridade sul, próximo ao polo norte geográfico — é por isso que o polo norte da bússola aponta, em geral, para o norte geográfico.",
    "Portanto, a agulha se alinha tangente às linhas de indução, com o polo norte magnético terrestre próximo ao polo sul geográfico: **alternativa D**",
  ],
  // UNESP 2019 · Q85
  "800034718": [
    "Como o triângulo está inscrito num semicírculo de diâmetro $AC$, o ângulo em $B$ é reto: $AB$ e $BC$ são os catetos e $AC=4\\ \\text{m}$ é a hipotenusa.",
    "Por Pitágoras, $BC=\\sqrt{4^2-2^2}=\\sqrt{12}=2\\sqrt{3}\\ \\text{m}$. A altura do ponto $B$ sobre o solo $AC$ sai da área do triângulo: $h=\\dfrac{AB\\cdot BC}{AC}=\\dfrac{2\\cdot 2\\sqrt{3}}{4}=\\sqrt{3}\\ \\text{m}$.",
    "A energia potencial é $E_p=mgh$, com o $g$ dado no enunciado: $342=m\\cdot 5{,}7\\sqrt{3}\\cdot\\sqrt{3}=m\\cdot 5{,}7\\cdot 3=17{,}1\\,m$.",
    "Logo $m=\\dfrac{342}{17{,}1}=20\\ \\text{kg}$: **alternativa C**",
  ],
  // UNESP 2018/2
  "800030431": [
    "Primeiro desfaça o logaritmo do nível sonoro: $60=10\\log\\dfrac{I}{10^{-12}}$ implica $\\log\\dfrac{I}{10^{-12}}=6$, ou seja, $I=10^6\\cdot 10^{-12}=10^{-6}\\ \\text{W/m}^2$.",
    "A potência que atinge o tímpano é a intensidade vezes a área dele: $P=I\\cdot A=10^{-6}\\cdot 6{,}0\\times10^{-5}=6{,}0\\times10^{-11}\\ \\text{W}$.",
    "Em $5{,}0\\ \\text{s}$, a energia recebida é $E=P\\cdot\\Delta t=6{,}0\\times10^{-11}\\cdot 5{,}0=3{,}0\\times10^{-10}\\ \\text{J}$.",
    "Portanto, atingiram o tímpano $3{,}0\\times10^{-10}\\ \\text{J}$: **alternativa C**",
  ],
  // UNESP 2018
  "800032382": [
    "A velocidade média habitual de Juliana é $v=\\dfrac{5{,}0\\ \\text{km}}{0{,}5\\ \\text{h}}=10\\ \\text{km/h}$.",
    "Diminuir $40\\%$ significa correr com $60\\%$ dessa velocidade: $v'=0{,}60\\cdot 10=6{,}0\\ \\text{km/h}$ na São Silvestre.",
    "O tempo para os $15\\ \\text{km}$ é $\\Delta t=\\dfrac{15}{6{,}0}=2{,}5\\ \\text{h}$, isto é, 2 h 30 min.",
    "Portanto, seguindo o instrutor, ela completa a prova em 2h 30min: **alternativa D**",
  ],
  // UNESP 2018/2 · Q61
  "800036852": [
    "Na analogia com o circuito, a membrana funciona como um capacitor carregado: existe uma diferença de potencial mantida entre o interior e o exterior da célula, apesar da tendência natural de os íons vazarem pelos canais (o 'resistor' do modelo).",
    "Quem mantém essa 'carga' é um trabalho contínuo contra o gradiente: proteínas específicas da membrana bombeiam íons ativamente, gastando energia (como a bomba de sódio e potássio).",
    "Difusão simples ou facilitada só deixaria os íons escoarem a favor do gradiente, descarregando a membrana, e endocitose/exocitose e fluxo de água não geram o potencial.",
    "Portanto, o potencial de membrana é mantido pelo bombeamento ativo de íons: **alternativa A**",
  ],
  // UNESP 2018/2 · Q76
  "800032729": [
    "Primeiro coloque a velocidade no SI: $5\\ 400\\ \\text{km/h}=\\dfrac{5400}{3{,}6}=1\\ 500\\ \\text{m/s}$ (dividir por $3{,}6$ é o atalho de km/h para m/s).",
    "Partindo do repouso, a variação de velocidade é a própria velocidade final, e a aceleração média é $a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{1500}{50}=30\\ \\text{m/s}^2$.",
    "Portanto, a aceleração escalar média do foguete é $30\\ \\text{m/s}^2$: **alternativa A**",
  ],
  // UNESP 2018 · Q77
  "800034562": [
    "Das $160\\ \\text{J}$ transferidos, as molas ficam com $45\\%$: $0{,}45\\cdot 160=72\\ \\text{J}$, divididos igualmente entre as 32 molas.",
    "Cada mola guarda $\\dfrac{72}{32}=2{,}25\\ \\text{J}$ de energia potencial elástica, com distensão $x=3{,}0\\ \\text{mm}=3{,}0\\times10^{-3}\\ \\text{m}$.",
    "De $E=\\dfrac{1}{2}kx^2$ vem $k=\\dfrac{2E}{x^2}=\\dfrac{2\\cdot 2{,}25}{(3{,}0\\times10^{-3})^2}=\\dfrac{4{,}5}{9{,}0\\times10^{-6}}=5{,}0\\times10^{5}\\ \\text{N/m}$.",
    "Portanto, a constante elástica de cada mola vale $5{,}0\\times10^{5}\\ \\text{N/m}$: **alternativa A**",
  ],
  // UNESP 2018/2 · Q77
  "800047864": [
    "Na tirolesa, a pessoa está presa ao cabo e só pode se mover ao longo dele: a trajetória é a reta inclinada do cabo.",
    "Se ela desce acelerando, a aceleração aponta no sentido do movimento, ao longo do cabo, para baixo e para a direita na figura.",
    "Pela segunda lei de Newton, a força resultante tem a mesma direção e o mesmo sentido da aceleração — é a seta 2, paralela ao cabo e apontando para baixo. As setas 1 e 3 seriam forças individuais (tração e peso), não a resultante.",
    "Portanto, a força resultante tem direção e sentido da seta 2: **alternativa E**",
  ],
  // UNESP 2018 · Q78
  "800034563": [
    "Na figura, o projétil parte do ponto II e explode no topo da trajetória, sobre o ponto IV: até ali ele avançou $2d$ na horizontal, com velocidade horizontal $V_H$.",
    "A explosão é interna, então a quantidade de movimento horizontal se conserva: $(M_A+M_B)V_H=M_A v_A+M_B v_B$. Com $M_A=2M_B$ e $v_B=5V_H$: $3M_B V_H=2M_B v_A+5M_B V_H$, donde $v_A=-V_H$ — o fragmento A sai para trás com a mesma rapidez que o projétil tinha para a frente.",
    "O tempo de queda do topo até o solo é igual ao tempo de subida, no qual o projétil avançou $2d$; logo, caindo com velocidade horizontal $-V_H$, o fragmento A recua $2d$ a partir da vertical do ponto IV.",
    "Recuar $2d$ a partir de IV leva exatamente ao ponto II: **alternativa E**",
  ],
  // UNESP 2018/2 · Q78
  "800037339": [
    "Uma coluna de líquido exerce pressão pelo seu peso: $\\Delta p=\\rho g h$, com a altura da coluna de água $h=2{,}0\\ \\text{cm}=0{,}020\\ \\text{m}$.",
    "Substituindo $\\rho=1{,}0\\times10^{3}\\ \\text{kg/m}^3$ e $g=10\\ \\text{m/s}^2$: $\\Delta p=1{,}0\\times10^{3}\\cdot 10\\cdot 0{,}020=2{,}0\\times10^{2}\\ \\text{Pa}$.",
    "É essa pequena diferença de pressão, de apenas $200\\ \\text{Pa}$ frente aos cerca de $10^{5}\\ \\text{Pa}$ da atmosfera, que faz o ar entrar nos pulmões na inspiração.",
    "Portanto, a variação de pressão é $2{,}0\\times10^{2}\\ \\text{Pa}$: **alternativa D**",
  ],
  // UNESP 2018 · Q79
  "800034564": [
    "Leia o gráfico lembrando que o eixo da temperatura está invertido (40 ºC à esquerda, 16 ºC à direita) e que valores negativos são calor perdido pelo corpo.",
    "A linha azul (evaporação, E) fica perto de zero nas temperaturas baixas: abaixo de $20\\ ^\\circ\\text{C}$ ela vale só cerca de $-10\\ \\text{kcal/m}^2$, ou seja, a perda por evaporação quase some — faz sentido, pois sem calor não há suor para evaporar.",
    "As outras falham na leitura: a $20\\ ^\\circ\\text{C}$ quem domina a perda é a linha vermelha (radiação e convecção, cerca de $-130$); entre 36 e 40 ºC a evaporação perde muito mais do que a radiação ganha; e a $36\\ ^\\circ\\text{C}$ os fluxos não se anulam.",
    "Portanto, a perda por evaporação se aproxima de zero abaixo de $20\\ ^\\circ\\text{C}$: **alternativa D**",
  ],
  // UNESP 2018/2 · Q79
  "800047866": [
    "Use os gráficos em cadeia: no gráfico 1, a cerca de $3\\ \\text{km}$ de altitude (topo do Pico da Neblina), a pressão atmosférica cai para aproximadamente $0{,}7\\ \\text{atm}$.",
    "No gráfico 2, a pressão de $0{,}7\\ \\text{atm}$ corresponde a uma temperatura de ebulição de cerca de $90\\ ^\\circ\\text{C}$ — no alto da montanha a água ferve antes dos $100\\ ^\\circ\\text{C}$.",
    "Aquecer $200\\ \\text{g}$ de água de $20$ até $90\\ ^\\circ\\text{C}$ ($\\Delta T=70\\ ^\\circ\\text{C}$) pede $Q=mc\\Delta T=200\\cdot 1{,}0\\cdot 70=1{,}4\\times10^{4}\\ \\text{cal}$.",
    "Portanto, são necessárias aproximadamente $1{,}4\\times10^{4}\\ \\text{cal}$: **alternativa E**",
  ],
  // UNESP 2018 · Q80
  "800034565": [
    "O elemento óptico precisa separar a luz nas suas cores, espalhando cada comprimento de onda numa direção diferente — é isso que transforma o feixe estreito num espectro sobre o detector.",
    "Espelhos e lentes apenas refletem ou focalizam a luz, sem dispersá-la por cor dessa maneira. Quem faz a dispersão, porque o índice de refração depende da cor, é o prisma.",
    "Portanto, o elemento óptico do espectroscópio pode ser um prisma: **alternativa B**",
  ],
  // UNESP 2018/2 · Q80
  "800047867": [
    "Compare o painel com o que se vê através da lente: as cores dentro do círculo estão invertidas em relação ao painel (o vermelho foi para baixo, o amarelo e o verde trocaram de lado), mas ocupam exatamente o mesmo tamanho.",
    "Imagem real, invertida e do mesmo tamanho do objeto é a assinatura de um caso bem específico da lente convergente: objeto a $2F$ do centro óptico, com a imagem também a $2F$, do outro lado.",
    "Mais perto que $2F$ a imagem seria maior; mais longe, menor; dentro da distância focal, seria virtual e direita, sem inversão.",
    "Portanto, a distância entre o centro óptico e o painel é igual a $2F$: **alternativa C**",
  ],
  // UNESP 2018/2 · Q81
  "800047869": [
    "Primeiro descubra a carga líquida da esfera: são 11 prótons e 10 elétrons, sobra um próton, ou seja, a esfera tem carga $+e$, como se fosse uma única carga elementar positiva.",
    "A força sobre o elétron que gira ao redor é a atração coulombiana entre $+e$ e $-e$ à distância $r=1{,}6\\times10^{-10}\\ \\text{m}$: $F=\\dfrac{k_0 e^2}{r^2}$.",
    "Repare no atalho numérico: $\\dfrac{e}{r}=\\dfrac{1{,}6\\times10^{-19}}{1{,}6\\times10^{-10}}=10^{-9}$, logo $F=9\\times10^{9}\\cdot(10^{-9})^2=9{,}0\\times10^{-9}\\ \\text{N}$.",
    "Portanto, a intensidade da força elétrica é $9{,}0\\times10^{-9}\\ \\text{N}$: **alternativa B**",
  ],
  // UNESP 2018 · Q82
  "800034566": [
    "Leia o circuito da figura: bateria, lâmpada e o resistor entre A e B estão todos em série, formando um único caminho para a corrente; um medidor mede a corrente do circuito e o outro, a tensão só da lâmpada.",
    "Numa série, as tensões se somam até a da bateria: sobram para o resistor $U_R=9{,}0-5{,}70=3{,}30\\ \\text{V}$.",
    "A corrente que atravessa o resistor é a mesma da lâmpada, $i=0{,}15\\ \\text{A}$, logo $R=\\dfrac{U_R}{i}=\\dfrac{3{,}30}{0{,}15}=22\\ \\Omega$.",
    "Portanto, a resistência entre A e B era de $22\\ \\Omega$: **alternativa E**",
  ],
  // UNESP 2018/2 · Q82
  "800047870": [
    "Siga o caminho da corrente com as lanternas apagadas (interruptor das lanternas aberto) e o freio acionado: a corrente sai da bateria, passa pelo interruptor do freio e pela lâmpada de freio — mas encontra a interrupção no ponto P, sem chegar direto ao outro polo.",
    "O desvio possível é pelo fio que liga a parte inferior da lâmpada de freio à lanterna traseira: a corrente atravessa a lanterna traseira, chega ao nó da lanterna dianteira e desce por ela até o outro polo da bateria.",
    "Assim, as três lâmpadas idênticas ficam em série no mesmo caminho: cada uma recebe só um terço da tensão da bateria e acende com brilho menor que o normal.",
    "Portanto, todas as lâmpadas se acenderão, mas com brilho menor: **alternativa C**",
  ],
  // UNESP 2017 · Q64
  "800025441": [
    "Pense em quem faz o quê no corpo: tendão liga músculo a osso, enquanto ligamento liga osso a osso, mantendo as articulações unidas.",
    "Para ficarmos na ponta dos pés, os músculos gêmeos da panturrilha precisam se contrair — músculo relaxado não puxa nada.",
    "Essa contração é transmitida ao calcâneo (o osso do calcanhar) pelo tendão, que funciona como a 'corda' que puxa o osso para cima.",
    "Os demais ossos do pé, conectados entre si por ligamentos, acompanham o movimento como uma alavanca, com apoio na ponta dos dedos.",
    "Portanto: gêmeos contraídos, força ao calcâneo por tendões e ossos ligados por ligamentos: **alternativa B**",
  ],
  // UNESP 2017 · Q68
  "800025445": [
    "A moeda é um cilindro bem baixinho: densidade é massa dividida pelo volume, e o volume é área da base vezes a espessura.",
    "Convertendo para centímetros: diâmetro $20{,}0\\ \\text{mm}=2{,}0\\ \\text{cm}$, logo raio $r=1{,}0\\ \\text{cm}$, e espessura $2{,}2\\ \\text{mm}=0{,}22\\ \\text{cm}$.",
    "O volume é $V=\\pi r^2 h\\approx 3{,}14\\cdot(1{,}0)^2\\cdot 0{,}22\\approx 0{,}69\\ \\text{cm}^3$.",
    "Então $\\rho=\\dfrac{m}{V}=\\dfrac{4{,}8\\ \\text{g}}{0{,}69\\ \\text{cm}^3}\\approx 7{,}0\\ \\text{g/cm}^3$, valor típico de uma liga metálica.",
    "A densidade do material é de aproximadamente $7\\ \\text{g/cm}^3$: **alternativa D**",
  ],
  // UNESP 2017 · Q73
  "800025450": [
    "Rendimento é a fração da energia que entra (combustão) que sai como energia útil (eletricidade). Calculemos as duas na mesma unidade, o kJ.",
    "Energia liberada pelo tanque cheio: $E_{\\text{entra}}=5{,}0\\ \\text{L}\\cdot 3{,}2\\times10^{4}\\ \\text{kJ/L}=1{,}6\\times10^{5}\\ \\text{kJ}$.",
    "Energia elétrica entregue: $8{,}6\\ \\text{kWh}=8{,}6\\cdot 3{,}6\\times10^{3}\\ \\text{kJ}\\approx 3{,}1\\times10^{4}\\ \\text{kJ}$.",
    "A fração convertida é $\\dfrac{3{,}1\\times10^{4}}{1{,}6\\times10^{5}}\\approx 0{,}19$, ou seja, cerca de um quinto da energia da gasolina vira eletricidade — o resto escapa como calor e ruído.",
    "A porcentagem convertida é próxima de $20\\%$: **alternativa C**",
  ],
  // UNESP 2017 · Q76
  "800025453": [
    "Pedra abandonada do repouso cai com aceleração $g$: a altura percorrida em um tempo $t$ é $h=\\dfrac{1}{2}gt^2$ — repare que ela cresce com o quadrado do tempo.",
    "Na estiagem, $t=2{,}0\\ \\text{s}$: $h_1=\\dfrac{1}{2}\\cdot 10\\cdot(2{,}0)^2=20\\ \\text{m}$ da ponte até a água.",
    "Depois das chuvas, $t=1{,}6\\ \\text{s}$: $h_2=\\dfrac{1}{2}\\cdot 10\\cdot(1{,}6)^2=12{,}8\\ \\text{m}$.",
    "A pedra cai menos porque a água subiu: a elevação do nível é $20-12{,}8=7{,}2\\ \\text{m}$.",
    "O nível da represa elevou-se $7{,}2\\ \\text{m}$: **alternativa B**",
  ],
  // UNESP 2017 · Q77
  "800025454": [
    "Desenhe a caixa na rampa: o peso se decompõe em $P\\sin\\theta$ morro abaixo e $P\\cos\\theta$ apertando a caixa contra a rampa. Quem segura a caixa é a força $F$ do homem mais o atrito, que aqui ajuda, apontando morro acima.",
    "No primeiro ângulo, a componente morro abaixo é $1000\\cdot 0{,}60=600\\ \\text{N}$ e a normal vale $1000\\cdot 0{,}80=800\\ \\text{N}$. Como o $F$ mínimo é $200\\ \\text{N}$, o atrito máximo está segurando os outros $600-200=400\\ \\text{N}$.",
    "Logo o coeficiente de atrito é $\\mu=\\dfrac{400}{800}=0{,}50$ — esse é o dado escondido que a primeira situação revela.",
    "No segundo ângulo, mais inclinado: componente morro abaixo $1000\\cdot 0{,}80=800\\ \\text{N}$, normal $1000\\cdot 0{,}60=600\\ \\text{N}$ e atrito máximo $0{,}50\\cdot 600=300\\ \\text{N}$.",
    "O homem precisa cobrir o restante: $F_{\\text{mín}}=800-300=500\\ \\text{N}$: **alternativa E**",
  ],
  // UNESP 2017 · Q77
  "800027993": [
    "O objeto descreve um círculo horizontal suspenso pela corda, como um pêndulo cônico: a tração é inclinada, e é a componente horizontal dela que faz o papel de força centrípeta.",
    "Na vertical, nada acelera: $T\\cos\\theta=mg$. Na horizontal, rumo ao centro do círculo: $T\\sin\\theta=m\\omega^2 R$, com raio $R=\\dfrac{15}{2}=7{,}5\\ \\text{m}$ (metade do diâmetro do arco).",
    "Dividindo uma equação pela outra, $T$ e $m$ cancelam: $\\tan\\theta=\\dfrac{\\omega^2 R}{g}$, com $\\tan\\theta=\\dfrac{0{,}6}{0{,}8}=0{,}75$.",
    "Então $\\omega^2=\\dfrac{g\\tan\\theta}{R}=\\dfrac{10\\cdot 0{,}75}{7{,}5}=1{,}0$, donde $\\omega=1{,}0\\ \\text{rad/s}$.",
    "A velocidade angular do objeto é $1{,}0\\ \\text{rad/s}$: **alternativa A**",
  ],
  // UNESP 2017 · Q78
  "800025455": [
    "Na linha da palavra pêndulo, as letras desenham o arco da oscilação: P está no ponto mais baixo e as letras vão subindo até O, no extremo mais alto.",
    "Descendo o arco, a energia potencial gravitacional se converte em cinética; subindo, acontece o contrário. No ponto mais baixo, P, a altura é mínima — é a referência de potencial — e a velocidade é a maior de todas.",
    "Isso derruba as outras: a potencial em Ê é menor que em D (Ê está mais baixo), a cinética em L é menor que em N (L está mais alto) e em O, extremo do movimento, a cinética é mínima, não máxima.",
    "Portanto, a energia cinética do pêndulo é máxima em P: **alternativa A**",
  ],
  // UNESP 2017 · Q79
  "800025456": [
    "Pressão é força dividida pela área: $p=\\dfrac{F}{A}$. O ouvido ganha pressão por dois caminhos ao mesmo tempo — força maior e área menor.",
    "A força sobre a janela oval é $1{,}5$ vez a força sobre a membrana timpânica: $F_{\\text{oval}}=1{,}5\\,F_{\\text{timp}}$.",
    "E a área onde ela atua é bem menor: $\\dfrac{42{,}0\\ \\text{mm}^2}{3{,}0\\ \\text{mm}^2}=14$ vezes menor, o que por si só multiplicaria a pressão por $14$.",
    "Juntando os dois efeitos: $p_{\\text{oval}}=\\dfrac{1{,}5\\,F_{\\text{timp}}}{A_{\\text{timp}}/14}=1{,}5\\cdot 14\\cdot p_T=21\\,p_T$.",
    "A pressão sobre a janela oval vale $21\\,p_T$: **alternativa D**",
  ],
  // UNESP 2017 · Q79
  "800032352": [
    "No lançamento oblíquo, só a gravidade atua, e ela só mexe na componente vertical da velocidade: a componente horizontal fica intacta durante todo o voo.",
    "A velocidade inicial se decompõe em $v_{0x}=v_0\\cos\\alpha$ (horizontal) e $v_{0y}=v_0\\sin\\alpha$ (vertical). No ponto mais alto, a componente vertical se anula e sobra só $v_{0x}$.",
    "A energia cinética inicial é $E_0=\\dfrac{1}{2}mv_0^2$; no topo, $E_{\\text{topo}}=\\dfrac{1}{2}m(v_0\\cos\\alpha)^2=\\dfrac{1}{2}mv_0^2\\cos^2\\alpha$.",
    "Ou seja, resta a fração $\\cos^2\\alpha$ da energia inicial: $E_{\\text{topo}}=E_0\\cos^2\\alpha$: **alternativa C**",
  ],
  // UNESP 2017 · Q80
  "800025457": [
    "Primeiro, onde a lente formaria a imagem sozinha, sem espelho: pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}$, com $f=30\\ \\text{cm}$ e objeto a $p=40\\ \\text{cm}$.",
    "Então $\\dfrac{1}{p'}=\\dfrac{1}{30}-\\dfrac{1}{40}=\\dfrac{1}{120}$, ou seja, a imagem se formaria a $p'=120\\ \\text{cm}$ da lente, do lado do espelho.",
    "O espelho plano intercepta os raios antes disso e os devolve: ele forma a imagem à mesma distância à sua frente que o ponto de convergência estaria atrás dele. Para a imagem final cair sobre a placa (na lente), o espelho precisa estar bem no meio do caminho entre a placa e esse ponto de $120\\ \\text{cm}$.",
    "Logo, a distância do espelho à placa é $\\dfrac{120}{2}=60\\ \\text{cm}$: **alternativa C**",
  ],
  // UNESP 2017 · Q80
  "800033751": [
    "A boia opaca tampa a saída direta da luz: um ponto do tubo só é visto de fora se algum raio dele conseguir sair da água fora do disco da boia, sem sofrer reflexão total.",
    "O ângulo limite da água para o ar satisfaz $\\sin L=\\dfrac{n_{\\text{ar}}}{n_{\\text{água}}}=\\dfrac{1{,}00}{1{,}25}=0{,}80$, donde $\\cos L=0{,}60$ e $\\tan L=\\dfrac{0{,}80}{0{,}60}=\\dfrac{4}{3}$.",
    "Para um ponto a uma profundidade $y$, o raio que sai rasante pelo ângulo limite atinge a superfície a uma distância horizontal $y\\tan L=\\dfrac{4}{3}y$ do tubo. Para esse raio escapar da boia, é preciso $\\dfrac{4}{3}y\\geq 20\\ \\text{cm}$, isto é, $y\\geq 15\\ \\text{cm}$: os $15\\ \\text{cm}$ superiores do tubo ficam escondidos.",
    "Como o tubo tem $100\\ \\text{cm}$, a parte visível mede no máximo $100-15=85\\ \\text{cm}$: **alternativa B**",
  ],
  // UNESP 2017 · Q81
  "800034198": [
    "Separe as naturezas: radar usa ondas de rádio, que são eletromagnéticas e se propagam até no vácuo; sonar usa som, onda mecânica, que exige meio material.",
    "Nas duas, a oscilação é diferente do que diz uma das alternativas: a onda sonora é longitudinal (vibração na direção da propagação), enquanto a eletromagnética é transversal.",
    "Ao mudar de meio, o que a onda mantém é a frequência, fixada pela fonte que a emite; quem se ajusta são a velocidade e, com ela, o comprimento de onda, por $v=\\lambda f$.",
    "E a velocidade da onda de rádio no ar, próxima da da luz, é enormemente maior que a do som na água — não menor.",
    "Portanto, as frequências de ambas não dependem do meio de propagação: **alternativa D**",
  ],
  // UNESP 2017 · Q82
  "800055171": [
    "Potencial é grandeza escalar: soma-se com sinal, sem se importar com a posição. No centro, todas as cargas estão à mesma distância $r$: $V_C=\\dfrac{k_0(+Q)}{r}+\\dfrac{k_0(+Q)}{r}+\\dfrac{k_0(-2Q)}{r}=0$.",
    "Campo elétrico é vetor: aí a geometria da figura manda. As cargas $q_1$ e $q_2$, ambas $+Q$, estão em extremidades opostas de um diâmetro, então seus campos em C têm o mesmo módulo $\\dfrac{k_0Q}{r^2}$ e sentidos opostos — cancelam-se.",
    "Sobra apenas o campo de $q_3=-2Q$, apontando para ela, com módulo $E_C=\\dfrac{k_0\\cdot 2Q}{r^2}=\\dfrac{2k_0Q}{r^2}$.",
    "Portanto, $V_C=0$ e $E_C=\\dfrac{2k_0Q}{r^2}$: **alternativa E**",
  ],
  // UNESP 2017 · Q83
  "800025460": [
    "Tempo de percurso é distância dividida pela velocidade: $\\Delta t=\\dfrac{22{,}5\\ \\text{km}}{v}$. Calculemos nos dois limites, sempre na velocidade máxima.",
    "A $70\\ \\text{km/h}$: $\\Delta t_{\\text{antigo}}=\\dfrac{22{,}5}{70}\\ \\text{h}\\approx 0{,}321\\ \\text{h}\\approx 19{,}29\\ \\text{min}$, ou seja, cerca de $19$ minutos e $17$ segundos.",
    "A $90\\ \\text{km/h}$: $\\Delta t_{\\text{novo}}=\\dfrac{22{,}5}{90}\\ \\text{h}=0{,}25\\ \\text{h}=15$ minutos exatos.",
    "A economia máxima é $19\\ \\text{min}\\ 17\\ \\text{s}-15\\ \\text{min}=4$ minutos e $17$ segundos: **alternativa E**",
  ],
  // UNESP 2017 · Q83
  "800028007": [
    "É o motorzinho clássico de espira sobre ímã: a extremidade semirraspada funciona como um interruptor que só deixa a corrente passar durante meia volta, sempre na mesma metade do giro — é isso que mantém o torque sempre no mesmo sentido, com a inércia carregando a outra metade.",
    "Com A como polo negativo e B como polo positivo, a corrente convencional entra na espira pela extremidade totalmente raspada, do lado de B, percorre a espira e sai pela extremidade semirraspada, do lado de A, quando há contato.",
    "Sendo X um polo norte voltado para cima, o campo magnético sobre a espira aponta para cima, saindo do ímã.",
    "Aplicando a força magnética $\\vec{F}=i\\,\\vec{L}\\times\\vec{B}$ ao trecho da espira mais próximo do ímã, onde o campo é mais intenso, a regra da mão direita mostra esse trecho sendo empurrado no sentido que faz a hélice girar no sentido horário, como indicado na figura; a cada meia volta o contato se refaz na mesma posição e o empurrão se repete.",
    "Portanto: A negativo, B positivo, X norte e giro horário: **alternativa E**",
  ],
  // UNESP 2016 · Q43
  "800013933": [
    "Para ficar horas no ar sem motor, o piloto precisa de ar subindo: é a térmica, uma bolha de ar quente que sobe e carrega a asa-delta para cima, compensando a descida natural do voo planado.",
    "Essa bolha nasce porque o Sol aquece o solo e o solo, em contato com a camada de ar logo acima, transfere calor a ela por condução; o ar aquecido fica menos denso e sobe.",
    "A subida do ar quente e a descida do ar frio ao redor formam a convecção, o ciclo que mantém as térmicas ao longo do trajeto de cerca de $90\\ \\text{km}$.",
    "Gravidade, atrito, Coriolis e brisa terrestre não criam correntes ascendentes sustentadas como essas. Logo, condução seguida de convecção: **alternativa E**",
  ],
  // UNESP 2016 · Q75
  "800025335": [
    "O gráfico não mostra a altura, e sim a velocidade de crescimento, em $\\text{cm/ano}$: a variação de estatura num intervalo é a área sob a curva nesse intervalo.",
    "Entre $4$ e $8$ anos as curvas de meninos e meninas praticamente se sobrepõem, ou seja, têm a mesma velocidade de crescimento e, portanto, áreas iguais sob as curvas.",
    "Os picos por volta dos $12$ anos (meninas) e $14$ anos (meninos) são de maior velocidade de crescimento, não de maior estatura; depois deles ainda se cresce, só que desacelerando.",
    "Como a área total sob a curva dos meninos é maior, eles crescem mais no total e terminam mais altos, partindo da mesma estatura. Assim, variações iguais entre $4$ e $8$ anos: **alternativa E**",
  ],
  // UNESP 2016 · Q76
  "800025336": [
    "No MHS, pense na mola: quanto mais deformada, maior a força restauradora e maior a aceleração; no ponto de equilíbrio ela não empurra nada e a velocidade é máxima.",
    "A aceleração é $a=-\\omega^2 x$, máxima em módulo nos extremos $A$ e $E$, onde a deformação é máxima; a primeira bola pode ter acertado em $A$.",
    "A velocidade é máxima ao passar pelo equilíbrio $C$, ponto médio onde a mola está no comprimento natural; ali a aceleração é nula.",
    "Portanto, aceleração máxima em $A$ e velocidade máxima em $C$: **alternativa A**",
  ],
  // UNESP 2016 · Q76
  "800031375": [
    "Na ultrapassagem, o que importa é o quanto o carro anda em relação ao caminhão: ele precisa vencer o comprimento do caminhão mais o seu próprio comprimento.",
    "Pela figura, o caminhão tem $30\\ \\text{m}$ e o carro, $4\\ \\text{m}$; o deslocamento relativo é $\\Delta s_{rel}=30+4=34\\ \\text{m}$ em $\\Delta t=8{,}5\\ \\text{s}$.",
    "A velocidade relativa é $v_{rel}=\\dfrac{34}{8{,}5}=4\\ \\text{m/s}$, ou seja, o carro é só $4\\ \\text{m/s}$ mais rápido que o caminhão.",
    "Como $v_{carro}=30\\ \\text{m/s}$, temos $v_{caminhão}=30-4=26\\ \\text{m/s}$: **alternativa D**",
  ],
  // UNESP 2016 · Q77
  "800025337": [
    "No ponto $A$, o mais baixo da trajetória circular, a corda precisa segurar o peso da garota e ainda fornecer a força centrípeta; quanto maior a velocidade, maior a tração.",
    "A tração máxima sem levantar o saco é o peso dele: $T_{máx}=66\\cdot10=660\\ \\text{N}$, pois acima disso o saco perde contato com o solo.",
    "Pela figura, o raio da trajetória é o comprimento da corda, $R=5\\ \\text{m}$; em $A$, $T-mg=\\dfrac{mv^2}{R}$, isto é, $660-50\\cdot10=\\dfrac{50v^2}{5}$.",
    "Então $160=10v^2$, $v^2=16$ e $v=4\\ \\text{m/s}$: **alternativa D**",
  ],
  // UNESP 2016 · Q77
  "800035664": [
    "Engrenagem grande gira mais devagar: sem escorregamento, a frequência é inversamente proporcional ao número de dentes, $f_1N_1=f_2N_2$.",
    "De $A$ ($8$ dentes, no motor) para $B$ ($24$ dentes): $f_B=13{,}5\\cdot\\dfrac{8}{24}=4{,}5\\ \\text{Hz}$, e $C$, no mesmo eixo de $B$, gira também a $4{,}5\\ \\text{Hz}$.",
    "De $C$ ($8$ dentes) para $D$ ($24$ dentes), no eixo das rodas: $f_R=4{,}5\\cdot\\dfrac{8}{24}=1{,}5\\ \\text{Hz}$.",
    "Cada redução divide a frequência por $3$, duas reduções dividem por $9$: $13{,}5/9=1{,}5\\ \\text{Hz}$: **alternativa A**",
  ],
  // UNESP 2016 · Q78
  "800015689": [
    "Num elevador acelerando para cima, o piso precisa empurrar as caixas com mais força: é como se o peso aparente aumentasse, $N=m(g+a)$ para cada caixa.",
    "Com $3$ caixas de massa $m$ acelerando, a força no piso é $N=3m(g+a)$; parado com $6$ caixas, seria $N=6mg$.",
    "Igualando os dois casos, $3m(g+a)=6mg$, ou seja, $g+a=2g$ e $a=g$.",
    "Com $g=10\\ \\text{m/s}^2$, a maior aceleração é $a=10\\ \\text{m/s}^2$: **alternativa C**",
  ],
  // UNESP 2016 · Q78
  "800025338": [
    "Flutuando em equilíbrio e totalmente submersa, a semiesfera desloca um volume de água cujo peso equilibra o peso do cachorro: é o empuxo igual ao peso.",
    "O volume deslocado é o de meia esfera de raio $R=10\\ \\text{cm}=0{,}10\\ \\text{m}$: $V=\\dfrac{1}{2}\\cdot\\dfrac{4\\pi R^3}{3}=\\dfrac{2\\cdot3\\cdot(0{,}10)^3}{3}=2{,}0\\cdot10^{-3}\\ \\text{m}^3$, com $\\pi=3$.",
    "A massa de água deslocada é $m=\\rho V=10^3\\cdot2{,}0\\cdot10^{-3}=2{,}0\\ \\text{kg}$, e o empuxo é $E=mg=20\\ \\text{N}$.",
    "Desprezando a massa da semiesfera, a massa do cachorro é $2{,}0\\ \\text{kg}$: **alternativa B**",
  ],
  // UNESP 2016 · Q79
  "800025339": [
    "O cristalino é uma lente convergente: quanto mais curva (menor raio de curvatura), mais ela desvia os raios e mais perto fica o foco.",
    "Intumescido, o cristalino fica mais espesso e curvo, sua vergência aumenta e a distância focal diminui: ele se torna mais convergente.",
    "Com foco mais curto, a imagem de objetos distantes se forma antes da retina, que é exatamente a miopia descrita.",
    "Portanto, distância focal reduzida e lente mais convergente: **alternativa E**",
  ],
  // UNESP 2016 · Q79
  "800032327": [
    "Do ponto $B$ ao $C$ o golfinho sobe $3+5=8\\ \\text{m}$ e ainda chega a $C$ com velocidade; a energia para isso vem da energia cinética em $B$, descontada a perda de $20\\%$ para a água.",
    "Em $C$, $E_{cC}=\\dfrac{1}{2}\\cdot100\\cdot(4\\sqrt{10})^2=50\\cdot160=8000\\ \\text{J}$ e o ganho de energia potencial é $mg\\Delta h=100\\cdot10\\cdot8=8000\\ \\text{J}$.",
    "Logo, $0{,}80\\,E_{cB}=8000+8000=16000\\ \\text{J}$, donde $E_{cB}=20000\\ \\text{J}$ e $\\dfrac{1}{2}\\cdot100\\,v_B^2=20000$, ou seja, $v_B=20\\ \\text{m/s}$.",
    "A quantidade de movimento em $B$ é $Q=mv_B=100\\cdot20=2000\\ \\text{kg}\\cdot\\text{m/s}$: **alternativa B**",
  ],
  // UNESP 2016 · Q80
  "800025340": [
    "Embora o tubo seja aberto nas duas extremidades, a água fecha a parte de baixo da coluna de ar: na prática é um tubo fechado, com nó na superfície da água e ventre na boca.",
    "Na primeira ressonância cabe um quarto de onda na coluna: $L=\\dfrac{\\lambda}{4}$, com $L=10\\ \\text{cm}=0{,}10\\ \\text{m}$, logo $\\lambda=0{,}40\\ \\text{m}$.",
    "Com $v=\\lambda f$, temos $340=0{,}40\\,f$ e $f=\\dfrac{340}{0{,}40}=850\\ \\text{Hz}$.",
    "Portanto, a frequência do diapasão é $850\\ \\text{Hz}$: **alternativa B**",
  ],
  // UNESP 2016 · Q80
  "800033596": [
    "Ao subir, o ar encontra pressão menor e se expande tão rápido que quase não troca calor com o ambiente: é uma expansão adiabática, e expandir assim esfria o gás.",
    "Além disso, quem aquece o ar é principalmente a superfície da Terra, que absorve a radiação solar e a reemite; nas encostas inclinadas a absorção é menor.",
    "Com menos energia absorvida pela superfície da montanha, há pouca irradiação para aquecer o ar próximo ao topo.",
    "Expansão adiabática na subida mais pouca irradiação da superfície: **alternativa B**",
  ],
  // UNESP 2016 · Q81
  "800025341": [
    "Pela figura, dois resistores de $80\\ \\Omega$ estão em paralelo e esse conjunto está em série com o terceiro, também de $80\\ \\Omega$; quem sofre mais é o resistor em série, por onde passa toda a corrente.",
    "O paralelo vale $\\dfrac{80}{2}=40\\ \\Omega$ e a resistência total é $R=40+80=120\\ \\Omega$.",
    "No resistor em série, o limite de $20\\ \\text{W}$ dá $P=Ri^2$, ou seja, $20=80i^2$, $i^2=0{,}25$ e $i=0{,}5\\ \\text{A}$; nos do paralelo passa $0{,}25\\ \\text{A}$ em cada um, dissipando só $5\\ \\text{W}$.",
    "A tensão máxima é $U=Ri=120\\cdot0{,}5=60\\ \\text{V}$: **alternativa E**",
  ],
  // UNESP 2016 · Q81
  "800033752": [
    "Compare os tamanhos: a imagem $A$ é menor que o rosto, a $B$ tem o mesmo tamanho e a $C$ é maior, todas direitas.",
    "Imagem menor e direita é típica do espelho convexo; imagem igual e direita, do espelho plano, sempre virtual.",
    "Imagem maior e direita só o espelho côncavo forma, quando o rosto está entre o foco e o vértice; nesse caso a imagem é virtual, atrás do espelho.",
    "Assim, o espelho $C$ é o côncavo e sua imagem é virtual: **alternativa C**",
  ],
  // UNESP 2016 · Q82
  "800034199": [
    "O ponto $P$ da corda só sobe e desce: ir de um vale a uma crista é percorrer verticalmente a altura total da onda, $0{,}8\\ \\text{m}$, em meio período.",
    "Pela figura, $3\\ \\text{m}$ correspondem a $1{,}5$ comprimento de onda (crista até o segundo vale), logo $\\lambda=\\dfrac{3}{1{,}5}=2\\ \\text{m}$.",
    "Com $v=\\lambda f$, $10=2f$ e $f=5\\ \\text{Hz}$; o período é $T=0{,}2\\ \\text{s}$ e o tempo de vale a crista é $T/2=0{,}1\\ \\text{s}$.",
    "A velocidade escalar média de $P$ é $\\dfrac{0{,}8}{0{,}1}=8\\ \\text{m/s}$: **alternativa B**",
  ],
  // UNESP 2016 · Q83
  "800033297": [
    "Para a mesma potência $P=Vi$, dobrar a tensão reduz a corrente à metade, e a perda por efeito Joule, $\\Delta E=Ri^2\\Delta t$, cai com o quadrado da corrente — por isso $220\\ \\text{V}$ é mais econômico que $110\\ \\text{V}$.",
    "As perdas são proporcionais a $i^2$, não inversamente proporcionais a $i$; e a energia $E=P\\Delta t$ cresce com a potência, não diminui.",
    "$\\text{kV}\\cdot\\text{A}$ é unidade de potência, não de energia: falta multiplicar pelo tempo para virar joule.",
    "Como $R=\\rho\\dfrac{L}{A}$, maior área de secção significa menor resistência e, com tensão constante, $i=\\dfrac{V}{R}$ maior: **alternativa E**",
  ],
  // UNESP 2015 · Q0
  "800025057": [
    "Pela figura, o copo $A$ é o de dentro (encaixado por cima) e o $B$ é o de fora; para soltar, queremos o de dentro menor e o de fora maior.",
    "Água gelada no copo $A$ faz o vidro interno contrair, diminuindo seu diâmetro.",
    "Mergulhar o copo $B$ em água quente faz o vidro externo dilatar, aumentando o espaço para o copo interno sair.",
    "Contração do interno mais dilatação do externo é o único procedimento que separa os copos: **alternativa E**",
  ],
  // UNESP 2015 · Q75
  "800025053": [
    "Ao ser abandonada, cada bomba já tem a velocidade horizontal do avião e, sem forças horizontais, mantém essa velocidade enquanto a gravidade a acelera para baixo.",
    "No referencial da Terra, movimento horizontal uniforme combinado com queda vertical acelerada desenha uma parábola.",
    "Como as bombas são soltas em instantes e posições diferentes, cada uma descreve sua própria parábola, deslocada em relação às demais — e atingem pontos diferentes do solo.",
    "Portanto, trajetórias parabólicas diferentes no referencial da Terra: **alternativa A**",
  ],
  // UNESP 2015 · Q75
  "800050638": [
    "Em engrenagens acopladas sem escorregamento, a velocidade tangencial na borda é a mesma: $\\omega_1 r_1=\\omega_2 r_2$, ou seja, quem tem raio maior gira mais devagar.",
    "Na posição $1$, $B$ aciona $C$: $\\omega_1=\\omega_{motor}\\dfrac{r_B}{r_C}$; na posição $2$, $A$ aciona $D$: $\\omega_2=\\omega_{motor}\\dfrac{r_A}{r_D}$.",
    "Dividindo, $\\dfrac{\\omega_1}{\\omega_2}=\\dfrac{r_B}{r_A}\\cdot\\dfrac{r_D}{r_C}=2\\cdot1=2{,}0$, pois $r_B=2r_A$ e $r_C=r_D$.",
    "Logo, $\\omega_1/\\omega_2=2{,}0$: **alternativa D**",
  ],
  // UNESP 2015 · Q76
  "800025054": [
    "O primeiro terço do percurso é $\\dfrac{90}{3}=30\\ \\text{km}$; a $45\\ \\text{km/h}$, João levou $\\Delta t=\\dfrac{30}{45}=\\dfrac{2}{3}\\ \\text{h}=40\\ \\text{min}$, chegando às $14\\text{h}40$.",
    "O novo horário é $15\\text{h}30$, meia hora antes das $16\\ \\text{h}$; restam $50\\ \\text{min}=\\dfrac{5}{6}\\ \\text{h}$ para percorrer $90-30=60\\ \\text{km}$.",
    "A velocidade média mínima no restante é $v=\\dfrac{60}{5/6}=72\\ \\text{km/h}$.",
    "Portanto, ele precisa de pelo menos $72\\ \\text{km/h}$: **alternativa D**",
  ],
  // UNESP 2015 · Q76
  "800036532": [
    "**Ideia:** a água que sai de R deixa de pesar na mola e passa a pesar na balança; comparando as duas variações, achamos quanto a força elástica mudou para um encurtamento conhecido.",
    "Do gráfico 2, a balança vai de $0{,}20\\ \\text{kg}$ a $1{,}16\\ \\text{kg}$: escoaram $\\Delta m=1{,}16-0{,}20=0{,}96\\ \\text{kg}$, cujo peso é $\\Delta P=\\Delta m\\,g=0{,}96\\cdot10=9{,}6\\ \\text{N}$.",
    "Do gráfico 1, no mesmo intervalo o comprimento da mola vai de $0{,}20\\ \\text{m}$ a $0{,}12\\ \\text{m}$, ou seja, a deformação diminui $\\Delta x=0{,}20-0{,}12=0{,}08\\ \\text{m}$.",
    "Como o escoamento é lento, há equilíbrio a cada instante e a variação da força elástica iguala a do peso: $k\\,\\Delta x=\\Delta P$, isto é, $k\\cdot0{,}08=9{,}6$.",
    "Logo $k=9{,}6/0{,}08=120\\ \\text{N/m}$ — **alternativa A**.",
  ],
  // UNESP 2015 · Q77
  "800004799": [
    "**Ideia:** na explosão, as forças internas não mudam a quantidade de movimento total; separando horizontal e vertical, recuperamos a velocidade da bomba antes de explodir.",
    "Na horizontal, só C se move: $p_x=0{,}100\\cdot400=40\\ \\text{kg}\\cdot\\text{m/s}$. Como a massa total é $0{,}400\\ \\text{kg}$, $v_x=40/0{,}400=100\\ \\text{m/s}$.",
    "Na vertical, B sobe com $p_{By}=0{,}100\\cdot200=20\\ \\text{kg}\\cdot\\text{m/s}$ e A desce com $p_{Ay}=0{,}200\\cdot100=20\\ \\text{kg}\\cdot\\text{m/s}$; os dois se cancelam e $p_y=0$.",
    "Portanto, antes da explosão a bomba só tinha velocidade horizontal, de $100\\ \\text{m/s}$; velocidade vertical nula é a marca do ponto mais alto da parábola.",
    "Logo, $100\\ \\text{m/s}$ exatamente na altura máxima — **alternativa B**.",
  ],
  // UNESP 2015 · Q77
  "800015845": [
    "**Ideia:** o impulso da força resultante é a área do gráfico $F\\times t$ e também é a variação da quantidade de movimento da bola; igualando os dois, sai $F_{\\text{máx}}$.",
    "Tomando como positivo o sentido da saída, a velocidade vai de $-8\\ \\text{m/s}$ a $+0{,}6\\ \\text{m/s}$: $\\Delta v=0{,}6-(-8)=8{,}6\\ \\text{m/s}$ e $\\Delta p=m\\,\\Delta v=0{,}4\\cdot8{,}6=3{,}44\\ \\text{kg}\\cdot\\text{m/s}$.",
    "O gráfico de $F_R$ em função do tempo é um triângulo de base $0{,}2\\ \\text{s}$ e altura $F_{\\text{máx}}$, logo o impulso vale $I=\\dfrac{0{,}2\\cdot F_{\\text{máx}}}{2}=0{,}1\\,F_{\\text{máx}}$.",
    "Pelo teorema do impulso, $I=\\Delta p$: $0{,}1\\,F_{\\text{máx}}=3{,}44$, donde $F_{\\text{máx}}=34{,}4\\ \\text{N}$.",
    "Logo, $F_{\\text{máx}}=34{,}4\\ \\text{N}$ — **alternativa B**.",
  ],
  // UNESP 2015 · Q78
  "800025056": [
    "**Ideia:** a pressão no fundo depende só da altura da coluna de água, não do volume total; num cilindro, ocupar 20% do volume é ocupar 20% da altura.",
    "A altura da água é $h=0{,}20\\cdot4=0{,}8\\ \\text{m}$.",
    "Pela lei de Stevin, a pressão devida apenas à água é $p=\\rho g h=1000\\cdot10\\cdot0{,}8$.",
    "Calculando: $p=8000\\ \\text{Pa}$ — **alternativa E**.",
  ],
  // UNESP 2015 · Q78
  "800050639": [
    "**Ideia:** a pessoa sustenta o peso menos o empuxo; ao tirar 3/4 da pedra da água, perde-se 3/4 do empuxo total, e é isso que a força precisa compensar a mais.",
    "O volume da pedra é $V=\\dfrac{m}{\\rho_{\\text{pedra}}}=\\dfrac{12}{2\\times10^3}=6\\times10^{-3}\\ \\text{m}^3$ e seu peso é $P=12\\cdot10=120\\ \\text{N}$.",
    "Totalmente imersa, o empuxo é $E_1=\\rho_{\\text{água}}Vg=10^3\\cdot6\\times10^{-3}\\cdot10=60\\ \\text{N}$, logo $F_1=P-E_1=120-60=60\\ \\text{N}$.",
    "Com só um quarto imerso, $E_2=E_1/4=15\\ \\text{N}$ e $F_2=P-E_2=120-15=105\\ \\text{N}$.",
    "Portanto $F_2-F_1=105-60=45\\ \\text{N}$ — **alternativa C**.",
  ],
  // UNESP 2015 · Q79
  "800050640": [
    "**Ideia:** a tabela diz quanta energia há numa porção; escalamos para 150 g, aproveitamos 60% e vemos quanta água essa energia aquece de $72\\ ^\\circ\\text{C}$.",
    "Pela tabela, $15\\ \\text{g}$ fornecem $90\\ \\text{kcal}$; então $150\\ \\text{g}$ liberam $10\\cdot90=900\\ \\text{kcal}$ na queima.",
    "Aproveitam-se $60\\%$ disso: $Q=0{,}60\\cdot900=540\\ \\text{kcal}=540\\,000\\ \\text{cal}$.",
    "A água varia $\\Delta\\theta=87-15=72\\ ^\\circ\\text{C}$, e $Q=m c\\,\\Delta\\theta$ dá $540\\,000=m\\cdot1\\cdot72$, ou seja, $m=7500\\ \\text{g}$.",
    "Logo, $m=7500\\ \\text{g}$ — **alternativa D**.",
  ],
  // UNESP 2015 · Q80
  "800025058": [
    "**Ideia:** o raio vermelho passa pelo centro, logo incide na normal e não desvia; ele serve de referência para medir o ângulo de saída do raio azul em P.",
    "Em P, a normal é a reta $CP$ (a do raio vermelho), e o raio azul emerge fazendo $60^\\circ$ com ela. Por Snell na saída, $\\sqrt{3}\\,\\text{sen}\\,r=1\\cdot\\text{sen}\\,60^\\circ=\\dfrac{\\sqrt{3}}{2}$, donde $\\text{sen}\\,r=\\dfrac12$ e $r=30^\\circ$ dentro do vidro.",
    "No triângulo $ACP$, $CA=CP$ (raios da esfera), então os ângulos da base são iguais: o ângulo em A também vale $30^\\circ$.",
    "Somando os ângulos do triângulo: $\\alpha=180^\\circ-30^\\circ-30^\\circ=120^\\circ$.",
    "Logo, $\\alpha=120^\\circ$ — **alternativa C**.",
  ],
  // UNESP 2015 · Q80
  "800037099": [
    "**Ideia:** objeto mais perto forma imagem mais longe da lente; para a imagem continuar sobre o CCD, é a lente que precisa ir ao encontro dela, afastando-se do sensor.",
    "Pela equação dos pontos conjugados, $\\dfrac1f=\\dfrac1p+\\dfrac1{p'}$, com $f$ constante: se $p$ diminui (objeto se aproxima), $\\dfrac1p$ aumenta e $\\dfrac1{p'}$ diminui, ou seja, $p'$ aumenta.",
    "Na figura, a imagem está à direita da lente, sobre o CCD; $p'$ maior significa imagem tendendo a se formar mais à direita, atrás do CCD.",
    "Para trazê-la de volta ao CCD mantendo a distância lente–imagem igual ao novo $p'$, move-se a objetiva para a esquerda, afastando-a do CCD.",
    "Logo, a imagem tende para a direita e o foco se recupera movendo a objetiva para a esquerda — **alternativa D**.",
  ],
  // UNESP 2015 · Q81
  "800025059": [
    "**Ideia:** esferas idênticas em contato dividem a carga total igualmente; depois é só ver o sinal das cargas de A e C e aplicar a lei de Coulomb.",
    "A carga total é $5Q+3Q-2Q=6Q$; repartida entre as três esferas idênticas, cada uma fica com $6Q/3=2Q$.",
    "Assim, A e C ficam ambas com $+2Q$: cargas de mesmo sinal se repelem, e suspensas elas se afastam até o equilíbrio, com os fios inclinados para fora.",
    "A intensidade da força é $F=k\\dfrac{|2Q\\cdot2Q|}{d^2}=\\dfrac{4kQ^2}{d^2}$, de repulsão.",
    "Logo, configuração de repulsão com $F=4kQ^2/d^2$ — **alternativa B**.",
  ],
  // UNESP 2015 · Q81
  "800050641": [
    "**Ideia:** a onda muda de velocidade ao mudar de meio (profundidade) e, por isso, muda de direção — essa é a assinatura da refração.",
    "Na parte rasa a velocidade diminui e a crista 'atrasa', enquanto na parte profunda ela avança mais rápido; o resultado é a crista girar até ficar paralela à praia.",
    "Não há retorno da onda (reflexão), nem contorno de obstáculo (difração), nem superposição (interferência) ou seleção de direção de vibração (polarização).",
    "Logo, o fenômeno é a refração — **alternativa C**.",
  ],
  // UNESP 2015 · Q82
  "800025060": [
    "**Ideia:** eletrócitos em série somam as tensões, como pilhas em série; com a tensão total e a resistência do corpo, a lei de Ohm dá a corrente, e a tabela diz o dano.",
    "A tensão total é $U=8000\\cdot0{,}14=1120\\ \\text{V}$.",
    "Pela primeira lei de Ohm, $i=\\dfrac{U}{R}=\\dfrac{1120}{6000}\\approx0{,}187\\ \\text{A}=187\\ \\text{mA}$.",
    "Pela tabela, correntes de $100\\ \\text{mA}$ até $3\\ \\text{A}$ causam fibrilação ventricular; $187\\ \\text{mA}$ está nessa faixa.",
    "Logo, a pessoa sofreria fibrilação ventricular — **alternativa D**.",
  ],
  // UNESP 2015 · Q82
  "800050642": [
    "**Ideia:** a membrana funciona como um capacitor de placas paralelas: o campo entre as faces é a tensão dividida pela espessura, e a força sobre o íon é carga vezes campo.",
    "Num campo uniforme, $E=\\dfrac{V}{d}$, onde $V$ é a diferença de potencial entre os meios intra e extracelular e $d$ é a espessura da membrana.",
    "O íon $\\text{K}^+$ tem carga $+e$, logo o módulo da força elétrica é $F=eE$.",
    "Substituindo: $F=e\\cdot\\dfrac{V}{d}$ — **alternativa E**.",
  ],
  // UNESP 2014 · Q75
  "800024456": [
    "**Ideia:** o calor liberado na queima é o que o calorímetro absorveu para subir de temperatura; dividindo pela massa de carvão, obtemos o calor por grama.",
    "A variação de temperatura foi $\\Delta\\theta=31{,}3-20{,}0=11{,}3\\ ^\\circ\\text{C}$.",
    "O calor absorvido pelo calorímetro é $Q=C\\,\\Delta\\theta=21{,}4\\cdot11{,}3=241{,}82\\ \\text{kcal}$, que é o calor liberado pelos $4{,}00\\ \\text{g}$ de carvão.",
    "Por grama: $\\dfrac{241{,}82}{4{,}00}\\approx60{,}5\\ \\text{kcal/g}$.",
    "Logo, cerca de $60{,}5\\ \\text{kcal/g}$ — **alternativa E**.",
  ],
  // UNESP 2014 · Q76
  "800024457": [
    "**Ideia:** quem tem calor específico baixo muda de temperatura com pouco calor ganho ou perdido; é o caso da areia, ao contrário da água, que 'segura' a temperatura.",
    "Durante o dia a areia, de baixo calor específico, esquenta rapidamente; à noite perde calor e esfria também rapidamente, gerando a grande amplitude térmica do gráfico.",
    "A baixa umidade do ar agrava o quadro, pois sem vapor d'água e nuvens há pouca retenção do calor irradiado pela areia durante a noite.",
    "Logo, a explicação é o baixo calor específico da areia combinado à baixa umidade — **alternativa B**.",
  ],
  // UNESP 2014 · Q77
  "800024458": [
    "**Ideia:** no gráfico $v\\times t$, cada curva termina quando o corredor cruza a chegada; a distância que falta a B é o que ele ainda percorre depois que A termina.",
    "Pelo gráfico, a curva de A termina em $t=10\\ \\text{s}$ e a de B em $t=12\\ \\text{s}$: B leva $2\\ \\text{s}$ a mais para completar os $100\\ \\text{m}$.",
    "Nesse trecho final B já está em velocidade constante de $10\\ \\text{m/s}$ (patamar da curva).",
    "A distância que B ainda percorre após a chegada de A é $\\Delta s=v\\,\\Delta t=10\\cdot2=20\\ \\text{m}$.",
    "Logo, faltavam $20\\ \\text{m}$ para B — **alternativa D**.",
  ],
  // UNESP 2014 · Q77
  "800051578": [
    "**Ideia:** basta isolar $R$ na fórmula e trocar cada grandeza por sua unidade no SI, simplificando como uma fração comum.",
    "De $\\Phi=\\dfrac{P_1-P_2}{R}$, vem $R=\\dfrac{P_1-P_2}{\\Phi}$.",
    "O fluxo é volume por tempo: $[\\Phi]=\\text{m}^3/\\text{s}$. A pressão é força por área: $[P]=\\dfrac{\\text{kg}\\cdot\\text{m/s}^2}{\\text{m}^2}=\\dfrac{\\text{kg}}{\\text{m}\\cdot\\text{s}^2}$.",
    "Dividindo: $[R]=\\dfrac{\\text{kg}/(\\text{m}\\cdot\\text{s}^2)}{\\text{m}^3/\\text{s}}=\\dfrac{\\text{kg}}{\\text{m}^4\\cdot\\text{s}}$.",
    "Logo, a unidade de $R$ no SI é $\\text{kg}/(\\text{m}^4\\cdot\\text{s})$ — **alternativa D**.",
  ],
  // UNESP 2014 · Q78
  "800024459": [
    "**Ideia:** juntas, as duas forças vencem o atrito e ainda sobra resultante para acelerar o móvel; escrevemos isso com a segunda lei de Newton.",
    "Chamando de $F$ a força de Dona Dolores, Dona Elvira aplica $2F$; a resultante é $2F+F-240=3F-240$.",
    "Pela segunda lei, $3F-240=m a=120\\cdot0{,}2=24\\ \\text{N}$, donde $3F=264$ e $F=88\\ \\text{N}$.",
    "A força de Dona Elvira é o dobro: $2F=2\\cdot88=176\\ \\text{N}$.",
    "Logo, Dona Elvira aplicou $176\\ \\text{N}$ — **alternativa D**.",
  ],
  // UNESP 2014 · Q78
  "800051593": [
    "**Ideia:** a distância 'perdida' nas obras é a área entre a reta dos $25\\ \\text{m/s}$ e a curva do gráfico $v\\times t$ — onde a velocidade ficou abaixo do normal, faltou distância.",
    "De $10$ a $20\\ \\text{s}$, a velocidade cai de $25$ para $15\\ \\text{m/s}$: o déficit forma um triângulo de base $10\\ \\text{s}$ e altura $10\\ \\text{m/s}$, área $\\dfrac{10\\cdot10}{2}=50\\ \\text{m}$.",
    "De $20$ a $40\\ \\text{s}$, ele anda a $15\\ \\text{m/s}$, $10\\ \\text{m/s}$ abaixo do normal por $20\\ \\text{s}$: déficit de $10\\cdot20=200\\ \\text{m}$.",
    "De $40$ a $60\\ \\text{s}$, a velocidade volta de $15$ a $25\\ \\text{m/s}$: outro triângulo de déficit, $\\dfrac{10\\cdot20}{2}=100\\ \\text{m}$. Somando, $50+200+100=350\\ \\text{m}$.",
    "Logo, sem as obras ele teria percorrido $350\\ \\text{m}$ a mais — **alternativa E**.",
  ],
  // UNESP 2014 · Q79
  "800024460": [
    "**Ideia:** pela terceira lei de Kepler, satélites do mesmo planeta obedecem a $T^2$ proporcional a $r^3$; Tétis está 4 vezes mais perto, então seu período é bem menor.",
    "Comparando os dois satélites: $\\left(\\dfrac{T_{\\text{Titã}}}{T_{\\text{Tétis}}}\\right)^2=\\left(\\dfrac{1\\,200\\,000}{300\\,000}\\right)^3=4^3=64$.",
    "Extraindo a raiz: $\\dfrac{T_{\\text{Titã}}}{T_{\\text{Tétis}}}=8$, ou seja, $T_{\\text{Tétis}}=\\dfrac{16}{8}=2$ dias terrestres.",
    "Logo, o período de Tétis é de aproximadamente $2$ dias — **alternativa B**.",
  ],
  // UNESP 2014 · Q79
  "800036533": [
    "**Ideia:** enquanto o peso vence a força elástica, a pessoa continua acelerando para baixo, mesmo com a corda já esticando; a velocidade só para de crescer quando as duas forças se igualam.",
    "Em A a corda está no comprimento natural e a força elástica é nula: só atua o peso, e a pessoa segue ganhando velocidade além de A.",
    "Entre A e B a força elástica cresce com o alongamento; no ponto em que $F_{\\text{el}}=P$, a resultante se anula e a velocidade é máxima — esse ponto fica entre A e B.",
    "Depois disso a força elástica supera o peso, o movimento passa a ser retardado até parar instantaneamente em B, onde a aceleração é máxima para cima, e não nula.",
    "Logo, a velocidade máxima ocorre numa posição entre A e B — **alternativa E**.",
  ],
  // UNESP 2014 · Q80
  "800004197": [
    "As duas giram juntas, com a mesma velocidade angular $\\omega$, mas a de fora descreve um círculo de raio $2R$ e a de dentro, de raio $R$ (figura); quem faz o papel de resultante centrípeta são as trações das fitas.",
    "Para a garota de fora, só a fita $F_1$ puxa para o centro: $F_1=m\\omega^2(2R)=120\\ \\text{N}$, logo $m\\omega^2R=60\\ \\text{N}$.",
    "Para a de dentro, $F_2$ puxa para o centro e $F_1$ puxa para fora, e a diferença é a centrípeta dela: $F_2-F_1=m\\omega^2R=60\\ \\text{N}$.",
    "Portanto $F_2=120+60=180\\ \\text{N}$: **alternativa E**.",
  ],
  // UNESP 2014 · Q80
  "800015727": [
    "Numa lupa, o objeto fica entre o foco e a lente e a imagem é virtual, direita e ampliada, do mesmo lado do objeto; o aumento linear vale $A=-p'/p$.",
    "Com $p=3\\ \\text{cm}$ e $A=+2{,}5$ (direita), vem $2{,}5=-p'/3$, ou seja, $p'=-7{,}5\\ \\text{cm}$; o sinal negativo confirma imagem virtual.",
    "Pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}=\\dfrac{1}{3}-\\dfrac{1}{7{,}5}=\\dfrac{1{,}5}{7{,}5}=0{,}20\\ \\text{cm}^{-1}$.",
    "Logo $f=5\\ \\text{cm}$: **alternativa A**.",
  ],
  // UNESP 2014 · Q81
  "800015664": [
    "O truque é trocar o motociclista pela imagem dele: ela fica $5\\ \\text{m}$ atrás do espelho e se move com a mesma velocidade $V=0{,}8\\ \\text{m/s}$; o olho $O$ está $2\\ \\text{m}$ à frente do espelho, ou seja, $7\\ \\text{m}$ do plano da imagem.",
    "O campo visual limitado pelo espelho de $1{,}2\\ \\text{m}$ alarga por semelhança de triângulos: no plano da imagem, a largura visível é $1{,}2\\times\\dfrac{7}{2}=4{,}2\\ \\text{m}$.",
    "Para a moto inteira (comprimento $1{,}8\\ \\text{m}$) caber nesse campo, ela pode percorrer $4{,}2-1{,}8=2{,}4\\ \\text{m}$.",
    "O tempo é $\\Delta t=\\dfrac{2{,}4}{0{,}8}=3\\ \\text{s}$: **alternativa B**.",
  ],
  // UNESP 2014 · Q81
  "800024462": [
    "Primeiro, a resistência de cada lâmpada acesa no regime nominal: $R_L=\\dfrac{U^2}{P}=\\dfrac{100^2}{100}=100\\ \\Omega$; os resistores em série servem para 'segurar' o excesso dos $200\\ \\text{V}$ da fonte.",
    "$L_1$ deve brilhar com $100\\ \\text{W}$, ou seja, sob $100\\ \\text{V}$ e com $i_1=\\dfrac{100}{100}=1\\ \\text{A}$; sobram $200-100=100\\ \\text{V}$ para $R_1$, donde $R_1=\\dfrac{100}{1}=100\\ \\Omega$.",
    "$L_2$ deve dissipar $64\\ \\text{W}$: sua tensão é $U_2=\\sqrt{PR_L}=\\sqrt{64\\times100}=80\\ \\text{V}$ e a corrente, $i_2=\\dfrac{80}{100}=0{,}8\\ \\text{A}$; sobram $200-80=120\\ \\text{V}$ para $R_2$.",
    "Assim, $R_2=\\dfrac{120}{0{,}8}=150\\ \\Omega$, e o par é $100\\ \\Omega$ e $150\\ \\Omega$: **alternativa C**.",
  ],
  // UNESP 2014 · Q82
  "800051607": [
    "Na onda estacionária, cada ponto da corda oscila no lugar, como um oscilador de período $T$: pela figura 3, em $t=0$ a corda está na deformação máxima e em $t=T/4$ ela passa achatada pela posição de equilíbrio.",
    "Seguindo esse ritmo de quarto em quarto de período: em $t=T/2$ a deformação máxima reaparece invertida e em $t=3T/4$ a corda volta a passar pela posição de equilíbrio.",
    "Isso confere somando as ondas I e II deslocadas até $3T/4$: as deformações de uma cancelam as da outra em todos os pontos do trecho.",
    "Portanto, em $t=3T/4$ a corda aparece reta e horizontal, sem deformação: **alternativa D**.",
  ],
  // UNESP 2014 · Q83
  "800024464": [
    "Pressão hidrostática no fundo só depende da altura da coluna de água, $P=\\rho g h$; o que muda ao virar o reservatório é a área da base, e com ela a altura que o mesmo volume ocupa.",
    "Na figura 1, a base é $2\\ \\text{m}\\times3\\ \\text{m}$ e a água sobe $2\\ \\text{m}$: o volume é $V=2\\times3\\times2=12\\ \\text{m}^3$ e $P_1=\\rho g\\cdot2$.",
    "Na figura 2, o reservatório apoia-se sobre a face $3\\ \\text{m}\\times4\\ \\text{m}$, de área $12\\ \\text{m}^2$; os mesmos $12\\ \\text{m}^3$ sobem só $h_2=\\dfrac{12}{12}=1\\ \\text{m}$.",
    "Logo $P_2=\\rho g\\cdot1=\\dfrac{P_1}{2}$: **alternativa C**.",
  ],
  // UNESP 2014 · Q83
  "800034148": [
    "Para disparar, a lâmina bimetálica $L$ precisa encurvar-se para a direita, empurrando o atuador $A$; na figura, $X$ é a lâmina da esquerda e $Y$, a da direita.",
    "Num bimetal, a lâmina encurva para o lado do metal que dilata menos, porque o outro lado fica mais comprido; encurvar para a direita exige $\\alpha_X>\\alpha_Y$.",
    "No eletroímã, a corrente entra pelo fio superior, desce pela frente das espiras e sobe por trás; pela regra da mão direita, enrolando os dedos nesse sentido, o polegar aponta para a direita.",
    "Portanto, $\\alpha_X>\\alpha_Y$ e o campo no eixo do eletroímã aponta para a direita: **alternativa C**.",
  ],
  // UNESP 2013 · Q75
  "800024073": [
    "Na horizontal, a única força sobre o copo é o atrito da bandeja — é ele que acelera o copo junto com o garçom, sem escorregar.",
    "Do repouso, com aceleração constante, $\\Delta s=\\dfrac{at^2}{2}$: $1{,}6=\\dfrac{a(0{,}8)^2}{2}=0{,}32\\,a$, donde $a=5\\ \\text{m/s}^2$.",
    "Pela segunda lei de Newton, $F_{at}=ma=0{,}4\\times5=2\\ \\text{N}$.",
    "O módulo da força de atrito é $2\\ \\text{N}$: **alternativa A**.",
  ],
  // UNESP 2013 · Q76
  "800024074": [
    "Com a mesma velocidade escalar $V$ para todos, a resultante centrípeta $F_{cp}=\\dfrac{mV^2}{R}$ é decidida pela razão massa/raio de cada um; pelas tabelas, kart: $M$ e $2R$; fórmula 1: $3M$ e $R$; stock-car: $6M$ e $3R$.",
    "Kart: $F_K=\\dfrac{MV^2}{2R}=0{,}5\\,\\dfrac{MV^2}{R}$; stock-car: $F_S=\\dfrac{6MV^2}{3R}=2\\,\\dfrac{MV^2}{R}$.",
    "Fórmula 1: $F_F=\\dfrac{3MV^2}{R}=3\\,\\dfrac{MV^2}{R}$, a maior de todas, pois junta massa grande com o menor raio.",
    "Comparando $0{,}5<2<3$, vem $F_K<F_S<F_F$: **alternativa B**.",
  ],
  // UNESP 2013 · Q76
  "800031378": [
    "Em queda livre a partir do repouso, as distâncias crescem com o quadrado do tempo; chamando de $\\tau$ o intervalo igual entre posições consecutivas, a posição no instante $t_n=n\\tau$ é $y_n=\\dfrac{g(n\\tau)^2}{2}$.",
    "Entre $t_2$ e $t_3$, a bola percorre $y_3-y_2=\\dfrac{10\\tau^2}{2}(9-4)=25\\tau^2=6{,}25\\ \\text{m}$, donde $\\tau^2=0{,}25$ e $\\tau=0{,}5\\ \\text{s}$.",
    "A altura total é a posição em $t_4=4\\tau=2\\ \\text{s}$: $h=\\dfrac{10\\times2^2}{2}=20\\ \\text{m}$.",
    "Logo $h=20\\ \\text{m}$: **alternativa E**.",
  ],
  // UNESP 2013 · Q77
  "800015853": [
    "Colisão perfeitamente elástica entre bolas idênticas: a energia cinética total se conserva, apenas se reparte entre as duas bolas.",
    "Antes, só $A$ se move: $E_A=\\dfrac{m(2)^2}{2}=2m$ (em joules, com $m$ em kg). Depois, $A$ fica com $E'_A=\\dfrac{m(1)^2}{2}=0{,}5m$.",
    "O que falta foi para a bola $B$: $E'_B=E_A-E'_A=2m-0{,}5m=1{,}5m$.",
    "A razão pedida é $\\dfrac{E'_B}{E_A}=\\dfrac{1{,}5m}{2m}=\\dfrac{3}{4}$: **alternativa E**.",
  ],
  // UNESP 2013 · Q77
  "800033468": [
    "Vênus gira em torno do Sol numa órbita de raio médio menor que a da Terra; pela terceira lei de Kepler, $T^2\\propto r^3$, órbita menor significa volta mais rápida.",
    "Logo o período de translação de Vênus é menor que o da Terra — e, em consequência, sua frequência e sua velocidade angular médias são maiores, não menores.",
    "Também a velocidade escalar média é maior, pois $v=\\sqrt{GM/r}$ cresce quando $r$ diminui.",
    "Portanto, Vênus tem menor período de rotação em torno do Sol: **alternativa B**.",
  ],
  // UNESP 2013 · Q78
  "800015788": [
    "Pense em energia: em $A$, a $5\\ \\text{m}$ da água e do repouso, a energia mecânica é só potencial, $E_A=mg\\cdot5=50\\times10\\times5=2500\\ \\text{J}$.",
    "No trajeto $A\\to B$, o atrito da roldana dissipa $36\\%$ dessa energia, restando $64\\%$: $E_B=0{,}64\\times2500=1600\\ \\text{J}$.",
    "De $B$ até $C$ não há atrito (só a gravidade), então a energia mecânica se conserva e em $C$ ela é toda cinética: $\\dfrac{mv_C^2}{2}=1600$, ou seja, $v_C^2=\\dfrac{2\\times1600}{50}=64$.",
    "Logo $v_C=8\\ \\text{m/s}$: **alternativa A**.",
  ],
  // UNESP 2013 · Q78
  "800024076": [
    "Com o registro fechado, a água está parada e vale a hidrostática: cada ponto do topo do sifão está abaixo da pressão atmosférica por causa da coluna de água que 'pendura' dele até a superfície do respectivo recipiente.",
    "No lado $A$, a superfície do recipiente alto está $0{,}4\\ \\text{m}$ abaixo do topo: $P_A=P_{atm}-\\rho g(0{,}4)$.",
    "No lado $B$, a superfície do recipiente baixo está $1{,}2\\ \\text{m}$ abaixo do topo: $P_B=P_{atm}-\\rho g(1{,}2)$, uma pressão menor.",
    "A diferença é $P_A-P_B=\\rho g(1{,}2-0{,}4)=10^3\\times10\\times0{,}8=8000\\ \\text{Pa}$: **alternativa D**.",
  ],
  // UNESP 2013 · Q79
  "800024077": [
    "O texto diz que o ASPS funciona como uma 'tampa' de alta pressão que inibe o levantamento do ar; levantar ar quente é justamente o mecanismo da convecção, logo o ASPS dificulta a convecção.",
    "Sem nuvens e com pouca umidade, nada segura a radiação: de dia o Sol incide mais forte e de noite a Terra perde calor rapidamente por irradiação para o espaço.",
    "Ou seja, a escassez de nuvens favorece a irradiação de calor, explicando a grande amplitude térmica do deserto.",
    "As lacunas são 'dificulta a convecção' e 'favorece a irradiação de calor': **alternativa C**.",
  ],
  // UNESP 2013 · Q79
  "800050876": [
    "As curvas de nível dão a altura do relevo em relação ao fundo: quanto maior esse número, mais raso o ponto e menor a profundidade — e é a profundidade que manda na pressão, $\\Delta P=\\rho g\\,\\Delta h$.",
    "O peixe 2 parte da curva de $30\\ \\text{m}$ e chega ao ponto $P$, sobre a curva de $90\\ \\text{m}$: ele sobe $60\\ \\text{m}$ em direção à superfície.",
    "A variação de pressão é $\\Delta P=10^3\\times10\\times60=6\\times10^5\\ \\text{Pa}=6\\ \\text{atm}$, para menos.",
    "Portanto o peixe 2 sofreu uma redução de pressão de $6\\ \\text{atm}$: **alternativa D**.",
  ],
  // UNESP 2013 · Q80
  "800024078": [
    "Na foto da cuba, a distância marcada de $3{,}0\\ \\text{cm}$ abrange duas cristas consecutivas, ou seja, dois comprimentos de onda: $2\\lambda=3{,}0\\ \\text{cm}$ e $\\lambda=1{,}5\\ \\text{cm}$.",
    "Cada toque da haste gera uma crista, então a frequência dos toques é a frequência da onda, dada por $v=\\lambda f$.",
    "Assim, $f=\\dfrac{v}{\\lambda}=\\dfrac{13{,}5}{1{,}5}=9{,}0\\ \\text{Hz}$.",
    "A haste toca a água $9{,}0$ vezes por segundo: **alternativa D**.",
  ],
  // UNESP 2013 · Q80
  "800035655": [
    "A liofilização tem dois movimentos no diagrama de fases: primeiro esfriar o alimento abaixo de $0\\ ^\\circ\\text{C}$ até a água congelar, depois, sob pressão baixíssima, aquecer para o gelo sublimar.",
    "A etapa I é o resfriamento que atravessa a fronteira líquido–sólido, representado pela seta 2 do diagrama.",
    "A etapa II é a sublimação: a pressão fica abaixo do ponto triplo ($0{,}006\\ \\text{atm}$) e a água passa direto de sólido a vapor, representada pela seta 3.",
    "A ordem das etapas é 2 e 3: **alternativa C**.",
  ],
  // UNESP 2013 · Q81
  "800037351": [
    "Na figura, as linhas de campo apontam para cima (placa inferior positiva); como $q>0$, a força elétrica $qE$ aponta para cima, enquanto o peso $mg$ aponta para baixo — e a trajetória encurva para cima, mostrando que a elétrica vence.",
    "As duas forças são verticais e opostas, então a resultante é a diferença dos módulos: $F_R=qE-mg$.",
    "É essa resultante para cima que desvia a carga cada vez mais para o alto entre as placas.",
    "O módulo da força resultante é $qE-mg$: **alternativa C**.",
  ],
  // UNESP 2013 · Q81
  "800050868": [
    "A boia opaca tapa a haste por cima; a luz de um ponto da haste só escapa se sair pela água além da borda da boia, a $2{,}26\\ \\text{m}$ do eixo, sem sofrer reflexão total na superfície.",
    "O ângulo limite satisfaz $\\text{sen}\\,L=\\dfrac{n_{ar}}{n_{água}}=\\dfrac{1}{4/3}=0{,}75$, ou seja, $L=48{,}6^\\circ$, com $\\text{tg}\\,48{,}6^\\circ=1{,}13$.",
    "O ponto mais raso visível é aquele cujo raio até a borda faz exatamente o ângulo limite: $\\text{tg}\\,L=\\dfrac{2{,}26}{h}$, donde $h=\\dfrac{2{,}26}{1{,}13}=2{,}0\\ \\text{m}$; pontos acima disso refletem totalmente e não são vistos.",
    "Vê-se só o trecho de $2{,}0\\ \\text{m}$ a $2{,}5\\ \\text{m}$ de profundidade, isto é, $0{,}5\\ \\text{m}$ dos $2{,}5\\ \\text{m}$: $\\dfrac{0{,}5}{2{,}5}=20\\%$: **alternativa D**.",
  ],
  // UNESP 2013 · Q82
  "800050867": [
    "Na figura, a região I é alaranjada/amarelada e a região II, na base, é azulada. O texto diz que luz azulada tem menor comprimento de onda e mais energia que a alaranjada.",
    "Mais energia por fóton significa chama mais quente: $E=hf=\\dfrac{hc}{\\lambda}$, ou seja, $\\lambda$ menor $\\Rightarrow$ $f$ e $E$ maiores.",
    "Logo, em I (alaranjada) o comprimento de onda é maior, a frequência e a energia são menores e a chama é mais fria que em II; a velocidade da luz no ar é praticamente a mesma para as duas cores. **alternativa C**",
  ],
  // UNESP 2013 · Q83
  "800050866": [
    "A ideia é comparar a potência dissipada sob a mesma ddp $U$: quem dissipa mais potência entrega o mesmo calor em menos tempo, pois $Q=Pt$.",
    "Em série, $R_{eq}=2R$ e $P_s=\\dfrac{U^2}{2R}$. Em paralelo, $R_{eq}=\\dfrac{R}{2}$ e $P_p=\\dfrac{U^2}{R/2}=\\dfrac{2U^2}{R}$.",
    "A razão é $\\dfrac{P_p}{P_s}=4$: o paralelo dissipa 4 vezes mais rápido, então o tempo cai para um quarto: $t_p=\\dfrac{60\\ \\text{s}}{4}=15\\ \\text{s}$. **alternativa E**",
  ],
  // UNESP 2013 · Q85
  "800050862": [
    "Pela figura, os níveis iniciais são A $=8$ dm, B $=7$ dm, C $=6$ dm, D $=5$ dm, E $=4$ dm e F $=3$ dm. As válvulas entre A–B, B–C, C–D e D–E ficam no fundo, mas a válvula entre E e F está a $6$ dm de altura.",
    "Como os reservatórios são idênticos, o nível comum de A a E é a média dos níveis: $h=\\dfrac{8+7+6+5+4}{5}=\\dfrac{30}{5}=6{,}0$ dm.",
    "Esse nível apenas alcança a válvula E–F, sem ultrapassá-la, de modo que nenhuma água passa para F, que permanece com $3{,}0$ dm. **alternativa A**",
  ],
  // UNESP 2012 · Q75
  "800023345": [
    "Para gases nas mesmas condições de pressão, volume e temperatura, a equação $PV=nRT$ mostra que o número de mols $n$ é o mesmo para o hidrogênio e para o argônio (IV verdadeira), e ambos podem ser tratados como gases ideais (II verdadeira).",
    "Mas mesmo número de mols não significa mesma massa: as massas molares do $H_2$ e do Ar são diferentes, logo I é falsa.",
    "Também não há o mesmo número de átomos: cada molécula de $H_2$ tem 2 átomos, enquanto o argônio é monoatômico, logo III é falsa. Restam II e IV. **alternativa D**",
  ],
  // UNESP 2012 · Q75
  "800036534": [
    "Primeiro achamos a aceleração do objeto: partindo do repouso, $\\Delta s=\\dfrac{1}{2}at^2$, isto é, $4{,}5=\\dfrac{1}{2}a\\cdot 3^2$, donde $a=1\\ \\text{m/s}^2$.",
    "O sistema é uma máquina de Atwood: o peso de $M$ vence o peso de $m$ e acelera o conjunto, $(M-m)g=(M+m)a$.",
    "Substituindo $m=225$ kg, $g=10\\ \\text{m/s}^2$ e $a=1\\ \\text{m/s}^2$: $10(M-225)=M+225$, ou seja, $9M=2475$ e $M=275$ kg. **alternativa A**",
  ],
  // UNESP 2012 · Q76
  "800015786": [
    "O trabalho mecânico de subir $450$ m é $W=mgh=80\\cdot 10\\cdot 450=360\\,000$ J $=360$ kJ.",
    "Com rendimento de $25\\%$, só um quarto da energia ingerida vira trabalho, então é preciso ingerir $E=\\dfrac{360}{0{,}25}=1440$ kJ.",
    "Dividindo por 4 porções, cada uma deve ter $\\dfrac{1440}{4}=360$ kJ, que pela tabela é exatamente a porção de espaguete. **alternativa E**",
  ],
  // UNESP 2012 · Q76
  "800023346": [
    "Aminoácidos têm grupo amino e grupo carboxila; o butilenoglicol é um diol, sem essas funções, então ele não pertence ao conjunto dos aminoácidos (I verdadeira).",
    "O álcool estearílico e o ácido esteárico têm a mesma cadeia carbônica longa (18 carbonos), diferindo na função orgânica da extremidade, logo são estruturalmente relacionados (II verdadeira).",
    "Parafina líquida (hidrocarbonetos) e miristato de isopropila (éster de cadeia longa) são substâncias apolares e não polihidroxiladas, logo III é falsa. **alternativa B**",
  ],
  // UNESP 2012 · Q77
  "800023348": [
    "No lançamento oblíquo, a componente horizontal da velocidade não muda (sem resistência do ar): $v_x=v_0\\cos30^\\circ=30\\cdot 0{,}85=25{,}5\\ \\text{m/s}$.",
    "Durante os $3$ s de voo, o deslocamento horizontal é $\\Delta x=v_x t=25{,}5\\cdot 3=76{,}5$ m.",
    "Conferindo: $v_y=30\\cdot 0{,}50=15\\ \\text{m/s}$ leva $1{,}5$ s para subir e $1{,}5$ s para descer com $g=10\\ \\text{m/s}^2$, total $3$ s, como dado. **alternativa C**",
  ],
  // UNESP 2012 · Q77
  "800051840": [
    "O empuxo é o peso do líquido deslocado pelo corpo: $E=\\rho_{\\text{água}}\\,V_{\\text{deslocado}}\\,g$.",
    "Ao inflar a bexiga natatória, o volume do peixe aumenta e ele desloca mais água, sem que sua massa (e seu peso) varie significativamente.",
    "Assim, o peso da água deslocada cresce, o empuxo supera o peso do peixe e ele sobe. **alternativa E**",
  ],
  // UNESP 2012 · Q78
  "800023993": [
    "Em movimento retilíneo e uniforme, a resultante é nula: a tração equilibra o peso na vertical e a resistência do ar na horizontal.",
    "Na vertical, $T\\cos\\theta=mg=200\\cdot 10=2000$ N; na horizontal, $F=T\\operatorname{sen}\\theta$.",
    "Dividindo as duas: $F=mg\\tan\\theta=2000\\cdot\\dfrac{0{,}6}{0{,}8}=1500$ N. **alternativa C**",
  ],
  // UNESP 2012 · Q78
  "800051843": [
    "No equilíbrio térmico, a temperatura final é a média ponderada pelas capacidades térmicas $mc$; como as densidades são iguais, as massas são proporcionais aos volumes.",
    "Os pesos térmicos são: café $50\\cdot 1=50$, leite $100\\cdot 0{,}9=90$ e adoçante $2\\cdot 2=4$ (em cal/$^\\circ$C, a menos de um fator comum).",
    "Então $T_f=\\dfrac{50\\cdot 80+90\\cdot 50+4\\cdot 20}{50+90+4}=\\dfrac{8580}{144}\\approx 59{,}6\\ ^\\circ\\text{C}$, entre $55{,}0$ e $64{,}9\\ ^\\circ$C. **alternativa C**",
  ],
  // UNESP 2012 · Q79
  "800004897": [
    "Do gráfico, quando $p=20$ cm tem-se $p'=20$ cm. Pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{20}+\\dfrac{1}{20}=\\dfrac{1}{10}$, logo $f=10$ cm e a convergência é $C=\\dfrac{1}{0{,}10}=10$ di, não 5 di: I é falsa.",
    "Objetos entre $0$ e $10$ cm estão aquém do foco ($p<f$); o gráfico mostra $p'<0$ nessa região, ou seja, imagem virtual, não real: II é falsa.",
    "Para $p=50$ cm: $\\dfrac{1}{p'}=\\dfrac{1}{10}-\\dfrac{1}{50}=\\dfrac{4}{50}$, $p'=12{,}5$ cm, e o aumento é $A=-\\dfrac{p'}{p}=-\\dfrac{12{,}5}{50}=-\\dfrac{1}{4}$: imagem invertida com um quarto da altura, III verdadeira. **alternativa B**",
  ],
  // UNESP 2012 · Q79
  "800023350": [
    "Totalmente imersas e com o mesmo volume, as esferas deslocam o mesmo volume de líquido, logo os empuxos são iguais: $E_A=E_B=\\rho V g$.",
    "Ao soltar, A desce até o fundo, ou seja, seu peso vence o empuxo: $P_A>E_A$. B sobe e flutua parcialmente imersa, ou seja, $P_B<E_B$.",
    "Juntando: $P_A>E_A=E_B>P_B$, portanto $P_A>P_B$ e $E_A=E_B$. **alternativa E**",
  ],
  // UNESP 2012 · Q80
  "800023351": [
    "O ar ocupa inicialmente o espaço livre do frasco: $50-35=15$ mL. Retirados $10$ mL de remédio, restam $25$ mL de líquido e o ar passa a ocupar $50-25=25$ mL.",
    "À temperatura constante, vale a lei de Boyle: $P_1V_1=P_2V_2$, logo $P_2=P_1\\cdot\\dfrac{15}{25}=0{,}60\\,P_1$.",
    "A pressão final é $60\\%$ da inicial, ou seja, $40\\%$ menor. **alternativa D**",
  ],
  // UNESP 2012 · Q80
  "800051851": [
    "Toda onda eletromagnética no vácuo se propaga com a mesma velocidade, $c=3\\cdot 10^8\\ \\text{m/s}$, qualquer que seja a cor.",
    "O que distingue verde, amarelo e vermelho é a frequência (e, por $c=\\lambda f$, também o comprimento de onda): vermelho tem maior $\\lambda$ e menor $f$; verde, o contrário.",
    "Logo, são diferentes comprimentos de onda, diferentes frequências e iguais velocidades de propagação. **alternativa C**",
  ],
  // UNESP 2012 · Q81
  "800021498": [
    "Como $q>0$ e o campo elétrico é vertical e paralelo a $g$, a força elétrica $qE$ aponta para baixo, somando-se ao peso: a esfera se comporta como num campo gravitacional efetivo $mg+qE$ para baixo.",
    "No movimento circular uniforme em torno de C (pêndulo cônico), a componente vertical da tração equilibra $mg+qE$: $T\\cos\\theta=mg+qE$, onde $\\theta$ é o ângulo do fio com a vertical.",
    "A resultante é a componente horizontal da tração, que faz o papel de força centrípeta: $F_R=T\\operatorname{sen}\\theta=(mg+qE)\\tan\\theta$ (o texto das opções está em branco/garbled no acervo; a expressão confere com o gabarito). **alternativa D**",
  ],
  // UNESP 2012 · Q81
  "800023352": [
    "Com duas lâmpadas puntiformes, um ponto está em sombra se a mesa bloqueia a luz das duas, em penumbra se bloqueia a de apenas uma e iluminado se recebe das duas; basta traçar os raios de cada lâmpada tangentes às bordas do tampo.",
    "Para o gato 1, à esquerda da mesa, os raios das duas lâmpadas são interceptados pelo tampo opaco: ele está em região de sombra.",
    "Para o gato 2, à direita, o tampo bloqueia a luz de uma das lâmpadas, mas a outra o alcança: ele está em região de penumbra. **alternativa A**",
  ],
  // UNESP 2012 · Q82
  "800023353": [
    "A ordem correta da indução é: aproximar o indutor, ligar o induzido à terra, cortar o fio terra e só então afastar o indutor (II verdadeira); afastar o indutor antes de cortar a terra descarregaria o corpo, logo I é falsa.",
    "Quem se move são os elétrons, não os prótons: com o indutor positivo próximo, elétrons da terra sobem para o induzido, logo III é falsa.",
    "Ao final, o induzido fica com excesso de elétrons, isto é, carga negativa, de sinal oposto ao do indutor (IV verdadeira). **alternativa D**",
  ],
  // UNESP 2012 · Q83
  "800023354": [
    "Com apenas C1 fechada, dissipam-se $100$ W, e com apenas C2, $60$ W, sempre sob os $120$ V nominais das lâmpadas: cada chave liga sua lâmpada diretamente à fonte.",
    "Fechando as duas chaves, as lâmpadas ficam em paralelo, cada uma sob $120$ V, dissipando sua potência nominal.",
    "A potência total é a soma: $P=100+60=160$ W. **alternativa B**",
  ],
  // UNESP 2011 · Q76
  "800052513": [
    "No gráfico $v\\times t$, a distância percorrida é a área sob a curva. De $0$ a $8\\ \\text{s}$ forma-se um triângulo de base $8$ e altura $80\\ \\text{m/s}$: $\\Delta s=\\dfrac{8\\cdot 80}{2}=320\\ \\text{m}$, ainda menos que os $400\\ \\text{m}$ da volta — a afirmação I é falsa.",
    "De $8$ a $9\\ \\text{s}$ a velocidade fica em $80\\ \\text{m/s}$, somando mais $80\\ \\text{m}$: $320+80=400\\ \\text{m}$. A volta se completa em $9\\ \\text{s}$ — II é verdadeira.",
    "Entre $8$ e $10\\ \\text{s}$ a trajetória é retilínea e a velocidade é constante, logo a aceleração é nula e a força resultante também — III é verdadeira.",
    "Entre $10$ e $12\\ \\text{s}$ a velocidade cai de $80$ para $20\\ \\text{m/s}$: $a=\\dfrac{20-80}{2}=-30\\ \\text{m/s}^2$. O módulo da componente tangencial é $m\\cdot 30=3\\cdot(m\\cdot 10)=3P$ — IV é verdadeira. Valem II, III e IV: **alternativa E**",
  ],
  // UNESP 2011 · Q77
  "800003963": [
    "Pense na mola como uma balança: a força que ela faz é proporcional à deformação. Pendurado, o bloco estica a mola $10{,}0\\ \\text{cm}$ com o próprio peso: $P=k\\cdot 10$.",
    "Na horizontal, no limite antes de deslizar, a mola estica só $2{,}0\\ \\text{cm}$, e essa força iguala o atrito estático máximo: $F_{at}=k\\cdot 2$.",
    "Dividindo uma conta pela outra, o $k$ cancela: $\\dfrac{F_{at}}{P}=\\dfrac{2}{10}=0{,}2$.",
    "Como $F_{at}=\\mu_e\\cdot N$ e, na tábua horizontal, $N=P$, vem $\\mu_e=0{,}2$: **alternativa B**",
  ],
  // UNESP 2011 · Q77
  "800036535": [
    "A balança não mede o peso de verdade, e sim a força normal que ela faz na garota. O peso é $P=50\\cdot 10=500\\ \\text{N}$.",
    "Subindo acelerada para cima, a normal precisa vencer o peso e ainda acelerar a garota: $N-P=m\\cdot a$, ou seja, $N=500+50\\cdot 2=600\\ \\text{N}$.",
    "Descendo acelerada para baixo, a normal fica menor que o peso: $P-N=m\\cdot a$, logo $N=500-50\\cdot 2=400\\ \\text{N}$.",
    "A diferença entre as leituras é $600-400=200\\ \\text{N}$: **alternativa D**",
  ],
  // UNESP 2011 · Q78
  "800051363": [
    "Desenhe os dois fios simétricos: as componentes horizontais das tensões se cancelam e as verticais, juntas, seguram o peso do lustre.",
    "Na posição original, cada fio faz $30^\\circ$ com a vertical: $2T\\cos 30^\\circ=P$, isto é, $2T\\cdot 0{,}87=P$.",
    "Com os fios a $60^\\circ$ da vertical, a componente vertical de cada tensão diminui: $2T'\\cos 60^\\circ=P$, ou seja, $2T'\\cdot 0{,}50=P$.",
    "Igualando as duas expressões do peso, $\\dfrac{T'}{T}=\\dfrac{0{,}87}{0{,}50}=1{,}74$: a tensão em cada fio passa a $1{,}74$ do valor original: **alternativa B**",
  ],
  // UNESP 2011 · Q78
  "800052514": [
    "No gráfico $V\\times i$, a inclinação de cada reta é a resistência, pois $R=\\dfrac{V}{i}$. A reta mais inclinada é a de maior resistência: $R_1>R_2>R_3$.",
    "O brilho da lâmpada cresce com a potência nela dissipada, $P_L=R_L\\cdot i^2$; com o mesmo gerador, queremos o circuito de menor resistência equivalente, que deixa passar a maior corrente.",
    "Comparando os circuitos, as resistências equivalentes são $R_1+\\dfrac{R_2R_3}{R_2+R_3}+R_L$, $R_3+\\dfrac{R_1R_2}{R_1+R_2}+R_L$, $R_1+R_L$, $R_2+R_L$ e $R_3+R_L$, nesta ordem das alternativas.",
    "Como $R_3$ é a menor resistência, o circuito com apenas $R_3$ em série com a lâmpada tem a menor resistência equivalente e a maior corrente: **alternativa E**",
  ],
  // UNESP 2011 · Q79
  "800051364": [
    "Primeiro, quanto calor a água perdeu ao esfriar de $60\\ ^\\circ\\text{C}$ para $40\\ ^\\circ\\text{C}$: $Q=m\\cdot c\\cdot\\Delta T$.",
    "Substituindo, $Q=500\\cdot 1\\cdot 20=10\\,000\\ \\text{cal}$ cedidas pela bolsa.",
    "O paciente absorveu $60\\%$ desse calor: $0{,}60\\cdot 10\\,000=6\\,000\\ \\text{cal}$.",
    "Portanto, o paciente recebeu $6\\,000\\ \\text{cal}$: **alternativa C**",
  ],
  // UNESP 2011 · Q79
  "800052515": [
    "O raio novo tem comprimento de onda maior ($1{,}5\\lambda$) e, pelo enunciado, enxerga um índice de refração menor no vidro.",
    "Pela lei de Snell na entrada, $\\operatorname{sen}\\theta_1=n\\operatorname{sen}\\theta_2$: com $n$ menor e o mesmo ângulo de incidência, o ângulo de refração $\\theta_2$ aumenta, ou seja, o raio se aproxima menos da normal.",
    "Dentro do prisma ele desvia menos em direção à base, e na saída o desvio total também fica menor que o do raio original.",
    "A trajetória correta é a de desvio menor, com o raio interno menos inclinado para a base do prisma: **alternativa A**",
  ],
  // UNESP 2011 · Q80
  "800051368": [
    "Ao mergulhar, a água aperta o peito com a pressão hidrostática $p=\\rho g h$; o pulmão só consegue vencer uma diferença de $0{,}1\\times 10^5\\ \\text{Pa}=10^4\\ \\text{Pa}$.",
    "Igualando as duas: $10^4=10^3\\cdot 10\\cdot h$.",
    "Logo, $h=\\dfrac{10^4}{10^4}=1\\ \\text{m}$.",
    "A profundidade máxima com snorkel é de apenas $1{,}0\\times 10^0\\ \\text{m}$: **alternativa E**",
  ],
  // UNESP 2011 · Q80
  "800052516": [
    "Num tubo sonoro, o comprimento do tubo é proporcional ao comprimento de onda do som que ele emite: tubo mais comprido, som mais grave.",
    "Como $v=\\lambda f$ com a mesma velocidade do som, frequência maior significa comprimento de onda menor — e tubo menor.",
    "As frequências são $290\\ \\text{Hz}$ (vermelho), $440\\ \\text{Hz}$ (azul) e $494\\ \\text{Hz}$ (roxo): o vermelho é o mais grave e o roxo, o mais agudo.",
    "Portanto, $L_{\\text{vermelho}}>L_{\\text{azul}}>L_{\\text{roxo}}$: **alternativa D**",
  ],
  // UNESP 2011 · Q81
  "800051369": [
    "Pela figura, são $150$ ramos em paralelo, cada um com $5\\,000$ eletrocélulas em série. A corrente total de $1{,}0\\ \\text{A}$ se divide igualmente: cada ramo conduz $\\dfrac{1}{150}\\ \\text{A}$.",
    "Num ramo, as fems se somam ($5\\,000\\varepsilon$), mas cada eletrocélula perde $R\\cdot i$ na sua resistência interna. A ddp entre A e B é $U=5\\,000\\varepsilon-5\\,000\\cdot R\\cdot i_{\\text{ramo}}$.",
    "Substituindo: $750=5\\,000\\varepsilon-5\\,000\\cdot 7{,}5\\cdot\\dfrac{1}{150}=5\\,000\\varepsilon-250$.",
    "Logo, $5\\,000\\varepsilon=1\\,000$ e $\\varepsilon=0{,}20\\ \\text{V}$: **alternativa C**",
  ],
  // UNESP 2011 · Q81
  "800052517": [
    "O inseto se apoia na película formada pela tensão superficial, como se a superfície da água fosse uma membrana esticada.",
    "O detergente é justamente uma substância que reduz a tensão superficial da água — é por isso que ele ajuda a molhar e a limpar.",
    "Com a película mais fraca, a força que a água exerce para sustentar o inseto diminui e não equilibra mais o peso dele.",
    "A tensão superficial diminuiu e a força exercida pela água sobre o inseto diminuiu: **alternativa A**",
  ],
  // UNESP 2011 · Q82
  "800051371": [
    "O trato vocal é um tubo fechado numa ponta e aberto na outra: no harmônico fundamental cabe um quarto de onda no tubo, $L=\\dfrac{\\lambda}{4}$.",
    "Com $L=17\\ \\text{cm}=0{,}17\\ \\text{m}$, o comprimento de onda fundamental é $\\lambda=4\\cdot 0{,}17=0{,}68\\ \\text{m}$ e $f_1=\\dfrac{340}{0{,}68}=500\\ \\text{Hz}$.",
    "Num tubo fechado só existem harmônicos ímpares: o segundo modo é $3f_1$ e o terceiro, $5f_1$.",
    "Assim, as frequências são $500$, $1\\,500$ e $2\\,500\\ \\text{Hz}$: **alternativa E**",
  ],
  // UNESP 2011 · Q82
  "800052518": [
    "Cada substância recebeu $3{,}6\\ \\text{kJ}$ da lâmpada; parte ficou nela, aquecendo-a, e o resto escapou para o meio. Com $1\\ \\text{cal}=4\\ \\text{J}$, fazemos as contas em calorias.",
    "A água guardou $Q=100\\cdot 1\\cdot 8=800\\ \\text{cal}=3{,}2\\ \\text{kJ}$; perdeu, então, $3{,}6-3{,}2=0{,}4\\ \\text{kJ}$.",
    "A areia guardou $Q=100\\cdot 0{,}2\\cdot 30=600\\ \\text{cal}=2{,}4\\ \\text{kJ}$; perdeu $3{,}6-2{,}4=1{,}2\\ \\text{kJ}$.",
    "As perdas foram $0{,}4\\ \\text{kJ}$ (água) e $1{,}2\\ \\text{kJ}$ (areia): **alternativa C**",
  ],
  // UNESP 2011 · Q83
  "800036601": [
    "Imagine um triângulo fininho: o olho, a $L=30\\ \\text{cm}$ do quadro, enxerga os dois pontos separados pelo ângulo mínimo $\\Theta_{\\text{min}}\\cong 3{,}3\\times 10^{-4}\\ \\text{rad}$.",
    "Para ângulos tão pequenos, vale $\\operatorname{tg}\\Theta\\cong\\Theta$, e a separação é $d\\cong L\\cdot\\Theta$.",
    "Substituindo, $d\\cong 300\\ \\text{mm}\\cdot 3{,}3\\times 10^{-4}=0{,}099\\ \\text{mm}$.",
    "Ou seja, $d\\cong 0{,}1\\ \\text{mm}$: **alternativa A**",
  ],
  // UNESP 2010
  "800003778": [
    "Pense numa coluna de água de $4\\ \\text{km}$ de altura: ao aquecer, ela dilata e a superfície sobe na mesma proporção em que o volume aumenta, pois a área do oceano fica praticamente a mesma.",
    "A dilatação volumétrica é $\\dfrac{\\Delta V}{V}=\\beta\\Delta T=2\\times 10^{-4}\\cdot 1=2\\times 10^{-4}$.",
    "Aplicando essa fração à profundidade: $\\Delta h=4\\,000\\ \\text{m}\\cdot 2\\times 10^{-4}=0{,}8\\ \\text{m}$.",
    "O nível do mar subiria cerca de $0{,}8\\ \\text{m}$: **alternativa C**",
  ],
  // UNESP 2010
  "800004200": [
    "O carro descreve uma curva circular com velocidade de módulo constante: o vetor velocidade muda de direção o tempo todo, então existe aceleração.",
    "Como o módulo da velocidade não muda, não há aceleração tangencial; sobra só a aceleração centrípeta, que aponta para o centro da curva.",
    "Num movimento circular uniforme, o módulo dessa aceleração, $a_c=\\dfrac{v^2}{R}$, é constante.",
    "Logo, a aceleração tem módulo constante, direção radial e sentido para o ponto C: **alternativa D**",
  ],
  // UNESP 2010
  "800004898": [
    "A luneta de Galileu combina uma objetiva convergente (bordas finas, centro grosso) com uma ocular divergente (bordas grossas, centro fino).",
    "Na tabela, a lente I, bi-convexa, é convergente; a lente IV, plano-convexa, também é convergente.",
    "A lente II, plano-côncava, é divergente — é ela que serve de ocular.",
    "Portanto, usa-se a lente I como objetiva e a lente II como ocular: **alternativa A**",
  ],
  // UNESP 2010
  "800034559": [
    "O núcleo de tório está em repouso e se parte em dois pedaços que saem em sentidos opostos: pela conservação da quantidade de movimento, os módulos de $p$ dos dois são iguais.",
    "Escrevendo a energia cinética como $E_c=\\dfrac{p^2}{2m}$, com o mesmo $p$ quem tem massa maior fica com menos energia, na razão inversa das massas.",
    "A partícula alfa tem massa $4$ e o rádio, $224$: $E_{\\text{Ra}}=E_{\\alpha}\\cdot\\dfrac{4}{224}=\\dfrac{8{,}4\\times 10^{-13}}{56}$.",
    "Isso dá $E_{\\text{Ra}}\\cong 15{,}0\\times 10^{-15}\\ \\text{J}$: **alternativa A**",
  ],
  // UNESP 2010
  "800036602": [
    "Enxergar um objeto exige que luz saindo dele chegue ao olho. Na sala ideal, as paredes pretas absorvem tudo e não há poeira para espalhar a luz.",
    "O único raio emitido vai da fonte até o espelho e, ao refletir, segue para longe do estudante, sem passar pelo olho dele.",
    "O espelho ideal também não espalha luz: ele só devolve o raio na direção da reflexão regular, então nenhuma luz do espelho chega ao olho.",
    "Sem luz chegando ao olho, o estudante não enxergaria nem o espelho, nem o raio de luz: **alternativa C**",
  ],
  // UNESP 2009
  "800004911": [
    "A gota apoiada na lâmina forma uma lente plano-convexa: uma face plana (raio infinito) e outra esférica, com raio igual ao da semiesfera.",
    "O furo tem $5{,}0\\ \\text{mm}$ de diâmetro, logo o raio da face curva é $R=2{,}5\\ \\text{mm}=2{,}5\\times 10^{-3}\\ \\text{m}$.",
    "Pela equação dos fabricantes, $C=(n-1)\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)=(1{,}5-1)\\left(\\dfrac{1}{2{,}5\\times 10^{-3}}+0\\right)=0{,}5\\cdot 400$.",
    "A vergência é $C=200\\ \\text{di}$: **alternativa A**",
  ],
  // UNESP 2009
  "800015823": [
    "Dois martelinhos batendo juntos geram duas ondas circulares que se cruzam na superfície: o padrão de cristas e vales reforçados e cancelados é a interferência.",
    "A frequência das batidas é $f=\\dfrac{360}{60}=6\\ \\text{Hz}$.",
    "A distância entre círculos consecutivos é o comprimento de onda, $\\lambda=3{,}0\\ \\text{cm}$, e a velocidade é $v=\\lambda f=3{,}0\\cdot 6=18\\ \\text{cm/s}$.",
    "É interferência entre duas ondas circulares que se propagam com velocidade de $18\\ \\text{cm/s}$: **alternativa A**",
  ],
  // UNESP 2009
  "800037076": [
    "O trabalho da força gravitacional só depende da altura ganha, não do caminho: $\\tau=-mgh$, com sinal negativo porque o peso aponta para baixo e a tora sobe.",
    "As duas toras têm a mesma massa e sobem a mesma altura $h$, mesmo que a rampa 2 seja o dobro do comprimento da rampa 1.",
    "Logo, os trabalhos são iguais e negativos: $\\tau_1=\\tau_2$, com $\\tau_1<0$ e $\\tau_2<0$.",
    "Portanto: **alternativa C**",
  ],
  // UNESP 2009
  "800037089": [
    "Desenhe o espelho convexo: a face refletora é a parte de fora da esfera, então os raios refletidos se espalham como se viessem de um ponto atrás do espelho.",
    "Por isso a imagem de um objeto real é sempre virtual (atrás da superfície), direita e menor que o objeto — é justamente o campo de visão amplo do retrovisor.",
    "Logo, imagem direita, menor e atrás do espelho: **alternativa C**",
  ],
  // UNESP 2009
  "800041796": [
    "Na figura I a máquina sustenta uma extremidade da tora e só parte dela toca o solo; na figura II a tora inteira está apoiada no solo, sendo arrastada.",
    "O peso é $P=mg$: como a massa da tora não muda, o peso é sempre o mesmo — dizer que ele 'aumenta' é conceitualmente inadequado.",
    "O que muda é a força sobre o solo: em I parte do peso é sustentada pela máquina, e em II o solo sustenta o peso inteiro, logo essa força aumenta (a pressão pode até cair, pois a área de contato cresce, mas força e pressão são coisas distintas).",
    "Portanto, frase inadequada, peso constante e força sobre o solo maior em II: **alternativa B**",
  ],
  // UNESP 2008
  "800003561": [
    "Pense nos três mecanismos: condução precisa de contato/material, convecção precisa de fluido se movendo — e dentro da campânula há vácuo, sem ar para conduzir ou convectar.",
    "Mas a radiação eletromagnética (infravermelho térmico) atravessa o vácuo e o vidro transparente, como a luz do Sol chega até nós.",
    "Como as temperaturas são diferentes, o corpo mais quente emite mais do que absorve e há troca líquida de calor por radiação: **alternativa E**",
  ],
  // UNESP 2008
  "800030472": [
    "Na figura há dois ramos em paralelo entre os mesmos nós: em cima $R$ e $60\\ \\Omega$ com o ponto A entre eles; embaixo $90\\ \\Omega$ e $120\\ \\Omega$ com o ponto B entre eles.",
    "Se $V_A=V_B$, os divisores de tensão dos dois ramos repartem a tensão da fonte na mesma proporção: $\\dfrac{R}{60}=\\dfrac{90}{120}$ — é a condição de equilíbrio da ponte de Wheatstone.",
    "Resolvendo: $R=60\\cdot\\dfrac{90}{120}=60\\cdot0{,}75=45\\ \\Omega$.",
    "Portanto, $R=45\\ \\Omega$: **alternativa A**",
  ],
  // UNESP 2008
  "800036549": [
    "Sem troca de calor, $Q=0$: pela primeira lei, o trabalho que o gás realiza ao expandir sai da sua própria energia interna, $\\Delta U=-\\tau=-1664\\ \\text{J}$.",
    "Como $U=20{,}8\\,T$ para 1 mol, a variação de temperatura acompanha a de energia: $\\Delta U=20{,}8\\,\\Delta T$.",
    "Logo, $\\Delta T=\\dfrac{-1664}{20{,}8}=-80\\ \\text{K}$ — o sinal negativo mostra que o gás esfria ao expandir adiabaticamente.",
    "Portanto, a variação foi de $-80\\ \\text{K}$: **alternativa C**",
  ],
  // UNESP 2008
  "800037078": [
    "O cronômetro liga no 8º degrau e desliga no 12º: a subida cronometrada é de $12-8=4$ degraus, ou seja, $h=4\\cdot0{,}18=0{,}72\\ \\text{m}$.",
    "Subindo com velocidade constante, o trabalho contra a gravidade vira energia potencial: $\\tau=mgh=70\\cdot10\\cdot0{,}72=504\\ \\text{J}$.",
    "A potência média é esse trabalho dividido pelo tempo: $P=\\dfrac{504}{2{,}8}=180\\ \\text{W}$.",
    "Portanto, a potência avaliada foi de $180\\ \\text{W}$: **alternativa A**",
  ],
  // UNESP 2008
  "800041795": [
    "No gráfico $s\\times t$, o veículo I é uma reta: movimento uniforme. Ele chega a $300\\ \\text{m}$ em $20\\ \\text{s}$, logo $v_I=\\dfrac{300}{20}=15\\ \\text{m/s}$.",
    "O veículo II é uma parábola partindo do repouso, e alcança I em $t=15\\ \\text{s}$, na posição $s=225\\ \\text{m}$ onde as curvas se cruzam.",
    "Para o II, $s=\\dfrac{1}{2}at^2$: $225=\\dfrac{1}{2}a\\cdot15^2$ dá $a=2\\ \\text{m/s}^2$ (confere com $s=100\\ \\text{m}$ em $t=10\\ \\text{s}$).",
    "A velocidade dele nesse instante é $v=at=2\\cdot15=30\\ \\text{m/s}$: **alternativa D**",
  ],
  // UNESP 2007
  "800035656": [
    "I é correta: na fusão, o calor fornecido quebra as ligações do gelo em vez de aquecer — a temperatura fica constante durante a mudança de fase.",
    "II é incorreta: condensação é o caminho inverso da vaporização, então os calores latentes têm o mesmo valor em módulo, só muda o sinal (um libera o que o outro absorve).",
    "III é correta: no ponto triplo da água, sólido, líquido e vapor coexistem em equilíbrio.",
    "Logo, apenas I e III são corretas: **alternativa C**",
  ],
  // UNESP 2007
  "800037091": [
    "O que se compara é potência por unidade de área. Na saída, o feixe de $7{,}5\\ \\text{W}$ passa pela seção da fibra, de área $A=\\pi r^2=3\\cdot(0{,}5\\ \\text{mm})^2=0{,}75\\ \\text{mm}^2$.",
    "A potência por área na saída é $\\dfrac{7{,}5\\ \\text{W}}{0{,}75\\ \\text{mm}^2}=10\\ \\text{W/mm}^2$.",
    "Comparando com os $0{,}001\\ \\text{W/mm}^2$ da luz solar: $\\dfrac{10}{0{,}001}=10000$ vezes maior.",
    "Portanto, aumentou por um fator de $10000$: **alternativa A**",
  ],
  // UNESP 2006
  "800005815": [
    "A fem induzida é a taxa de variação do fluxo, $\\varepsilon=-\\dfrac{\\Delta\\Phi}{\\Delta t}$: no gráfico, ela é a inclinação da curva $\\Phi\\times t$.",
    "Entre $0{,}1\\ \\text{s}$ e $0{,}3\\ \\text{s}$ o fluxo fica constante em $4\\ \\text{Wb}$ (a espira está totalmente dentro da região de campo), e $t=0{,}2\\ \\text{s}$ está bem no meio desse patamar.",
    "Fluxo constante significa inclinação zero, logo $\\varepsilon=0\\ \\text{V}$: **alternativa E**",
  ],
  // UNESP 2006
  "800015638": [
    "Transformação muito rápida, sem tempo para troca de calor, é por definição adiabática: $Q=0$.",
    "Ao comprimir o gás, o meio exterior realiza trabalho sobre ele; sem calor escapando, esse trabalho vira energia interna, $\\Delta U>0$.",
    "Como a energia interna do gás ideal só depende da temperatura, a temperatura final é maior que a inicial.",
    "Portanto, transformação adiabática com aquecimento do gás: **alternativa C**",
  ],
  // UNESP 2006
  "800015785": [
    "A velocidade segue $v^2=hg$: ao passar de $6250\\ \\text{m}$ para $10\\ \\text{m}$ de profundidade, $h$ cai por um fator $\\dfrac{6250}{10}=625$, então $v$ cai por $\\sqrt{625}=25$.",
    "A energia $E=kvA^2$ é conservada: se $v$ fica 25 vezes menor, $A^2$ precisa ficar 25 vezes maior para compensar.",
    "Logo a amplitude cresce $\\sqrt{25}=5$ vezes: $A=5\\cdot2\\ \\text{m}=10\\ \\text{m}$ — é o crescimento que torna o tsunami devastador na costa.",
    "Portanto, a amplitude na região costeira será de $10\\ \\text{m}$: **alternativa C**",
  ],
  // UNESP 2005
  "800003969": [
    "Os blocos são idênticos e sofrem o mesmo atrito cinético $f_{at}=\\mu mg$ cada um; chame de $F_{AB}$ a força com que A empurra B.",
    "Para o conjunto: $F-2f_{at}=2ma$. Para o bloco B sozinho: $F_{AB}-f_{at}=ma$.",
    "Da primeira, $ma=\\dfrac{F}{2}-f_{at}$; substituindo na segunda, o atrito se cancela: $F_{AB}=f_{at}+\\dfrac{F}{2}-f_{at}=\\dfrac{F}{2}=\\dfrac{10}{2}=5\\ \\text{N}$ (por isso a massa nem foi dada).",
    "Portanto, A exerce $5\\ \\text{N}$ sobre B: **alternativa D**",
  ],
  // UNESP 2005
  "800015852": [
    "Na colisão, a quantidade de movimento se conserva: A chega com $mv$ e para, então B sai levando tudo, $mv=MV$, ou seja, $V=\\dfrac{m}{M}v$.",
    "A energia cinética final de B é $E_B=\\dfrac{1}{2}MV^2=\\dfrac{1}{2}M\\left(\\dfrac{m}{M}v\\right)^2=\\dfrac{m^2}{2M}v^2$.",
    "Dividindo pela energia inicial de A, $E_A=\\dfrac{1}{2}mv^2$, sobra $\\dfrac{E_B}{E_A}=\\dfrac{m}{M}$.",
    "Portanto, a razão pedida é $\\dfrac{m}{M}$: **alternativa E**",
  ],
  // UNESP 2005
  "800035657": [
    "A sequência imaginada pela mãe é gelo $\\rightarrow$ água $\\rightarrow$ vapor $\\rightarrow$ água; basta nomear cada passagem.",
    "Gelo virando água é fusão; água virando vapor é vaporização; vapor voltando a ser água (a chuva) é condensação.",
    "Logo: fusão, vaporização e condensação: **alternativa B**",
  ],
  // UNESP 2005
  "800036551": [
    "No diagrama, A$\\rightarrow$B e C$\\rightarrow$D são isotermas, e D$\\rightarrow$A é uma subida vertical (volume constante). I é correta: em A$\\rightarrow$B a temperatura não muda, e a energia interna do gás ideal só depende dela.",
    "II é correta: a isoterma C$\\rightarrow$D está abaixo da isoterma A$\\rightarrow$B no diagrama $P\\times V$, ou seja, corresponde a uma temperatura menor.",
    "III é correta: em D$\\rightarrow$A o volume é constante, o trabalho é nulo e, pela primeira lei, $\\Delta U=Q$, todo o calor absorvido vira energia interna.",
    "Portanto, I, II e III são corretas: **alternativa E**",
  ],
  // UNESP 2004
  "800041512": [
    "Na figura, a corrente $i$ do fio longo corre no mesmo sentido de A para B. Fios paralelos com correntes no mesmo sentido se atraem; com sentidos opostos, se repelem.",
    "Na experiência I, a corrente em AB vai de A para B, mesmo sentido da do fio longo: atração, e a distância entre os fios diminui.",
    "Na experiência II, a corrente em AB é invertida: repulsão, e a distância aumenta.",
    "Portanto, diminui em I e aumenta em II: **alternativa E**",
  ],
  // UNESP 2003
  "800004916": [
    "Desenhe a lente convergente de foco $f=20\\ \\text{cm}$: o objeto está a $25\\ \\text{cm}$, ou seja, entre o foco e o ponto antiprincipal ($2f=40\\ \\text{cm}$).",
    "Nessa região, a imagem se forma do outro lado da lente, invertida e ampliada — como numa projetora.",
    "Conferindo pela equação de Gauss: $\\dfrac{1}{p'}=\\dfrac{1}{20}-\\dfrac{1}{25}=\\dfrac{1}{100}$, logo $p'=100\\ \\text{cm}$ e ampliação $\\left|\\dfrac{p'}{p}\\right|=4$.",
    "Portanto, imagem real, invertida e maior que o objeto: **alternativa A**",
  ],
  // UNESP 2003
  "800004917": [
    "Imagem do mesmo lado do objeto, numa lente convergente, é virtual: $p'=-50\\ \\text{cm}$, com $f=20\\ \\text{cm}$.",
    "Pela equação de Gauss, $\\dfrac{1}{20}=\\dfrac{1}{p}-\\dfrac{1}{50}$, ou seja, $\\dfrac{1}{p}=\\dfrac{1}{20}+\\dfrac{1}{50}=\\dfrac{7}{100}$ e $p=\\dfrac{100}{7}\\approx14{,}3\\ \\text{cm}$ (objeto dentro da distância focal, como numa lupa).",
    "A ampliação é $\\left|\\dfrac{p'}{p}\\right|=\\dfrac{50}{100/7}=3{,}5$, então a imagem mede $3{,}5\\cdot2\\ \\text{cm}=7{,}0\\ \\text{cm}$.",
    "Portanto, o tamanho da imagem é $7{,}0\\ \\text{cm}$: **alternativa C**",
  ],
  // UNESP 2003
  "800015519": [
    "A variação em Celsius é $\\Delta\\theta=80-25=55\\ ^\\circ\\text{C}$.",
    "Kelvin e Celsius têm o mesmo tamanho de grau, então a variação é a mesma: $55\\ \\text{K}$ (não se soma 273 em variação).",
    "Para Fahrenheit, cada grau Celsius vale $\\dfrac{9}{5}$ de grau Fahrenheit: $\\Delta\\theta_F=\\dfrac{9}{5}\\cdot55=99\\ ^\\circ\\text{F}$.",
    "Portanto, $55\\ \\text{K}$ e $99\\ ^\\circ\\text{F}$: **alternativa B**",
  ],
  // UNESP 2003
  "800015639": [
    "A volume constante o gás não realiza trabalho, então todo o calor recebido vira energia interna: $\\Delta U=Q=1250\\ \\text{J}$.",
    "Como $U=12{,}5\\,T$, vale $\\Delta U=12{,}5\\,\\Delta T$, ou seja, $\\Delta T=\\dfrac{1250}{12{,}5}=100\\ \\text{K}$.",
    "Partindo de $300\\ \\text{K}$, a temperatura final é $300+100=400\\ \\text{K}$: **alternativa C**",
  ],
  // UNESP 2003
  "800062054": [
    "Os dois completam o trecho circular no mesmo tempo, mas o segundo percorre um arco maior: o comprimento do arco é proporcional ao raio da faixa.",
    "A faixa externa tem raio $\\dfrac{3R}{2}$, ou seja, arco $\\dfrac{3}{2}$ vezes o da faixa interna; para gastar o mesmo tempo, a velocidade também precisa ser $\\dfrac{3}{2}$ vezes maior.",
    "Portanto, a velocidade do segundo atleta é $\\dfrac{3v}{2}$: **alternativa B**",
  ],
  // UNESP 2002
  "800005101": [
    "Sem forças externas, a quantidade de movimento total se conserva — é só somar $m\\cdot v$ antes e depois, cuidando dos sinais na direção $x$.",
    "Antes: só A se move, $Q_{antes}=m_A\\cdot 2{,}0$. Depois, pela figura, A volta com $-1{,}0\\ \\text{m/s}$ e B avança com $+1{,}0\\ \\text{m/s}$: $Q_{depois}=-m_A\\cdot 1{,}0+m_B\\cdot 1{,}0$.",
    "Igualando: $2m_A=-m_A+m_B$, ou seja, $3m_A=m_B$.",
    "Logo $\\dfrac{m_A}{m_B}=\\dfrac{1}{3}$: **alternativa A**",
  ],
  // UNESP 2001
  "800004103": [
    "Desenhe a pista curva: cada atleta sai de uma marca diferente, mas todos correm exatamente os mesmos $200\\ \\text{m}$ até a chegada — o espaço percorrido é igual para todos.",
    "O deslocamento, porém, é a seta reta do ponto de partida até a chegada; como as partidas são diferentes, essa seta muda de atleta para atleta.",
    "A velocidade vetorial média é deslocamento dividido pelo tempo, então também é diferente para cada um.",
    "Portanto: espaço percorrido igual, deslocamento e velocidade vetorial média diferentes: **alternativa A**",
  ],
  // UNESP 2001
  "800015640": [
    "Encher a bexiga é empurrar o ar da atmosfera para abrir espaço: o trabalho mínimo é o de vencer a pressão atmosférica constante, $W=p\\cdot\\Delta V$.",
    "O volume vai de praticamente zero até $4{,}0\\times10^{-3}\\ \\text{m}^3$, contra $p=1{,}0\\times10^{5}\\ \\text{Pa}$.",
    "Conta: $W=1{,}0\\times10^{5}\\cdot 4{,}0\\times10^{-3}=4{,}0\\times10^{2}=400\\ \\text{J}$.",
    "O trabalho mínimo é $400\\ \\text{J}$: **alternativa C**",
  ],
  // UNESP 2000
  "800005102": [
    "Leia o gráfico antes e depois da colisão (em torno de $3\\ \\text{s}$): antes, o carrinho 1 vem a $-2\\ \\text{m/s}$ e o carrinho 2 a $+4\\ \\text{m/s}$; depois, o 1 sai a $+3\\ \\text{m/s}$ e o 2 a $+1\\ \\text{m/s}$.",
    "Sem atrito, a quantidade de movimento total se conserva: $-2m_1+4m_2=3m_1+1m_2$.",
    "Passando os termos: $4m_2-m_2=3m_1+2m_1$, ou seja, $3m_2=5m_1$.",
    "Portanto $5m_1=3m_2$: **alternativa E**",
  ],
  // ESPCEX 2023 · Q21
  "800082191": [
    "O tempo total tem duas pernas: o projétil vai até o alvo e o som volta. Chamando a distância de $d$, cada perna leva $d$ dividido pela respectiva velocidade.",
    "Então $\\Delta t=\\dfrac{d}{V_P}+\\dfrac{d}{V_S}=d\\cdot\\dfrac{V_S+V_P}{V_P\\cdot V_S}$.",
    "Isolando $d$: $d=\\dfrac{V_P\\cdot V_S\\cdot\\Delta t}{V_P+V_S}$ — repare no produto das velocidades em cima e na soma embaixo, típico de tempos que se somam.",
    "A distância é $(V_S\\cdot V_P)\\cdot\\Delta t/(V_S+V_P)$: **alternativa A**",
  ],
  // ESPCEX 2023 · Q22
  "800082192": [
    "No Gráfico I, o impulso é a área sob a curva $F\\times t$: um triângulo de base $20\\ \\text{s}$ e altura $10\\ \\text{N}$, área $\\dfrac{20\\cdot 10}{2}=100\\ \\text{N}\\cdot\\text{s}$.",
    "Esse impulso é a variação da quantidade de movimento até $20\\ \\text{s}$: $100=160\\cdot V_1$, logo $V_1=0{,}625\\ \\text{m/s}$.",
    "No Gráfico II a velocidade cai em linha reta de $V_1$ (em $20\\ \\text{s}$) a zero (em $25\\ \\text{s}$); em $23\\ \\text{s}$ restam $\\dfrac{2}{5}$ do caminho, então $v=0{,}625\\cdot\\dfrac{2}{5}=0{,}25\\ \\text{m/s}$, e em $25\\ \\text{s}$ ela é zero.",
    "Assim, $\\Delta Q=160\\cdot(0-0{,}25)=-40\\ \\text{kg}\\cdot\\text{m/s}$ entre $23\\ \\text{s}$ e $25\\ \\text{s}$: **alternativa E**",
  ],
  // ESPCEX 2023 · Q23
  "800082193": [
    "Escreva a altura de cada bola contando o tempo $t$ desde o primeiro lançamento; a segunda só entra em cena em $t=2\\ \\text{s}$, então o tempo dela é $t-2$.",
    "Bola 1: $y_1=V_{01}t-\\dfrac{g t^2}{2}$. Bola 2: $y_2=V_{02}(t-2)-\\dfrac{g(t-2)^2}{2}$.",
    "No encontro $y_1=y_2$; os termos $-\\dfrac{g t^2}{2}$ cancelam e sobra $V_{01}t=V_{02}t-2V_{02}+2gt-2g$, ou seja, $t\\,(V_{02}-V_{01}+2g)=2(V_{02}+g)$.",
    "Logo $t=\\dfrac{2(V_{02}+g)}{V_{02}-V_{01}+2g}=-2\\,\\dfrac{V_{02}+g}{V_{01}-V_{02}-2g}$: **alternativa D**",
  ],
  // ESPCEX 2023 · Q24
  "800082194": [
    "Conte os 'morrinhos' da figura entre A e B: sobe, desce e sobe de novo — são três meias-ondas encaixadas nos $2\\ \\text{m}$ da corda.",
    "Então $2=\\dfrac{3\\lambda}{2}$, donde $\\lambda=\\dfrac{4}{3}\\ \\text{m}$.",
    "A velocidade é $300\\ \\text{cm/s}=3\\ \\text{m/s}$ e $v=\\lambda f$ dá $f=\\dfrac{3}{4/3}=\\dfrac{9}{4}=2{,}25\\ \\text{Hz}$.",
    "A frequência da onda estacionária é $2{,}25\\ \\text{Hz}$: **alternativa A**",
  ],
  // ESPCEX 2023 · Q25
  "800082195": [
    "Para o barco seguir paralelo às margens, as componentes das forças perpendiculares ao canal precisam se cancelar; o aprendiz só precisa compensar o que sobra nessa direção.",
    "Pela figura, $F_1=400\\ \\text{N}$ a $60^\\circ$ do canal empurra para um lado com $400\\cdot\\operatorname{sen}60^\\circ=400\\cdot\\dfrac{\\sqrt{3}}{2}=200\\sqrt{3}\\ \\text{N}$; $F_2=320\\ \\text{N}$ a $30^\\circ$, do outro lado, empurra com $320\\cdot\\operatorname{sen}30^\\circ=320\\cdot\\dfrac{1}{2}=160\\ \\text{N}$.",
    "Sobra $200\\sqrt{3}-160\\ \\text{N}$ para um lado; a menor $F_3$ é perpendicular ao canal, com exatamente esse módulo (qualquer componente ao longo do canal só aumentaria a força).",
    "Logo $F_3=200\\sqrt{3}-160=10(20\\sqrt{3}-16)\\ \\text{N}$: **alternativa C**",
  ],
  // ESPCEX 2023 · Q26
  "800082196": [
    "Quem segura a moeda na plataforma girando é o atrito estático, fazendo o papel de força centrípeta: no limite, $\\mu mg=m\\omega^2 R$, e a massa cancela.",
    "A plataforma faz $30$ rotações por minuto, ou seja, $0{,}5\\ \\text{Hz}$; com $\\pi=3$, $\\omega=2\\pi\\cdot 0{,}5=3\\ \\text{rad/s}$.",
    "Com os dados como impressos ($\\mu=0{,}78$ e $g=10\\ \\text{m/s}^2$): $R=\\dfrac{\\mu g}{\\omega^2}=\\dfrac{0{,}78\\cdot 10}{9}\\approx 0{,}87\\ \\text{m}$.",
    "Esse valor não aparece em nenhuma alternativa (a maior é $0{,}54\\ \\text{m}$), então, como está impressa, a questão não tem alternativa válida — o valor $0{,}20\\ \\text{m}$ da primeira alternativa só sairia se o coeficiente fosse $\\mu=0{,}18$, o que indica erro de transcrição do enunciado a corrigir na curadoria.",
  ],
  // ESPCEX 2023 · Q27
  "800082197": [
    "Conte as polias móveis do lado de A: cada uma dobra a força. Se a tração no fio que segura B é $T$, a polia móvel do meio transmite $2T$ ao fio da polia de A, que por sua vez sustenta A com $4T$.",
    "Como os cubos são iguais, têm o mesmo peso $P$; para A, $P=4T$, ou seja, $T=\\dfrac{P}{4}$.",
    "Para B, peso é tração mais empuxo: $P=T+E$, logo $E=\\dfrac{3P}{4}$. A parte imersa tem altura $L-h=L-\\dfrac{3L}{4}=\\dfrac{L}{4}$, então $E=\\rho_{liq}\\cdot L^2\\cdot\\dfrac{L}{4}\\cdot g=\\dfrac{\\rho_{liq}L^3g}{4}$, enquanto $P=\\rho_{cubo}L^3g$.",
    "Igualando, $\\dfrac{\\rho_{liq}}{4}=\\dfrac{3\\rho_{cubo}}{4}$, donde $\\dfrac{\\rho_{cubo}}{\\rho_{liq}}=\\dfrac{1}{3}$: **alternativa B**",
  ],
  // ESPCEX 2023 · Q28
  "800082198": [
    "Numa máquina de Carnot, o rendimento só depende das temperaturas absolutas das fontes: $\\eta=1-\\dfrac{T_{fria}}{T_{quente}}$.",
    "Com $\\eta=0{,}2$, temos $\\dfrac{T_{fria}}{T_{quente}}=0{,}8$ — a fonte fria está a $80\\%$ da temperatura da quente.",
    "Aumentando a fonte quente em $25\\%$, ela passa a $1{,}25\\,T_{quente}$ e a razão vira $\\dfrac{0{,}8}{1{,}25}=0{,}64$.",
    "O novo rendimento é $\\eta'=1-0{,}64=0{,}36$: **alternativa D**",
  ],
  // ESPCEX 2023 · Q29
  "800082199": [
    "Numa mudança de fase a pressão constante, a temperatura fica parada enquanto o calor latente é trocado — isso já derruba as afirmações de temperatura diminuindo na solidificação ou aumentando na condensação.",
    "Calor específico e capacidade térmica dependem do estado de agregação (sólido, líquido e vapor têm valores diferentes), então também não são iguais entre fases.",
    "Já no aquecimento sem mudança de fase, $Q=mc\\Delta T$, e a razão $\\dfrac{Q}{\\Delta T}=mc$ depende da massa da substância.",
    "Portanto, a afirmação correta é a da razão entre calor trocado e variação de temperatura depender da massa: **alternativa E**",
  ],
  // ESPCEX 2023 · Q30
  "800082200": [
    "Na refração em superfícies paralelas, a lei de Snell vale de uma vez para os três meios: $n_1\\operatorname{sen}\\alpha_1=n_2\\operatorname{sen}\\alpha_2=n_3\\operatorname{sen}\\alpha_3$.",
    "Como $\\alpha_2>\\alpha_1>\\alpha_3$, os senos seguem a mesma ordem; para o produto $n\\cdot\\operatorname{sen}\\alpha$ ficar constante, quem tem o maior ângulo tem o menor índice.",
    "Assim, $n_2$ é o menor e $n_3$ o maior: $n_3>n_1>n_2$.",
    "Portanto $n_3>n_1>n_2$: **alternativa B**",
  ],
  // ESPCEX 2023 · Q31
  "800082201": [
    "Separe o movimento em duas direções: perpendicular ao campo (eixo $y$) não há força, então a carga desce com velocidade constante $v_0\\operatorname{sen}\\theta$ e percorre $D$ em $t=\\dfrac{D}{v_0\\operatorname{sen}\\theta}$.",
    "Na direção do campo, ela precisa avançar a distância $d$ até o eixo $y$, partindo com componente $v_0\\cos\\theta$ (negativa, pois $\\theta>90^\\circ$: ela é lançada 'contra' o campo) e acelerando com $a=\\dfrac{qE}{m}$: $d=v_0\\cos\\theta\\cdot t+\\dfrac{1}{2}\\dfrac{qE}{m}t^2$.",
    "Substituindo o tempo e isolando $q$, os $\\operatorname{sen}\\theta$ se combinam: $q=\\dfrac{mv_0^2}{ED}\\left(\\dfrac{2d}{D}\\operatorname{sen}^2\\theta-2\\operatorname{sen}\\theta\\cos\\theta\\right)$.",
    "Como $2\\operatorname{sen}\\theta\\cos\\theta=\\operatorname{sen}(2\\theta)$, fica $q=\\dfrac{mv_0^2}{ED}\\left(\\dfrac{2d}{D}\\operatorname{sen}^2\\theta-\\operatorname{sen}(2\\theta)\\right)$: **alternativa B**",
  ],
  // ESPCEX 2023 · Q32
  "800082202": [
    "No primeiro equilíbrio, as duas molas empurram/puxam o fio para cima: M1 esticada de $x_0$ puxa com $k_1x_0$ e M2 comprimida de $x_0$ empurra com $k_2x_0$; juntas equilibram o peso: $(k_1+k_2)x_0=P$.",
    "Com o campo magnético, o fio sobe até M1 ficar comprimida de $x_1$ e M2 esticada de $x_1$ — agora as duas molas puxam/empurram para baixo, somando $(k_1+k_2)x_1$ ao peso.",
    "Quem sustenta tudo é a força magnética $F=iLB$: $iLB=P+(k_1+k_2)x_1=(k_1+k_2)(x_0+x_1)$.",
    "Isolando, $x_0=-x_1+\\dfrac{iLB}{k_1+k_2}$: **alternativa C**",
  ],
  // ESPCEX 2022 · Q21
  "800076887": [
    "O que transborda é a dilatação aparente: o líquido dilata de verdade, mas o recipiente também cresce e 'engole' parte disso. Transbordamento $=V_0(\\gamma_{liq}-\\gamma_R)\\Delta T$.",
    "Para A transborda $\\dfrac{V_0}{10}$ e para B, $\\dfrac{V_0}{8}$, com o mesmo $V_0$ e o mesmo $\\Delta T$; dividindo uma equação pela outra: $\\dfrac{\\gamma_A-\\gamma_R}{\\gamma_B-\\gamma_R}=\\dfrac{1/10}{1/8}=\\dfrac{4}{5}$.",
    "Multiplicando em cruz: $5\\gamma_A-5\\gamma_R=4\\gamma_B-4\\gamma_R$, ou seja, $5\\gamma_A-4\\gamma_B=\\gamma_R$.",
    "Portanto $\\gamma_R=5\\gamma_A-4\\gamma_B$: **alternativa D**",
  ],
  // ESPCEX 2022 · Q22
  "800076888": [
    "Pense no balanço de energia da máquina: ela recebe $Q_{quente}$, transforma parte em trabalho e é obrigada a rejeitar o resto, $Q_{fria}$, para a fonte fria.",
    "A segunda lei da termodinâmica proíbe converter todo o calor recebido em trabalho num ciclo — sempre sobra calor para rejeitar, mesmo na máquina ideal de Carnot.",
    "O rendimento máximo de Carnot depende das temperaturas das fontes, não de o calor recebido ser máximo, e seria zero (não máximo) se as temperaturas fossem iguais.",
    "Portanto, mesmo com rendimento máximo, o calor da fonte quente não pode ser totalmente convertido em trabalho: **alternativa C**",
  ],
  // ESPCEX 2022 · Q23
  "800076889": [
    "A projeção no eixo X oscila como um MHS de amplitude igual ao raio, $3\\ \\text{m}$: $x=3\\cos\\varphi(t)$, onde $\\varphi$ é o ângulo da partícula com o eixo X.",
    "A velocidade angular é $\\omega=\\dfrac{v}{R}=\\dfrac{\\pi/4}{3}=\\dfrac{\\pi}{12}\\ \\text{rad/s}$, no sentido anti-horário.",
    "Pela figura, em $t=3\\ \\text{s}$ a partícula está no topo, $\\varphi=\\dfrac{\\pi}{2}$; voltando no tempo, $\\varphi(t)=\\dfrac{\\pi}{2}+\\dfrac{\\pi}{12}(t-3)=\\dfrac{\\pi}{4}+\\dfrac{\\pi}{12}t$.",
    "Logo $x=3\\cdot\\cos\\left[\\dfrac{\\pi}{4}+\\dfrac{\\pi}{12}t\\right]$, no SI: **alternativa E**",
  ],
  // ESPCEX 2022 · Q24
  "800076890": [
    "Faça o balanço de energia de A até C: a energia potencial inicial vira energia cinética no solo, menos o que o atrito 'come' no trecho AB: $mgh_A-F_{at}\\cdot AB=\\dfrac{1}{2}mv_C^2$.",
    "Pela figura, A está a $20\\ \\text{m}$ e B a $15\\ \\text{m}$; a queda vertical em AB é $5\\ \\text{m}$ e, com o plano a $60^\\circ$ da vertical, $\\cos 60^\\circ=\\dfrac{5}{AB}$, donde $AB=10\\ \\text{m}$.",
    "Com $m=10\\ \\text{kg}$ e $g=10\\ \\text{m/s}^2$: $10\\cdot 10\\cdot 20-F_{at}\\cdot 10=\\dfrac{1}{2}\\cdot 10\\cdot 19^2$, ou seja, $2000-10F_{at}=1805$.",
    "Então $10F_{at}=195$ e $F_{at}=19{,}5\\ \\text{N}$: **alternativa C**",
  ],
  // ESPCEX 2022 · Q25
  "800076891": [
    "Truque clássico: sente-se na água. Em relação à correnteza, a canoa fica parada e a lancha se move a $V_L$ tanto na ida quanto na volta.",
    "Quando o dono parte, a canoa já desceu $V_R\\Delta t$ em relação à margem; no referencial da água, alcançar a canoa leva $t_{ida}=\\dfrac{V_R\\Delta t}{V_L}$, e nesse meio-tempo o conjunto desceu ainda mais: a distância até P no encontro é $V_R(\\Delta t+t_{ida})$.",
    "Na volta, contra a correnteza, a velocidade em relação à margem é $V_L-V_R$, então o tempo de retorno é $t_{volta}=\\dfrac{V_R(\\Delta t+V_R\\Delta t/V_L)}{V_L-V_R}=\\dfrac{V_R\\Delta t\\,(V_L+V_R)}{V_L(V_L-V_R)}$.",
    "Reescrevendo, $t_{volta}=(V_R/V_L+1)\\cdot\\Delta t/(V_L/V_R-1)$: **alternativa A**",
  ],
  // ESPCEX 2022 · Q26
  "800076892": [
    "Na altura máxima a granada só tem velocidade horizontal; na explosão, a quantidade de movimento vertical continua zero. Se F1 (massa $M/4$) sai para baixo com $V_1$, F2 (massa $3M/4$) precisa sair para cima: $0=-\\dfrac{M}{4}V_1+\\dfrac{3M}{4}v_{2y}$, donde $v_{2y}=\\dfrac{V_1}{3}$.",
    "A altura da explosão é a altura máxima do lançamento: $H=\\dfrac{(V_0\\operatorname{sen}\\theta)^2}{2g}$.",
    "F2 sobe um pouco e depois cai até o solo: $0=H+v_{2y}t-\\dfrac{g t^2}{2}$, cuja raiz positiva é $t=\\dfrac{v_{2y}+\\sqrt{v_{2y}^2+2gH}}{g}$.",
    "Substituindo $v_{2y}$ e $H$ (note que $2gH=V_0^2\\operatorname{sen}^2\\theta$): $t=\\left[V_1/3+\\sqrt{V_1^2/9+V_0^2\\operatorname{sen}^2\\theta}\\right]/g$: **alternativa D**",
  ],
  // ESPCEX 2022 · Q27
  "800076893": [
    "Desenhe o circuito: os dois geradores iguais estão em paralelo, então juntos valem uma fem $E$ com resistência interna equivalente $r/2$; depois vêm o resistor de $5\\ \\Omega$ e a associação dos demais.",
    "Com a chave aberta, $3+7=10\\ \\Omega$ fica em paralelo com $8+2=10\\ \\Omega$, dando $5\\ \\Omega$; somando o resistor de $5\\ \\Omega$, a parte externa vale $10\\ \\Omega$ e $E=3\\left(\\dfrac{r}{2}+10\\right)$.",
    "Com a chave fechada, ela curto-circuita a associação de resistores e sobra só o resistor de $5\\ \\Omega$ fora dos geradores: $E=5\\left(\\dfrac{r}{2}+5\\right)$.",
    "Igualando: $3\\left(\\dfrac{r}{2}+10\\right)=5\\left(\\dfrac{r}{2}+5\\right)$, ou seja, $1{,}5r+30=2{,}5r+25$, donde $r=5\\ \\Omega$ e $E=5(2{,}5+5)=37{,}50\\ \\text{V}$: **alternativa B**",
  ],
  // ESPCEX 2022 · Q28
  "800076894": [
    "Desenhe a corda presa nas duas pontas com três ventres: cada ventre corresponde a meio comprimento de onda, então cabem três meios comprimentos nos $15{,}60\\ \\text{m}$.",
    "Assim, $15{,}60=3\\cdot\\dfrac{\\lambda}{2}$, ou seja, $\\lambda=\\dfrac{2\\cdot 15{,}60}{3}=10{,}40\\ \\text{m}$.",
    "Com $v=\\lambda f$, vem $f=\\dfrac{v}{\\lambda}=\\dfrac{2{,}60}{10{,}40}=0{,}25\\ \\text{Hz}$: **alternativa B**",
  ],
  // ESPCEX 2022 · Q30
  "800076896": [
    "Pense no índice de refração absoluto como um 'freio' da luz: $n=\\dfrac{c}{v}$, então quanto maior o $n$, menor a velocidade no meio.",
    "Meio mais refringente é justamente o de maior $n$; logo, nele o feixe se propaga mais devagar.",
    "As demais afirmações tropeçam: a reversibilidade vale na refração, os ângulos não são suplementares e os senos só seriam iguais se os índices fossem iguais: **alternativa C**",
  ],
  // ESPCEX 2022 · Q31
  "800076897": [
    "Cada fio cria no centro um campo tangente ao círculo que passa pelos vértices, isto é, ao longo de uma diagonal do quadrado; a distância do centro a cada vértice é metade da diagonal, $d=\\dfrac{L\\sqrt{2}}{2}$.",
    "O módulo do campo de um fio com corrente $ki$ é $B=\\dfrac{\\mu ki}{2\\pi d}=\\dfrac{\\mu i}{2\\pi L}\\cdot k\\sqrt{2}$; chamando $B_0=\\dfrac{\\mu i}{2\\pi L}$, cada campo vale $k\\sqrt{2}\\,B_0$.",
    "Em cada diagonal, os campos dos fios opostos têm sentidos contrários e se subtraem: numa diagonal sobra $(5-1)\\sqrt{2}\\,B_0=4\\sqrt{2}\\,B_0$ e, na outra, $(2-1)\\sqrt{2}\\,B_0=\\sqrt{2}\\,B_0$, em direções perpendiculares entre si.",
    "Somando por Pitágoras: $B=B_0\\sqrt{(4\\sqrt{2})^2+(\\sqrt{2})^2}=B_0\\sqrt{32+2}=\\dfrac{\\mu i\\sqrt{34}}{2\\pi L}$: **alternativa E**",
  ],
  // ESPCEX 2022 · Q32
  "800076898": [
    "Marque as posições a partir de A: o apoio B está a $6\\ \\text{m}$, a extremidade presa à mola a $10\\ \\text{m}$ e o menino à distância $D$; a mola, alongada de $0{,}40\\ \\text{m}$, puxa a extremidade para cima com $F=25\\cdot 0{,}40=10\\ \\text{N}$.",
    "Na iminência de a barra girar, o apoio A está prestes a perder o contato, então sua reação é nula e o equilíbrio de torques pode ser feito em torno de B.",
    "Em torno de B, o peso do menino, à direita do apoio, tenta girar a barra num sentido e a mola, $4\\ \\text{m}$ à direita de B, segura no sentido contrário: $400(D-6)=10\\cdot 4=40$.",
    "Logo $D-6=\\dfrac{40}{400}=0{,}1\\ \\text{m}$ e $D=6{,}1\\ \\text{m}$: **alternativa A**",
  ],
  // ESPCEX 2021 · Q21
  "800066626": [
    "Esferas iguais em contato repartem a carga total meio a meio, como dois copos iguais nivelando a água.",
    "No primeiro contato, A com B: $\\dfrac{-2+(-10)}{2}=-6\\ \\mu\\text{C}$ para cada uma, e A sai com $-6\\ \\mu\\text{C}$.",
    "No contato de A com C: $\\dfrac{-6+12}{2}=+3\\ \\mu\\text{C}$ para cada uma.",
    "Ao final, a carga da esfera A é $+3\\ \\mu\\text{C}$: **alternativa B**",
  ],
  // ESPCEX 2021 · Q22
  "800066627": [
    "Pense em voltas por segundo: no mesmo sentido, um carrinho precisa ganhar uma volta inteira do outro para reencontrá-lo, então $|\\omega_A-\\omega_B|=\\dfrac{2\\pi}{40}$; em sentidos opostos, as voltas se somam, $\\omega_A+\\omega_B=\\dfrac{2\\pi}{10}$.",
    "Somando e subtraindo as duas relações (tomando A como o mais rápido): $\\omega_A=\\dfrac{\\pi}{8}\\ \\text{rad/s}$ e $\\omega_B=\\dfrac{3\\pi}{40}\\ \\text{rad/s}$, cuja razão é $\\dfrac{\\omega_A}{\\omega_B}=\\dfrac{5}{3}$.",
    "Como $v=\\omega R$ em cada pista, $\\dfrac{v_A}{v_B}=\\dfrac{\\omega_A R_A}{\\omega_B R_B}=\\dfrac{5R_A}{3R_B}$: **alternativa C**",
  ],
  // ESPCEX 2021 · Q23
  "800066630": [
    "Olhe a figura como dois andares: a mola de cima sustenta as duas massas, $m+M$, e as duas molas de baixo, em paralelo, sustentam só $M$.",
    "No sistema A, a mola superior alonga $\\dfrac{(m+M)g}{K}$ e o par inferior, de constante $2K$, alonga $\\dfrac{Mg}{2K}$; a massa $M$ desce, portanto, $\\dfrac{(m+M)g}{K}+\\dfrac{Mg}{2K}=\\dfrac{g(2m+3M)}{2K}$ em relação ao teto.",
    "No sistema B todas as constantes dobram, os alongamentos caem à metade e $M$ sobe metade dessa descida: $\\Delta h=\\dfrac{g(2m+3M)}{4K}$.",
    "A energia mecânica de $M$ é só a gravitacional (ela está em repouso nos dois equilíbrios), então $|\\Delta E|=Mg\\Delta h=\\dfrac{g^2M(2m+3M)}{4K}$: **alternativa A**",
  ],
  // ESPCEX 2021 · Q24
  "800066621": [
    "Desenhe o objeto entre o foco e o centro óptico da lente convergente: os raios que saem dele se afastam ao atravessar a lente, e só os prolongamentos para trás se encontram.",
    "Esse encontro dos prolongamentos forma imagem do mesmo lado do objeto: virtual e direita, como numa lupa de verdade.",
    "Como o objeto está perto da lente, a imagem sai ampliada em relação a ele: virtual, direita e maior: **alternativa A**",
  ],
  // ESPCEX 2021 · Q25
  "800066632": [
    "Percorra o desenho com o dedo: $\\vec{b}$ leva do vértice da esquerda ao de cima e $\\vec{c}$ do de cima ao da direita, o mesmo caminho direto de $\\vec{a}$; logo $\\vec{b}+\\vec{c}=\\vec{a}$.",
    "Na parte de baixo, $\\vec{d}$ vai do vértice da direita ao de baixo e $\\vec{e}$ do de baixo ao da esquerda, perfazendo o caminho contrário de $\\vec{a}$: $\\vec{d}+\\vec{e}=-\\vec{a}$.",
    "Somando os dois percursos, o contorno inteiro se fecha: $\\vec{b}+\\vec{c}+\\vec{d}+\\vec{e}=\\vec{0}$, ou seja, $\\vec{b}+\\vec{e}=-\\vec{c}-\\vec{d}$: **alternativa E**",
  ],
  // ESPCEX 2021 · Q26
  "800066628": [
    "Compare com a forma geral $X=A\\cos(\\omega t+\\varphi)$: a amplitude é $A=5\\ \\text{m}$ e a pulsação é $\\omega=2\\ \\text{rad/s}$; a fase $10$ só diz onde o movimento começa.",
    "Velocidade nula acontece nos extremos da oscilação, onde $|X|=A=5\\ \\text{m}$ — é o ponto de retorno, como a ponta do pêndulo.",
    "No MHS, $a=-\\omega^2X$, então $|a|=\\omega^2A=2^2\\cdot 5=20\\ \\text{m/s}^2$: **alternativa B**",
  ],
  // ESPCEX 2021 · Q27
  "800066631": [
    "Olhe o nó onde as cordas e a mola se encontram: para baixo puxa o peso de B, $0{,}20g$; para a esquerda, a tração da corda que segura A; e a mola puxa inclinada, fazendo ângulo $\\alpha$ com a vertical.",
    "No equilíbrio do nó, a componente vertical da mola equilibra o peso de B e a horizontal equilibra a tração em A; dividindo uma pela outra, $\\operatorname{tg}\\alpha=\\dfrac{T_A}{0{,}20g}$.",
    "Na iminência de deslizar, o atrito em A é máximo: $T_A=0{,}40\\cdot Mg$, pois a normal de A vale $Mg$.",
    "Substituindo, $\\operatorname{tg}\\alpha=\\dfrac{0{,}40Mg}{0{,}20g}=2{,}00M$ (com $M$ em quilogramas): **alternativa D**",
  ],
  // ESPCEX 2021 · Q28
  "800066633": [
    "Encontro é mesma posição no mesmo instante: $2t-5=t^2-4$, ou seja, $t^2-2t+1=0$, que é $(t-1)^2=0$; eles se encontram em $t=1\\ \\text{s}$.",
    "Para o carro B, $S_b=t^2-4$ dá velocidade $v_b=2t$ e aceleração $a_b=2\\ \\text{m/s}^2$; em $t=1\\ \\text{s}$, $v_b=2\\ \\text{m/s}$, positiva.",
    "Velocidade e aceleração com o mesmo sinal: o módulo da velocidade está crescendo no sentido positivo do eixo, movimento progressivo e acelerado: **alternativa C**",
  ],
  // ESPCEX 2021 · Q29
  "800066620": [
    "Monte a régua da escala X: de $0\\ ^\\circ\\text{C}$ a $100\\ ^\\circ\\text{C}$ ela vai de $200$ a $400\\ ^\\circ\\text{X}$, ou seja, cada grau Celsius vale $2\\ ^\\circ\\text{X}$.",
    "O zero absoluto fica cerca de $273\\ ^\\circ\\text{C}$ abaixo do ponto de fusão, então descemos $273\\cdot 2=546\\ ^\\circ\\text{X}$ a partir dos $200\\ ^\\circ\\text{X}$.",
    "Resultado: $200-546=-346\\ ^\\circ\\text{X}$, aproximadamente: **alternativa C**",
  ],
  // ESPCEX 2021 · Q30
  "800066619": [
    "Desenhe o triângulo: $Q_A$ é negativa e as outras duas são positivas, então $Q_A$ é atraída para $Q_B$ e para $Q_C$, com forças ao longo dos lados, formando $60^\\circ$ entre si.",
    "Os módulos são $F_B=\\dfrac{K|Q_A|Q_B}{L^2}$ e $F_C=\\dfrac{K|Q_A|Q_C}{L^2}=2F_B$, pois $Q_C=2Q_B$; chamando $F_B=F$, somamos $F$ e $2F$ com $60^\\circ$ entre elas.",
    "Pela lei dos cossenos: $R^2=F^2+(2F)^2+2\\cdot F\\cdot 2F\\cos 60^\\circ=5F^2+2F^2=7F^2$, logo $R=\\sqrt{7}\\,F=\\dfrac{\\sqrt{7}K|Q_A|Q_B}{L^2}$.",
    "Trocando $Q_B=\\dfrac{Q_C}{2}$, fica $R=\\dfrac{\\sqrt{7}K|Q_A|Q_C}{2L^2}$: **alternativa A**",
  ],
  // ESPCEX 2021 · Q31
  "800066615": [
    "Separe a viagem em três trechos: queda de altura $h$ até o segundo degrau, deslize horizontal sobre ele e queda de $2h$ até o solo; na horizontal, a velocidade é sempre $V_0$.",
    "Na primeira queda, $h=\\dfrac{gt_1^2}{2}$ dá $t_1=\\sqrt{\\dfrac{2h}{g}}$, e nesse tempo a esfera avança $V_0t_1$ sobre o degrau; sobra deslizar $D-V_0\\sqrt{\\dfrac{2h}{g}}$, o que leva $\\Delta t=\\dfrac{D}{V_0}-\\sqrt{\\dfrac{2h}{g}}$.",
    "Na queda final, $2h=\\dfrac{gt_2^2}{2}$ dá $t_2=2\\sqrt{\\dfrac{h}{g}}$ e $L=V_0t_2$, ou seja, $\\dfrac{L}{V_0}=2\\sqrt{\\dfrac{h}{g}}$; usando isso para reescrever $\\Delta t$, obtemos $\\Delta t=\\dfrac{D+L}{V_0}-\\sqrt{\\dfrac{h}{g}}(\\sqrt{2}+2)$.",
    "Colocando sobre o denominador comum $V_0\\sqrt{g}$: $\\Delta t=\\dfrac{\\sqrt{g}(D+L)-\\sqrt{h}V_0(\\sqrt{2}+2)}{V_0\\sqrt{g}}$: **alternativa D**",
  ],
  // ESPCEX 2021 · Q32
  "800066610": [
    "Adiabática quer dizer sem troca de calor com o meio: $Q=0$, como numa garrafa térmica perfeita.",
    "Se o meio realiza trabalho sobre o gás, essa energia só pode ir para dentro dele: pela primeira lei, $\\Delta U=W_{\\text{sobre o gás}}>0$.",
    "Energia interna maior num gás ideal significa temperatura maior (o gás foi comprimido e esquentou): **alternativa E**",
  ],
  // ESPCEX 2020 · Q1
  "800054760": [
    "Distância focal negativa no referencial de Gauss denuncia lente divergente: ela sempre forma imagem virtual, direita e menor de um objeto real.",
    "Conferindo com a equação de Gauss: $\\dfrac{1}{p'}=\\dfrac{1}{f}-\\dfrac{1}{p}=-\\dfrac{1}{20}-\\dfrac{1}{30}=-\\dfrac{1}{12}$, ou seja, $p'=-12\\ \\text{cm}$, do mesmo lado do objeto — imagem virtual.",
    "O aumento é $A=-\\dfrac{p'}{p}=\\dfrac{12}{30}=0{,}40$, menor que $1$: imagem virtual e reduzida: **alternativa C**",
  ],
  // ESPCEX 2020 · Q22
  "800054779": [
    "Na colisão sem forças externas, a quantidade de movimento total se conserva componente a componente; desenhe os eixos como na figura, com A descendo pelo eixo $y$ e B inclinado de $60^\\circ$.",
    "Na direção $x$, só B contribui: $p_x=1\\cdot 2\\operatorname{sen}60^\\circ=\\sqrt{3}\\ \\text{kg}\\cdot\\text{m/s}$; na direção $y$, $p_y=1\\cdot 1+1\\cdot 2\\cos 60^\\circ=1+1=2\\ \\text{kg}\\cdot\\text{m/s}$.",
    "O módulo é $p=\\sqrt{(\\sqrt{3})^2+2^2}=\\sqrt{7}$, e o conjunto de $2\\ \\text{kg}$ sai com $v=\\dfrac{\\sqrt{7}}{2}\\ \\text{m/s}$ sobre o piso rugoso.",
    "O atrito cinético freia com $a=\\mu g=0{,}1\\cdot 10=1\\ \\text{m/s}^2$; até parar, $0=v^2-2ad$ dá $d=\\dfrac{7/4}{2}=\\dfrac{7}{8}=0{,}875\\ \\text{m}$: **alternativa D**",
  ],
  // ESPCEX 2020 · Q23
  "800054756": [
    "No movimento circular uniforme, a velocidade muda de direção o tempo todo, então precisa existir uma força resultante apontando para o centro: seu módulo é diferente de zero.",
    "Como a velocidade muda de direção, o vetor quantidade de movimento $\\vec{p}=m\\vec{v}$ também muda com o tempo, embora seu módulo fique constante.",
    "A força centrípeta é sempre perpendicular ao deslocamento, então seu trabalho é nulo e a energia cinética permanece constante.",
    "Preenchendo as lacunas: I diferente de zero, II muda, III nulo, IV constante: **alternativa D**",
  ],
  // ESPCEX 2020 · Q24
  "800054752": [
    "No MHS, a velocidade é máxima ao passar pelo equilíbrio e vale $v_{\\text{máx}}=\\omega A$: é a amplitude vezes a rapidez com que o ciclo gira.",
    "Com $v_{\\text{máx}}=1\\ \\text{m/s}$ e $A=10{,}0\\ \\text{cm}=0{,}10\\ \\text{m}$, vem $\\omega=\\dfrac{1}{0{,}10}=10\\ \\text{rad/s}$.",
    "A frequência é $f=\\dfrac{\\omega}{2\\pi}=\\dfrac{10}{2\\pi}=\\dfrac{5}{\\pi}\\ \\text{Hz}$: **alternativa C**",
  ],
  // ESPCEX 2020 · Q25
  "800054778": [
    "O trabalho da força elétrica é a carga de prova vezes a queda de potencial entre os pontos: $W=q(V_X-V_Y)$, com $V=\\dfrac{k_0Q}{d}$ em cada ponto.",
    "Com $k_0Q=9\\cdot 10^9\\cdot 5{,}0\\cdot 10^{-6}=4{,}5\\cdot 10^4$, temos $V_X=\\dfrac{4{,}5\\cdot 10^4}{0{,}20}=2{,}25\\cdot 10^5\\ \\text{V}$ e $V_Y=\\dfrac{4{,}5\\cdot 10^4}{1{,}50}=0{,}30\\cdot 10^5\\ \\text{V}$.",
    "A diferença é $1{,}95\\cdot 10^5\\ \\text{V}$; multiplicando por $q=2\\cdot 10^{-8}\\ \\text{C}$: $W=1{,}95\\cdot 10^5\\cdot 2\\cdot 10^{-8}=3{,}9\\cdot 10^{-3}\\ \\text{J}$: **alternativa E**",
  ],
  // ESPCEX 2020 · Q26
  "800054775": [
    "A máquina recebe calor da fonte quente, realiza trabalho e rejeita o restante para a fonte fria: é um motor térmico, e a conta de energia fecha, pois $400\\ \\text{J}=200\\ \\text{J}+200\\ \\text{J}$, atendendo à 1ª lei da termodinâmica.",
    "O rendimento é a fração do calor recebido que vira trabalho: $\\eta=\\dfrac{W}{Q_{\\text{quente}}}=\\dfrac{200}{400}=0{,}50$.",
    "Logo, I é motor térmico, II atende à 1ª lei e III o rendimento é igual a $50\\%$: **alternativa E**",
  ],
  // ESPCEX 2020 · Q27
  "800054770": [
    "Em Y, no ponto mais à direita do semicírculo, a normal da pista aponta horizontalmente para o centro O e o peso aponta para baixo: são forças perpendiculares, e a normal é a força centrípeta, $N=\\dfrac{mv_Y^2}{R}$.",
    "Como a resultante vale $\\sqrt{5}\\,mg$, Pitágoras dá $N^2+(mg)^2=5(mg)^2$, ou seja, $N=2mg$ e $\\dfrac{mv_Y^2}{R}=2mg$, donde $v_Y^2=2gR$.",
    "Sem dissipação, a energia em Y, a uma altura $R$, vira energia potencial no ponto mais alto da rampa: $mgR+\\dfrac{mv_Y^2}{2}=mgh_{\\text{máx}}$.",
    "Substituindo $v_Y^2=2gR$: $mgh_{\\text{máx}}=mgR+mgR=2mgR$, logo $h_{\\text{máx}}=2R$: **alternativa A**",
  ],
  // ESPCEX 2020 · Q28
  "800054777": [
    "A afirmação I é verdadeira: num condutor em equilíbrio eletrostático, as cargas livres já se redistribuíram e o campo elétrico no interior é nulo.",
    "A II é falsa: a força sobre uma carga negativa é contrária ao campo, então ela se desloca do menor para o maior potencial elétrico, e não o contrário.",
    "A III também é falsa: a indução concentra cargas de sinais opostos nos lados próximo e afastado do objeto carregado, sem distribuição uniforme.",
    "Na IV, $V_A-V_B=\\dfrac{W_{AB}}{q}=\\dfrac{1\\cdot 10^{-5}}{1\\cdot 10^{-6}}=10\\ \\text{V}$, e não $100\\ \\text{V}$; portanto, só a I está correta: **alternativa A**",
  ],
  // ESPCEX 2020 · Q29
  "800054757": [
    "Seguindo os fios do desenho, os três resistores ficam ligados entre os mesmos dois nós, ou seja, em paralelo: $\\dfrac{1}{R_{\\text{eq}}}=\\dfrac{1}{8}+\\dfrac{1}{12}+\\dfrac{1}{24}=\\dfrac{6}{24}$, donde $R_{\\text{eq}}=4\\ \\Omega$.",
    "A corrente que atravessa o trecho KLM é a corrente total do gerador: $i=\\dfrac{40}{4}=10\\ \\text{A}$.",
    "No campo perpendicular ao plano, cada trecho sofre $F=BiL$: em KL, $F_{KL}=0{,}40\\cdot 10\\cdot 8{,}0=32\\ \\text{N}$, e em LM, $F_{LM}=0{,}40\\cdot 10\\cdot 6{,}0=24\\ \\text{N}$, em direções perpendiculares entre si.",
    "Somando por Pitágoras, $F=\\sqrt{32^2+24^2}=\\sqrt{1600}=40\\ \\text{N}$: **alternativa B**",
  ],
  // ESPCEX 2020 · Q30
  "800054771": [
    "Como $V_{CD}=0$, os pontos C e D estão no mesmo potencial e não passa corrente por $R_1$; tome $V_C=V_D=0$.",
    "Pela polaridade desenhada, $E_2$ deixa A $4\\ \\text{V}$ abaixo de C, $V_A=-4\\ \\text{V}$, e $E_1$ deixa B abaixo de D de $E_1$, isto é, $V_B=-E_1$.",
    "Olhe o conjunto formado por A e C: $E_2$ só transfere corrente entre esses dois pontos, então a soma das correntes que entram no conjunto pelos resistores é nula: $\\dfrac{V_B-V_A}{R_3}+\\dfrac{V_D-V_A}{R_4}+\\dfrac{V_B-V_C}{R_2}=0$.",
    "Substituindo os valores: $\\dfrac{4-E_1}{2}+\\dfrac{4}{4}-E_1=0$, ou seja, $3=\\dfrac{3E_1}{2}$ e $E_1=2\\ \\text{V}$: **alternativa B**",
  ],
  // ESPCEX 2020 · Q31
  "800054764": [
    "Quando B está prestes a deslizar para a direita, o atrito entre A e B arrasta A para a direita e segura B para a esquerda; em A, esse atrito equilibra a componente horizontal da tração: $f_{AB}=T\\cos\\theta=0{,}6T$.",
    "A componente vertical da tração aperta A contra B, aumentando a normal: $N_A=6+T\\operatorname{sen}\\theta=6+0{,}8T$; na iminência do deslizamento relativo, $f_{AB}=0{,}3N_A$.",
    "Igualando: $0{,}6T=0{,}3(6+0{,}8T)=1{,}8+0{,}24T$, donde $T=5\\ \\text{N}$, $N_A=10\\ \\text{N}$ e $f_{AB}=3\\ \\text{N}$.",
    "Sobre B, a normal do solo vale $20+10=30\\ \\text{N}$ e o atrito máximo com o solo é $0{,}2\\cdot 30=6\\ \\text{N}$; para vencer esse atrito mais os $3\\ \\text{N}$ do contato com A, $F=6+3=9\\ \\text{N}$: **alternativa B**",
  ],
  // ESPCEX 2020 · Q32
  "800054759": [
    "A esfera imersa recebe empuxo para cima: $E=\\rho Vg=1000\\cdot 0{,}020\\cdot 10=200\\ \\text{N}$; como ela pesa $500\\ \\text{N}$, o fio puxa a extremidade A para baixo com $500-200=300\\ \\text{N}$.",
    "Em torno do pino B, o torque dessa tração usa como braço a distância horizontal de A até B: $AB\\cos 45^\\circ=0{,}8\\cdot\\dfrac{\\sqrt{2}}{2}$, gerando torque de $300\\cdot 0{,}8\\cdot\\dfrac{\\sqrt{2}}{2}=120\\sqrt{2}\\ \\text{N}\\cdot\\text{m}$.",
    "A força $\\vec{F}$ é perpendicular a BC, então seu torque em torno de B é simplesmente $F\\cdot BC=0{,}6F$, no sentido contrário.",
    "No equilíbrio, $0{,}6F=120\\sqrt{2}$, logo $F=200\\sqrt{2}\\ \\text{N}$: **alternativa A**",
  ],
  // ESPCEX 2019 · Q1
  "800043586": [
    "As duas pilhas em série fornecem $2V$; pelo desenho, $L_4$ está em série com o conjunto em que $L_1$ e $L_2$, em série entre si, ficam em paralelo com $L_3$.",
    "Chamando de $R$ a resistência de cada lâmpada, o ramo $L_1$–$L_2$ vale $2R$ e, em paralelo com $L_3$, resulta $\\dfrac{2R\\cdot R}{2R+R}=\\dfrac{2R}{3}$; a tensão nesse conjunto é a fração $\\dfrac{2R/3}{R+2R/3}=\\dfrac{2}{5}$ dos $2V$, ou seja, $\\dfrac{4V}{5}$.",
    "Assim, $L_3$ recebe sozinha $\\dfrac{4V}{5}$, enquanto $L_1$ e $L_2$ dividem essa tensão, ficando com $\\dfrac{2V}{5}$ cada uma; como o brilho cresce com a potência dissipada, $L_3$ brilha mais que $L_2$: **alternativa D**",
  ],
  // ESPCEX 2019 · Q2
  "800043592": [
    "No centro de uma espira, $B=\\dfrac{\\mu_0 i}{2R}$; pelo desenho, as correntes circulam em sentidos opostos nas duas espiras, então os campos no centro têm sentidos contrários e se subtraem.",
    "Na espira menor: $B_1=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 6}{2\\cdot 2\\pi}=6\\cdot 10^{-7}\\ \\text{T}$; na maior: $B_2=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 8}{2\\cdot 4\\pi}=4\\cdot 10^{-7}\\ \\text{T}$.",
    "O campo resultante é a diferença: $B=B_1-B_2=(6-4)\\cdot 10^{-7}=2\\cdot 10^{-7}\\ \\text{T}$: **alternativa A**",
  ],
  // ESPCEX 2019 · Q3
  "800043588": [
    "A correia não escorrega, então os pontos da borda das duas polias têm a mesma velocidade linear: $v_A=v_B$.",
    "Como $v=2\\pi Rf$, fica $R_Af_A=R_Bf_B$, ou seja, $60\\cdot 30=20f_B$.",
    "Logo, $f_B=\\dfrac{1800}{20}=90\\ \\text{rpm}$ — a polia menor gira três vezes mais rápido: **alternativa D**",
  ],
  // ESPCEX 2019 · Q4
  "800043596": [
    "Cada polia móvel dobra a força: a corda puxada com $100\\ \\text{N}$ sustenta a primeira polia móvel com $2\\cdot 100=200\\ \\text{N}$ no seu eixo.",
    "Esse eixo puxa a corda da segunda polia móvel com $200\\ \\text{N}$, cujo eixo exerce $400\\ \\text{N}$ sobre a corda da terceira.",
    "Na terceira polia móvel, a corda tem tração de $400\\ \\text{N}$ dos dois lados, sustentando o corpo X com $2\\cdot 400=800\\ \\text{N}$, que é o seu peso.",
    "A mola está em série com essa última corda e sofre a tração de $400\\ \\text{N}$; sua deformação é $x=\\dfrac{400}{50}=8\\ \\text{cm}$: **alternativa D**",
  ],
  // ESPCEX 2019 · Q5
  "800043590": [
    "Marque as posições a partir da extremidade esquerda: o apoio A está a $100-44=56\\ \\text{cm}$, o centro do bloco Y, de $20\\ \\text{cm}$ de largura, a $10\\ \\text{cm}$, o centro da viga a $50\\ \\text{cm}$ e o centro do bloco X, de $8\\ \\text{cm}$ de largura, a $96\\ \\text{cm}$.",
    "Em relação ao apoio, Y está $46\\ \\text{cm}$ à esquerda, o centro da viga $6\\ \\text{cm}$ à esquerda e X $40\\ \\text{cm}$ à direita.",
    "No equilíbrio, os torques dos dois lados se igualam: $20\\cdot 46+10\\cdot 6=P_X\\cdot 40$, ou seja, $920+60=40P_X$.",
    "Portanto, $P_X=\\dfrac{980}{40}=24{,}5\\ \\text{N}$: **alternativa E**",
  ],
  // ESPCEX 2019 · Q6
  "800043589": [
    "Pense na energia interna como um cofre: entra calor de $300\\ \\text{J}$ vindo da fonte e entram mais $600\\ \\text{J}$ de trabalho realizado pelo agente externo ao comprimir o gás.",
    "Como as duas parcelas aumentam a energia do gás, elas se somam: $\\Delta U=Q+W_{\\text{sobre o gás}}=300+600$.",
    "Logo, $\\Delta U=900\\ \\text{J}$: **alternativa A**",
  ],
  // ESPCEX 2019 · Q7
  "800043582": [
    "O ponto antiprincipal A fica a uma distância $2f$ da lente, pois $\\overline{OF}=\\overline{FA}$; é a posição simétrica do ponto A' do outro lado.",
    "Um objeto sobre A tem sua imagem formada sobre A', do lado oposto da lente: imagem real e invertida, como num projetor ajustado no ponto de simetria.",
    "Nessa posição, objeto e imagem estão à mesma distância da lente, então têm o mesmo tamanho: real, invertida e do mesmo tamanho que $\\overline{XY}$: **alternativa A**",
  ],
  // ESPCEX 2019 · Q8
  "800043579": [
    "Em Z, o campo da carga em X aponta ao longo de XZ, afastando-se de X, e o da carga em Y aponta ao longo de YZ, afastando-se de Y: são perpendiculares entre si, pois o triângulo é retângulo em Z.",
    "Os módulos são $E_X=\\dfrac{9\\cdot 10^9\\cdot 6\\cdot 10^{-9}}{(3{,}0\\cdot 10^{-2})^2}=\\dfrac{54}{9\\cdot 10^{-4}}=6\\cdot 10^4\\ \\text{N/C}$ e $E_Y=\\dfrac{9\\cdot 10^9\\cdot 8\\cdot 10^{-9}}{9\\cdot 10^{-4}}=8\\cdot 10^4\\ \\text{N/C}$.",
    "Somando por Pitágoras: $E=\\sqrt{(6\\cdot 10^4)^2+(8\\cdot 10^4)^2}=10\\cdot 10^4=10^5\\ \\text{N/C}$: **alternativa E**",
  ],
  // ESPCEX 2019 · Q9
  "800043594": [
    "Subindo com velocidade constante e sem atrito, a força $F$ apenas equilibra a componente do peso ao longo do plano: $F=mg\\operatorname{sen}60^\\circ$, ou seja, $4=m\\cdot 10\\cdot\\dfrac{\\sqrt{3}}{2}$.",
    "Daí, $m=\\dfrac{8}{10\\sqrt{3}}=\\dfrac{4\\sqrt{3}}{15}\\ \\text{kg}$.",
    "O trabalho do peso no deslocamento de $1{,}6\\ \\text{m}$ ao longo do plano é o negativo da componente do peso vezes a distância: $W_P=-mg\\operatorname{sen}60^\\circ\\cdot 1{,}6=-F\\cdot 1{,}6=-4\\cdot 1{,}6=-6{,}4\\ \\text{J}$, pois o bloco ganha altura.",
    "Portanto, massa de $\\dfrac{4\\sqrt{3}}{15}\\ \\text{kg}$ e trabalho do peso de $-6{,}4\\ \\text{J}$: **alternativa B**",
  ],
  // ESPCEX 2019 · Q10
  "800043587": [
    "Compare com a forma geral $x=A\\cos(\\omega t+\\varphi_0)$: o número que multiplica $t$ dentro do cosseno é a pulsação, $\\omega=\\dfrac{\\pi}{4}\\ \\text{rad/s}$, e o termo somado é a fase inicial, $\\varphi_0=\\pi\\ \\text{rad}$.",
    "O período é o tempo de um ciclo completo: $T=\\dfrac{2\\pi}{\\omega}=\\dfrac{2\\pi}{\\pi/4}=8\\ \\text{s}$.",
    "Logo, pulsação de $\\dfrac{\\pi}{4}\\ \\text{rad/s}$, fase inicial de $\\pi\\ \\text{rad}$ e período de $8\\ \\text{s}$: **alternativa E**",
  ],
  // ESPCEX 2019 · Q11
  "800043580": [
    "Leia o gráfico: a reta parte de $s=3\\ \\text{m}$ em $t=0$ e passa por $s=12\\ \\text{m}$ em $t=3\\ \\text{s}$.",
    "A velocidade é a inclinação da reta: $v=\\dfrac{12-3}{3-0}=3\\ \\text{m/s}$, constante, como pede o movimento uniforme.",
    "Em $t=10\\ \\text{s}$: $s=3+3\\cdot 10=33\\ \\text{m}$: **alternativa C**",
  ],
  // ESPCEX 2019 · Q12
  "800043584": [
    "Na situação 1, a energia mecânica é só cinética: $E_1=\\dfrac{2\\cdot 8^2}{2}=64\\ \\text{J}$.",
    "Na situação 2, o corpo parou $2{,}0\\ \\text{m}$ acima, então sua energia mecânica é só potencial: $E_2=mgh=2\\cdot 10\\cdot 2{,}0=40\\ \\text{J}$.",
    "A diferença foi dissipada pelo atrito na subida: $64-40=24\\ \\text{J}$: **alternativa C**",
  ],
  // ESPCEX 2018 · Q1
  "800032392": [
    "Primeiro o teto de Carnot: convertendo para kelvin, a fonte quente está a $327+273=600\\ \\text{K}$ e a fria a $27+273=300\\ \\text{K}$, então $\\eta_Y=1-\\dfrac{300}{600}=0{,}50$.",
    "A máquina X rende $40\\%$ disso: $\\eta_X=0{,}40\\cdot 0{,}50=0{,}20$, ou seja, de cada $100\\ \\text{J}$ que entram, $20\\ \\text{J}$ viram trabalho e $80\\ \\text{J}$ são rejeitados.",
    "Se o calor rejeitado é $500\\ \\text{J}$ e ele corresponde a $80\\%$ do calor recebido, o calor recebido é $Q=\\dfrac{500}{0{,}80}=625\\ \\text{J}$.",
    "O trabalho é a diferença: $W=625-500=125\\ \\text{J}$: **alternativa B**",
  ],
  // ESPCEX 2018 · Q2
  "800032416": [
    "Pela figura, o ponto C está a $6{,}0\\ \\text{m}$ do fio 1 e a $8{,}0\\ \\text{m}$ do fio 2, e as retas que ligam C aos fios formam ângulo reto em C.",
    "O campo de um fio longo vale $B=\\dfrac{\\mu_0 i}{2\\pi d}$ e é perpendicular à reta que liga o fio ao ponto; como essas retas são perpendiculares entre si, $\\vec{B}_1$ e $\\vec{B}_2$ também são perpendiculares.",
    "Calculando: $B_1=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 6}{2\\pi\\cdot 6}=2\\cdot 10^{-7}\\ \\text{T}$ e $B_2=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 8}{2\\pi\\cdot 8}=2\\cdot 10^{-7}\\ \\text{T}$ — os dois módulos são iguais.",
    "Somando dois vetores perpendiculares de mesmo módulo: $B=\\sqrt{(2\\cdot 10^{-7})^2+(2\\cdot 10^{-7})^2}=2\\sqrt{2}\\cdot 10^{-7}\\ \\text{T}$: **alternativa E**",
  ],
  // ESPCEX 2018 · Q3
  "800032421": [
    "Olhe a figura com calma: as três pilhas em paralelo mantêm a ddp em $25\\ \\text{V}$ (paralelo não soma tensão); $R_1$ está em série com a associação de $R_2$ e $R_3$ em paralelo, o amperímetro mede a corrente total e o voltímetro está sobre o par $R_2$–$R_3$.",
    "O par em paralelo vale $\\dfrac{20\\cdot 20}{20+20}=10\\ \\Omega$; somando com $R_1=10\\ \\Omega$ em série, a resistência total é $20\\ \\Omega$.",
    "A corrente total é $i=\\dfrac{25}{20}=1{,}25\\ \\text{A}$, que é a leitura do amperímetro.",
    "Sobre o par em paralelo caem $V=1{,}25\\cdot 10=12{,}50\\ \\text{V}$, leitura do voltímetro: **alternativa D**",
  ],
  // ESPCEX 2018 · Q4
  "800032422": [
    "Pela figura, a haste tem $4{,}0\\ \\text{m}$: o peso de $20\\ \\text{N}$ está a $1{,}0\\ \\text{m}$ de A, a mola prende em C, a $2{,}0\\ \\text{m}$, o peso de $40\\ \\text{N}$ a $3{,}0\\ \\text{m}$ e o de $60\\ \\text{N}$ na extremidade B; a mola faz $60^\\circ$ com a parede vertical.",
    "Quem segura a haste contra a rotação é a componente vertical da força da mola, $F\\cos 60^\\circ=\\dfrac{F}{2}$, aplicada a $2{,}0\\ \\text{m}$ de A; a componente horizontal não produz torque em torno de A porque atua ao longo da direção da haste.",
    "Equilibrando os torques em torno da articulação A: $\\dfrac{F}{2}\\cdot 2{,}0=20\\cdot 1{,}0+40\\cdot 3{,}0+60\\cdot 4{,}0=380$, logo $F=380\\ \\text{N}$.",
    "Com deformação de $10\\ \\text{cm}=0{,}10\\ \\text{m}$, a constante é $k=\\dfrac{F}{x}=\\dfrac{380}{0{,}10}=3800\\ \\text{N/m}$: **alternativa C**",
  ],
  // ESPCEX 2018 · Q5
  "800032418": [
    "Separe em dois atos: primeiro o choque (curtíssimo, conserva a quantidade de movimento) e depois a subida do conjunto, em que a energia cinética vira altura.",
    "Na subida de $h=80\\ \\text{cm}=0{,}80\\ \\text{m}$, a velocidade logo após o choque satisfaz $\\dfrac{V^2}{2}=gh$, ou seja, $V=\\sqrt{2\\cdot 10\\cdot 0{,}80}=4\\ \\text{m/s}$.",
    "No choque, o projétil de $0{,}100\\ \\text{kg}$ entrega seu momento ao conjunto de $10{,}1\\ \\text{kg}$: $0{,}100\\,v=10{,}1\\cdot 4=40{,}4$.",
    "Logo, $v=\\dfrac{40{,}4}{0{,}100}=404\\ \\text{m/s}$: **alternativa E**",
  ],
  // ESPCEX 2018 · Q6
  "800032419": [
    "Desenhe as forças na subida: o peso puxa para baixo e, como a carga é positiva e o campo aponta para baixo, a força elétrica também puxa para baixo — as duas freiam a esfera.",
    "Os módulos coincidem: peso $mg=10^{-6}\\cdot 10=10^{-5}\\ \\text{N}$ e força elétrica $qE=10^{-3}\\cdot 10^{-2}=10^{-5}\\ \\text{N}$; somadas, dão aceleração de $a=\\dfrac{2\\cdot 10^{-5}}{10^{-6}}=20\\ \\text{m/s}^2$ para baixo, o dobro da gravidade.",
    "Até parar, $0=v_0^2-2ah$, ou seja, $h=\\dfrac{50^2}{2\\cdot 20}=\\dfrac{2500}{40}=62{,}5\\ \\text{m}$: **alternativa C**",
  ],
  // ESPCEX 2018 · Q7
  "800032417": [
    "Imagem direita e maior que o objeto, num espelho esférico, só acontece no espelho côncavo, com o rosto entre o foco e o vértice — é o espelho de maquiagem clássico; o convexo sempre diminui.",
    "O aumento é $A=+3$ (positivo porque a imagem é direita) e vale $A=-\\dfrac{p'}{p}$, logo $p'=-3\\cdot 30=-90\\ \\text{cm}$: imagem virtual, $90\\ \\text{cm}$ atrás do espelho.",
    "Pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{30}+\\dfrac{1}{-90}=\\dfrac{2}{90}$, ou seja, $f=45\\ \\text{cm}$ e o raio de curvatura é $R=2f=90\\ \\text{cm}$, maior que $60\\ \\text{cm}$: **alternativa A**",
  ],
  // ESPCEX 2018 · Q8
  "800032420": [
    "Pense no conjunto como um corpo só: as duas esferas estão totalmente imersas e em equilíbrio, então o empuxo total sobre os dois volumes equilibra o peso total de $1+5=6\\ \\text{kg}$.",
    "Como a densidade do líquido é $1\\ \\text{kg/dm}^3$, o empuxo equilibra $6\\ \\text{kg}$ quando o volume total imerso é $V_A+V_B=6\\ \\text{dm}^3$.",
    "O volume de B sai da sua densidade: $V_B=\\dfrac{m_B}{d_B}=\\dfrac{5}{2{,}5}=2\\ \\text{dm}^3$.",
    "Portanto, $V_A=6-2=4\\ \\text{dm}^3$: **alternativa C**",
  ],
  // ESPCEX 2018 · Q9
  "800032413": [
    "Rendimento é energia útil dividida pela energia total gasta; a útil aqui é a energia potencial que a água ganha ao subir $15\\ \\text{m}$.",
    "A massa de água é $9\\cdot 10^4\\ \\text{L}\\cdot 1\\ \\text{kg/L}=9\\cdot 10^4\\ \\text{kg}$, e o ganho é $E_{\\text{útil}}=mgh=9\\cdot 10^4\\cdot 10\\cdot 15=1{,}35\\cdot 10^7\\ \\text{J}$.",
    "Em $5\\ \\text{h}=18000\\ \\text{s}$, o motor consome $E_{\\text{total}}=1500\\cdot 18000=2{,}7\\cdot 10^7\\ \\text{J}$, exatamente o dobro.",
    "Logo, $\\eta=\\dfrac{1{,}35\\cdot 10^7}{2{,}7\\cdot 10^7}=0{,}50=50\\%$: **alternativa B**",
  ],
  // ESPCEX 2018 · Q10
  "800032414": [
    "A afirmação I é verdadeira: onda mecânica é vibração de matéria (som, onda na corda), então precisa de um meio material para se propagar.",
    "A II é falsa: as ondas eletromagnéticas se propagam no vácuo, mas também atravessam meios materiais, como a luz no vidro e na água.",
    "A III também é falsa: micro-ondas são ondas eletromagnéticas, logo se propagam inclusive no vácuo — é assim que o sinal de satélite chega até nós.",
    "Só a afirmação I está correta: **alternativa A**",
  ],
  // ESPCEX 2018 · Q11
  "800032415": [
    "Leia o gráfico $v\\times t$: a motocicleta mantém $60\\ \\text{km/h}$ constantes (linha horizontal) e o carro parte do repouso e acelera, chegando também a $60\\ \\text{km/h}$ em $t=2\\ \\text{h}$; logo, a I é falsa, pois o movimento da moto é uniforme.",
    "Distância é a área sob o gráfico: até $2\\ \\text{h}$, o carro percorre a área do triângulo, $\\dfrac{2\\cdot 60}{2}=60\\ \\text{km}$, e a moto, a do retângulo, $2\\cdot 60=120\\ \\text{km}$ — a II é verdadeira.",
    "O carro ganha $60\\ \\text{km/h}$ em $2\\ \\text{h}$, ou seja, $30\\ \\text{km/h}$ a cada hora: a III é verdadeira.",
    "Em $t=2\\ \\text{h}$ eles têm a mesma velocidade, mas não a mesma posição ($60\\ \\text{km}$ contra $120\\ \\text{km}$), então a IV é falsa; restam II e III: **alternativa D**",
  ],
  // ESPCEX 2018 · Q12
  "800032412": [
    "No MHS linear, o ponto oscila em torno de uma única posição de equilíbrio, indo e voltando entre dois extremos simétricos — a primeira afirmação já cai.",
    "Sem atrito, a energia mecânica se conserva: ela só troca de forma entre cinética e potencial ao longo do movimento, e seu valor é proporcional ao quadrado da amplitude, não inversamente proporcional a ela.",
    "Período e frequência são inversos um do outro, $T=\\dfrac{1}{f}$, e não diretamente proporcionais.",
    "O que sobra é a marca registrada do MHS: o período depende do sistema (massa e mola, por exemplo), mas não da amplitude da oscilação: **alternativa E**",
  ],
  // ESPCEX 2017 · Q1
  "800025187": [
    "Redesenhe o circuito seguindo os fios: o nó do topo está ligado por fio ao ponto G e o nó da direita está ligado por fio ao ponto F; assim, os três ramos — gerador de $8\\ \\text{V}$ com $2\\ \\Omega$, receptor de $4\\ \\text{V}$ com $4\\ \\Omega$ e resistor de $4\\ \\Omega$ — ficam todos entre os mesmos dois pontos, F e G, com os polos positivos (placa maior) voltados para o lado de F.",
    "Chame de $U$ a ddp entre F e G que o voltímetro mede; as correntes que chegam a F pelos ramos com fonte são $\\dfrac{8-U}{2}$ e $\\dfrac{4-U}{4}$, e a que sai de F pelo resistor de $4\\ \\Omega$ é $\\dfrac{U}{4}$.",
    "No nó, o que chega é igual ao que sai: $\\dfrac{8-U}{2}+\\dfrac{4-U}{4}=\\dfrac{U}{4}$; multiplicando por $4$, $16-2U+4-U=U$, ou seja, $20=4U$.",
    "Portanto, $U=5{,}0\\ \\text{V}$: **alternativa D**",
  ],
  // ESPCEX 2017 · Q1
  "800025919": [
    "Em equilíbrio na piscina, o empuxo equilibra o peso de cada objeto: quem flutua com metade do volume submerso tem $\\rho\\dfrac{V}{2}=m$, e quem está totalmente submerso tem $\\rho V=m$, sendo $\\rho$ a densidade do líquido.",
    "Para A e D, que flutuam pela metade: $V_A=\\dfrac{2m_A}{\\rho}$ e $V_D=\\dfrac{2m_D}{\\rho}$; como $m_A>m_D$, segue $V_A>V_D$.",
    "Para B e C, totalmente submersos: $V_B=\\dfrac{m_B}{\\rho}$ e $V_C=\\dfrac{m_C}{\\rho}$; como $m_B=m_C$, temos $V_B=V_C$.",
    "E como $m_D=m_B$, o volume de D é o dobro do de B: juntando tudo, $V_A>V_D>V_B=V_C$: **alternativa C**",
  ],
  // ESPCEX 2017 · Q2
  "800037774": [
    "Primeiro, quanto o plano inclinado exige: subindo em velocidade constante, a tração total sobre o bloco precisa vencer a componente do peso ao longo do plano mais o atrito, que aponta para baixo porque o bloco sobe.",
    "A componente do peso vale $mg\\operatorname{sen}37^\\circ=100\\cdot 10\\cdot 0{,}60=600\\ \\text{N}$ e o atrito dinâmico, $\\mu mg\\cos 37^\\circ=0{,}50\\cdot 100\\cdot 10\\cdot 0{,}80=400\\ \\text{N}$; no total, são $1000\\ \\text{N}$ para segurar.",
    "Agora o truque das roldanas: são três roldanas móveis em cascata, e cada uma dobra a força — a corda puxada com $F$ sustenta $2F$ na primeira, $4F$ na segunda e $8F$ no bloco.",
    "Então $8F=1000\\ \\text{N}$, ou seja, $F=125\\ \\text{N}$: **alternativa A**",
  ],
  // ESPCEX 2017 · Q3
  "800024358": [
    "O espelho convexo espalha os raios refletidos: eles nunca se encontram na frente do espelho, só os seus prolongamentos se cruzam atrás dele.",
    "Por isso, para um objeto real, a imagem é sempre virtual e direita — é o que permite enxergar um campo de visão bem amplo no retrovisor.",
    "E ela é sempre menor que o objeto, pois o objeto está além do foco virtual em qualquer posição: imagem virtual e menor: **alternativa B**",
  ],
  // ESPCEX 2017 · Q6
  "800047594": [
    "O capacitor carregado guarda energia no campo elétrico entre as armaduras; ao ligá-lo ao resistor, toda essa energia acaba virando calor, sem sobrar nada.",
    "A energia armazenada é $E=\\dfrac{CV^2}{2}$, com $C=2\\ \\mu\\text{F}=2\\cdot 10^{-6}\\ \\text{F}$ e $V=3\\ \\text{V}$.",
    "Calculando: $E=\\dfrac{2\\cdot 10^{-6}\\cdot 3^2}{2}=9{,}0\\cdot 10^{-6}\\ \\text{J}$ transformados em calor no resistor: **alternativa C**",
  ],
  // ESPCEX 2017 · Q7
  "800024107": [
    "O gráfico mostra a velocidade caindo de $6\\ \\text{m/s}$ até zero: o bloco perde toda a energia cinética, e quem faz esse trabalho é a força de atrito.",
    "A energia cinética inicial é $E_c=\\dfrac{mv^2}{2}=\\dfrac{1{,}5\\cdot 6^2}{2}=27\\ \\text{J}$.",
    "Como a final é zero, o trabalho do atrito é $-27\\ \\text{J}$ (negativo porque freia); em valor absoluto, $27\\ \\text{J}$: **alternativa D**",
  ],
  // ESPCEX 2017 · Q8
  "800026042": [
    "A força magnética sobre uma carga é $F=|q|vB\\operatorname{sen}\\theta$, sempre perpendicular ao plano formado pela velocidade e pelo campo — nunca ao longo de um deles.",
    "Se a carga está em repouso, $v=0$ e a força é nula: campo magnético não age sobre carga parada.",
    "Ela é máxima quando velocidade e campo são perpendiculares ($\\operatorname{sen}90^\\circ=1$) e nula quando são paralelos, o contrário do que dizem as outras afirmações: **alternativa B**",
  ],
  // ESPCEX 2017 · Q9
  "800022271": [
    "Primeiro, o calor que a água precisa receber: $Q=mc\\Delta T$, com $m=1000\\ \\text{kg}=10^6\\ \\text{g}$, $c=4{,}0\\ \\text{J/(g}\\cdot^\\circ\\text{C)}$ e $\\Delta T=12{,}0\\ ^\\circ\\text{C}$.",
    "Isso dá $Q=10^6\\cdot 4{,}0\\cdot 12{,}0=4{,}8\\cdot 10^7\\ \\text{J}$ de energia útil.",
    "Mas o sistema só aproveita $60\\%$ do que o painel coleta, então a energia coletada precisa ser maior: $E=\\dfrac{4{,}8\\cdot 10^7}{0{,}60}=8{,}0\\cdot 10^7\\ \\text{J}$: **alternativa E**",
  ],
  // ESPCEX 2017 · Q10
  "800022618": [
    "A partícula positiva, de massa $0{,}1\\ \\text{g}=10^{-4}\\ \\text{kg}$ e carga $+10^{-8}\\ \\text{C}$, gira em torno da carga fixa de $-10^{-8}\\ \\text{C}$ a $10\\ \\text{cm}=0{,}10\\ \\text{m}$ de distância; a atração elétrica é a força que faz o papel de centrípeta.",
    "Igualando as duas: $\\dfrac{k|q_1||q_2|}{r^2}=\\dfrac{mv^2}{r}$, ou seja, $v^2=\\dfrac{k|q_1||q_2|}{mr}$.",
    "Substituindo $k=9\\cdot 10^9\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$: $v^2=\\dfrac{9\\cdot 10^9\\cdot 10^{-8}\\cdot 10^{-8}}{10^{-4}\\cdot 0{,}10}=\\dfrac{9\\cdot 10^{-7}}{10^{-5}}=0{,}09$.",
    "Logo, $v=\\sqrt{0{,}09}=0{,}3\\ \\text{m/s}$: **alternativa A**",
  ],
  // ESPCEX 2017 · Q11
  "800024288": [
    "O equipamento desce como um pêndulo de comprimento $L=3\\ \\text{m}$, partindo do repouso $1{,}20\\ \\text{m}$ acima do ponto mais baixo; sem atrito, a altura vira velocidade.",
    "No ponto mais baixo, $mgh=\\dfrac{mv^2}{2}$, ou seja, $v^2=2gh=2\\cdot 10\\cdot 1{,}20=24\\ \\text{m}^2/\\text{s}^2$.",
    "Nesse ponto, a tração precisa segurar o peso e ainda fornecer a força centrípeta: $T-P=\\dfrac{mv^2}{L}$, com $m=\\dfrac{500}{10}=50\\ \\text{kg}$.",
    "Calculando: $T=500+\\dfrac{50\\cdot 24}{3}=500+400=900\\ \\text{N}$: **alternativa E**",
  ],
  // ESPCEX 2016 · Q1
  "800023737": [
    "Desenhe a normal ao espelho: o raio chega fazendo $30^\\circ$ com a superfície, ou seja, $60^\\circ$ com a normal; na reflexão ele sai com os mesmos $60^\\circ$ do outro lado da normal.",
    "Como o líquido também é horizontal, o raio refletido chega à sua superfície fazendo $60^\\circ$ com a normal, e dentro do líquido ele passa a fazer $30^\\circ$ com a normal.",
    "Pela lei de Snell, $n_{\\text{ar}}\\operatorname{sen}60^\\circ=n\\operatorname{sen}30^\\circ$, isto é, $1\\cdot\\dfrac{\\sqrt{3}}{2}=n\\cdot\\dfrac{1}{2}$.",
    "Isolando, $n=\\sqrt{3}$: **alternativa C**",
  ],
  // ESPCEX 2016 · Q2
  "800021885": [
    "O trem só sai por completo quando a sua traseira abandona o túnel: nesse tempo, a frente do trem percorre o comprimento do túnel mais o comprimento do próprio trem.",
    "Com velocidade constante, esse percurso é $\\Delta s=vt=16\\cdot 50=800\\ \\text{m}$.",
    "Descontando os $150\\ \\text{m}$ do trem, o túnel mede $800-150=650\\ \\text{m}$: **alternativa B**",
  ],
  // ESPCEX 2016 · Q3
  "800024764": [
    "Comece pela barra II: o peso de $200\\ \\text{N}$ está em M, a $3{,}0\\ \\text{m}$ do apoio D, e a extremidade C, a $4{,}0\\ \\text{m}$ de D, apoia-se sobre a barra I; pelo equilíbrio de torques em torno de D, $F_C\\cdot 4{,}0=200\\cdot 3{,}0$, logo $F_C=150\\ \\text{N}$ para cima sobre a barra II.",
    "Pela ação e reação, a barra II empurra a barra I para baixo em B com esses mesmos $150\\ \\text{N}$, a $2{,}0\\ \\text{m}$ do apoio N.",
    "Na barra I, o cone do teto em A, a $4{,}0\\ \\text{m}$ de N, precisa equilibrar esse torque empurrando a barra para baixo: $F_A\\cdot 4{,}0=150\\cdot 2{,}0$, ou seja, $F_A=75\\ \\text{N}$.",
    "Na vertical, o apoio N sustenta as duas forças para baixo: $F_N=75+150=225\\ \\text{N}$; em A e N, respectivamente, $75\\ \\text{N}$ e $225\\ \\text{N}$: **alternativa D**",
  ],
  // ESPCEX 2016 · Q4
  "800040114": [
    "Desenhe as forças no cubo imerso: para baixo, o peso $\\rho Vg$ e a mola distendida puxando com $kx$; para cima, o empuxo $\\rho_0Vg$ e a tração $T$ do fio.",
    "No equilíbrio, $T+\\rho_0Vg=\\rho Vg+kx$, ou seja, $T=Vg(\\rho-\\rho_0)+kx$.",
    "A roldana A é móvel e o mesmo fio a sustenta pelos dois lados, cada um com tração $T$; para equilibrar a força aplicada no seu eixo, $F=2T$.",
    "Portanto, $F=2\\left[Vg(\\rho-\\rho_0)+kx\\right]$: **alternativa E**",
  ],
  // ESPCEX 2016 · Q5
  "800040381": [
    "É uma malha única: o gerador de $8\\ \\text{V}$ empurra a corrente e o receptor de $6\\ \\text{V}$ segura, então sobram $8-6=2\\ \\text{V}$ para os resistores.",
    "Os resistores estão em série: $3+4+3=10\\ \\Omega$, e a corrente da malha é $i=\\dfrac{2}{10}=0{,}20\\ \\text{A}$.",
    "No resistor de $4\\ \\Omega$, a potência dissipada é $P=Ri^2=4\\cdot(0{,}20)^2=4\\cdot 0{,}04=0{,}16\\ \\text{W}$: **alternativa A**",
  ],
  // ESPCEX 2016 · Q6
  "800025488": [
    "Partindo do repouso com aceleração constante, o deslocamento é $\\Delta s=\\dfrac{at^2}{2}$; com $9\\ \\text{m}$ em $3\\ \\text{s}$, vem $9=\\dfrac{a\\cdot 9}{2}$, ou seja, $a=2\\ \\text{m/s}^2$.",
    "A força vale $F=ma=4\\cdot 2=8\\ \\text{N}$, e o seu impulso em $3\\ \\text{s}$ é $I=F\\Delta t=8\\cdot 3=24\\ \\text{N}\\cdot\\text{s}$.",
    "A velocidade final é $v=at=2\\cdot 3=6\\ \\text{m/s}$, e a quantidade de movimento, $p=mv=4\\cdot 6=24\\ \\text{kg}\\cdot\\text{m/s}$ — igual ao impulso, como manda o teorema: **alternativa C**",
  ],
  // ESPCEX 2016 · Q7
  "800040391": [
    "Pela regra da mão direita, no centro da espira o campo do fio da esquerda, com corrente para cima, aponta para dentro da página; o do fio da direita, com corrente para baixo, também aponta para dentro da página — eles se somam.",
    "Cada fio está a $3R$ do centro, então $B_{\\text{fios}}=\\dfrac{\\mu_0i_1}{2\\pi\\cdot 3R}+\\dfrac{\\mu_0i_2}{2\\pi\\cdot 3R}=\\dfrac{\\mu_0(i_1+i_2)}{6\\pi R}$, para dentro da página.",
    "Para anular, a espira precisa produzir campo de mesmo módulo para fora da página, o que pede corrente no sentido anti-horário; no centro, $B_{\\text{espira}}=\\dfrac{\\mu_0i}{2R}$.",
    "Igualando os módulos, $\\dfrac{\\mu_0i}{2R}=\\dfrac{\\mu_0(i_1+i_2)}{6\\pi R}$, donde $i=\\dfrac{i_1+i_2}{3\\pi}$, no sentido anti-horário: **alternativa E**",
  ],
  // ESPCEX 2016 · Q8
  "800037673": [
    "Comprimir é diminuir o volume do gás, e o trabalho realizado sobre ele entra como energia interna, pois o processo é adiabático e não há troca de calor.",
    "Energia interna maior num gás perfeito significa temperatura maior: o gás esquenta ao ser comprimido.",
    "Com volume menor e temperatura maior, a pressão também aumenta: volume diminuiu, temperatura e pressão aumentaram: **alternativa D**",
  ],
  // ESPCEX 2016 · Q9
  "800024294": [
    "Subindo com velocidade constante, o trabalho útil é o de vencer o peso: $W=mgh$, com $m=6\\ \\text{ton}=6000\\ \\text{kg}$.",
    "Então $W=6000\\cdot 10\\cdot 20=1{,}2\\cdot 10^6\\ \\text{J}$.",
    "A potência média é esse trabalho dividido pelo tempo: $P=\\dfrac{1{,}2\\cdot 10^6}{10}=1{,}2\\cdot 10^5\\ \\text{W}=120\\ \\text{kW}$: **alternativa A**",
  ],
  // ESPCEX 2016 · Q11
  "800024098": [
    "Sem atrito, a energia mecânica se conserva: a energia potencial gravitacional do ponto de partida vira energia potencial elástica na compressão máxima da mola, quando a esfera para por um instante.",
    "Assim, $mgh=\\dfrac{kx^2}{2}$, isto é, $0{,}8\\cdot 10\\cdot 4=\\dfrac{400x^2}{2}$, ou $32=200x^2$.",
    "Logo, $x^2=0{,}16$ e $x=0{,}40\\ \\text{m}=40\\ \\text{cm}$: **alternativa E**",
  ],
  // ESPCEX 2016 · Q12
  "800022092": [
    "Em equilíbrio, a força elétrica precisa cancelar o peso: ela aponta para cima, no mesmo sentido do campo, e isso só acontece se a carga for positiva.",
    "Igualando os módulos, $|q|E=mg$, com $m=10^{-6}\\ \\text{kg}$, $g=10\\ \\text{m/s}^2$ e $E=10^5\\ \\text{N/C}$.",
    "Então $|q|=\\dfrac{10^{-6}\\cdot 10}{10^5}=10^{-10}\\ \\text{C}=10^{-4}\\ \\mu\\text{C}$, e a carga é positiva: **alternativa D**",
  ],
  // ESPCEX 2015 · id 800004512
  "800004512": [
    "Faça o balanço de energia até a entrada do looping: a queda de $40\\ \\text{m}$ rende $mg\\cdot 40$, mas o atrito no trecho BC consome $\\mu mg\\cdot 40=0{,}25\\cdot mg\\cdot 40=mg\\cdot 10$; sobra $\\dfrac{mv_C^2}{2}=mg\\cdot 30$, ou seja, $v_C^2=600\\ \\text{m}^2/\\text{s}^2$.",
    "Subindo até o topo do looping, a $2R$ de altura, a velocidade cai para $v_{\\text{topo}}^2=v_C^2-4gR=600-40R$.",
    "Para não perder o contato no topo, é preciso pelo menos $v_{\\text{topo}}^2=gR=10R$, quando só o peso faz o papel de centrípeta.",
    "No limite, $600-40R=10R$, donde $50R=600$ e $R=12\\ \\text{m}$, o maior raio possível: **alternativa C**",
  ],
  // ESPCEX 2015 · id 800005177
  "800005177": [
    "Não enxergar bem de perto, com o ponto próximo afastado além dos $25\\ \\text{cm}$, é hipermetropia: a imagem se formaria atrás da retina, e a correção pede lente convergente, que ajuda a focalizar antes.",
    "A vergência é o inverso da distância focal: $V=\\dfrac{1}{f}$, com $f$ em metros.",
    "Com $V=2{,}0$ dioptrias, $f=\\dfrac{1}{2{,}0}=0{,}50\\ \\text{m}=50\\ \\text{cm}$: lentes convergentes de $50\\ \\text{cm}$: **alternativa D**",
  ],
  // ESPCEX 2015 · id 800022093
  "800022093": [
    "Monte a função horária com os sinais da orientação: posição inicial $40\\ \\text{m}$, velocidade inicial $-30\\ \\text{m/s}$ (contra o sentido positivo) e aceleração $+10\\ \\text{m/s}^2$.",
    "Assim, $s=40-30t+\\dfrac{10t^2}{2}=40-30t+5t^2$.",
    "Em $t=4\\ \\text{s}$: $s=40-120+5\\cdot 16=40-120+80=0\\ \\text{m}$: **alternativa A**",
  ],
  // ESPCEX 2015 · id 800022094
  "800022094": [
    "Desenhe as três forças na esfera: o peso para baixo, a tração ao longo do fio inclinado de $\\theta$ da vertical e a força elétrica horizontal, empurrando a esfera para longe da placa onde o fio está preso.",
    "Do triângulo de forças, $\\operatorname{tg}\\theta=\\dfrac{F_{\\text{el}}}{P}=\\dfrac{qE}{mg}$, com $\\operatorname{tg}\\theta=\\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}=\\dfrac{0{,}6}{0{,}8}=0{,}75$.",
    "Então $qE=0{,}75\\cdot mg=0{,}75\\cdot 0{,}1\\cdot 10=0{,}75\\ \\text{N}$ e $E=\\dfrac{0{,}75}{1{,}5\\cdot 10^{-6}}=5\\cdot 10^5\\ \\text{N/C}$.",
    "Como a carga é positiva e a força elétrica aponta da esquerda para a direita, o campo é horizontal, da esquerda para a direita: **alternativa B**",
  ],
  // ESPCEX 2015 · id 800022272
  "800022272": [
    "Primeiro é preciso esquentar os $4{,}0$ litros, ou seja, $4{,}0\\ \\text{kg}$ de água, de $20\\ ^\\circ\\text{C}$ até $100\\ ^\\circ\\text{C}$: $Q_1=mc\\Delta\\theta=4{,}0\\cdot 4\\cdot 80=1280\\ \\text{kJ}$.",
    "Depois, vaporizar $2{,}0\\ \\text{kg}$ pede $Q_2=mL=2{,}0\\cdot 2230=4460\\ \\text{kJ}$; no total, $Q=1280+4460=5740\\ \\text{kJ}$.",
    "O resistor dissipa $P=\\dfrac{E^2}{R}=\\dfrac{50^2}{1}=2500\\ \\text{W}$, toda essa energia indo para a água.",
    "O tempo é $\\Delta t=\\dfrac{Q}{P}=\\dfrac{5740\\cdot 10^3}{2500}=2296\\ \\text{s}$: **alternativa D**",
  ],
  // ESPCEX 2015 · id 800023782
  "800023782": [
    "Olhe a rede entre A e B: são três caminhos em paralelo, cada um com dois resistores em série, $R+R=2\\ \\Omega$ por caminho.",
    "Três resistores iguais de $2\\ \\Omega$ em paralelo equivalem a $R_{AB}=\\dfrac{2}{3}\\ \\Omega$.",
    "No circuito todo, esse equivalente está em série com o resistor de $1{,}0\\ \\Omega$ junto à fonte: $R_{\\text{total}}=\\dfrac{2}{3}+1=\\dfrac{5}{3}\\ \\Omega$, e a corrente que sai da fonte é $i=\\dfrac{5{,}0}{5/3}=3{,}0\\ \\text{A}$.",
    "A diferença de potencial entre A e B é a queda no equivalente: $V_{AB}=iR_{AB}=3{,}0\\cdot\\dfrac{2}{3}=2{,}0\\ \\text{V}$: **alternativa B**",
  ],
  // ESPCEX 2015 · id 800024100
  "800024100": [
    "Separe o lançamento: na vertical, a componente inicial da velocidade se gasta até zerar no topo; por Torricelli, $v_{0y}^2=2gH=2\\cdot 10\\cdot 8{,}45=169$, logo $v_{0y}=13\\ \\text{m/s}$.",
    "O tempo de subida é $t_{\\text{subida}}=\\dfrac{v_{0y}}{g}=\\dfrac{13}{10}=1{,}3\\ \\text{s}$, e o voo inteiro dura o dobro: $2{,}6\\ \\text{s}$.",
    "Na horizontal não há aceleração, e a velocidade é a do topo, $9{,}0\\ \\text{m/s}$; o alcance é $A=9{,}0\\cdot 2{,}6=23{,}4\\ \\text{m}$: **alternativa D**",
  ],
  // ESPCEX 2015 · id 800025180
  "800025180": [
    "Pela simetria da estrutura, cada peça sustenta metade do cilindro: a componente vertical da força de contato de cada lado vale $\\dfrac{1000}{2}=500\\ \\text{N}$.",
    "Como as peças formam $90^\\circ$ entre si e estão simétricas, cada uma está inclinada de $45^\\circ$, e a força de contato, perpendicular à peça, também faz $45^\\circ$ com a vertical.",
    "A $45^\\circ$, componente horizontal e vertical têm o mesmo módulo: a horizontal também vale $500\\ \\text{N}$, empurrando cada peça para fora.",
    "É o cabo DE, horizontal, que segura esse empurrão, então a sua tensão é $T=500\\ \\text{N}$: **alternativa C**",
  ],
  // ESPCEX 2015 · id 800039537
  "800039537": [
    "Na colisão, a quantidade de movimento se conserva em cada direção: o caminhão 1 traz $p_1=2000\\cdot 30=60000\\ \\text{kg}\\cdot\\text{m/s}$ numa direção e o caminhão 2 traz $p_2=4000\\cdot 20=80000\\ \\text{kg}\\cdot\\text{m/s}$ na perpendicular.",
    "Somando os vetores perpendiculares, $p=\\sqrt{60000^2+80000^2}=100000\\ \\text{kg}\\cdot\\text{m/s}$ — um triângulo $3$-$4$-$5$ disfarçado.",
    "Unidos, os dois somam $6000\\ \\text{kg}$, então $v=\\dfrac{100000}{6000}\\approx 16{,}7\\ \\text{m/s}$, que vezes $3{,}6$ dá $60\\ \\text{km/h}$: **alternativa C**",
  ],
  // ESPCEX 2015 · Q31
  "800047577": [
    "Na esfera, o peso $\\rho Vg$ para baixo é aliviado pelo empuxo dos dois líquidos: $0{,}6\\rho_1Vg$ da parte imersa no líquido 1 mais $0{,}4\\rho_2Vg$ da parte no líquido 2; o que sobra é segurado pela corda BC, com tração $T_{BC}=Vg(\\rho-0{,}6\\rho_1-0{,}4\\rho_2)$.",
    "No nó B, essa tração puxa para baixo, a mola puxa na horizontal e a corda AB, inclinada de $60^\\circ$ da vertical, segura o conjunto.",
    "Na vertical, só a componente da tração de AB equilibra o puxão de BC: $T_{AB}\\cos 60^\\circ=T_{BC}$, ou seja, $T_{AB}\\cdot\\dfrac{1}{2}=T_{BC}$.",
    "Portanto, $T_{AB}=2Vg(\\rho-0{,}6\\rho_1-0{,}4\\rho_2)$: **alternativa E**",
  ],
  // ESPCEX 2014 · 800040297
  "800040297": [
    "Pense no balanço como um pêndulo simples de comprimento $L=1{,}60\\ \\text{m}$: para oscilações de pequeno ângulo, o período depende só de $L$ e de $g$ — nem da massa da criança, nem da altura que ela atinge.",
    "A fórmula é $T=2\\pi\\sqrt{\\dfrac{L}{g}}=2\\pi\\sqrt{\\dfrac{1{,}60}{10}}=2\\pi\\sqrt{0{,}16}=2\\pi\\cdot 0{,}40$.",
    "Logo, uma oscilação completa leva $T=0{,}8\\pi\\ \\text{s}$ (a frequência seria $\\dfrac{1}{0{,}8\\pi}\\approx 0{,}40\\ \\text{Hz}$, e os $80\\ \\text{cm}$ são a altura em relação ao solo, não a amplitude): **alternativa C**",
  ],
  // ESPCEX 2014 · Q1
  "800037811": [
    "Para a luz ficar presa dentro da fibra, o núcleo precisa ser mais refringente que a casca: o feixe vai do meio mais refringente para o menos refringente, ao contrário do que diz a afirmativa I.",
    "A reflexão total só acontece quando o ângulo de incidência $\\alpha$ supera o ângulo limite da superfície — se fosse inferior, parte da luz refrataria para a casca; logo, a afirmativa II também é falsa.",
    "O ângulo limite é dado por $\\operatorname{sen}L=\\dfrac{n_{\\text{casca}}}{n_{\\text{núcleo}}}$, ou seja, depende dos dois índices de refração: afirmativa III correta.",
    "E, havendo reflexão total, não há raio refratado para a casca: afirmativa IV correta. Restam III e IV: **alternativa B**",
  ],
  // ESPCEX 2014 · Q2
  "800040112": [
    "Imagine a superfície do líquido como uma única lâmina: nos vasos comunicantes abertos, todos os pontos da superfície estão sob a mesma pressão atmosférica.",
    "Se um vaso estivesse com o nível mais alto, a pressão na base da ligação seria maior desse lado e empurraria líquido para os outros até igualar.",
    "No equilíbrio, portanto, os três níveis ficam na mesma altura, qualquer que seja a largura de cada vaso: $h_F=h_G=h_H$: **alternativa A**",
  ],
  // ESPCEX 2014 · Q3
  "800040310": [
    "Leia o perfil da onda no gráfico: há crista em $x=0$, vale em $x=2{,}0\\ \\text{m}$ e nova crista em $x=4{,}0\\ \\text{m}$; de crista a crista vai um comprimento de onda, $\\lambda=4{,}0\\ \\text{m}$.",
    "A boia volta ao ponto mais alto a cada $8\\ \\text{s}$, ou seja, esse é o período da onda: $T=8\\ \\text{s}$.",
    "A velocidade de propagação é $v=\\dfrac{\\lambda}{T}=\\dfrac{4{,}0}{8}=0{,}50\\ \\text{m/s}$: **alternativa D**",
  ],
  // ESPCEX 2014 · Q4
  "800040113": [
    "Primeiro ache a constante da mola: sem água, o peso $Mg=40\\cdot 10=400\\ \\text{N}$ deforma $5\\ \\text{cm}=0{,}05\\ \\text{m}$, logo $k=\\dfrac{400}{0{,}05}=8000\\ \\text{N/m}$.",
    "Com metade do cubo submersa, o empuxo ajuda a sustentar: o volume do cubo é $(0{,}40)^3=0{,}064\\ \\text{m}^3$, metade é $0{,}032\\ \\text{m}^3$ e $E=1000\\cdot 0{,}032\\cdot 10=320\\ \\text{N}$.",
    "Sobra para a mola segurar $400-320=80\\ \\text{N}$, o que deforma $x=\\dfrac{80}{8000}=0{,}010\\ \\text{m}=1{,}0\\ \\text{cm}$: **alternativa E**",
  ],
  // ESPCEX 2014 · Q5
  "800005764": [
    "Desenhe as forças magnéticas: em cada lado, $F=BiL=0{,}05\\cdot 6{,}0\\cdot 0{,}18=0{,}054\\ \\text{N}$, perpendicular ao lado, com o campo entrando no plano da espira.",
    "No lado horizontal, a corrente vai para a esquerda e a força aponta para baixo; nos lados inclinados, as forças apontam para fora do triângulo, com componente vertical para cima de $F\\cos 60^\\circ=0{,}054\\cdot 0{,}50=0{,}027\\ \\text{N}$ em cada um.",
    "Somando: para cima, $2\\cdot 0{,}027=0{,}054\\ \\text{N}$, exatamente o empurrão para baixo do lado horizontal — as forças magnéticas se cancelam (as componentes horizontais também).",
    "Restam o peso e as duas trações: $2T=mg=0{,}004\\cdot 10=0{,}04\\ \\text{N}$, ou seja, $T=0{,}02\\ \\text{N}$ em cada corda: **alternativa B**",
  ],
  // ESPCEX 2014 · Q6
  "800047708": [
    "Conte as polias móveis do desenho: são três, e cada uma divide a força por dois; assim, a corda presa em $B$ puxa a barra para cima com apenas $\\dfrac{P}{2^3}=\\dfrac{P}{8}$.",
    "Para a barra ficar horizontal em equilíbrio, os torques em relação à articulação $A$ devem se cancelar: o torque da força $F$, para baixo a uma distância $AX$, iguala o torque da corda em $B$, a uma distância $L$.",
    "Então $F\\cdot AX=\\dfrac{P}{8}\\cdot L$, e isolando a distância: $AX=\\dfrac{P\\cdot L}{8\\cdot F}$: **alternativa A**",
  ],
  // ESPCEX 2014 · Q8
  "800047710": [
    "Desenhe a escada: $5\\ \\text{m}$ de comprimento, pé a $4\\ \\text{m}$ da parede, logo o topo está a $3\\ \\text{m}$ de altura (triângulo $3$-$4$-$5$); a parede sem atrito empurra a escada horizontalmente com força $N_B$, e o atrito no piso segura com $f=N_B$.",
    "O torque em relação ao pé $A$ equilibra: $N_B\\cdot 3$ (força da parede, a $3\\ \\text{m}$ de altura) contra o peso do trabalhador, a $4\\ \\text{m}$ horizontais de $A$, e o da escada, cujo centro fica a $2\\ \\text{m}$: $3N_B=700\\cdot 4+100\\cdot 2=3000$, donde $N_B=1000\\ \\text{N}$.",
    "A normal do piso sustenta os dois pesos: $N_A=(70+10)\\cdot 10=800\\ \\text{N}$; na iminência de deslizar, $f=\\mu_e N_A$.",
    "Portanto $\\mu_e=\\dfrac{1000}{800}=1{,}25$: **alternativa E**",
  ],
  // ESPCEX 2014 · Q10
  "800004724": [
    "Redesenhe o circuito: há dois ramos em paralelo, $R_1+R_2=0{,}3+0{,}6=0{,}9\\ \\Omega$ em cima e $R_3+R_4=0{,}6+0{,}3=0{,}9\\ \\Omega$ embaixo, e esse conjunto está em série com $R_5=0{,}15\\ \\Omega$ e o amperímetro.",
    "O paralelo vale $\\dfrac{0{,}9}{2}=0{,}45\\ \\Omega$; somando $R_5$, a resistência total é $0{,}60\\ \\Omega$ e a corrente total, que o amperímetro lê, é $i=\\dfrac{1{,}5}{0{,}60}=2{,}50\\ \\text{A}$.",
    "Como os ramos são iguais, cada um carrega metade: $1{,}25\\ \\text{A}$; no ramo de cima, a queda em $R_1$ é $1{,}25\\cdot 0{,}3=0{,}375\\ \\text{V}$ e, no de baixo, a queda em $R_3$ é $1{,}25\\cdot 0{,}6=0{,}750\\ \\text{V}$.",
    "O voltímetro liga os pontos médios dos dois ramos, então lê a diferença dessas quedas: $0{,}750-0{,}375=0{,}375\\ \\text{V}$; leituras de $0{,}375\\ \\text{V}$ e $2{,}50\\ \\text{A}$: **alternativa A**",
  ],
  // ESPCEX 2014 · Q11
  "800003695": [
    "A balança não mede o peso, e sim a força normal que ela exerce sobre a pessoa; acelerando para cima, essa força precisa vencer o peso e ainda fornecer a aceleração.",
    "Pela segunda lei de Newton: $N-mg=ma$, ou seja, $N=m(g+a)=80\\cdot(10+2{,}0)=80\\cdot 12$.",
    "A balança indica $N=960\\ \\text{N}$: **alternativa D**",
  ],
  // ESPCEX 2014 · Q12
  "800022732": [
    "Leia o gráfico: $F$ está a $2{,}0\\cdot 10^5\\ \\text{N/m}^2$ e $0{,}15\\ \\text{m}^3$, $G$ a $0{,}50\\ \\text{m}^3$, $H$ a $1{,}0\\cdot 10^5\\ \\text{N/m}^2$ e $1{,}0\\ \\text{m}^3$, e $I$ a $0{,}25\\ \\text{m}^3$; num ciclo fechado, a variação total de energia interna é zero.",
    "Em $FG$, expansão isobárica: o trabalho é $W_{FG}=2{,}0\\cdot 10^5\\cdot(0{,}50-0{,}15)=70\\ \\text{kJ}$ e, recebendo $200\\ \\text{kJ}$ de calor, $\\Delta U_{FG}=200-70=130\\ \\text{kJ}$; em $GH$, isotérmica, $\\Delta U_{GH}=0$.",
    "Em $HI$, compressão isobárica: $W_{HI}=1{,}0\\cdot 10^5\\cdot(0{,}25-1{,}0)=-75\\ \\text{kJ}$ e, perdendo $220\\ \\text{kJ}$ de calor, $\\Delta U_{HI}=-220-(-75)=-145\\ \\text{kJ}$.",
    "Para o ciclo fechar com variação total nula, $\\Delta U_{IF}=-130-0+145=15\\ \\text{kJ}$: **alternativa C**",
  ],
  // ESPCEX 2013 · Q21
  "800004648": [
    "As tomadas estão em paralelo, então as potências se somam; o disjuntor de $25\\ \\text{A}$ em $127\\ \\text{V}$ suporta no máximo $P=127\\cdot 25=3175\\ \\text{W}$.",
    "Some cada combinação: micro-ondas, lava-louça e geladeira dão $2000+1500+250=3750\\ \\text{W}$, acima do limite; as demais ficam abaixo ($1950$, $2450$, $1050$ e $2800\\ \\text{W}$).",
    "Só a primeira combinação desarma o disjuntor: **alternativa A**",
  ],
  // ESPCEX 2013 · Q22
  "800022273": [
    "Calcule a água do mês: são $4$ pessoas $\\cdot\\ 80\\ \\text{L}$ por dia $\\cdot\\ 30$ dias $=9600\\ \\text{L}$, ou seja, $9600\\ \\text{kg}=9{,}6\\cdot 10^6\\ \\text{g}$ para aquecer de $20^\\circ\\text{C}$ a $60^\\circ\\text{C}$.",
    "O calor necessário é $Q=mc\\Delta T=9{,}6\\cdot 10^6\\cdot 4{,}2\\cdot 40\\approx 1{,}61\\cdot 10^9\\ \\text{J}$ no mês.",
    "Cada metro quadrado recebe $2{,}016\\cdot 10^8\\ \\text{J}$ no mês, mas só metade vira aquecimento: $1{,}008\\cdot 10^8\\ \\text{J/m}^2$ úteis.",
    "A área necessária é $A=\\dfrac{1{,}61\\cdot 10^9}{1{,}008\\cdot 10^8}=16{,}0\\ \\text{m}^2$: **alternativa E**",
  ],
  // ESPCEX 2013 · Q23
  "800004979": [
    "Com a chave aberta, $L_1$ e $L_2$ estão em série sob as duas pilhas ($2V$): cada uma fica com $V$ e corrente $\\dfrac{V}{R}$, enquanto $L_3$ está apagada.",
    "Ao fechar a chave, $L_3$ entra em paralelo com $L_2$; esse paralelo vale $\\dfrac{R}{2}$ e fica em série com $L_1$, totalizando $\\dfrac{3R}{2}$.",
    "A corrente de $L_1$ passa a $\\dfrac{2V}{3R/2}=\\dfrac{4V}{3R}$, maior que antes; a tensão sobre o paralelo cai para $\\dfrac{2V}{3}$, então $L_2$ diminui e $L_3$, que estava apagada, passa a conduzir.",
    "Duas lâmpadas têm a corrente aumentada, $L_1$ e $L_3$: **alternativa A**",
  ],
  // ESPCEX 2013 · Q24
  "800047848": [
    "Flutuando em equilíbrio, o peso do cubo iguala o empuxo: o que importa é a fração submersa do volume.",
    "A parte submersa tem $32\\ \\text{cm}$ dos $40\\ \\text{cm}$ de aresta, ou seja, $\\dfrac{32}{40}=0{,}80$ do volume está dentro da água.",
    "Logo, a densidade do cubo é $0{,}80$ da densidade da água: $0{,}80\\ \\dfrac{\\text{g}}{\\text{cm}^3}$: **alternativa E**",
  ],
  // ESPCEX 2013 · Q25
  "800004767": [
    "O peso de $800\\ \\text{N}$ atua no centro do portão, a $0{,}80\\ \\text{m}$ (metade da largura de $1{,}60\\ \\text{m}$) da linha das dobradiças, tendendo a girar o portão para fora do muro.",
    "Quem segura esse giro é o par de forças horizontais das dobradiças, separadas por $1{,}60\\ \\text{m}$: uma empurra num sentido, a outra no oposto, formando um binário de momento $H\\cdot 1{,}60$.",
    "Equilibrando os momentos: $H\\cdot 1{,}60=800\\cdot 0{,}80=640$, donde $H=400\\ \\text{N}$ em cada dobradiça: **alternativa C**",
  ],
  // ESPCEX 2013 · Q26
  "800040004": [
    "A carga $Q$ é atraída pela carga $-q$ ao longo do próprio fio que a prende em $A$ (a $30^\\circ$ da vertical), então a tração nesse fio vale a força elétrica: $F_e=\\dfrac{K_0Qq}{d^2}$, puxando $A$ para baixo com componente vertical $F_e\\cos 30^\\circ$.",
    "Do outro lado, o fio $BC$ faz $60^\\circ$ com a vertical e puxa $B$ para baixo com componente vertical $T_{BC}\\cos 60^\\circ=\\dfrac{T_{BC}}{2}$.",
    "No equilíbrio da barra, os torques em relação ao apoio $O$ se cancelam; como $BO$ é o triplo de $AO$, o lado $B$ tem o triplo de alavanca: $F_e\\cdot\\dfrac{\\sqrt{3}}{2}\\cdot AO=\\dfrac{T_{BC}}{2}\\cdot 3\\,AO$.",
    "Isolando, $T_{BC}=\\dfrac{\\sqrt{3}}{3}F_e=\\dfrac{\\sqrt{3}K_0Qq}{3d^2}$: **alternativa C**",
  ],
  // ESPCEX 2013 · Q27
  "800047850": [
    "A corda puxa o trabalhador em direção à polia, inclinada de $\\theta$: a componente horizontal, $T\\cos\\theta=0{,}8T$, tenta arrastá-lo, e a vertical, $T\\operatorname{sen}\\theta=0{,}6T$, alivia o peso sobre o chão.",
    "A normal fica $N=700-0{,}6T$ e o atrito máximo é $\\mu_e N=1{,}0\\cdot(700-0{,}6T)$; no limite de deslizar, $0{,}8T=700-0{,}6T$.",
    "Daí $1{,}4T=700$ e $T=500\\ \\text{N}$; como cada telha pesa $2\\cdot 10=20\\ \\text{N}$, são $\\dfrac{500}{20}=25$ telhas: **alternativa B**",
  ],
  // ESPCEX 2013 · Q28
  "800047852": [
    "Use a regra da mão direita em cada fonte: o fio $B$, com corrente para cima, cria em $O$ (a $2{,}0\\ \\text{m}$ à sua direita) campo entrando no plano, de módulo $\\dfrac{\\mu_0 i}{2\\pi\\cdot 2}=1{,}0\\cdot 10^{-7}\\ \\text{T}$.",
    "O fio $A$, com corrente para baixo e a $4{,}0\\ \\text{m}$ de $O$, cria campo saindo do plano, de módulo $\\dfrac{\\mu_0 i}{2\\pi\\cdot 4}=0{,}5\\cdot 10^{-7}\\ \\text{T}$.",
    "A espira, percorrida no sentido anti-horário, cria no centro campo saindo do plano: $B=\\dfrac{\\mu_0 i}{2R}=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 1}{2\\cdot\\pi/4}=8{,}0\\cdot 10^{-7}\\ \\text{T}$.",
    "Somando com os sinais (saindo positivo): $8{,}0+0{,}5-1{,}0=7{,}5$, ou seja, $7{,}5\\cdot 10^{-7}\\ \\text{T}$: **alternativa D**",
  ],
  // ESPCEX 2013 · Q29
  "800015797": [
    "Separe o movimento: na horizontal, a esfera mantém $5\\ \\text{m/s}$ e percorre $5\\ \\text{m}$, levando $t=\\dfrac{5}{5}=1\\ \\text{s}$ até o solo.",
    "Nesse $1\\ \\text{s}$ de queda, a gravidade constrói a componente vertical $v_y=gt=10\\cdot 1=10\\ \\text{m/s}$.",
    "Combinando as componentes perpendiculares: $v=\\sqrt{5^2+10^2}=\\sqrt{125}=5\\sqrt{5}\\ \\text{m/s}$: **alternativa E**",
  ],
  // ESPCEX 2013 · Q30
  "800037807": [
    "Para raios quase verticais (ângulos pequenos), a profundidade aparente é a profundidade real reduzida pela razão entre os índices: a luz sai da água para o ar e se afasta da normal, fazendo a fonte parecer mais rasa.",
    "A relação é $h=H\\cdot\\dfrac{n_{\\text{ar}}}{n_{\\text{água}}}=1{,}33\\cdot\\dfrac{1}{1{,}33}$.",
    "Logo, a fonte parece estar a $h=1{,}00\\ \\text{m}$ de profundidade: **alternativa B**",
  ],
  // ESPCEX 2013 · Q31
  "800039392": [
    "No choque, o projétil se aloja no bloco: a quantidade de movimento se conserva, $mv=(M+m)V$, ou seja, $0{,}020\\cdot 200=0{,}200\\cdot V$ e o conjunto sai com $V=20\\ \\text{m/s}$.",
    "A energia cinética do conjunto é $\\dfrac{1}{2}\\cdot 0{,}200\\cdot 20^2=40\\ \\text{J}$, e é ela que vai virar energia potencial elástica na compressão máxima.",
    "Então $\\dfrac{1}{2}kx^2=40$, isto é, $\\dfrac{1}{2}\\cdot 2\\cdot 10^3\\cdot x^2=40$, donde $x^2=0{,}04$ e $x=0{,}20\\ \\text{m}=20{,}0\\ \\text{cm}$: **alternativa D**",
  ],
  // ESPCEX 2013 · Q32
  "800040296": [
    "Compare $x=8\\cos(8\\pi t)$ com a forma geral do MHS, $x=A\\cos(\\omega t)$: a amplitude é $8\\ \\text{cm}$ e a frequência angular é $\\omega=8\\pi\\ \\text{rad/s}$.",
    "Como $\\omega=2\\pi f$, temos $f=\\dfrac{8\\pi}{2\\pi}=4\\ \\text{Hz}$.",
    "A peneira executa $4$ oscilações a cada segundo: **alternativa B**",
  ],
// ESPCEX 2012 · Q1
"800040561": [
  "Desenhe a velocidade entrando perpendicular ao campo magnético: a força magnética é sempre perpendicular aos dois, como a regra da mão espalmada mostra.",
  "A fórmula carrega o sinal da carga: $\\vec{F} = q\\,\\vec{v} \\times \\vec{B}$. Trocando o sinal de $q$, a força inverte o sentido, sem mudar a direção.",
  "Como $Q_A > 0$ e $Q_B < 0$, com a mesma velocidade e o mesmo campo, as forças sobre A e B apontam em sentidos contrários (e a velocidade só muda de direção, girando).",
  "Logo: **alternativa B**",
],
// ESPCEX 2012 · Q2
"800022503": [
  "Trabalhe em kelvin: $27\\ ^\\circ\\text{C} = 300\\ \\text{K}$. Na expansão isobárica, volume e temperatura absoluta crescem na mesma proporção.",
  "Volume cinco vezes maior a pressão constante: $T_1 = 5 \\cdot 300 = 1500\\ \\text{K}$.",
  "Na transformação isocórica, pressão e temperatura caem juntas: a pressão vai a $\\dfrac{1}{6}$ da inicial (que era a mesma da etapa anterior), então $T_2 = \\dfrac{1500}{6} = 250\\ \\text{K}$.",
  "Voltando a Celsius: $250 - 273 = -23\\ ^\\circ\\text{C}$: **alternativa D**",
],
// ESPCEX 2012 · Q3
"800004748": [
  "Desenho mental: barra de $2\\ \\text{m}$ apoiada em A e B; o peso da barra ($50\\ \\text{N}$) age no meio, a $1\\ \\text{m}$ de A, e a esfera ($80\\ \\text{N}$) age a $0{,}40\\ \\text{m}$ de A, como mostra a figura.",
  "Para achar a reação em B, tome os torques em relação a A: assim a reação em A não entra na conta, pois sua distância a A é zero.",
  "Equilíbrio de rotação: $R_B \\cdot 2 = 50 \\cdot 1 + 80 \\cdot 0{,}40 = 50 + 32 = 82\\ \\text{N}\\cdot\\text{m}$.",
  "Portanto $R_B = \\dfrac{82}{2} = 41\\ \\text{N}$: **alternativa B**",
],
// ESPCEX 2012 · Q4
"800015796": [
  "Sem atrito, a energia mecânica se conserva: o carrinho parte do repouso no alto e, a $10\\ \\text{m}$ do solo, já tem velocidade de $1\\ \\text{m/s}$.",
  "Igualando as energias (a massa cancela): $gH = g \\cdot 10 + \\dfrac{v^2}{2}$, com $g = 10\\ \\text{m/s}^2$ dado no enunciado.",
  "Logo $H = 10 + \\dfrac{1^2}{2 \\cdot 10} = 10 + 0{,}05 = 10{,}05\\ \\text{m}$: **alternativa A**",
],
// ESPCEX 2012 · Q5
"800047990": [
  "A conversão entre as escalas é $\\dfrac{\\theta_C}{5} = \\dfrac{\\theta_F - 32}{9}$: primeiro tire o $32$ do Fahrenheit, depois ajuste o tamanho do grau.",
  "Substituindo $\\theta_F = 10{,}4$: $\\theta_C = \\dfrac{5}{9}(10{,}4 - 32) = \\dfrac{5}{9} \\cdot (-21{,}6)$.",
  "Como $21{,}6 \\div 9 = 2{,}4$ e $2{,}4 \\cdot 5 = 12$, resulta $\\theta_C = -12\\ ^\\circ\\text{C}$: **alternativa C**",
],
// ESPCEX 2012 · Q6
"800040295": [
  "No sistema massa-mola, o período só depende da massa e da rigidez da mola: $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$.",
  "Converta a massa: $80\\ \\text{g} = 0{,}080\\ \\text{kg}$. Então $\\dfrac{m}{k} = \\dfrac{0{,}080}{0{,}5} = 0{,}16$ e $\\sqrt{0{,}16} = 0{,}40\\ \\text{s}$.",
  "Com $\\pi = 3{,}14$: $T = 2 \\cdot 3{,}14 \\cdot 0{,}40 = 2{,}512\\ \\text{s}$: **alternativa B**",
],
// ESPCEX 2012 · Q7
"800004380": [
  "Ao ligar as esferas por um fio, as cargas se redistribuem até não haver mais diferença de potencial entre elas: no equilíbrio, $V_A = V_B$.",
  "Para uma esfera, $V = \\dfrac{kQ}{R}$; com o mesmo $V$, quem tem raio maior guarda mais carga, pois $Q = \\dfrac{VR}{k}$ é proporcional a $R$.",
  "Como $R_A < R_B$, a esfera menor fica com menos carga: $V_A = V_B$ e $Q_A < Q_B$: **alternativa D**",
],
// ESPCEX 2012 · Q9
"800015538": [
  "O carro anda a $72\\ \\text{km/h} = 20\\ \\text{m/s}$ constantes. A viatura parte do mesmo ponto $5\\ \\text{s}$ depois e alcança o carro a $2{,}1\\ \\text{km} = 2100\\ \\text{m}$ dali.",
  "O carro leva $\\dfrac{2100}{20} = 105\\ \\text{s}$ para chegar ao ponto do encontro; como a viatura saiu $5\\ \\text{s}$ atrasada, ela percorre os $2100\\ \\text{m}$ em $100\\ \\text{s}$.",
  "A velocidade média da viatura é $\\dfrac{2100}{100} = 21\\ \\text{m/s}$. Partindo do repouso com aceleração constante, a média é metade da velocidade final.",
  "Logo $v = 2 \\cdot 21 = 42\\ \\text{m/s}$: **alternativa E**",
],
// ESPCEX 2012 · Q10
"800004725": [
  "O amperímetro mede a corrente que atravessa um trecho do circuito, então toda essa corrente precisa passar por dentro dele.",
  "Isso só acontece ligando o instrumento em série com o trecho medido (idealmente com resistência quase nula, para não alterar a corrente).",
  "Em paralelo é a ligação do voltímetro, que mede tensão entre dois pontos: **alternativa A**",
],
// ESPCEX 2012 · Q11
"800004982": [
  "A pilha real perde um pouco de tensão na própria resistência interna: a tensão nos polos é $U = \\varepsilon - r\\,i$.",
  "Substituindo $\\varepsilon = 1{,}5\\ \\text{V}$, $r = 0{,}05\\ \\Omega$ e $i = 1{,}0\\ \\text{A}$: a queda interna é $0{,}05 \\cdot 1{,}0 = 0{,}05\\ \\text{V}$.",
  "Portanto $U = 1{,}5 - 0{,}05 = 1{,}45\\ \\text{V}$: **alternativa A**",
],
// ESPCEX 2012 · Q12
"800040111": [
  "No elevador hidráulico vale o princípio de Pascal: a pressão aplicada no êmbolo menor é transmitida integralmente ao maior, $\\dfrac{F}{A_{\\text{menor}}} = \\dfrac{P}{A_{\\text{maior}}}$.",
  "A razão entre as áreas é $\\dfrac{0{,}16}{4 \\cdot 10^{-4}} = 400$: o êmbolo maior multiplica a força por $400$.",
  "Para sustentar o peso de $2 \\cdot 10^{4}\\ \\text{N}$, basta $F = \\dfrac{2 \\cdot 10^{4}}{400} = 50\\ \\text{N}$: **alternativa C**",
],
// ESPCEX 2011 · Q1
"800004903": [
  "Desenho mental: lente convergente de foco $f = 80\\ \\text{cm}$ e objeto a $p = 70\\ \\text{cm}$, ou seja, entre a lente e o foco — como uma lupa.",
  "Pela equação de Gauss, $\\dfrac{1}{p'} = \\dfrac{1}{f} - \\dfrac{1}{p} = \\dfrac{1}{80} - \\dfrac{1}{70} < 0$, logo $p' = -560\\ \\text{cm}$: imagem virtual, do mesmo lado do objeto.",
  "O aumento é $A = -\\dfrac{p'}{p} = \\dfrac{560}{70} = 8 > 0$: imagem direita e oito vezes maior, como na lupa.",
  "Imagem virtual, direita e maior que o objeto: **alternativa D**",
],
// ESPCEX 2011 · Q2
"800003649": [
  "O comboio leva $\\dfrac{60\\ \\text{km}}{40\\ \\text{km/h}} = 1{,}5\\ \\text{h}$ até o ponto A: saindo às $8\\ \\text{h}$, chega às $9\\ \\text{h}\\ 30\\ \\text{min}$.",
  "O avião leva $\\dfrac{300\\ \\text{km}}{400\\ \\text{km/h}} = 0{,}75\\ \\text{h} = 45\\ \\text{min}$ até o mesmo ponto A.",
  "Para chegar junto, ele deve partir $45\\ \\text{min}$ antes das $9\\ \\text{h}\\ 30\\ \\text{min}$, isto é, às $8\\ \\text{h}\\ 45\\ \\text{min}$: **alternativa C**",
],
// ESPCEX 2011 · Q3
"800040294": [
  "Nos extremos da oscilação o objeto para por um instante e toda a energia mecânica vira energia potencial elástica: $E = \\dfrac{kA^2}{2}$.",
  "Substituindo $E = 0{,}4\\ \\text{J}$ e $k = 20\\ \\text{N/m}$: $0{,}4 = \\dfrac{20A^2}{2} = 10A^2$, logo $A^2 = 0{,}04$.",
  "Portanto $A = 0{,}2\\ \\text{m}$: **alternativa B**",
],
// ESPCEX 2011 · Q4
"800003648": [
  "Velocidade média é distância total dividida pelo tempo total — não é a média simples das duas velocidades, pois o trecho lento dura mais.",
  "Os tempos das metades são $t_1 = \\dfrac{D/2}{24} = \\dfrac{D}{48}$ e $t_2 = \\dfrac{D/2}{8} = \\dfrac{D}{16}$; somando, $t = \\dfrac{D}{48} + \\dfrac{3D}{48} = \\dfrac{D}{12}$.",
  "Logo $v_m = \\dfrac{D}{t} = \\dfrac{D}{D/12} = 12\\ \\text{m/s}$: **alternativa A**",
],
// ESPCEX 2011 · Q5
"800022096": [
  "No gráfico $v \\times t$, o deslocamento é a área entre a curva e o eixo do tempo, com sinal: área acima conta positiva, abaixo conta negativa.",
  "Lendo o gráfico: a reta vai de $v = 4\\ \\text{m/s}$ em $t = 0$ até $v = -4\\ \\text{m/s}$ em $t = 8\\ \\text{s}$, cruzando o zero em $t = 4\\ \\text{s}$.",
  "Triângulo positivo: $\\dfrac{4 \\cdot 4}{2} = 8\\ \\text{m}$. Triângulo negativo: $-\\dfrac{4 \\cdot 4}{2} = -8\\ \\text{m}$. Eles se cancelam.",
  "Deslocamento total $8 - 8 = 0\\ \\text{m}$: **alternativa C**",
],
// ESPCEX 2011 · Q6
"800024106": [
  "Separe o lançamento oblíquo: na horizontal, $v_x = 100 \\cdot 0{,}6 = 60\\ \\text{m/s}$ constantes; na vertical, $v_{0y} = 100 \\cdot 0{,}8 = 80\\ \\text{m/s}$ com $g = 10\\ \\text{m/s}^2$ freando.",
  "A altura do ponto A é $300\\ \\text{m}$: $300 = 80t - 5t^2$, ou seja, $t^2 - 16t + 60 = 0$, com raízes $t = 6\\ \\text{s}$ (subindo) e $t = 10\\ \\text{s}$ (descendo).",
  "O ponto mais alto é atingido em $t = \\dfrac{80}{10} = 8\\ \\text{s}$; como a granada deve acertar A só depois disso, vale $t = 10\\ \\text{s}$.",
  "Nesse tempo ela avança $D = v_x \\cdot t = 60 \\cdot 10 = 600\\ \\text{m}$: **alternativa D**",
],
// ESPCEX 2011 · Q7
"800048541": [
  "Sem mudança de fase, o calor absorvido é $Q = C\\,\\Delta\\theta$, onde $C$ é a capacidade térmica do bloco inteiro.",
  "Os dois blocos absorvem o mesmo $Q$ e sofrem a mesma variação de temperatura $\\Delta\\theta$ (mesma temperatura inicial e mesma final).",
  "Logo $C = \\dfrac{Q}{\\Delta\\theta}$ é o mesmo para os dois — massa, volume e calor específico, isoladamente, podem diferir: **alternativa D**",
],
// ESPCEX 2011 · Q8
"800048542": [
  "Em queda livre sem dissipação, a energia mecânica se conserva: no ponto citado, $E = 9 + 9 = 18\\ \\text{J}$.",
  "Ao atingir o solo, a energia potencial zera e tudo vira cinética: $\\dfrac{mv^2}{2} = 18$, com $m = 4\\ \\text{kg}$.",
  "Então $2v^2 = 18$, $v^2 = 9$ e $v = 3\\ \\text{m/s}$: **alternativa C**",
],
// ESPCEX 2011 · Q9
"800003698": [
  "Desenho mental: no elevador subindo acelerado, a tração para cima precisa vencer o peso e ainda sobrar força para acelerar a massa para cima.",
  "Pela segunda lei de Newton: $T - mg = ma$, ou seja, $T = m(g + a)$, com $g = 10\\ \\text{m/s}^2$ dado no enunciado.",
  "Substituindo $m = 1500\\ \\text{kg}$ e $a = 3\\ \\text{m/s}^2$: $T = 1500 \\cdot 13 = 19500\\ \\text{N}$: **alternativa E**",
],
// ESPCEX 2011 · Q10
"800038957": [
  "Só a componente da força ao longo do deslocamento realiza trabalho: como mostra a figura, $F$ forma $60^\\circ$ com a horizontal.",
  "O trabalho é $\\tau = F\\,d\\,\\cos 60^\\circ = 25 \\cdot 20 \\cdot 0{,}50 = 250\\ \\text{J}$.",
  "Potência é trabalho por tempo: $P = \\dfrac{250}{5} = 50\\ \\text{W}$: **alternativa B**",
],
// ESPCEX 2011 · Q11
"800039391": [
  "Pense no desenho: antes do tiro nada se move; depois, projétil para um lado e canhão para o outro, com quantidades de movimento de mesmo módulo.",
  "Conservação da quantidade de movimento: $M V = m v$, ou seja, $600 \\cdot V = 3 \\cdot 800$.",
  "Logo $V = \\dfrac{2400}{600} = 4\\ \\text{m/s}$, no sentido oposto ao do projétil: **alternativa B**",
],
// ESPCEX 2011 · Q12
"800003697": [
  "A aceleração é maior quando a força resultante é maior, e isso acontece quando as duas forças apontam para o mesmo lado, somando-se.",
  "Resultante máxima: $F_{\\text{máx}} = 4 + 6 = 10\\ \\text{N}$.",
  "Pela segunda lei de Newton, $a_{\\text{máx}} = \\dfrac{F_{\\text{máx}}}{m} = \\dfrac{10}{4} = 2{,}5\\ \\text{m/s}^2$: **alternativa E**",
],
// ESPCEX 2011 · Q13
"800004727": [
  "Se a corrente é a mesma nos dois resistores, eles estão em série: a corrente atravessa um e depois o outro, sem se dividir.",
  "Em série as resistências se somam: $R_{\\text{eq}} = 4 + 2 = 6\\ \\Omega$.",
  "Pela lei de Ohm, $i = \\dfrac{U}{R_{\\text{eq}}} = \\dfrac{12}{6} = 2\\ \\text{A}$: **alternativa D**",
],
// ESPCEX 2011 · Q14
"800040560": [
  "No desenho, a força magnética aponta para o centro do círculo e faz o papel de força centrípeta, curvando a trajetória do próton.",
  "Igualando as duas: $q v B = \\dfrac{m v^2}{R}$, e cancelando um $v$, fica $v = \\dfrac{q B R}{m} = \\dfrac{B R}{m/q}$.",
  "Com $R = 10\\ \\text{mm} = 10^{-2}\\ \\text{m}$: $v = \\dfrac{0{,}4 \\cdot 10^{-2}}{10^{-8}} = 4 \\cdot 10^5\\ \\text{m/s}$: **alternativa A**",
],
// ESPCEX 2011 · Q15
"800036550": [
  "Imagine o pistão descendo: o volume diminui, então o trabalho é feito sobre o gás, e ao mesmo tempo calor escapa dele.",
  "Trabalho do gás na compressão isobárica: $W = p \\Delta V = 4 \\cdot 10^3 \\cdot (-0{,}2) = -8{,}0 \\cdot 10^2\\ \\text{J}$ (negativo porque o gás recebe trabalho).",
  "Primeira lei, com $Q = -1{,}8 \\cdot 10^3\\ \\text{J}$: $\\Delta U = Q - W = -1{,}8 \\cdot 10^3 - (-0{,}8 \\cdot 10^3) = -1{,}0 \\cdot 10^3\\ \\text{J}$: **alternativa D**",
],
// ESPCEX 2011 · Q16
"800004280": [
  "O modelo do gás ideal imagina moléculas pontuais, muito afastadas, voando livremente entre uma colisão e outra.",
  "Sem forças de atração ou repulsão à distância, elas só interagem no instante do choque; e as leis de Boyle e de Charles dão proporcionalidades inversas/diretas opostas às descritas nas demais opções.",
  "É exatamente a descrição da primeira opção: **alternativa A**",
],
// ESPCEX 2011 · Q17
"800040110": [
  "No gráfico, a pressão cresce em linha reta com a profundidade: na superfície vale $1{,}0 \\cdot 10^5\\ \\text{N/m}^2$ e a $5\\ \\text{m}$ chega a $2{,}2 \\cdot 10^5\\ \\text{N/m}^2$.",
  "O aumento $\\Delta P = 1{,}2 \\cdot 10^5\\ \\text{N/m}^2$ é o peso da coluna de líquido: $\\Delta P = d g X$.",
  "Logo $d = \\dfrac{1{,}2 \\cdot 10^5}{10 \\cdot 5} = 2{,}4 \\cdot 10^3\\ \\text{kg/m}^3$: **alternativa E**",
],
// ESPCEX 2011 · Q18
"800004694": [
  "Pense num cano para a corrente: fio mais comprido dificulta mais a passagem, e fio mais fino também; os dois efeitos se multiplicam.",
  "Como $R = \\rho \\dfrac{L}{A}$, triplicar $L$ multiplica $R$ por $3$ e reduzir $A$ à metade multiplica $R$ por $2$.",
  "Resultado: $R' = 3 \\cdot 2 \\cdot R = 6R$: **alternativa E**",
],
// ESPCEX 2011 · Q19
"800004750": [
  "No desenho, o cubo $1$ está sozinho à esquerda do apoio e os cubos $2$ e $3$ estão à direita; em equilíbrio, o torque que gira para um lado iguala o do outro.",
  "Torque da esquerda: $P_1 \\cdot 40$. Torque da direita: $4P_1 \\cdot 6 + 2P_1 \\cdot x$, onde $x$ é a distância procurada.",
  "Igualando e cancelando $P_1$: $40 = 24 + 2x$, donde $x = 8{,}0\\ \\text{cm}$: **alternativa C**",
],
// ESPCEX 2011 · Q20
"800040123": [
  "A gravidade na superfície depende da massa do planeta e do inverso do quadrado do raio: menos massa enfraquece, mas raio menor aproxima do centro e fortalece.",
  "Razão entre Marte e Terra: $\\dfrac{g_M}{g_T} = \\dfrac{1/10}{(1/2)^2} = \\dfrac{0{,}1}{0{,}25} = 0{,}4$.",
  "Assim, o peso do astronauta cai para $0{,}4 \\cdot 700 = 280\\ \\text{N}$: **alternativa B**",
],
// ESPCEX 2010
"800003699": [
  "Sair do repouso e chegar a $15\\ \\text{m/s}$ em $3\\ \\text{s}$ significa ganhar $5\\ \\text{m/s}$ a cada segundo: $a = \\dfrac{15}{3} = 5\\ \\text{m/s}^2$.",
  "Quem produz essa aceleração é a força resultante, pela segunda lei de Newton.",
  "$F = m a = 5 \\cdot 5 = 25\\ \\text{N}$: **alternativa D**",
],
// ESPCEX 2010
"800003700": [
  "No desenho, $A$ está sobre a mesa ligado pela polia a $B$ e $C$ pendurados; puxando $A$ para longe da polia, $B$ e $C$ sobem, todos com aceleração de $2\\ \\text{m/s}^2$.",
  "Para $B$ e $C$ juntos, a tração precisa vencer o peso e ainda acelerar os dois para cima: $T - (6+8) \\cdot 10 = (6+8) \\cdot 2$, logo $T = 140 + 28 = 168\\ \\text{N}$.",
  "Para $A$, a força aplicada vence a tração e acelera o bloco: $F - T = 4 \\cdot 2$, ou seja, $F = 168 + 8 = 176\\ \\text{N}$: **alternativa E**",
],
// ESPCEX 2010
"800004151": [
  "Desenhe os vetores: o bote precisa resultar numa travessia perpendicular à margem, mas a correnteza o empurra de lado a $6\\ \\text{m/s}$; a velocidade do bote em relação à água é a hipotenusa desse triângulo.",
  "A componente perpendicular da travessia é $\\dfrac{800\\ \\text{m}}{100\\ \\text{s}} = 8\\ \\text{m/s}$ (1 min 40 s = 100 s).",
  "Por Pitágoras, $v = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\ \\text{m/s}$: **alternativa D**",
],
// ESPCEX 2010
"800038950": [
  "A corda puxa inclinada, mas o bloco só anda na horizontal: só a componente horizontal da tração realiza trabalho, como empurrar de lado e para cima ao mesmo tempo.",
  "Componente útil: $T \\cos 53^\\circ = 80 \\cdot 0{,}6 = 48\\ \\text{N}$.",
  "Trabalho em $20\\ \\text{m}$: $W = 48 \\cdot 20 = 960\\ \\text{J}$: **alternativa C**",
],
// ESPCEX 2010
"800039891": [
  "No nó onde as cordas seguram o bloco, o equilíbrio pede soma nula na vertical e na horizontal: a corda inclinada $Q$ sustenta o peso e a corda horizontal $L$ segura o puxão lateral.",
  "Peso: $24 \\cdot 10 = 240\\ \\text{N}$. Na vertical, $T_Q \\operatorname{sen} 37^\\circ = 240$, logo $T_Q = \\dfrac{240}{0{,}6} = 400\\ \\text{N}$.",
  "Na horizontal, $T_L = T_Q \\cos 37^\\circ = 400 \\cdot 0{,}8 = 320\\ \\text{N}$, que é a força exercida na parede: **alternativa E**",
],
// ESPCEX 2010 · Q1
"800004281": [
  "No gráfico $P \\times V$, $A$ está embaixo à direita, $B$ em cima à esquerda e $C$ em cima à direita; o trecho curvo $A \\to B$ é isotérmico, logo $T_A = T_B$.",
  "De $B$ para $C$ a pressão fica constante e o volume aumenta (expansão isobárica): para expandir sob a mesma pressão, o gás precisa esquentar, ou seja, $T_C > T_B$.",
  "Portanto $T_A = T_B$ e $T_B < T_C$: **alternativa A**",
],
// ESPCEX 2010 · Q4
"800015795": [
  "Sem atrito, a energia guardada na mola comprimida vira exatamente a energia potencial gravitacional do bloco no topo da elevação, onde ele chega parado.",
  "Igualando: $\\dfrac{1}{2} k x^2 = m g h$, isto é, $\\dfrac{1}{2} \\cdot 256 \\cdot x^2 = 2 \\cdot 10 \\cdot 0{,}10 = 2\\ \\text{J}$.",
  "Então $128 x^2 = 2$, $x^2 = \\dfrac{1}{64}$ e $x = 0{,}125\\ \\text{m} = 1{,}25 \\cdot 10^{-1}\\ \\text{m}$: **alternativa C**",
],
// ESPCEX 2010 · Q6
"800015552": [
  "No gráfico $S \\times t$, o carro parte de $S = -2\\ \\text{km}$, sobe até $4\\ \\text{km}$ em $3\\ \\text{min}$, fica no trecho horizontal até $8\\ \\text{min}$ e depois volta, chegando a zero em $10\\ \\text{min}$.",
  "Trecho horizontal no gráfico posição-tempo significa posição que não muda: o carro está parado, com velocidade escalar nula.",
  "Isso ocorre entre $3\\ \\text{min}$ e $8\\ \\text{min}$: **alternativa B**",
],
// ESPCEX 2010 · Q8
"800040109": [
  "Flutuando em equilíbrio, o empuxo da parte submersa sustenta o peso inteiro do bloco: é como se os $2/5$ mergulhados 'pagassem' pelo bloco todo.",
  "Empuxo igual ao peso: $d_{\\text{água}} \\cdot \\dfrac{2}{5} V \\cdot g = d_{\\text{bloco}} \\cdot V \\cdot g$.",
  "Cancelando $V$ e $g$: $d_{\\text{bloco}} = \\dfrac{2}{5} \\cdot 1{,}0 \\cdot 10^3 = 4{,}0 \\cdot 10^2\\ \\text{kg/m}^3$: **alternativa E**",
],
// ESPCEX 2010 · Q9
"800004031": [
  "Ao encostar no corpo, o termômetro troca calor com ele até as temperaturas se igualarem; só então a leitura passa a ser a temperatura do corpo.",
  "Esse estado final, sem fluxo líquido de calor entre os dois, tem nome próprio na termologia.",
  "É o equilíbrio térmico: **alternativa A**",
],
// ESPCEX 2010 · Q11
"800040122": [
  "O campo gravitacional num ponto é uma propriedade do lugar, não do objeto colocado ali: ele imprime a mesma aceleração em qualquer massa, como na queda livre.",
  "Se o objeto de $1\\ \\text{kg}$ acelera a $5\\ \\text{m/s}^2$ naquele ponto, o de $3\\ \\text{kg}$ sente força três vezes maior, mas também tem inércia três vezes maior.",
  "A aceleração continua $5\\ \\text{m/s}^2$: **alternativa D**",
],
// ESPCEX 2010 · Q12
"800004030": [
  "Calor sensível é 'massa vezes calor específico vezes quanto a temperatura sobe': aqui a subida é de $50 - 20 = 30\\ ^\\circ\\text{C}$.",
  "$Q = m c \\Delta T = 200 \\cdot 0{,}6 \\cdot 30$.",
  "Fazendo a conta: $200 \\cdot 0{,}6 = 120$ e $120 \\cdot 30 = 3600\\ \\text{cal}$: **alternativa E**",
],
// ESPCEX 2009 · Q1
"800071077": [
  "Desenhe a partícula com as quatro setas: movimento retilíneo uniforme quer dizer velocidade constante, logo aceleração nula.",
  "Sem aceleração, a força resultante também é nula: $\\vec{F}_1+\\vec{F}_2+\\vec{F}_3+\\vec{F}_4=0$.",
  "Passando $\\vec{F}_4$ para o outro lado, ele troca de sinal: $\\vec{F}_1+\\vec{F}_2+\\vec{F}_3=-\\vec{F}_4$.",
  "Portanto: **alternativa A**",
],
// ESPCEX 2009 · Q2
"800071078": [
  "Na figura, A está pendurado e B desliza na horizontal, ligados pelo fio. Velocidade constante significa resultante nula nos dois blocos.",
  "Em A, a tração equilibra o peso: $T=P_A=5\\cdot 10=50\\ \\text{N}$.",
  "Em B, na horizontal só disputam a tração, puxando para a polia, e o atrito, em sentido contrário; em equilíbrio dinâmico eles se igualam.",
  "Logo $F_{at}=T=50\\ \\text{N}$: **alternativa D**",
],
// ESPCEX 2009 · Q3
"800071079": [
  "Leia o gráfico por trechos: de $0$ a $2\\ \\text{min}$ a velocidade sobe até $40\\ \\text{km/h}$; de $2$ a $5\\ \\text{min}$ fica constante nesse valor.",
  "De $5$ a $10\\ \\text{min}$ a reta desce até zero: a velocidade continua positiva, mas cada vez menor.",
  "Velocidade diminuindo sem trocar de sentido é movimento retardado, o que descarta repouso, inversão e retorno à posição inicial.",
  "Portanto: **alternativa E**",
],
// ESPCEX 2009 · Q4
"800071080": [
  "Num ciclo, o gás volta exatamente ao estado inicial: mesma pressão, mesmo volume e mesma temperatura.",
  "A energia interna de um gás ideal só depende da temperatura, então, voltando à mesma temperatura, ela volta ao mesmo valor.",
  "Assim $\\Delta U=0$ em todo ciclo, embora calor e trabalho trocados no caminho não sejam necessariamente nulos.",
  "Portanto: **alternativa B**",
],
// ESPCEX 2009 · Q5
"800071081": [
  "Recipiente fechado e sem dilatação quer dizer volume constante: sobrando só pressão e temperatura para variar, elas crescem na mesma proporção.",
  "A razão entre as pressões é $\\dfrac{2{,}4\\cdot 10^4}{1{,}5\\cdot 10^4}=1{,}6$, ou seja, a pressão pode crescer $1{,}6$ vez.",
  "A temperatura máxima cresce o mesmo tanto: $T_{\\text{máx}}=1{,}6\\cdot 230=368\\ \\text{K}$.",
  "Portanto: **alternativa E**",
],
// ESPCEX 2009 · Q6
"800071082": [
  "Conte na figura: uma roldana fixa no teto, que só muda a direção da força, e três roldanas móveis em cascata sustentando a caixa.",
  "Cada roldana móvel reparte a carga entre dois trechos de corda, dividindo a força por $2$; três em cascata dividem por $2^3=8$.",
  "O peso da caixa é $P=60\\cdot 10=600\\ \\text{N}$, logo $F=\\dfrac{600}{8}=75\\ \\text{N}$.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2009 · Q7
"800071096": [
  "Antes da explosão a granada está em repouso, então a quantidade de movimento total é zero e continua zero depois: os três pedaços precisam se cancelar.",
  "Os momentos de $M_1$ e $M_2$ são perpendiculares: $p_1=0{,}100\\cdot 30=3\\ \\text{kg}\\cdot\\text{m/s}$ e $p_2=0{,}200\\cdot 20=4\\ \\text{kg}\\cdot\\text{m/s}$; pelo Pitágoras, a resultante dos dois vale $\\sqrt{3^2+4^2}=5\\ \\text{kg}\\cdot\\text{m/s}$.",
  "O terceiro pedaço precisa de momento oposto e de mesmo módulo: $p_3=5\\ \\text{kg}\\cdot\\text{m/s}$, com $m_3=0{,}125\\ \\text{kg}$.",
  "Assim $v_3=\\dfrac{5}{0{,}125}=40\\ \\text{m/s}$: **alternativa B**",
],
// ESPCEX 2009 · Q8
"800071097": [
  "Sem escorregamento, a correia impõe a mesma velocidade tangencial na borda das duas polias: quem tem raio maior gira mais devagar.",
  "Igualando as velocidades de borda, $R_1 f_1=R_2 f_2$, a frequência cai na razão inversa dos raios.",
  "Logo $f_2=f_1\\dfrac{R_1}{R_2}=3000\\cdot\\dfrac{15}{60}=750$ rotações por minuto.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2009 · Q9
"800071098": [
  "O que transborda é a diferença entre o quanto o líquido dilatou e o quanto o recipiente cresceu: é a dilatação aparente.",
  "Com $\\Delta t=90-10=80\\ ^\\circ\\text{C}$, escreva $20=400\\,(\\gamma_{\\text{líq}}-4{,}0\\cdot 10^{-5})\\cdot 80$.",
  "Isolando: $\\gamma_{\\text{líq}}-0{,}4\\cdot 10^{-4}=\\dfrac{20}{400\\cdot 80}=6{,}25\\cdot 10^{-4}\\ ^\\circ\\text{C}^{-1}$.",
  "Somando a parte do recipiente, $\\gamma_{\\text{líq}}=6{,}65\\cdot 10^{-4}\\ ^\\circ\\text{C}^{-1}$: **alternativa D**",
],
// ESPCEX 2009 · Q10
"800071099": [
  "A sai na frente, na posição $40\\ \\text{m}$, mas anda devagar ($0{,}2\\ \\text{m/s}$); B sai de $10\\ \\text{m}$ andando mais rápido ($0{,}6\\ \\text{m/s}$). O encontro é quando as posições se igualam.",
  "Igualando as funções: $40+0{,}2T=10+0{,}6T$, ou seja, $30=0{,}4T$ e $T=75\\ \\text{s}$.",
  "Substituindo em A: $S_A=40+0{,}2\\cdot 75=40+15=55\\ \\text{m}$.",
  "Portanto: **alternativa A**",
],
// ESPCEX 2009 · Q11
"800071101": [
  "Pressão é força repartida pela área, $p=\\dfrac{F}{A}$, logo a força num pedacinho de pele é $F=pA$.",
  "Uma atmosfera vale cerca de $10^5\\ \\text{Pa}$ e a área é $1\\ \\text{cm}^2=10^{-4}\\ \\text{m}^2$, então $F=10^5\\cdot 10^{-4}=10\\ \\text{N}$.",
  "Esse valor, $10\\ \\text{N}$, não aparece em nenhuma alternativa; o gabarito D só sai usando literalmente os '$10\\ \\text{Pa}$' impressos no enunciado, que não correspondem a uma atmosfera.",
  "Questão sem alternativa válida como está: fica registrada como candidata a adaptação/correção, sem forçar letra",
],
// ESPCEX 2009 · Q12
"800071102": [
  "Sem atrito, a energia mecânica se conserva: a altura perdida pelo trenó vira velocidade.",
  "Partindo do repouso e descendo $7{,}2\\ \\text{m}$ até B, $mg\\cdot 7{,}2=\\dfrac{1}{2}mv_B^2$, e a massa cancela dos dois lados.",
  "Logo $v_B=\\sqrt{2\\cdot 10\\cdot 7{,}2}=\\sqrt{144}=12\\ \\text{m/s}$.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2008 · Q1
"800071451": [
  "Na figura os dois caminhões andam para a esquerda com a mesma velocidade inicial, o 1 na frente e o 2 atrás, separados por $X$.",
  "O caminhão 2 freia (aceleração contrária à velocidade), enquanto o 1 mantém o ritmo: o da frente vai se afastando cada vez mais depressa.",
  "A distância cresce com um termo em $t^2$, vindo do movimento acelerado do caminhão 2: $d=X+\\dfrac{1}{2}at^2$, função do $2^\\circ$ grau.",
  "Portanto: **alternativa D**",
],
// ESPCEX 2008 · Q2
"800065324": [
  "A coluna de mercúrio cresce linearmente com a temperatura: monte a proporção entre os pontos fixos, gelo fundente ($0\\ ^\\circ\\text{C}$, $2\\ \\text{cm}$) e água fervendo ($100\\ ^\\circ\\text{C}$, $10\\ \\text{cm}$).",
  "O intervalo total de $8\\ \\text{cm}$ corresponde a $100\\ ^\\circ\\text{C}$; a substância X está $5{,}2-2=3{,}2\\ \\text{cm}$ acima do ponto do gelo.",
  "Logo $\\dfrac{3{,}2}{8}=0{,}4$ do intervalo, ou seja, $0{,}4\\cdot 100=40\\ ^\\circ\\text{C}$.",
  "Portanto: **alternativa D**",
],
// ESPCEX 2008 · Q3
"800071452": [
  "Na figura, a força empurra A contra B e os dois se movem juntos, como um bloco só de massa $8+6=14\\ \\text{kg}$, sem atrito com o chão.",
  "A aceleração do conjunto é $a=\\dfrac{F}{m_A+m_B}=\\dfrac{7}{14}=0{,}50\\ \\text{m/s}^2$.",
  "Como B acompanha A sem se separar, essa também é a aceleração de B.",
  "Portanto: **alternativa A**",
],
// ESPCEX 2008 · Q4
"800071453": [
  "Para o pino se soltar ao aquecer, o furo do anel precisa crescer mais que o pino: o metal do anel deve ter coeficiente de dilatação maior que o do pino.",
  "Da ordem dada, $\\beta_X>\\beta_Y=\\beta_Z>\\beta_W$: X é o que mais dilata e W, o que menos dilata.",
  "Conferindo as opções, só anel de X com pino de W coloca o maior coeficiente no anel e o menor no pino.",
  "Portanto: **alternativa D**",
],
// ESPCEX 2008 · Q5
"800071454": [
  "No elevador hidráulico em equilíbrio, a pressão é a mesma nos dois pistões (princípio de Pascal): força maior pede área maior, na mesma proporção.",
  "O pistão maior tem raio $5$ vezes o do menor, logo área $5^2=25$ vezes maior, pois a área cresce com o quadrado do raio.",
  "Para sustentar a massa $M$ no pistão maior, basta no menor uma massa $25$ vezes menor: $m=\\dfrac{M}{25}$.",
  "Portanto: **alternativa B**",
],
// ESPCEX 2008 · Q6
"800071455": [
  "Separe em duas cenas: primeiro o choque, rapidíssimo, em que se conserva a quantidade de movimento; depois a subida do conjunto, em que se conserva a energia mecânica.",
  "Na subida até $h=0{,}80\\ \\text{m}$, a velocidade logo após o choque é $V=\\sqrt{2gh}=\\sqrt{2\\cdot 10\\cdot 0{,}80}=4\\ \\text{m/s}$.",
  "No choque, $mv=(M+m)V$, isto é, $0{,}010\\,v=(1+0{,}010)\\cdot 4=4{,}04$.",
  "Logo $v=\\dfrac{4{,}04}{0{,}010}=404\\ \\text{m/s}$: **alternativa D**",
],
// ESPCEX 2008 · Q7
"800071456": [
  "Impulso é a área sob o gráfico força $\\times$ tempo: aqui o desenho é um triângulo de base $12\\ \\text{s}$ e altura $5\\ \\text{N}$, com pico em $5\\ \\text{s}$.",
  "A área do triângulo é $I=\\dfrac{12\\cdot 5}{2}=30\\ \\text{N}\\cdot\\text{s}$.",
  "Portanto: **alternativa D**",
],
// ESPCEX 2008 · Q8
"800071457": [
  "Barra leve em equilíbrio: os momentos em relação a qualquer ponto se cancelam. Tome o ponto A como eixo, assim a reação em A não entra na conta.",
  "O peso da esfera, $80\\ \\text{N}$ a $0{,}4\\ \\text{m}$ de A, tende a girar a barra num sentido; a reação em B, a $2{,}0\\ \\text{m}$ de A, segura no outro.",
  "Igualando os momentos: $R_B\\cdot 2{,}0=80\\cdot 0{,}4=32$, logo $R_B=16\\ \\text{N}=1{,}6\\cdot 10\\ \\text{N}$.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2008 · Q9
"800071458": [
  "Trabalho depende do ângulo entre força e deslocamento: força perpendicular ao caminho não empurra nem freia, só muda a direção.",
  "Na rampa, a normal é perpendicular à superfície e ao deslocamento do bloco, logo seu trabalho é nulo.",
  "As demais realizam trabalho: $\\vec{F}$ a favor (positivo), peso e atrito contra a subida (negativos), e a resultante também, pois o bloco acelera subindo.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2008 · Q10
"800071473": [
  "No ciclo de Carnot, o rendimento só depende das temperaturas absolutas das fontes: converta para kelvin antes de qualquer conta.",
  "Fonte quente: $323+273=596\\ \\text{K}$; fonte fria: $25+273=298\\ \\text{K}$, exatamente a metade.",
  "O rendimento é $\\eta=1-\\dfrac{T_{\\text{fria}}}{T_{\\text{quente}}}=1-\\dfrac{298}{596}=1-0{,}5=0{,}5$, ou seja, $50\\%$.",
  "Portanto: **alternativa C**",
],
// ESPCEX 2008 · Q11
"800071476": [
  "Adiabática quer dizer sem troca de calor com o meio: $Q=0$. A energia para realizar trabalho só pode vir da própria energia interna do gás.",
  "Pela primeira lei, $\\Delta U=Q-W=0-430=-430\\ \\text{J}$: o gás esfria ao se expandir empurrando o meio externo.",
  "Portanto: **alternativa A**",
],
// ESPCEX 2005
"800061870": [
  "Primeiro cronometre a pedra abandonada: caindo $125\\ \\text{m}$ do repouso, $125=\\dfrac{10t^2}{2}$, logo $t^2=25$ e $t=5\\ \\text{s}$.",
  "A segunda pedra sai $1\\ \\text{s}$ depois e chega junto, então tem só $4\\ \\text{s}$ para percorrer os mesmos $125\\ \\text{m}$, já saindo com velocidade inicial $v_0$ para baixo.",
  "Escrevendo a queda dela: $125=v_0\\cdot 4+\\dfrac{10\\cdot 4^2}{2}=4v_0+80$, ou seja, $4v_0=45$.",
  "Logo $v_0=11{,}25\\ \\text{m/s}$: **alternativa C**",
],
// UNICAMP 2024 · Q26
"800081946": [
  "A cápsula freia com aceleração constante, então é um MRUV: ela avança muito no começo, quando está rápida, e vai perdendo ritmo. A distância é a área 'velocidade vezes tempo' corrigida pela freada: $\\Delta s = v_0 t + \\dfrac{a t^2}{2}$.",
  "Substituindo $v_0 = 7000\\ \\text{m/s}$, $a = -5{,}0\\ \\text{m/s}^2$ e $t = 200\\ \\text{s}$: $\\Delta s = 7000 \\times 200 - \\dfrac{5{,}0 \\times 200^2}{2}$.",
  "A conta dá $\\Delta s = 1\\ 400\\ 000 - 100\\ 000 = 1\\ 300\\ 000\\ \\text{m}$, ou seja, $1300\\ \\text{km}$: **alternativa A**",
],
// UNICAMP 2024 · Q27
"800081947": [
  "O trabalho da força resultante é exatamente o que a energia cinética perdeu ou ganhou no caminho: $W = \\Delta E_c = \\dfrac{m v^2}{2} - \\dfrac{m v_0^2}{2}$. Como a cápsula freou, esse trabalho tem de ser negativo.",
  "Com $m = 3000\\ \\text{kg}$, $v_0 = 7000\\ \\text{m/s}$ e $v = 5000\\ \\text{m/s}$: $W = \\dfrac{3000}{2}\\left(5000^2 - 7000^2\\right) = 1500 \\times \\left(25 - 49\\right) \\times 10^6$.",
  "Resulta $W = 1500 \\times \\left(-24 \\times 10^6\\right) = -3{,}60 \\times 10^{10}\\ \\text{J}$: **alternativa B**",
],
// UNICAMP 2024 · Q28
"800081948": [
  "Na alta atmosfera o ar é rarefeito, mas continua valendo a equação do gás perfeito, $pV = nRT$. Para um mol só, $n = 1$ e o volume sai direto: $V = \\dfrac{RT}{p}$.",
  "Substituindo $R = 8\\ \\text{J/(mol}\\cdot\\text{K)}$, $T = 180\\ \\text{K}$ e $p = 2{,}0\\ \\text{Pa}$: $V = \\dfrac{8 \\times 180}{2{,}0}$.",
  "Isso dá $V = 720\\ \\text{m}^3 = 7{,}20 \\times 10^2\\ \\text{m}^3$ por mol — um volume enorme, como se espera de um ar tão rarefeito: **alternativa C**",
],
// UNICAMP 2024 · Q29
"800081949": [
  "Primeiro lemos o gráfico: no eixo da temperatura, $T_{ar} = 4800\\ \\text{K}$ cai bem sobre a linha em que a curva cruza $f_0 = 5\\ \\text{GHz}$, isto é, $f_0 = 5 \\times 10^9\\ \\text{Hz}$.",
  "Onda eletromagnética liga frequência e comprimento de onda pela velocidade da luz: $c = \\lambda_0 f_0$, logo $\\lambda_0 = \\dfrac{c}{f_0}$.",
  "Substituindo: $\\lambda_0 = \\dfrac{3{,}0 \\times 10^8}{5 \\times 10^9} = 0{,}06\\ \\text{m}$: **alternativa A**",
],
// UNICAMP 2024 · Q30
"800081950": [
  "Velocidade terminal quer dizer velocidade constante, ou seja, aceleração nula. Se a aceleração é nula, a força resultante também é: a resistência do ar equilibra exatamente o peso, $F_{ar} = P = mg$.",
  "Com $m = 200\\ \\text{g} = 0{,}200\\ \\text{kg}$ e $g = 10\\ \\text{m/s}^2$ (dado do cabeçalho): $F_{ar} = 0{,}200 \\times 10$.",
  "Portanto $F_{ar} = 2{,}0\\ \\text{N}$, para cima, segurando o objeto na queda: **alternativa B**",
],
// UNICAMP 2024 · Q31
"800081951": [
  "O gráfico é uma reta passando pela origem: corrente proporcional à ddp, comportamento de resistor ôhmico. A resistência é a razão $R = \\dfrac{U}{i}$ em qualquer ponto da reta.",
  "Pegando o ponto mais fácil de ler, $U = 140\\ \\text{mV} = 140 \\times 10^{-3}\\ \\text{V}$ com $i = 10\\ \\text{pA} = 10 \\times 10^{-12}\\ \\text{A}$: $R = \\dfrac{140 \\times 10^{-3}}{10 \\times 10^{-12}}$.",
  "A conta dá $R = 14 \\times 10^9\\ \\Omega = 14\\ \\text{G}\\Omega$ — resistência altíssima, típica de um sistema biológico microscópico: **alternativa D**",
],
// UNICAMP 2024 · Q32
"800081952": [
  "Pense em cada neurônio como uma molinha: a força que a ponta faz é $F = k\\,\\Delta L$. Como a força aplicada é a mesma nos dois, quem deforma mais é o mais 'mole', isto é, tem $k$ menor: $k_1 \\Delta L_1 = k_2 \\Delta L_2$.",
  "Isolando $k_2$: $k_2 = k_1 \\dfrac{\\Delta L_1}{\\Delta L_2} = 9{,}0 \\times 10^{-6} \\times \\dfrac{20}{30}$.",
  "Resulta $k_2 = 6{,}0 \\times 10^{-6}\\ \\text{N/m}$: **alternativa B**",
],
// UNICAMP 2023 · Q29
"800077147": [
  "Cada salto é uma volta completa do ponto da corda. Em $30\\ \\text{s}$ são $105$ voltas, logo a frequência é $f = \\dfrac{105}{30} = 3{,}5\\ \\text{Hz}$.",
  "Numa volta, o ponto percorre o comprimento da circunferência, $2\\pi r$, com $r = 90\\ \\text{cm} = 0{,}90\\ \\text{m}$ e $\\pi = 3$ (cabeçalho). A velocidade é esse caminho vezes o número de voltas por segundo: $v = 2\\pi r f$.",
  "Substituindo: $v = 2 \\times 3 \\times 0{,}90 \\times 3{,}5 = 18{,}9\\ \\text{m/s}$: **alternativa C**",
],
// UNICAMP 2023 · Q30
"800077148": [
  "O balão parte do repouso e sobe com aceleração constante: a altura cresce com o quadrado do tempo, $h = \\dfrac{a t^2}{2}$. É a mesma ideia da queda livre, só que subindo devagar.",
  "Isolando a aceleração: $a = \\dfrac{2h}{t^2} = \\dfrac{2 \\times 80}{40^2} = \\dfrac{160}{1600}$.",
  "Resulta $a = 0{,}1\\ \\text{m/s}^2$, uma subida bem suave: **alternativa D**",
],
// UNICAMP 2023 · Q31
"800077149": [
  "Na descida, o peso aponta no mesmo sentido do deslocamento, então o trabalho dele é positivo e vale peso vezes altura: $W_P = mgh$ (usando $g = 10\\ \\text{m/s}^2$, valor do cabeçalho da prova).",
  "Substituindo $m = 2000\\ \\text{kg}$ e $h = 80\\ \\text{m}$: $W_P = 2000 \\times 10 \\times 80$.",
  "Isso dá $W_P = 1\\ 600\\ 000\\ \\text{J} = 1{,}6 \\times 10^6\\ \\text{J}$: **alternativa D**",
],
// UNICAMP 2023 · Q32
"800077150": [
  "O ar quente dentro do balão obedece à equação do gás ideal, $pV = nRT$. O que queremos é o número de mols, então isolamos: $n = \\dfrac{pV}{RT}$.",
  "Substituindo $p = 1{,}0 \\times 10^5\\ \\text{Pa}$, $V = 1{,}6 \\times 10^3\\ \\text{m}^3$, $R \\cong 8\\ \\text{J/(mol}\\cdot\\text{K)}$ e $T = 400\\ \\text{K}$: $n = \\dfrac{1{,}0 \\times 10^5 \\times 1{,}6 \\times 10^3}{8 \\times 400}$.",
  "A conta dá $n = \\dfrac{1{,}6 \\times 10^8}{3200} = 5{,}0 \\times 10^4\\ \\text{mol}$: **alternativa C**",
],
// UNICAMP 2023 · Q33
"800077151": [
  "Na iminência de escorregar, o bloco ainda está em equilíbrio: a força da mola, $F = k\\,\\Delta x$, iguala o atrito estático máximo, $f_{at} = \\mu_e N$, e na vertical $N = mg$. Logo $k\\,\\Delta x = \\mu_e mg$.",
  "Com $k = 10\\ \\text{N/m}$, $\\Delta x = 3\\ \\text{mm} = 3 \\times 10^{-3}\\ \\text{m}$, $m = 4\\ \\text{g} = 4 \\times 10^{-3}\\ \\text{kg}$ e $g = 10\\ \\text{m/s}^2$: $\\mu_e = \\dfrac{10 \\times 3 \\times 10^{-3}}{4 \\times 10^{-3} \\times 10} = \\dfrac{0{,}030}{0{,}040}$.",
  "Resulta $\\mu_e = 0{,}75 = 7{,}5 \\times 10^{-1}$: **alternativa C**",
],
// UNICAMP 2023 · Q34
"800077152": [
  "A tabela mostra o recado da 3ª lei de Kepler: para todos os planetas, $\\dfrac{T^2}{R^3} = 1{,}0$ (com $T$ em anos e $R$ em unidades astronômicas). Ceres obedece à mesma constante.",
  "Para Ceres, a tabela dá $R = 2{,}77\\ \\text{u.a.}$ e $R^3 = 21{,}3\\ \\text{u.a.}^3$. Como $T^2 = R^3$, temos $T_{Ceres}^2 = 21{,}3$.",
  "Tirando a raiz: $T_{Ceres} = \\sqrt{21{,}3} \\cong 4{,}62\\ \\text{anos}$: **alternativa C**",
],
// UNICAMP 2023 · Q35
"800077153": [
  "O perigo do raio está na diferença de potencial entre os dois pés: pela figura, um pé está sobre a equipotencial de $900\\ \\text{kV}$ e o outro sobre a de $800\\ \\text{kV}$, logo o corpo fica submetido a $\\Delta U = 100\\ \\text{kV} = 1{,}0 \\times 10^5\\ \\text{V}$.",
  "Com a resistência do corpo $R = 80\\ \\text{k}\\Omega = 8{,}0 \\times 10^4\\ \\Omega$, a corrente é $i = \\dfrac{\\Delta U}{R} = \\dfrac{1{,}0 \\times 10^5}{8{,}0 \\times 10^4}$.",
  "Resulta $i = 1{,}25\\ \\text{A}$, bem acima do décimo de ampère perigoso citado no texto: **alternativa B**",
],
// UNICAMP 2023 · Q36
"800077154": [
  "Na figura B, o raio vem rasante pelo líquido ($\\theta_1 = 90^\\circ$) e refrata no vidro com o ângulo crítico $\\theta_C = 56^\\circ$. A lei de Snell nesse caso limite fica $n_1 \\operatorname{sen} 90^\\circ = n_2 \\operatorname{sen} 56^\\circ$.",
  "Com $n_2 = 1{,}8$ e $\\operatorname{sen} 56^\\circ = 0{,}8$: $n_1 = 1{,}8 \\times 0{,}8 = 1{,}44$.",
  "Se trocarmos por um líquido de $n_1$ maior, $\\operatorname{sen} \\theta_C = \\dfrac{n_1}{n_2}$ cresce, e portanto o ângulo crítico também fica maior que $56^\\circ$: **alternativa A**",
],
// UNICAMP 2022 · Q17
"800067633": [
  "Uma volta tangenciando o Equador é o comprimento da circunferência da Terra: $C = 2\\pi R_{Terra}$. Com $\\pi = 3$ e $R_{Terra} = 6{,}0 \\times 10^3\\ \\text{km}$, $C = 2 \\times 3 \\times 6{,}0 \\times 10^3 = 3{,}6 \\times 10^4\\ \\text{km}$.",
  "Em uma hora a sonda percorre $5 \\times 10^5\\ \\text{km}$. O número de voltas é esse caminho dividido pelo tamanho de uma volta: $N = \\dfrac{5 \\times 10^5}{3{,}6 \\times 10^4}$.",
  "Isso dá $N \\cong 13{,}9$, ou seja, aproximadamente $14$ voltas por hora: **alternativa C**",
],
// UNICAMP 2022 · Q18
"800067635": [
  "A aceleração gravitacional é a força por unidade de massa da sonda: de $F_{Sol} = \\dfrac{GMm}{r^2}$ sai $a = \\dfrac{F_{Sol}}{m} = \\dfrac{GM}{r^2}$ — a massa da sonda cancela.",
  "Cuidado com a unidade da distância: $r = 1{,}0 \\times 10^7\\ \\text{km} = 1{,}0 \\times 10^{10}\\ \\text{m}$. Então $a = \\dfrac{6{,}7 \\times 10^{-11} \\times 2{,}0 \\times 10^{30}}{\\left(1{,}0 \\times 10^{10}\\right)^2} = \\dfrac{1{,}34 \\times 10^{20}}{1{,}0 \\times 10^{20}}$.",
  "Resulta $a = 1{,}34\\ \\text{m/s}^2$: **alternativa B**",
],
// UNICAMP 2022 · Q19
"800067636": [
  "Em órbita circular, a gravidade faz o papel de força centrípeta: $g_{orb} = \\dfrac{v^2}{R}$, o que nos dá o raio da órbita, $R = \\dfrac{v^2}{g_{orb}}$.",
  "O período é o tempo de uma volta, $T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi v}{g_{orb}}$. Com $\\pi = 3$, $v = 1600\\ \\text{m/s}$ e $g_{orb} = 1{,}4\\ \\text{m/s}^2$: $T = \\dfrac{2 \\times 3 \\times 1600}{1{,}4} \\cong 6857\\ \\text{s}$.",
  "Convertendo, $T \\cong \\dfrac{6857}{3600} \\cong 1{,}9\\ \\text{h}$, aproximadamente $2{,}0\\ \\text{h}$: **alternativa B**",
],
// UNICAMP 2022 · Q20
"800067640": [
  "Subir da superfície até a órbita, com $g$ praticamente constante, aumenta a energia potencial de $\\Delta E_p = mgh$: é o trabalho que precisa ser feito contra a gravidade lunar.",
  "Com $m = 2500\\ \\text{kg}$, $g \\simeq 1{,}4\\ \\text{m/s}^2$ e $h = 110\\ \\text{km} = 1{,}10 \\times 10^5\\ \\text{m}$: $\\Delta E_p = 2500 \\times 1{,}4 \\times 1{,}10 \\times 10^5$.",
  "A conta dá $\\Delta E_p = 3{,}85 \\times 10^8\\ \\text{J}$: **alternativa C**",
],
// UNICAMP 2022 · Q21
"800067643": [
  "Lendo o gráfico: a temperatura sobe até $100\\ ^\\circ\\text{C}$ aos $10$ minutos e fica nesse patamar enquanto a água ferve. O patamar termina aos $30$ minutos, quando a temperatura volta a subir — é aí que toda a água foi consumida.",
  "A resistência dissipa $P = 400\\ \\text{W}$ o tempo todo, então a energia é potência vezes tempo: $E = P\\,\\Delta t$, com $\\Delta t = 30\\ \\text{min} = 1800\\ \\text{s}$.",
  "Substituindo: $E = 400 \\times 1800 = 720\\ 000\\ \\text{J} = 720\\ \\text{kJ}$: **alternativa C**",
],
// UNICAMP 2022 · Q21
"800067648": [
  "Num campo elétrico uniforme, andar uma distância $d$ ao longo do campo muda o potencial de $\\Delta U = E_0 d$: é como descer uma ladeira de inclinação constante, a 'altura' elétrica cai proporcionalmente ao caminho.",
  "Pela figura, a separação entre as linhas tracejadas é $d = 5{,}0 \\times 10^{-6}\\ \\text{m}$, e o campo vale $E_0 = 4{,}0 \\times 10^{-2}\\ \\text{V/m}$.",
  "Logo $\\Delta U = 4{,}0 \\times 10^{-2} \\times 5{,}0 \\times 10^{-6} = 2{,}0 \\times 10^{-7}\\ \\text{V}$: **alternativa B**",
],
// UNICAMP 2022 · Q22
"800067644": [
  "A pressão da autoclave é $p = 3{,}0\\ \\text{atm} = 300\\ \\text{kPa}$ (pois $1{,}0\\ \\text{atm} = 100\\ \\text{kPa}$). No gráfico, a curva da pressão máxima de vapor atinge $300\\ \\text{kPa}$ em torno de $\\theta = 133\\ ^\\circ\\text{C}$.",
  "O enunciado avisa: à esquerda da curva é líquido, à direita é vapor. Mantendo a pressão fixa em $300\\ \\text{kPa}$, estar do lado do vapor significa estar à direita do ponto da curva, ou seja, com temperatura maior que a do ponto de coexistência.",
  "Portanto, se toda a água está na fase de vapor, $\\theta$ pode ter qualquer valor maior que $133\\ ^\\circ\\text{C}$: **alternativa D**",
],
// UNICAMP 2022 · Q24
"800067650": [
  "A água é opticamente mais densa que o ar: o índice de refração da água, para qualquer cor, é maior que o do ar. Ao entrar na gotícula, o raio passa para o meio de maior índice e se aproxima da reta normal.",
  "Cada cor tem seu próprio índice na água (o violeta, maior; o vermelho, menor). Pela lei de Snell, $n_{ar} \\operatorname{sen} \\theta_{ar} = n_{\\text{água}} \\operatorname{sen} \\theta_{\\text{água}}$: quanto maior o $n$ da cor, menor o ângulo dentro da gota, ou seja, mais o raio se aproxima da normal — é essa separação que forma o arco-íris.",
  "Logo, $n$ da água maior que o do ar e aproximação da normal tanto maior quanto maior o índice da cor: **alternativa C**",
],
  // UNICAMP 2021 · Q33
  "800059265": [
    "Uma volta da bobina recolhe um comprimento de fita igual ao perímetro do círculo: é esse 'novelo' que precisa passar pelo sensor, à velocidade constante da fita.",
    "O perímetro é $C=\\pi d=3\\cdot 0{,}060=0{,}18\\ \\text{m}$ (usando $\\pi=3$, como manda o enunciado).",
    "O tempo de uma volta é o comprimento dividido pela velocidade: $\\Delta t=\\dfrac{C}{v}=\\dfrac{0{,}18}{0{,}045}=4{,}0\\ \\text{s}$.",
    "Portanto, a bobina completa uma volta em $4{,}0\\ \\text{s}$: **alternativa C**",
  ],
  // UNICAMP 2021 · Q34
  "800059309": [
    "Pense numa gangorra: o peso do braço, à esquerda do suporte O, tende a girar o braço num sentido, e o contrapeso, à direita, tende a girar no sentido oposto. A normal atua no próprio O, logo seu torque em relação a O é zero.",
    "Da figura, o peso do braço atua a $12\\ \\text{cm}$ de O, então seu torque tem módulo $0{,}3\\cdot 12=3{,}6\\ \\text{N}\\cdot\\text{cm}$.",
    "Para equilibrar, o torque do contrapeso precisa ter o mesmo módulo: $1{,}5\\cdot D=3{,}6$, ou seja, $D=\\dfrac{3{,}6}{1{,}5}=2{,}4\\ \\text{cm}$.",
    "Logo, o contrapeso deve ficar a $2{,}4\\ \\text{cm}$ de O: **alternativa B**",
  ],
  // UNICAMP 2021 · Q35
  "800059281": [
    "Pressão é força concentrada em área: uma força pequena sobre uma área minúscula pode gerar uma pressão enorme, como um salto fino sobre o piso.",
    "Convertendo a área: $1{,}6\\times10^{-3}\\ \\text{mm}^2=1{,}6\\times10^{-3}\\times10^{-6}\\ \\text{m}^2=1{,}6\\times10^{-9}\\ \\text{m}^2$.",
    "Então $p=\\dfrac{N}{A}=\\dfrac{2{,}0\\times10^{-2}}{1{,}6\\times10^{-9}}=1{,}25\\times10^{7}\\ \\text{N/m}^2$.",
    "Como $1\\ \\text{atm}=1{,}0\\times10^{5}\\ \\text{N/m}^2$, isso vale $\\dfrac{1{,}25\\times10^{7}}{1{,}0\\times10^{5}}=1{,}25\\times10^{2}\\ \\text{atm}$: **alternativa D**",
  ],
  // UNICAMP 2021 · Q36
  "800059278": [
    "O atrito cinético é uma fração da força normal: o coeficiente $\\mu_c$ diz justamente qual é essa fração.",
    "Vale $F_{at}=\\mu_c N$, logo $\\mu_c=\\dfrac{F_{at}}{N}$.",
    "Substituindo: $\\mu_c=\\dfrac{8\\times10^{-3}}{2\\times10^{-2}}=4{,}0\\times10^{-1}$, um número sem unidade, como deve ser.",
    "Portanto, o coeficiente de atrito cinético é $0{,}40$: **alternativa C**",
  ],
  // UNICAMP 2021 · Q37
  "800059303": [
    "A ideia é contar os pássaros: primeiro o volume do cilindro, depois quantos pássaros cabem nele, e por fim somar a energia cinética de todos.",
    "Com $\\pi=3$, o volume é $V=\\pi R_0^2 h=3\\cdot(1{,}45\\times10^{5})^2\\cdot 100\\approx 6{,}3\\times10^{12}\\ \\text{m}^3$.",
    "O número de pássaros é $N=d_p V=6{,}0\\times10^{-7}\\cdot 6{,}3\\times10^{12}\\approx 3{,}8\\times10^{6}$ pássaros.",
    "Cada um tem $E_c=\\dfrac{1}{2}mv^2=\\dfrac{1}{2}\\cdot 0{,}5\\cdot 20^2=100\\ \\text{J}$, então a revoada toda tem $3{,}8\\times10^{6}\\cdot 100=3{,}8\\times10^{8}\\ \\text{J}$: **alternativa A**",
  ],
  // UNICAMP 2021 · Q38
  "800059286": [
    "Sem escoamento, toda a energia dissipada vira aquecimento do próprio chip — e como a massa é minúscula, a temperatura dispara.",
    "Convertendo: $m=2{,}0\\times10^{-6}\\ \\text{g}=2{,}0\\times10^{-9}\\ \\text{kg}$ e $Q=0{,}96\\ \\text{mJ}=9{,}6\\times10^{-4}\\ \\text{J}$.",
    "De $Q=mc\\Delta T$, vem $\\Delta T=\\dfrac{Q}{mc}=\\dfrac{9{,}6\\times10^{-4}}{2{,}0\\times10^{-9}\\cdot 800}=\\dfrac{9{,}6\\times10^{-4}}{1{,}6\\times10^{-6}}=6{,}0\\times10^{2}\\ ^\\circ\\text{C}$.",
    "Portanto, a temperatura subiria cerca de $600\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // UNICAMP 2021 · Q39
  "800059299": [
    "Os dois trechos estão em paralelo sob a mesma tensão $U=12\\ \\text{V}$ da figura: quem tem menor resistência deixa passar mais corrente.",
    "No trecho A: $i_A=\\dfrac{U}{R_A}=\\dfrac{12}{24}=0{,}50\\ \\text{A}$. Como $i_B=3i_A$, temos $i_B=1{,}5\\ \\text{A}$.",
    "A resistência total do trecho B é $R_B=\\dfrac{U}{i_B}=\\dfrac{12}{1{,}5}=8{,}0\\ \\Omega$.",
    "Como $R_{B1}$ e $R_{B2}$ estão em série, $R_{B2}=R_B-R_{B1}=8{,}0-6{,}0=2{,}0\\ \\Omega$: **alternativa A**",
  ],
  // UNICAMP 2021 · Q40
  "800059305": [
    "Da figura, o feixe do Blu-Ray tem diâmetro $d_{BR}=480\\ \\text{nm}$; a relação dada, $d_{BR}\\approx 1{,}2\\lambda_{BR}$, permite achar o comprimento de onda.",
    "Logo $\\lambda_{BR}=\\dfrac{480}{1{,}2}=400\\ \\text{nm}=4{,}0\\times10^{-7}\\ \\text{m}$.",
    "A frequência vem de $c=\\lambda f$, com $c=3{,}0\\times10^{8}\\ \\text{m/s}$: $f=\\dfrac{c}{\\lambda}=\\dfrac{3{,}0\\times10^{8}}{4{,}0\\times10^{-7}}=7{,}5\\times10^{14}\\ \\text{Hz}$.",
    "Portanto, a frequência do laser do Blu-Ray é $7{,}5\\times10^{14}\\ \\text{Hz}$: **alternativa D**",
  ],
  // UNICAMP 2021 · Q49
  "800059359": [
    "As explosões são simultâneas, mas a luz da supernova distante tem $10{,}5-4{,}0=6{,}5$ bilhões de anos-luz a mais para percorrer: quando a luz da próxima chega, a outra ainda está a essa distância da Terra.",
    "Um ano-luz em quilômetros: $c\\cdot 1\\ \\text{ano}=3{,}0\\times10^{8}\\cdot 3{,}0\\times10^{7}=9{,}0\\times10^{15}\\ \\text{m}=9{,}0\\times10^{12}\\ \\text{km}$.",
    "Multiplicando pela diferença: $6{,}5\\times10^{9}\\cdot 9{,}0\\times10^{12}\\approx 5{,}9\\times10^{22}\\ \\text{km}$.",
    "Logo, a radiação da DES16C2nm estará a cerca de $5{,}9\\times10^{22}\\ \\text{km}$ da Terra: **alternativa D**",
  ],
  // UNICAMP 2021 · Q50
  "800059360": [
    "Numa órbita circular, a gravidade faz o papel de força centrípeta: $\\dfrac{GMm}{r^2}=\\dfrac{mv^2}{r}$, com $M$ a massa do Sol e $r$ a distância da Terra.",
    "Daí $v=\\sqrt{\\dfrac{GM}{r}}$: mantendo $r$ e aumentando muito $M$, a velocidade de translação precisa aumentar para a Terra não 'cair' para dentro da órbita.",
    "O período é $T=\\dfrac{2\\pi r}{v}$; com $r$ fixo e $v$ maior, a volta completa leva menos tempo, ou seja, o ano fica mais curto.",
    "Portanto, velocidade maior e período menor: **alternativa A**",
  ],
  // UNICAMP 2021 · Q51
  "800059363": [
    "O trabalho dos propulsores precisa pagar duas contas: subir a cápsula (aumento de energia potencial) e acelerá-la até a velocidade orbital da ISS.",
    "A energia cinética final é $E_c=\\dfrac{1}{2}mv^2=\\dfrac{1}{2}\\cdot 7500\\cdot 8000^2=2{,}4\\times10^{11}\\ \\text{J}$.",
    "Somando o aumento de potencial dado, $\\Delta U=3{,}0\\times10^{10}\\ \\text{J}=0{,}3\\times10^{11}\\ \\text{J}$, o trabalho total é $2{,}4\\times10^{11}+0{,}3\\times10^{11}=2{,}7\\times10^{11}\\ \\text{J}$.",
    "Logo, foguete e propulsores realizam cerca de $2{,}7\\times10^{11}\\ \\text{J}$ sobre a cápsula: **alternativa C**",
  ],
  // UNICAMP 2021 · Q52
  "800059367": [
    "As escalas Celsius e Kelvin têm o mesmo tamanho de grau; só muda o zero: a água solidifica a $0\\ ^\\circ\\text{C}=273\\ \\text{K}$.",
    "Então basta somar 273 à temperatura em Celsius: $T_K=T_C+273$.",
    "Para o argônio: $T_{Ar}=-184+273=89\\ \\text{K}$.",
    "Portanto, a temperatura nos tanques é $89\\ \\text{K}$: **alternativa B**",
  ],
  // UNICAMP 2021 · Q53
  "800059369": [
    "A pressão no fundo vem do peso da coluna de líquido: quanto mais alta e mais densa a coluna, maior a pressão, segundo $P=dgh$.",
    "Isolando a altura, com $g=10\\ \\text{m/s}^2$: $h=\\dfrac{P}{dg}=\\dfrac{5{,}6\\times10^{4}}{1400\\cdot 10}=\\dfrac{5{,}6\\times10^{4}}{1{,}4\\times10^{4}}=4{,}0\\ \\text{m}$.",
    "Logo, a altura do tanque é de $4{,}0\\ \\text{m}$: **alternativa B**",
  ],
  // UNICAMP 2021 · Q54
  "800059374": [
    "Energia consumida é potência vezes tempo; em kWh, basta trabalhar com kW e horas.",
    "A lâmpada tem $100\\ \\text{W}=0{,}100\\ \\text{kW}$ e funciona $15\\ \\text{min}=0{,}25\\ \\text{h}$.",
    "Então $E=P\\Delta t=0{,}100\\cdot 0{,}25=0{,}025\\ \\text{kWh}$.",
    "Portanto, o consumo no processo é $0{,}025\\ \\text{kWh}$: **alternativa C**",
  ],
  // UNICAMP 2021 · Q55
  "800059371": [
    "Potência elétrica é tensão vezes corrente, $P=Ui$: sabendo duas, achamos a terceira.",
    "Logo $i=\\dfrac{P}{U}=\\dfrac{60}{100}=0{,}60\\ \\text{A}$.",
    "Portanto, a corrente que alimenta a lâmpada é $0{,}60\\ \\text{A}$: **alternativa B**",
  ],
  // UNICAMP 2021 · Q56
  "800059364": [
    "No gráfico, a curva de eficiência germicida atinge o pico de $100\\%$ em $\\lambda=270\\ \\text{nm}$: é esse o comprimento de onda mais eficaz.",
    "Convertendo: $\\lambda=270\\ \\text{nm}=2{,}70\\times10^{-7}\\ \\text{m}$.",
    "A frequência é $f=\\dfrac{c}{\\lambda}=\\dfrac{3{,}0\\times10^{8}}{2{,}70\\times10^{-7}}\\approx 1{,}1\\times10^{15}\\ \\text{Hz}$.",
    "Logo, a eficiência máxima ocorre em torno de $1{,}1\\times10^{15}\\ \\text{Hz}$: **alternativa D**",
  ],
  // UNICAMP 2019 · Q15
  "800034922": [
    "No texto, Mecke lê as fórmulas nos romances como metáfora da violência e do calculismo desumano: o sujeito vira 'massa inerte', reduzido e sem liberdade.",
    "Isso elimina as leituras de 'concordância' ou 'revogação das leis da natureza': o que está em jogo é a privação da liberdade do ser humano.",
    "E o uso físico feito por Eco está correto: o período do pêndulo simples, $T=2\\pi\\sqrt{\\dfrac{L}{g}}$, realmente não depende da massa suspensa.",
    "Portanto, privação da liberdade, com o uso da independência do período correto: **alternativa D**",
  ],
  // UNICAMP 2019 · Q38
  "800034908": [
    "Compare as velocidades: a luz faz $c=3{,}0\\times10^{8}\\ \\text{m/s}=3{,}0\\times10^{5}\\ \\text{km/s}$, enquanto o ônibus faz $2{,}0\\times10^{4}\\ \\text{km/s}$.",
    "Ou seja, o ônibus viaja a $\\dfrac{2{,}0\\times10^{4}}{3{,}0\\times10^{5}}=\\dfrac{1}{15}$ da velocidade da luz.",
    "A luz leva 100 anos para cruzar 100 anos-luz; 15 vezes mais devagar, o ônibus leva $15\\cdot 100=1500$ anos.",
    "Logo, a viagem duraria cerca de 1500 anos: **alternativa D**",
  ],
  // UNICAMP 2019 · Q39
  "800034915": [
    "Na espera, a boia flutua com $1/3$ do volume submerso: o empuxo dessa parte já equilibra o peso, $E_{1/3}=P$. Logo, o empuxo com a boia toda submersa seria o triplo, $E_{total}=3P$.",
    "Com o peixe fisgado, a boia está toda submersa e momentaneamente parada: para cima atua o empuxo total $3P$; para baixo, o peso $P$ e a tensão $T$ da linha que a puxa para o anzol.",
    "No equilíbrio, $3P=P+T$, ou seja, $T=2P$.",
    "Portanto, a tensão vale o dobro do peso da boia: **alternativa B**",
  ],
  // UNICAMP 2019 · Q40
  "800034919": [
    "A carga da bateria já vem em 'corrente vezes tempo': $900\\ \\text{mAh}$ significa, por exemplo, $900\\ \\text{mA}$ durante uma hora.",
    "Operando por $90\\ \\text{min}=1{,}5\\ \\text{h}$, a corrente média é $i=\\dfrac{q}{\\Delta t}=\\dfrac{900\\ \\text{mAh}}{1{,}5\\ \\text{h}}=600\\ \\text{mA}$.",
    "Portanto, a corrente média fornecida é $600\\ \\text{mA}$: **alternativa B**",
  ],
  // UNICAMP 2019 · Q41
  "800034867": [
    "Primeiro leia o gráfico: a temperatura de $19\\ ^\\circ\\text{C}$ aparece no ponto mais fundo, a $d=7\\ \\text{m}$ de profundidade.",
    "A diferença de pressão hidrostática entre a superfície e essa profundidade é o peso da coluna de água: $\\Delta p=\\rho g d$, com $g=10\\ \\text{m/s}^2$.",
    "Substituindo: $\\Delta p=1000\\cdot 10\\cdot 7=7{,}0\\times10^{4}\\ \\text{Pa}$.",
    "Logo, a diferença de pressão é $7{,}0\\times10^{4}\\ \\text{Pa}$: **alternativa D**",
  ],
  // UNICAMP 2019 · Q42
  "800034878": [
    "Na região linear (trecho tracejado do gráfico), a temperatura cai de $19{,}30\\ ^\\circ\\text{C}$ na superfície para $19{,}25\\ ^\\circ\\text{C}$ a $2\\ \\text{m}$: uma queda de $0{,}05\\ ^\\circ\\text{C}$ em $2\\ \\text{m}$.",
    "A taxa de queda é, portanto, $\\dfrac{T_A-T_B}{d}=\\dfrac{0{,}05}{2}=0{,}025\\ ^\\circ\\text{C/m}$, constante nesse trecho.",
    "Aplicando a fórmula da condução: $\\Phi=\\kappa A\\dfrac{T_A-T_B}{d}=0{,}6\\cdot 2\\cdot 0{,}025=0{,}03\\ \\text{W}$.",
    "Portanto, o fluxo de calor por condução é $0{,}03\\ \\text{W}$: **alternativa A**",
  ],
  // UNICAMP 2019 · Q43
  "800034883": [
    "Intensidade é potência por área: multiplicando pela área atingida, achamos a potência que chega à pele; multiplicando pelo tempo, a energia.",
    "A área é $A=2\\ \\text{mm}^2=2\\times10^{-6}\\ \\text{m}^2$, então a potência incidente é $P=IA=2{,}0\\times10^{4}\\cdot 2\\times10^{-6}=4{,}0\\times10^{-2}\\ \\text{W}$.",
    "Em $\\Delta t=3\\ \\text{ms}=3\\times10^{-3}\\ \\text{s}$, a energia é $E=P\\Delta t=4{,}0\\times10^{-2}\\cdot 3\\times10^{-3}=1{,}2\\times10^{-4}\\ \\text{J}$.",
    "Logo, incidem $1{,}2\\times10^{-4}\\ \\text{J}$ nesse intervalo: **alternativa B**",
  ],
  // UNICAMP 2019 · Q44
  "800043768": [
    "Aquecer a raiz do pelo é calor sensível: $Q=mc\\Delta T$, com a variação de temperatura $\\Delta T=46-36=10\\ ^\\circ\\text{C}$.",
    "Substituindo: $Q=2{,}0\\times10^{-10}\\cdot 3000\\cdot 10=6{,}0\\times10^{-6}\\ \\text{J}$.",
    "Portanto, a raiz absorve $6{,}0\\times10^{-6}\\ \\text{J}$: **alternativa A**",
  ],
  // UNICAMP 2019 · Q45
  "800034894": [
    "Frequência e comprimento de onda são inversos, $f=\\dfrac{c}{\\lambda}$: o laser de maior frequência é o de menor comprimento de onda, $\\lambda_1\\approx 760\\ \\text{nm}$.",
    "Convertendo: $760\\ \\text{nm}=7{,}60\\times10^{-7}\\ \\text{m}$.",
    "Então $f=\\dfrac{3{,}0\\times10^{8}}{7{,}60\\times10^{-7}}\\approx 3{,}9\\times10^{14}\\ \\text{Hz}$.",
    "Logo, a maior frequência é aproximadamente $3{,}9\\times10^{14}\\ \\text{Hz}$: **alternativa A**",
  ],
  // UNICAMP 2019 · Q46
  "800034898": [
    "No olho míope, o sistema óptico é 'forte' demais (ou o olho é longo demais): os raios de um objeto distante convergem antes de chegar à retina, e a imagem se forma antes dela.",
    "Para corrigir, é preciso enfraquecer a convergência, isto é, aumentar a distância focal da lente efetiva do olho — é o que faz a cirurgia ao deixar a córnea mais plana.",
    "Portanto, imagem antes da retina e aumento da distância focal: **alternativa A**",
  ],
  // UNICAMP 2019 · Q81
  "800034946": [
    "O texto situa Copérnico, Kepler e Galileu na ruptura com o cosmo aristotélico de dois mundos e com o axioma platônico das órbitas circulares perfeitas: é a Revolução Científica, que troca a especulação por análise empírica, apoiada nos dados de Tycho Brahe.",
    "Ao abandonar o círculo, Kepler adota órbitas elípticas, nas quais a distância planeta–Sol varia ao longo do movimento — por isso a lei das áreas só funciona na elipse.",
    "As demais alternativas erram ao dizer que, no círculo, a distância seria variável, ou ao atribuir à Igreja o incentivo à Revolução Científica e a manutenção do antropocentrismo.",
    "Logo, a afirmação correta é a da Revolução Científica com o abandono das órbitas circulares de distância constante: **alternativa A**",
  ],
  // UNICAMP 2018 · Q38
  "800028547": [
    "A segunda lei fala do efeito da força sobre o movimento: é a mudança da quantidade de movimento (motion) que é proporcional à força motriz (force) aplicada.",
    "Essa mudança ocorre ao longo da linha reta (straight) em que a força é aplicada (impressed), como um empurrão que só altera o movimento na sua própria direção.",
    "No fim do texto, os casos de impulso instantâneo, como um impacto, são os discretos (discrete); os de ação ao longo do tempo, como o freio contínuo num meio resistente, são os contínuos (continuous).",
    "A sequência fica: motion, force, straight, impressed, discrete, continuous — **alternativa A**",
  ],
  // UNICAMP 2018 · Q39
  "800034656": [
    "Na alavanca em equilíbrio, os torques dos dois lados se cancelam: peso vezes distância de um lado igual ao do outro, $P_e\\,e=P_i\\,i$. Como o material e a espessura são os mesmos, o peso é proporcional à área.",
    "Chame de $L$ o lado do equilátero, que também é a hipotenusa do isósceles. A área do equilátero é $A_e=\\dfrac{\\sqrt{3}}{4}L^2$.",
    "No retângulo isósceles, os catetos valem $L/\\sqrt{2}$, então $A_i=\\dfrac{1}{2}\\left(\\dfrac{L}{\\sqrt{2}}\\right)^2=\\dfrac{L^2}{4}$. O equilátero é $\\sqrt{3}$ vezes mais pesado.",
    "Para equilibrar, o triângulo mais leve precisa ficar $\\sqrt{3}$ vezes mais longe do ponto O: $\\dfrac{i}{e}=\\dfrac{P_e}{P_i}=\\sqrt{3}$ — **alternativa A**",
  ],
  // UNICAMP 2018 · Q40
  "800034657": [
    "Imagine o ponto do nascer do Sol andando sobre uma régua de $300\\ \\text{m}$: ele vai de uma ponta à outra em meio ano, do solstício de verão ao de inverno.",
    "Meio ano tem cerca de $182$ dias, então a velocidade média nesse trajeto é $v=\\dfrac{300\\ \\text{m}}{182\\ \\text{dias}}\\approx1{,}6\\ \\text{m/dia}$.",
    "É o mesmo resultado pensando no ano inteiro: são $600\\ \\text{m}$ percorridos (ida e volta) em $365$ dias — **alternativa B**",
  ],
  // UNICAMP 2018 · Q41
  "800029802": [
    "A gravidade na superfície cresce com a massa do planeta e cai com o quadrado do raio: $g=\\dfrac{GM}{R^2}$. O truque é comparar com a Terra, sem precisar de $G$.",
    "O planeta tem $M_P=8M_T$ e $R_P=2R_T$. Substituindo: $g_P=\\dfrac{G(8M_T)}{(2R_T)^2}=\\dfrac{8}{4}\\dfrac{GM_T}{R_T^2}=2g_T$.",
    "Ou seja, a massa oito vezes maior vence o raio dobrado, e a gravidade dobra. Com $g_T=10\\ \\text{m/s}^2$, vem $g_P=20\\ \\text{m/s}^2$ — **alternativa B**",
  ],
  // UNICAMP 2018 · Q42
  "800034660": [
    "Pelo teorema do trabalho e energia cinética, o trabalho da força resultante é a variação da energia cinética do satélite, que parte praticamente do repouso.",
    "Então $W=\\dfrac{1}{2}mv_{or}^2-0=\\dfrac{1}{2}(6{,}0\\times10^3)(3{,}0\\times10^3)^2$.",
    "Calculando: $W=3{,}0\\times10^3\\times9{,}0\\times10^6=27\\times10^9\\ \\text{J}=27\\ \\text{GJ}$ — **alternativa C**",
  ],
  // UNICAMP 2018 · Q43
  "800034662": [
    "Em voo horizontal e sem acelerar na vertical, a força de sustentação precisa equilibrar exatamente o peso do avião.",
    "A sustentação vem da diferença de pressão vezes a área: $\\Delta P\\cdot A=mg$. Com $g=10\\ \\text{m/s}^2$, o peso é $3\\times10^5\\times10=3\\times10^6\\ \\text{N}$.",
    "Logo $\\Delta P=\\dfrac{3\\times10^6}{500}=6\\times10^3\\ \\text{N/m}^2$ — **alternativa B**",
  ],
  // UNICAMP 2018 · Q44
  "800034664": [
    "Potência é energia por tempo: um painel de $2\\ \\text{kW}$ consome $2\\ \\text{kJ}$ a cada segundo. Basta ver por quantos segundos os $7{,}2\\ \\text{MJ}$ sustentam esse consumo.",
    "$\\Delta t=\\dfrac{E}{P}=\\dfrac{7{,}2\\times10^6\\ \\text{J}}{2\\times10^3\\ \\text{W}}=3{,}6\\times10^3\\ \\text{s}$.",
    "Como $3600\\ \\text{s}$ é uma hora, a energia mantém o painel aceso por $1$ hora — **alternativa C**",
  ],
  // UNICAMP 2018 · Q45
  "800034666": [
    "Primeiro, quanta água é: $500$ litros com densidade $1{,}0\\ \\text{kg/litro}$ são $m=500\\ \\text{kg}$, aquecidos de $20^\\circ\\text{C}$ para $47^\\circ\\text{C}$, ou seja, $\\Delta T=27^\\circ\\text{C}$.",
    "O calor necessário é $Q=mc\\Delta T=500\\times4{,}0\\times27=54\\,000\\ \\text{kJ}=5{,}4\\times10^7\\ \\text{J}$.",
    "Convertendo para a unidade da conta de luz, $1\\ \\text{kWh}=3{,}6\\times10^6\\ \\text{J}$: $\\dfrac{5{,}4\\times10^7}{3{,}6\\times10^6}=15\\ \\text{kWh}$ — **alternativa A**",
  ],
  // UNICAMP 2018 · Q46
  "800034667": [
    "No circuito da figura, a superfície e o volume estão em paralelo, submetidos à mesma diferença de potencial $U$. Quem tem menor resistência deixa passar mais corrente.",
    "Pela lei de Ohm, $i_s=\\dfrac{U}{R_S}$ e $i_v=\\dfrac{U}{R_V}$, com $R_S=0{,}2\\ \\Omega$ e $R_V=100\\ \\Omega$ lidos da figura.",
    "A razão cancela o $U$: $F=\\dfrac{i_s}{i_v}=\\dfrac{R_V}{R_S}=\\dfrac{100}{0{,}2}=500$. A corrente prefere, de longe, o caminho da superfície — **alternativa D**",
  ],
  // UNICAMP 2018 · Q47
  "800034670": [
    "A grandeza é $F=\\dfrac{S^2}{\\rho\\kappa}T$. Falta o $\\rho$ a $300\\ \\text{K}$, que vem do gráfico: ali a curva marca cerca de $1{,}5\\times10^{-3}\\ \\Omega\\cdot\\text{cm}$.",
    "Cuidado com a unidade: $1{,}5\\times10^{-3}\\ \\Omega\\cdot\\text{cm}=1{,}5\\times10^{-5}\\ \\Omega\\cdot\\text{m}$. E $S=300\\ \\mu\\text{V/K}=3{,}0\\times10^{-4}\\ \\text{V/K}$.",
    "Substituindo: $F=\\dfrac{(3{,}0\\times10^{-4})^2}{(1{,}5\\times10^{-5})(2{,}0)}\\times300=\\dfrac{9{,}0\\times10^{-8}}{3{,}0\\times10^{-5}}\\times300=0{,}9$ — **alternativa C**",
  ],
  // UNICAMP 2018 · Q48
  "800034671": [
    "No diagrama (c), o raio sai do acrílico para o ar. Pela lei de Snell, o produto índice vezes seno do ângulo com a normal se conserva na travessia.",
    "Dentro do acrílico, $n\\,\\text{sen}\\,\\theta_1$; no ar, cujo índice vale $1$, fica $1\\cdot\\text{sen}\\,\\theta_2$. Igualando: $n\\times0{,}5=0{,}75$.",
    "Portanto $n=\\dfrac{0{,}75}{0{,}5}=1{,}50$ — **alternativa A**",
  ],
  // UNICAMP 2018 · Q61
  "800034603": [
    "Olhe cada seta da figura: a 1 sai do cão para o chão, por contato direto — condução. A 2 sai da língua para fora, com a saliva evaporando — evaporação.",
    "A 3 é o ar aquecido subindo e sendo substituído, carregando energia — convecção. As setas onduladas 4 e 5 são ondas eletromagnéticas: a 4 é a radiação que chega do Sol e a 5 é a radiação que o corpo do cão emite.",
    "Na ordem de 1 a 5: condução, evaporação, convecção, radiação e radiação — **alternativa C**",
  ],
  // UNICAMP 2017 · Q35
  "800027997": [
    "O trecho diz que o corpo humano quase flutua sem afundar nem subir: isso acontece quando a densidade média do corpo é praticamente igual à da água, pois peso e empuxo quase se cancelam.",
    "O empuxo é o peso da água deslocada pela parte submersa. Ao erguer um braço para fora, diminui o volume submerso e, com ele, o empuxo que segurava o corpo para cima.",
    "Com o peso praticamente o mesmo e o empuxo menor, o corpo tende a afundar — exatamente o raciocínio de Dupin — **alternativa A**",
  ],
  // UNICAMP 2017 · Q38
  "800011314": [
    "A região brasileira que mais produz energia eólica é o Nordeste, com seus ventos constantes no litoral e no interior.",
    "A energia cinética do vento é $E_c=\\dfrac{1}{2}mv^2$: ela depende do quadrado da velocidade. Se a velocidade cai pela metade, a energia cai a um quarto.",
    "Assim, a produção iria de $7\\,800\\ \\text{MWh}$ para $\\dfrac{7\\,800}{4}=1\\,950\\ \\text{MWh}$, na Região Nordeste — **alternativa B**",
  ],
  // UNICAMP 2017 · Q57
  "800011315": [
    "Velocidade média é distância dividida pelo tempo total da viagem, sem se importar com paradas ou variações no caminho.",
    "O tempo foi de aproximadamente $5$ dias, ou seja, $5\\times24=120\\ \\text{h}$.",
    "Logo $v_m=\\dfrac{6\\,480\\ \\text{km}}{120\\ \\text{h}}=54\\ \\text{km/h}$, um ritmo de bicicleta rápida para um avião — **alternativa A**",
  ],
  // UNICAMP 2017 · Q58
  "800011316": [
    "Num gráfico de velocidade por tempo, a distância percorrida é a área sob a curva. Aqui são dois trapézios, um para cada trecho entre semáforos.",
    "O primeiro trapézio tem bases $20\\ \\text{s}$ e $10\\ \\text{s}$ e altura $10\\ \\text{m/s}$: área $\\dfrac{(20+10)\\times10}{2}=150\\ \\text{m}$.",
    "O segundo tem as mesmas bases, mas altura $12\\ \\text{m/s}$: área $\\dfrac{(20+10)\\times12}{2}=180\\ \\text{m}$. Somando os trechos, $150+180=330\\ \\text{m}$ — **alternativa A**",
  ],
  // UNICAMP 2017 · Q59
  "800011317": [
    "Na figura, o equipamento está inclinado de $30^\\circ$ em relação à vertical e a pessoa está parada: a perna precisa segurar só a componente do peso na direção perpendicular à barra do equipamento.",
    "O peso vale $P=mg=65\\times10=650\\ \\text{N}$. Decompondo esse peso, a componente que a perna equilibra é $P\\,\\text{sen}\\,30^\\circ$.",
    "Portanto $F=650\\times0{,}5=325\\ \\text{N}$, metade do peso da pessoa — **alternativa C**",
  ],
  // UNICAMP 2017 · Q61
  "800011319": [
    "A temperatura não muda no ciclo, então vale a lei de Boyle: pressão vezes volume do ar se mantém constante enquanto ele se expande.",
    "No início, o ar ocupa só a câmara, $V_C=2{,}0$ litros, a $33\\ \\text{Pa}$. Ao abrir a válvula, ele passa a ocupar câmara mais pistão: $2{,}0+0{,}2=2{,}2$ litros.",
    "Logo $33\\times2{,}0=P_f\\times2{,}2$, o que dá $P_f=\\dfrac{66}{2{,}2}=30{,}0\\ \\text{Pa}$. Fechar a válvula e expulsar o ar do pistão não muda a pressão do que ficou na câmara — **alternativa A**",
  ],
  // UNICAMP 2017 · Q62
  "800011320": [
    "O líquido é praticamente incompressível: o volume que o êmbolo empurra por segundo é o mesmo que atravessa o microcanal por segundo. É a equação da continuidade, $A_{\\text{êmbolo}}V=A_{\\text{canal}}v$.",
    "As áreas crescem com o quadrado do diâmetro. O êmbolo tem $D=4\\ \\text{mm}$ e o canal $d=500\\ \\mu\\text{m}=0{,}5\\ \\text{mm}$, razão de diâmetros $8$, razão de áreas $64$.",
    "Para compensar a área $64$ vezes menor, a velocidade no canal é $64$ vezes maior: $v=64\\times4\\ \\text{mm/s}=256\\ \\text{mm/s}$ — **alternativa A**",
  ],
  // UNICAMP 2017 · Q63
  "800004649": [
    "Carga é corrente vezes tempo; num gráfico de corrente por tempo, ela é a área sob a curva.",
    "O gráfico tem um retângulo de $1{,}2\\ \\text{A}$ por $1{,}5\\ \\text{h}$ e um triângulo de base $2{,}5\\ \\text{h}$ e altura $1{,}2\\ \\text{A}$: área total $1{,}2\\times1{,}5+\\dfrac{1{,}2\\times2{,}5}{2}=3{,}3\\ \\text{A}\\cdot\\text{h}$.",
    "Convertendo a hora para segundos, $3{,}3\\times3600=11\\,880\\ \\text{C}$ — **alternativa B**",
  ],
  // UNICAMP 2017 · Q64
  "800011322": [
    "Se a resolução do microscópio é o comprimento de onda da luz, o menor detalhe visível vem da luz de menor comprimento de onda, ou seja, a de maior frequência do visível.",
    "Com $c=3\\times10^8\\ \\text{m/s}$ e $f_{\\text{máx}}=7{,}5\\times10^{14}\\ \\text{Hz}$: $\\lambda_{\\text{mín}}=\\dfrac{c}{f_{\\text{máx}}}=\\dfrac{3\\times10^8}{7{,}5\\times10^{14}}=4{,}0\\times10^{-7}\\ \\text{m}=400\\ \\text{nm}$.",
    "Na figura, o ribossomo tem $25\\ \\text{nm}$, pequeno demais; a menor estrutura acima de $400\\ \\text{nm}$ é o retículo endoplasmático, com $420\\ \\text{nm}$ — **alternativa B**",
  ],
  // UNICAMP 2017 · Q65
  "800030731": [
    "A superfície externa da bola de Natal funciona como um espelho convexo, como a parte de trás de uma colher: ela espalha os raios refletidos em vez de concentrá-los.",
    "Num espelho convexo, a imagem de um objeto real é sempre virtual, direita e menor que o objeto — é por isso que espelhos assim ampliam o campo de visão.",
    "Na ilustração, Jerry aparece ampliado na bola, o que não aconteceria: a imagem real seria virtual e reduzida — **alternativa B**",
  ],
  // UNICAMP 2016 · Q1
  "800018103": [
    "Velocidade média é o deslocamento dividido pelo tempo gasto, colocando tudo nas mesmas unidades.",
    "São $9\\ \\text{km}=9\\,000\\ \\text{m}$ em $5$ minutos, ou seja, $300\\ \\text{s}$.",
    "Logo $v_m=\\dfrac{9\\,000}{300}=30\\ \\text{m/s}$, cerca de $108\\ \\text{km/h}$ — **alternativa B**",
  ],
  // UNICAMP 2016 · Q2
  "800060237": [
    "Primeiro, a velocidade final em unidades do SI: $1080\\ \\text{km/h}=\\dfrac{1080}{3{,}6}=300\\ \\text{m/s}$. A aceleração máxima é $a_{\\text{máx}}=0{,}09g=0{,}9\\ \\text{m/s}^2$.",
    "Partindo do repouso com aceleração constante, vale a equação de Torricelli: $v^2=2a\\,d$.",
    "Isolando a distância: $d=\\dfrac{300^2}{2\\times0{,}9}=\\dfrac{90\\,000}{1{,}8}=50\\,000\\ \\text{m}=50\\ \\text{km}$ — **alternativa C**",
  ],
  // UNICAMP 2016 · Q3
  "800018105": [
    "Nas grades vazadas da geladeira, o ar frio desce e o quente sobe, circulando e carregando energia térmica: isso é convecção.",
    "No vácuo não há matéria para conduzir nem para circular; só sobra a radiação, que viaja como onda eletromagnética.",
    "Na garrafa térmica, o vácuo entre as paredes bloqueia justamente a passagem de calor por condução (e também por convecção). Na ordem: convecção, radiação e condução — **alternativa D**",
  ],
  // UNICAMP 2016 · Q4
  "800015784": [
    "A fibra tem $1\\ \\text{mm}$ e se contrai $10\\%$, erguendo a massa de $\\Delta h=0{,}1\\ \\text{mm}=1\\times10^{-4}\\ \\text{m}$.",
    "O trabalho contra a gravidade é o aumento da energia potencial: $W=mg\\Delta h$, com $m=50\\ \\text{g}=0{,}050\\ \\text{kg}$ e $g=10\\ \\text{m/s}^2$.",
    "Calculando: $W=0{,}050\\times10\\times1\\times10^{-4}=5\\times10^{-5}\\ \\text{J}$ — **alternativa C**",
  ],
  // UNICAMP 2016 · Q5
  "800004556": [
    "A cor de um corpo é a luz que ele reflete: a parte azul do quadro reflete o azul e absorve as outras cores, inclusive o amarelo da nova iluminação.",
    "Sem luz azul para refletir e absorvendo o amarelo que chega, essa parte não devolve luz nenhuma ao olho: aparece negra.",
    "Já a parte branca reflete todas as cores; iluminada só com amarelo, ela reflete o amarelo e aparece amarela. Resultado: negra e amarela — **alternativa B**",
  ],
  // UNICAMP 2016 · Q6
  "800015866": [
    "Desenhe as quantidades de movimento em sentidos opostos: as partículas são leves, mas vêm muito rápidas; o satélite é pesado, mas vem bem mais devagar. Quem tiver o maior $mv$ decide o sentido final.",
    "Partículas: $Q_p=5\\cdot 2\\times10^{5}=1{,}0\\times10^{6}\\ \\text{kg}\\cdot\\text{m/s}$. Satélite, em sentido contrário: $Q_s=95\\cdot 4\\times10^{3}=0{,}38\\times10^{6}\\ \\text{kg}\\cdot\\text{m/s}$.",
    "Como as partículas aderem, é colisão perfeitamente inelástica e a quantidade de movimento total se conserva: $Q_{final}=(1{,}0-0{,}38)\\times10^{6}=0{,}62\\times10^{6}\\ \\text{kg}\\cdot\\text{m/s}$, no sentido das partículas.",
    "A massa final é $5+95=100\\ \\text{kg}$, logo $v=\\dfrac{0{,}62\\times10^{6}}{100}=6.200\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNICAMP 2016 · Q8
  "800018110": [
    "Em série, a mesma corrente atravessa os dois resistores; pela lei de Ohm, $U=Ri$, quem tem maior resistência fica com a maior diferença de potencial — ou seja, a maior amplitude no gráfico.",
    "No osciloscópio, a curva tracejada ($R_1$) oscila entre $-8$ e $+8\\ \\text{V}$: amplitude de $8\\ \\text{V}$. A curva cheia ($R_2$) vai só até $4\\ \\text{V}$. Logo, o resistor de maior resistência é $R_1$, com amplitude $8\\ \\text{V}$.",
    "Para a frequência, olhe o período: a onda se repete a cada $2{,}5\\ \\text{ms}$ (picos em torno de $0{,}6$ e de $3{,}1\\ \\text{ms}$), ou seja, $T=2{,}5\\times10^{-3}\\ \\text{s}$.",
    "Então $f=\\dfrac{1}{T}=\\dfrac{1}{2{,}5\\times10^{-3}}=400\\ \\text{Hz}$. Amplitude de $8\\ \\text{V}$ e frequência de $400\\ \\text{Hz}$: **alternativa D**",
  ],
  // UNICAMP 2016 · Q9
  "800018111": [
    "No anemômetro ideal, as conchas acompanham o vento: a velocidade linear delas é a do vento, $v=18\\ \\text{km/h}=\\dfrac{18}{3{,}6}=5\\ \\text{m/s}$.",
    "Numa volta completa, cada concha percorre a circunferência de raio $r=25\\ \\text{cm}=0{,}25\\ \\text{m}$: $v=2\\pi r f$.",
    "Com $\\pi\\approx 3$: $5=2\\cdot 3\\cdot 0{,}25\\cdot f=1{,}5f$, donde $f\\approx 3{,}3\\ \\text{Hz}$, isto é, cerca de $3{,}3$ voltas por segundo.",
    "Convertendo para rotações por minuto: $3{,}3\\times 60\\approx 200\\ \\text{rpm}$: **alternativa B**",
  ],
  // UNICAMP 2016 · Q10
  "800015865": [
    "A mão acelera a bola do repouso até $162\\ \\text{km/h}=\\dfrac{162}{3{,}6}=45\\ \\text{m/s}$ num contato bem curto: é um problema de impulso, $I=\\Delta Q$.",
    "A variação da quantidade de movimento é $\\Delta Q=mv=0{,}140\\cdot 45=6{,}3\\ \\text{kg}\\cdot\\text{m/s}$.",
    "A força média é o impulso dividido pelo tempo de contato: $F=\\dfrac{\\Delta Q}{\\Delta t}=\\dfrac{6{,}3}{0{,}07}=90\\ \\text{N}$.",
    "Portanto, o módulo da força média aplicada na bola foi de $90\\ \\text{N}$: **alternativa B**",
  ],
  // UNICAMP 2015 · Q59
  "800018092": [
    "Pense no contexto: Kepler trabalhou com as observações de Tycho Brahe e descreveu órbitas elípticas com o Sol num dos focos — isso é um modelo heliocêntrico, não geocêntrico.",
    "As leis de Kepler corrigiram Copérnico (que ainda usava órbitas circulares) e não confirmaram Ptolomeu, cuja astronomia colocava a Terra no centro.",
    "Ao dar uma descrição matemática precisa do movimento dos planetas em torno do Sol, elas fortaleceram o heliocentrismo e serviram de argumento contra a cosmologia defendida pela Igreja na época.",
    "Logo, forneceram subsídios para demonstrar o modelo heliocêntrico e criticar as posições da Igreja: **alternativa D**",
  ],
  // UNICAMP 2015 · Q60
  "800018093": [
    "É movimento uniforme em escala astronômica: tempo é distância dividida pela velocidade, $\\Delta t=\\dfrac{d}{v}$.",
    "Substituindo: $\\Delta t=\\dfrac{9{,}0\\times10^{18}}{1{,}5\\times10^{4}}=6{,}0\\times10^{14}\\ \\text{s}$.",
    "Convertendo com $1\\ \\text{ano}\\approx 3{,}0\\times10^{7}\\ \\text{s}$: $\\Delta t=\\dfrac{6{,}0\\times10^{14}}{3{,}0\\times10^{7}}=2{,}0\\times10^{7}\\ \\text{anos}$.",
    "A viagem levaria cerca de $20.000.000$ de anos: **alternativa D**",
  ],
  // UNICAMP 2015 · Q61
  "800018094": [
    "Queda livre a partir do repouso: a distância percorrida cresce com o quadrado do tempo, $h=\\dfrac{1}{2}gt^{2}$.",
    "Substituindo $h=54\\ \\text{m}$ e $t=3{,}0\\ \\text{s}$: $54=\\dfrac{1}{2}g\\cdot 9=4{,}5g$.",
    "Logo $g=\\dfrac{54}{4{,}5}=12\\ \\text{m/s}^{2}$, um pouco maior que o $g$ terrestre, como o enunciado já sugeria ser da mesma ordem.",
    "A aceleração da gravidade na estrela é de $12\\ \\text{m/s}^{2}$: **alternativa C**",
  ],
  // UNICAMP 2015 · Q62
  "800018095": [
    "Sem mudança de fase, o calor trocado é o calor sensível: $Q=Mc\\Delta T$. A estrela esfria de $2.700$ para $700\\ ^\\circ\\text{C}$, uma queda de $\\Delta T=2.000\\ ^\\circ\\text{C}$.",
    "Substituindo a massa e o calor específico: $Q=6{,}0\\times10^{24}\\cdot 0{,}5\\cdot 2.000$.",
    "A conta fecha redonda: $0{,}5\\cdot 2.000=1.000$, então $Q=6{,}0\\times10^{24}\\times10^{3}=6{,}0\\times10^{27}\\ \\text{kJ}$ perdidos.",
    "A quantidade de calor perdida é $6{,}0\\times10^{27}\\ \\text{kJ}$: **alternativa B**",
  ],
  // UNICAMP 2015 · Q63
  "800018096": [
    "Imagine a trilha do disco desfilando sob a cabeça de leitura: em cada segundo passa um comprimento igual à velocidade linear daquele ponto, e basta dividir esse comprimento pelo tamanho de cada informação.",
    "A velocidade linear a $r=3\\ \\text{cm}=0{,}03\\ \\text{m}$ do centro, com $f=120\\ \\text{Hz}$ e $\\pi\\approx 3$, é $v=2\\pi r f=2\\cdot 3\\cdot 0{,}03\\cdot 120=21{,}6\\ \\text{m/s}$.",
    "Cada informação ocupa $0{,}2\\ \\mu\\text{m}=0{,}2\\times10^{-6}\\ \\text{m}=2\\times10^{-7}\\ \\text{m}$ ao longo da trilha.",
    "O número por segundo é $N=\\dfrac{21{,}6}{2\\times10^{-7}}=1{,}08\\times10^{8}$: **alternativa D**",
  ],
  // UNICAMP 2015 · Q64
  "800018097": [
    "O óleo do freio transmite a pressão integralmente (princípio de Pascal): a pressão no pistão do pedal é a mesma no pistão da pastilha, $\\dfrac{F_1}{A_1}=\\dfrac{F_2}{A_2}$.",
    "A área cresce com o quadrado do diâmetro, $A=\\dfrac{\\pi d^{2}}{4}$. Como $d_2=2d_1$, a área do segundo pistão é $2^{2}=4$ vezes a do primeiro.",
    "Com a mesma pressão sobre uma área quatro vezes maior, a força na pastilha é quatro vezes a força do pedal: $F_2=4F_1$ — é esse o 'ganho' hidráulico do freio.",
    "Logo, a razão entre a força no pedal e a força na pastilha é $\\dfrac{F_1}{F_2}=\\dfrac{1}{4}$: **alternativa A**",
  ],
  // UNICAMP 2015 · Q65
  "800018098": [
    "Com as rodas travadas, quem para o carro é o atrito de deslizamento com o solo, e todo o trabalho dele vai para zerar a energia cinética: pelo teorema trabalho–energia, $W=\\Delta E_c$.",
    "A velocidade inicial é $v=72\\ \\text{km/h}=20\\ \\text{m/s}$, e a energia cinética vale $E_c=\\dfrac{1}{2}mv^{2}=\\dfrac{1}{2}\\cdot 1.000\\cdot 20^{2}=2{,}0\\times10^{5}\\ \\text{J}$.",
    "Como o carro para, $\\Delta E_c=0-2{,}0\\times10^{5}=-2{,}0\\times10^{5}\\ \\text{J}$: o sinal negativo mostra que o atrito retira energia; em módulo, são $2{,}0\\times10^{5}\\ \\text{J}$.",
    "Portanto, o trabalho da força de atrito tem módulo $2{,}0\\times10^{5}\\ \\text{J}$: **alternativa B**",
  ],
  // UNICAMP 2015 · Q66
  "800018099": [
    "Dos $60\\ \\text{W}$ elétricos, só $5\\%$ viram luz; os outros $95\\%$ viram calor. A potência perdida em calor é $0{,}95\\cdot 60=57\\ \\text{W}$.",
    "Potência é energia por tempo: em uma hora, $\\Delta t=3.600\\ \\text{s}$, a energia dissipada é $E=P\\Delta t$.",
    "Logo $E=57\\cdot 3.600=205.200\\ \\text{J}$.",
    "Em uma hora de operação, a energia perdida em forma de calor é $205.200\\ \\text{J}$: **alternativa C**",
  ],
  // UNICAMP 2015 · Q68
  "800018100": [
    "A resistência do filamento é a ponte entre os dois gráficos: primeiro ache a resistência que dissipa $150\\ \\text{W}$, depois leia a temperatura correspondente.",
    "Na figura 1 (potência × resistência), a curva passa por $150\\ \\text{W}$ quando a resistência é de aproximadamente $300\\ \\Omega$ — repare que, quanto mais quente, maior a resistência e menor a potência dissipada.",
    "Na figura 2 (temperatura × resistência), para $300\\ \\Omega$ a reta indica uma temperatura em torno de $2.800\\ ^\\circ\\text{C}$, ou seja, próxima de $3.000\\ ^\\circ\\text{C}$ entre as opções dadas.",
    "Portanto, a temperatura do filamento é mais próxima de $3.000\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // UNICAMP 2015 · Q69
  "800004621": [
    "A imagem desenhada está atrás do espelho, direita e ampliada: é a imagem virtual que o dentista usa. Num espelho côncavo, isso só acontece quando o objeto está entre o foco e o vértice, bem pertinho do espelho.",
    "Confira com os raios notáveis: um raio do objeto paralelo ao eixo reflete passando pelo foco F; outro, dirigido ao centro C, volta sobre si mesmo. Entre F e V, os raios refletidos divergem na frente do espelho e seus prolongamentos se cruzam atrás dele, formando imagem direita e maior.",
    "Como a imagem aponta para cima, o objeto também aponta para cima — imagem virtual de espelho côncavo é sempre direita em relação ao objeto.",
    "Logo, o objeto se encontra entre F e V e aponta na direção da imagem: **alternativa A**",
  ],
  // UNICAMP 2015 · Q69
  "800018101": [
    "O amperímetro é o relógio da questão: leia a corrente no instante pedido e aplique a lei de Ohm no resistor.",
    "Em $t=0{,}400\\ \\text{s}$, o ponteiro marca cerca de $12\\ \\text{mA}$ na escala em miliampères (em $t=0{,}200\\ \\text{s}$ ele ainda marcava uns $40\\ \\text{mA}$: a corrente está caindo após desligar a fonte).",
    "Com $i=12\\ \\text{mA}=0{,}012\\ \\text{A}$ e $R=0{,}5\\ \\text{k}\\Omega=500\\ \\Omega$: $U=Ri=500\\cdot 0{,}012=6\\ \\text{V}$.",
    "Portanto, a diferença de potencial sobre o resistor em $t=400\\ \\text{ms}$ é de $6\\ \\text{V}$: **alternativa A**",
  ],
  // UNICAMP 2014 · Q31
  "800017345": [
    "Some os tempos de cada trecho com o tempo de espera: em cada trecho, $\\Delta t=\\dfrac{\\Delta s}{v}$.",
    "Primeiro trecho: $v_1=10{,}8\\ \\text{km/h}=3\\ \\text{m/s}$, logo $\\Delta t_1=\\dfrac{540}{3}=180\\ \\text{s}=3\\ \\text{min}$.",
    "Segundo trecho: $v_2=14{,}4\\ \\text{km/h}=4\\ \\text{m/s}$, logo $\\Delta t_2=\\dfrac{720}{4}=180\\ \\text{s}=3\\ \\text{min}$.",
    "Somando a caminhada e a espera: $3+3+30=36\\ \\text{min}$ de passeio completo: **alternativa B**",
  ],
  // UNICAMP 2014 · Q32
  "800017346": [
    "Energia potencial gravitacional depende só da altura: $E_p=Mgh$. No segundo trecho, o bondinho sobe do Morro da Urca ($220\\ \\text{m}$) ao Pão de Açúcar ($400\\ \\text{m}$), um ganho de $\\Delta h=180\\ \\text{m}$.",
    "A variação é $\\Delta E_p=Mg\\Delta h$, com $M=5.000\\ \\text{kg}$ e $g=10\\ \\text{m/s}^{2}$.",
    "Logo $\\Delta E_p=5.000\\cdot 10\\cdot 180=9\\times10^{6}\\ \\text{J}$.",
    "A variação da energia potencial gravitacional no segundo trecho é $9\\times10^{6}\\ \\text{J}$: **alternativa D**",
  ],
  // UNICAMP 2014 · Q33
  "800004451": [
    "Na figura, o ponto extremo P está a $R=60\\ \\text{cm}=0{,}60\\ \\text{m}$ do eixo: em cada volta ele percorre a circunferência $2\\pi R$.",
    "A frequência é $300\\ \\text{rpm}=\\dfrac{300}{60}=5\\ \\text{Hz}$, ou seja, $5$ voltas por segundo.",
    "A velocidade linear é $v=2\\pi R f=2\\cdot 3\\cdot 0{,}60\\cdot 5=18\\ \\text{m/s}$, usando $\\pi\\approx 3$.",
    "Portanto, a velocidade do ponto extremo P vale $18\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNICAMP 2014 · Q34
  "800017348": [
    "Separe os dois pontos de aplicação: o peso age no centro de massa da boia, e o empuxo age no centro do volume de água deslocado.",
    "Os cilindros têm as mesmas dimensões, mas um é mais denso: o centro de massa é puxado para o lado denso, ficando no ponto C, já dentro do cilindro de maior densidade.",
    "Totalmente submersa, a boia desloca um volume com o formato dela mesma; o centro desse volume é o centro geométrico do conjunto, o ponto B, na junção dos cilindros.",
    "Logo, peso aplicado em C e empuxo aplicado em B: **alternativa A**",
  ],
  // UNICAMP 2014 · Q35
  "800017349": [
    "Toda onda obedece a $v=\\lambda f$; para ondas eletromagnéticas no vácuo, $v=c=3{,}0\\times10^{8}\\ \\text{m/s}$.",
    "A frequência é $f=40\\ \\text{MHz}=40\\times10^{6}\\ \\text{Hz}=4{,}0\\times10^{7}\\ \\text{Hz}$.",
    "Isolando o comprimento de onda: $\\lambda=\\dfrac{c}{f}=\\dfrac{3{,}0\\times10^{8}}{4{,}0\\times10^{7}}=7{,}5\\ \\text{m}$.",
    "O comprimento de onda dessas ondas é $7{,}5\\ \\text{m}$: **alternativa B**",
  ],
  // UNICAMP 2013
  "800015787": [
    "Primeiro ache a velocidade do ponto P: numa volta de período $T=2\\ \\text{s}$, ele percorre a circunferência de raio $R=10\\ \\text{m}$, logo $v_P=\\dfrac{2\\pi R}{T}$.",
    "Com $\\pi=3$: $v_P=\\dfrac{2\\cdot 3\\cdot 10}{2}=30\\ \\text{m/s}$.",
    "A massa que gira é $M=50$ toneladas $=5{,}0\\times10^{4}\\ \\text{kg}$, e a energia cinética é $E=\\dfrac{Mv_P^{2}}{2}=\\dfrac{5{,}0\\times10^{4}\\cdot 30^{2}}{2}=2{,}25\\times10^{7}\\ \\text{J}$.",
    "Portanto, a energia cinética do gerador é $2{,}25\\times10^{7}\\ \\text{J}$: **alternativa B**",
  ],
  // UNICAMP 2013
  "800018258": [
    "Cuidado com a armadilha: o vento de $2\\ \\text{m/s}$ não se soma à velocidade do corredor; o dado útil é que ele reduz o tempo de prova em $0{,}1\\ \\text{s}$.",
    "Sem vento, o velocista faz os $100\\ \\text{m}$ em $10\\ \\text{s}$; com o vento favorável no limite permitido, faria em $10-0{,}1=9{,}9\\ \\text{s}$.",
    "A velocidade média nessa condição é $v=\\dfrac{100}{9{,}9}\\approx 10{,}1\\ \\text{m/s}$ — só um pouquinho acima dos $10\\ \\text{m/s}$ sem vento.",
    "Logo, sua velocidade seria de aproximadamente $10{,}1\\ \\text{m/s}$: **alternativa C**",
  ],
  // UNICAMP 2013 · Q31
  "800018257": [
    "A carga da bateria diz por quanto tempo ela sustenta a corrente: $q=i\\Delta t$, ou seja, $\\Delta t=\\dfrac{q}{i}$.",
    "Com $q=75\\ \\text{Ah}$ e $i=50\\ \\text{A}$: $\\Delta t=\\dfrac{75}{50}=1{,}5\\ \\text{h}$ de funcionamento nessa velocidade.",
    "Rodando a $60\\ \\text{km/h}$ durante $1{,}5\\ \\text{h}$, a distância percorrida é $\\Delta s=v\\Delta t=60\\cdot 1{,}5=90\\ \\text{km}$.",
    "A autonomia do carro elétrico é de $90{,}0\\ \\text{km}$: **alternativa C**",
  ],
  // UNICAMP 2013 · Q33
  "800004268": [
    "Numa mistura de gases ideais, cada gás 'empurra' proporcionalmente ao seu número de moléculas: a fração de moléculas de um componente é a razão entre sua pressão parcial e a pressão total.",
    "Para o vapor de água saturado: $\\dfrac{n_{\\text{água}}}{n_{\\text{total}}}=\\dfrac{p_{\\text{água}}}{p_{\\text{atm}}}=\\dfrac{3{,}0\\times10^{3}}{1{,}0\\times10^{5}}=0{,}03$.",
    "Em porcentagem, $0{,}03$ corresponde a $3\\%$ das moléculas do ar — mesmo com umidade relativa de $100\\%$, o vapor é uma fração pequena do ar.",
    "Portanto, as moléculas de água são $3\\%$ do total: **alternativa D**",
  ],
  // UNICAMP 2013 · Q34
  "800015724": [
    "Leia a grade de $1\\ \\text{cm}$: os focos estão a $2\\ \\text{cm}$ da lente ($f=2\\ \\text{cm}$), o objeto tem $2\\ \\text{cm}$ de altura e está a $p=3\\ \\text{cm}$ da lente, ou seja, entre o foco e o ponto antiprincipal.",
    "Pela equação de Gauss: $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}$, isto é, $\\dfrac{1}{p'}=\\dfrac{1}{2}-\\dfrac{1}{3}=\\dfrac{1}{6}$, donde $p'=6\\ \\text{cm}$ do outro lado da lente: imagem real.",
    "O aumento linear é $A=-\\dfrac{p'}{p}=-\\dfrac{6}{3}=-2$: o sinal negativo indica imagem invertida, e o módulo $2$ mostra que ela tem o dobro da altura do objeto, $4\\ \\text{cm}$.",
    "Logo, a imagem é real, invertida e mede $4\\ \\text{cm}$: **alternativa A**",
  ],
  // UNICAMP 2013 · Q35
  "800018261": [
    "Numa colisão, o passageiro precisa perder toda a sua quantidade de movimento: essa variação $\\Delta Q$ é a mesma com ou sem airbag — o que muda é o tempo em que ela acontece.",
    "Pelo teorema do impulso, $F_{\\text{média}}=\\dfrac{\\Delta Q}{\\Delta t}$: quanto maior o intervalo de tempo da desaceleração, menor a força média sobre o passageiro.",
    "O airbag funciona como um colchão de ar que 'amacia' a parada, aumentando o tempo de contato em vez de deixar o passageiro bater de uma vez no painel; o impulso total não diminui, ele só é espalhado no tempo.",
    "Portanto, a função do airbag é aumentar o intervalo de tempo da colisão, reduzindo a força recebida pelo passageiro: **alternativa A**",
  ],
  // UNICAMP 2012 · Q5
  "800018139": [
    "Desenhe a parábola com origem no chute: ela sai do chão em $x=0$ e volta ao chão em $x=40\\ \\text{m}$, então o vértice (altura máxima) fica bem no meio, em $x=20\\ \\text{m}$.",
    "Uma parábola com raízes em $0$ e $40$ tem a forma $y=ax(40-x)$; falta só descobrir o $a$, e quem entrega isso é o ponto do gol: em $x=30\\ \\text{m}$, a bola está a $y=3\\ \\text{m}$.",
    "Substituindo: $3=a\\cdot 30\\cdot(40-30)=300a$, logo $a=0{,}010\\ \\text{m}^{-1}$.",
    "No vértice, $y_{\\text{máx}}=0{,}010\\cdot 20\\cdot 20=4{,}0\\ \\text{m}$, que está entre $3{,}8$ e $4{,}1\\ \\text{m}$: **alternativa B**",
  ],
  // UNICAMP 2012 · Q11
  "800018140": [
    "Primeiro traduza os nós: $26\\ \\text{nós}\\times 0{,}5\\ \\dfrac{\\text{m/s}}{\\text{nó}}=13\\ \\text{m/s}$ em relação à água.",
    "Subindo o rio, a correnteza 'rouba' parte dessa velocidade: em relação às margens, o barco avança a $13-5{,}0=8{,}0\\ \\text{m/s}$.",
    "Para vencer $40\\ \\text{km}=40000\\ \\text{m}$: $\\Delta t=\\dfrac{40000}{8{,}0}=5000\\ \\text{s}$, ou seja, $83$ minutos e $20$ segundos.",
    "A viagem dura aproximadamente $1$ hora e $23$ minutos: **alternativa B**",
  ],
  // UNICAMP 2012 · Q12
  "800018141": [
    "Elevar a embarcação na eclusa é guardar energia potencial gravitacional: quanto maior a massa e o desnível, maior o aumento, $\\Delta E_p=mgh$.",
    "Com $g=10\\ \\text{m/s}^2$, $m=1{,}2\\times10^{4}\\ \\text{kg}$ e $h=25\\ \\text{m}$: $\\Delta E_p=1{,}2\\times10^{4}\\cdot 10\\cdot 25$.",
    "Fazendo a conta por partes: $1{,}2\\times10^{4}\\cdot 250=3{,}0\\times10^{6}\\ \\text{J}$.",
    "O aumento de energia potencial é de $3{,}0\\times10^{6}\\ \\text{J}$: **alternativa D**",
  ],
  // UNICAMP 2012 · Q14
  "800018143": [
    "A terceira lei de Kepler diz que o quadrado do período cresce com o cubo do raio da órbita: $\\dfrac{T_J^2}{T_T^2}=\\dfrac{R_J^3}{R_T^3}$.",
    "O raio da órbita de Júpiter é $\\dfrac{7{,}5\\times10^{11}}{1{,}5\\times10^{11}}=5$ vezes o da Terra, então $T_J^2=5^3\\cdot T_T^2=125\\cdot T_T^2$.",
    "Tirando a raiz: $T_J=\\sqrt{125}\\cdot T_T\\approx 11{,}2$ anos terrestres — repare que $11^2=121$, bem perto de $125$.",
    "O período de Júpiter é mais próximo de $12$ anos: **alternativa C**",
  ],
  // UNICAMP 2012 · Q16
  "800004599": [
    "Para achar o campo visual de um espelho plano, use o truque do quadro: reflita os olhos do motorista em relação ao plano do espelho, obtendo a imagem dos olhos atrás dele.",
    "Trace retas dessa imagem passando pelas duas bordas do retrovisor: tudo o que estiver dentro do cone delimitado por essas retas, do lado de fora do carro, pode ser visto pelo motorista.",
    "Dentro desse cone caem o ponto $9$, colado no espelho, o ponto $5$, no meio do caminho, e os pontos $2$ e $1$, mais afastados para trás e para a esquerda.",
    "Os pontos $3$ e $6$ ficam fora pela borda externa do espelho, e $8$, $7$ e $4$ ficam fora pela borda interna, escondidos pelo próprio carro. Vistos pelo motorista: $1$, $2$, $5$ e $9$: **alternativa C**",
  ],
  // UNICAMP 2012 · Q27
  "800018309": [
    "Corrente é carga por tempo: $i_m=\\dfrac{Q}{\\Delta t}$, então o tempo de recarga é $\\Delta t=\\dfrac{Q}{i_m}$.",
    "Como a carga já vem em ampère-hora, a conta sai direto em horas: $\\Delta t=\\dfrac{0{,}8\\ \\text{Ah}}{3{,}2\\ \\text{A}}=0{,}25\\ \\text{h}$.",
    "Um quarto de hora são $0{,}25\\times 60=15$ minutos — é justamente a ideia da recarga rápida.",
    "O tempo gasto para carregar a bateria é de $15$ minutos: **alternativa C**",
  ],
  // UNICAMP 2011 · Q3
  "800046401": [
    "Para o petróleo subir e formar uma coluna de $2000\\ \\text{m}$, a pressão da reserva precisa pelo menos sustentar o peso dessa coluna: é a pressão hidrostática $\\Delta P=\\rho gh$.",
    "A densidade $0{,}90\\ \\text{g/cm}^3$ equivale a $900\\ \\text{kg/m}^3$ no SI (água seria $1000$).",
    "Logo, $\\Delta P=900\\cdot 10\\cdot 2000=18\\times10^{6}=1{,}8\\times10^{7}\\ \\text{Pa}$.",
    "O menor valor de $\\Delta P$ é $1{,}8\\times10^{7}\\ \\text{Pa}$: **alternativa B**",
  ],
  // UNICAMP 2011 · Q13
  "800003980": [
    "Numa pista horizontal, a normal equilibra o peso: $N=mg=1200\\cdot 10=12000\\ \\text{N}$. É sobre esse valor que os coeficientes de atrito atuam.",
    "O atrito estático máximo (rodas sem travar, com ABS) é $f_{e,\\text{máx}}=\\mu_e N=0{,}80\\cdot 12000=9600\\ \\text{N}$.",
    "Já deslizando, o atrito cinético é menor: $f_c=\\mu_c N=0{,}60\\cdot 12000=7200\\ \\text{N}$ — por isso travar as rodas alonga a frenagem.",
    "Os módulos são $9600\\ \\text{N}$ e $7200\\ \\text{N}$, respectivamente: **alternativa D**",
  ],
  // UNICAMP 2011 · Q16
  "800004032": [
    "Aquecer sem mudar de fase é o calor sensível: $Q=mc\\Delta T$, com a variação de temperatura $\\Delta T=880-(-20)=900\\ ^\\circ\\text{C}$.",
    "Substituindo $m=5\\ \\text{g}$ e $c=0{,}8\\ \\text{J/(g·°C)}$: $Q=5\\cdot 0{,}8\\cdot 900$.",
    "Como $5\\cdot 0{,}8=4$, fica $Q=4\\cdot 900=3600\\ \\text{J}$.",
    "A energia cedida ao material é de $3600\\ \\text{J}$: **alternativa D**",
  ],
  // UNICAMP 2011 · Q17
  "800048246": [
    "A fita desenrolada e o rolo formam um capacitor de placas paralelas: primeiro calculamos a capacitância $C=\\dfrac{\\varepsilon_0 A}{d}$ e depois usamos $Q=CV$.",
    "Com $\\varepsilon_0=9\\times10^{-12}\\ \\text{C/(V·m)}$, $A=5{,}0\\times10^{-4}\\ \\text{m}^2$ e $d=2{,}0\\ \\text{mm}=2{,}0\\times10^{-3}\\ \\text{m}$: $C=\\dfrac{9\\times10^{-12}\\cdot 5{,}0\\times10^{-4}}{2{,}0\\times10^{-3}}=2{,}25\\times10^{-12}\\ \\text{F}$.",
    "Isolando a tensão: $V=\\dfrac{Q}{C}=\\dfrac{4{,}5\\times10^{-9}}{2{,}25\\times10^{-12}}=2{,}0\\times10^{3}\\ \\text{V}$ — milhares de volts num pedaço de fita adesiva, por isso ela pode gerar raios X.",
    "A diferença de potencial entre a fita e o rolo é de $2{,}0\\times10^{3}\\ \\text{V}$: **alternativa C**",
  ],
  // UNICAMP 2011 · Q18
  "800048248": [
    "Entre a fita e o rolo, o campo é aproximadamente uniforme, e campo uniforme liga tensão e distância por $E=\\dfrac{V}{d}$.",
    "A descarga acontece quando o campo atinge o valor de ruptura do ar, $E=3\\times10^{6}\\ \\text{V/m}$; para uma dada tensão, isso fixa a maior distância em que ela ainda ocorre: $d=\\dfrac{V}{E}$.",
    "Com $V=9\\ \\text{kV}=9000\\ \\text{V}$: $d=\\dfrac{9000}{3\\times10^{6}}=3\\times10^{-3}\\ \\text{m}=3\\ \\text{mm}$.",
    "A distância máxima entre a fita e o rolo vale $3\\ \\text{mm}$: **alternativa A**",
  ],
  // UNICAMP 2011 · Q19
  "800048252": [
    "Carro se aproximando 'aperta' a onda refletida: a frequência volta maior, então na relação dada pelo enunciado, $\\Delta f=\\pm\\dfrac{V_m}{c}f_0$, escolhemos o sinal positivo.",
    "A velocidade medida é $V_m=72\\ \\text{km/h}=20\\ \\text{m/s}$ (dividindo por $3{,}6$).",
    "Logo, $\\Delta f=\\dfrac{20}{3\\times10^{8}}\\cdot 2{,}4\\times10^{10}=\\dfrac{48\\times10^{10}}{3\\times10^{8}}=1600\\ \\text{Hz}$.",
    "A diferença de frequência medida pelo radar foi de $1600\\ \\text{Hz}$: **alternativa A**",
  ],
  // UNICAMP 2011 · Q20
  "800048254": [
    "O radar só enxerga a componente da velocidade na direção dele: $V_m=V_r\\cos\\alpha$. Para achar o $\\cos\\alpha$, olhe o triângulo da figura.",
    "A hipotenusa é a distância radar–carro, $130\\ \\text{m}$, e um cateto é o afastamento lateral, $50\\ \\text{m}$; o outro cateto, ao longo da rua, vale $\\sqrt{130^2-50^2}=\\sqrt{14400}=120\\ \\text{m}$ — é o triângulo $5$-$12$-$13$ disfarçado.",
    "Então $\\cos\\alpha=\\dfrac{120}{130}=\\dfrac{12}{13}$ e $V_r=\\dfrac{V_m}{\\cos\\alpha}=72\\cdot\\dfrac{13}{12}=78\\ \\text{km/h}$.",
    "A velocidade real do carro era de $78\\ \\text{km/h}$: **alternativa B**",
  ],
  // UNICAMP 2000
  "800004623": [
    "Raios paralelos ao eixo de um espelho côncavo se encontram todos no foco, a uma distância $f=\\dfrac{R}{2}$ do espelho — é lá que a intensidade concentrada é máxima.",
    "Para a vela do navio, a $30\\ \\text{m}$ dos escudos, ficar exatamente no foco, precisamos de $f=30\\ \\text{m}$.",
    "Logo, $R=2f=2\\cdot 30=60\\ \\text{m}$.",
    "O raio do espelho côncavo deve ser de $60\\ \\text{m}$: **alternativa C**",
  ],
  // UNICAMP 1999
  "800005258": [
    "Pense na pressão máxima do coração, $120\\ \\text{mmHg}$, sustentando uma coluna de sangue: a altura máxima é aquela cuja pressão hidrostática iguala a pressão do coração.",
    "Igualando as pressões, $\\rho_{\\text{Hg}}\\,g\\,h_{\\text{Hg}}=\\rho_{\\text{sangue}}\\,g\\,h$, o $g$ cancela e sobra $h=\\dfrac{\\rho_{\\text{Hg}}}{\\rho_{\\text{sangue}}}\\cdot h_{\\text{Hg}}$ — como o mercúrio é $14$ vezes mais denso, a coluna de sangue é $14$ vezes mais alta.",
    "Logo, $h=14\\cdot 0{,}120\\ \\text{m}=1{,}68\\ \\text{m}$, mais ou menos a altura de uma pessoa: é o coração vencendo a gravidade até a cabeça.",
    "A altura máxima da coluna de sangue é de $1{,}68\\ \\text{m}$: **alternativa C**",
  ],
  // UNICAMP 1995
  "800005494": [
    "São dois atos: primeiro o campo elétrico acelera o elétron, depois o campo magnético curva sua trajetória em círculo, com a força magnética fazendo o papel de centrípeta.",
    "No primeiro ato, o trabalho do campo vira energia cinética: $\\dfrac{1}{2}mv^2=eEd$, ou seja, $v^2=2\\dfrac{e}{m}Ed=2\\cdot 1{,}76\\times10^{11}\\cdot 1{,}0\\times10^{5}\\cdot 8{,}8\\times10^{-3}$, donde $v=1{,}76\\times10^{7}\\ \\text{m/s}$.",
    "No segundo ato, $evB=\\dfrac{mv^2}{R}$, logo $R=\\dfrac{v}{(e/m)B}=\\dfrac{1{,}76\\times10^{7}}{1{,}76\\times10^{11}\\cdot 1{,}0\\times10^{-2}}=1{,}0\\times10^{-2}\\ \\text{m}$.",
    "O raio da órbita descrita pelo elétron é de $1\\ \\text{cm}$: **alternativa A**",
  ],
  // UNICAMP 1994
  "800004042": [
    "Toda a potência dissipada, $750\\ \\text{W}=750\\ \\text{J/s}$, precisa sair pela evaporação do suor: a cada grama evaporada, vão embora $L=2500\\ \\text{J}$.",
    "A taxa de perda é $\\dfrac{750\\ \\text{J/s}}{2500\\ \\text{J/g}}=0{,}30\\ \\text{g/s}$, que em um minuto dá $0{,}30\\cdot 60=18\\ \\text{g/min}=0{,}018\\ \\text{kg/min}$.",
    "Em $30$ minutos: $0{,}018\\cdot 30=0{,}54\\ \\text{kg}$ de água, e como $1\\ \\text{kg}$ de água ocupa cerca de $1$ litro, são $0{,}54$ litros de suor.",
    "A taxa é de $0{,}018\\ \\text{kg/min}$ e a perda em $30$ minutos é de $0{,}54$ litros: **alternativa D**",
  ],
  // UFPR 2023 · Q28
  "800080837": [
    "Apesar do nome, ano-luz não mede tempo: é a distância que a luz percorre no vácuo em um ano, portanto uma unidade de comprimento.",
    "As demais medem outras grandezas: atmosfera é pressão, tesla é campo magnético, watt é potência e hertz é frequência.",
    "Logo, a unidade de comprimento entre as opções é o ano-luz: **alternativa A**",
  ],
  // UFPR 2023 · Q29
  "800080838": [
    "A força magnética sobre uma carga em movimento depende só da componente da velocidade perpendicular ao campo: $F=QvB\\operatorname{sen}\\theta$.",
    "Convertendo o campo, $B=10\\ \\text{mT}=1{,}0\\times10^{-2}\\ \\text{T}$, e usando $\\operatorname{sen}\\theta=0{,}60$: $F=1{,}6\\times10^{-19}\\cdot 5{,}0\\times10^{4}\\cdot 1{,}0\\times10^{-2}\\cdot 0{,}60$.",
    "Agrupando: $1{,}6\\cdot 5{,}0\\cdot 0{,}60=4{,}8$ e os expoentes somam $-19+4-2=-17$, logo $F=4{,}8\\times10^{-17}\\ \\text{N}$.",
    "O módulo da força magnética é $F=4{,}8\\times10^{-17}\\ \\text{N}$: **alternativa C**",
  ],
  // UFPR 2023 · Q30
  "800080839": [
    "Na dilatação linear, a variação relativa do comprimento é proporcional à variação de temperatura: $\\dfrac{\\Delta L}{L_0}=\\alpha\\Delta T$.",
    "Queremos $\\Delta L$ igual a $0{,}2\\%$ de $L_0$, ou seja, $\\dfrac{\\Delta L}{L_0}=0{,}002$, com $\\alpha=5\\times10^{-6}\\ ^\\circ\\text{C}^{-1}$.",
    "Logo, $\\Delta T=\\dfrac{0{,}002}{5\\times10^{-6}}=400\\ ^\\circ\\text{C}$ — repare que o comprimento inicial nem precisou ser dado, pois só importa a fração.",
    "A variação de temperatura necessária é $\\Delta T=400\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // UFPR 2023 · Q31
  "800080840": [
    "A força constante empurrando o objeto ao longo do deslocamento realiza trabalho, e esse trabalho vira energia cinética: $Fd=\\dfrac{1}{2}mv^2$. Atenção: no acervo a massa aparece transcrita como '10 cm', que é unidade de comprimento; o valor compatível com a questão é $m=0{,}50\\ \\text{kg}$, e é com ele que a conta fecha.",
    "O trabalho da força é $Fd=160\\cdot 0{,}10=16\\ \\text{J}$, com o deslocamento $d=10\\ \\text{cm}=0{,}10\\ \\text{m}$.",
    "Igualando à energia cinética: $16=\\dfrac{1}{2}\\cdot 0{,}50\\cdot v^2$, donde $v^2=64$ e $v=8\\ \\text{m/s}$.",
    "O módulo da velocidade após o deslocamento é $v=8\\ \\text{m/s}$: **alternativa C**",
  ],
  // UFPR 2023 · Q32
  "800080841": [
    "Num resistor ôhmico, a potência dissipada cresce com o quadrado da tensão: $P=\\dfrac{V^2}{R}$.",
    "Dobrar a tensão, de $5\\ \\text{V}$ para $10\\ \\text{V}$, multiplica o numerador por $2^2=4$, sem mudar o $R$.",
    "Logo, $P_2=4P_1$: tensão dobrada, potência quadruplicada — é por isso que ligar um aparelho na tensão errada queima tão rápido: **alternativa D**",
  ],
  // UFPR 2023 · Q33
  "800080842": [
    "Prancha horizontal em equilíbrio é uma gangorra equilibrada: o torque do peso do objeto, de um lado do apoio $C$, precisa igualar o torque da força $F$, do outro lado.",
    "O peso do objeto é $mg=2{,}0\\cdot 10=20\\ \\text{N}$, aplicado a $d_1=3{,}0\\ \\text{m}$ do apoio: torque de $20\\cdot 3{,}0=60\\ \\text{N}\\cdot\\text{m}$.",
    "Do outro lado, $F d_2=15\\cdot d_2$ deve valer os mesmos $60\\ \\text{N}\\cdot\\text{m}$, logo $d_2=\\dfrac{60}{15}=4{,}0\\ \\text{m}$ — força menor, braço maior.",
    "A distância para o equilíbrio é $d_2=4{,}0\\ \\text{m}$: **alternativa E**",
  ],
  // UFPR 2023 · Q34
  "800080843": [
    "Em um período, a onda avança exatamente um comprimento de onda: $\\lambda=v_s T$.",
    "O período é $T=20\\ \\text{ms}=0{,}020\\ \\text{s}$ e a velocidade do som é $v_s=340\\ \\text{m/s}$.",
    "Logo, $\\lambda=340\\cdot 0{,}020=6{,}8\\ \\text{m}$.",
    "O comprimento de onda do som é $\\lambda=6{,}8\\ \\text{m}$: **alternativa C**",
  ],
  // UFPR 2023 · Q35
  "800080844": [
    "Força resultante nula significa velocidade constante (primeira lei de Newton): o objeto anda em movimento retilíneo uniforme, e basta dividir o deslocamento pelo intervalo de tempo.",
    "O deslocamento é $\\Delta x=20-10=10\\ \\text{cm}$ em $\\Delta t=6-2=4\\ \\text{s}$.",
    "Logo, $v=\\dfrac{\\Delta x}{\\Delta t}=\\dfrac{10}{4}=2{,}5\\ \\text{cm/s}$, o mesmo durante todo o movimento.",
    "A velocidade do objeto é $v=2{,}5\\ \\text{cm/s}$: **alternativa A**",
  ],
  // UFPR 2023 · Q36
  "800080845": [
    "O índice de refração compara a velocidade da luz no vácuo com a velocidade no meio: $n=\\dfrac{c}{v}$ — quanto mais o meio 'freia' a luz, maior o índice.",
    "Com $c=3\\times10^{8}\\ \\text{m/s}$ e $v=5\\times10^{6}\\ \\text{m/s}$: $n=\\dfrac{3\\times10^{8}}{5\\times10^{6}}=\\dfrac{300}{5}=60$.",
    "O índice de refração do material é $n=60$: **alternativa E**",
  ],
  // UFPR 2022 · Q23
  "800077597": [
    "A ideia é ler o gráfico como um filme das posições: a linha de B é horizontal em $x=30\\ \\text{m}$, logo B fica parado nessa posição (afirmativa 3 verdadeira).",
    "A linha de A é uma reta que parte da origem, $x_0=0\\ \\text{m}$ (afirmativa 4 verdadeira), e sobe sempre do mesmo jeito: velocidade constante.",
    "Em $15\\ \\text{s}$, A chega a $x=30\\ \\text{m}$; então $v=\\dfrac{30\\ \\text{m}}{15\\ \\text{s}}=2\\ \\text{m/s}$ (afirmativa 1 verdadeira).",
    "É justamente em $t=15\\ \\text{s}$ que as duas linhas se cruzam em $x=30\\ \\text{m}$: encontro (afirmativa 2 verdadeira). Todas verdadeiras: **alternativa E**",
  ],
  // UFPR 2022 · Q24
  "800077598": [
    "Pense no celular na mão: a espessura dele é da ordem de $1\\ \\text{cm}$, um pouco menos ou um pouco mais, mas nunca metros nem micrômetros.",
    "Convertendo, $1\\ \\text{cm}=10^{-2}\\ \\text{m}$.",
    "Portanto a ordem de grandeza pedida é $10^{-2}\\ \\text{m}$: **alternativa C**",
  ],
  // UFPR 2022 · Q25
  "800077599": [
    "No gráfico, o campo cai em linha reta de $15\\ \\text{MV/m}$ em $x=0$ até zero em $x=5\\ \\text{cm}$: são $3\\ \\text{MV/m}$ a menos a cada centímetro.",
    "Em $x=4\\ \\text{cm}$, restou só um centímetro de queda até o zero, ou seja, $E=3\\ \\text{MV/m}=3\\cdot 10^{6}\\ \\text{V/m}$.",
    "A força sobre a carga é o campo vezes a carga: $F=Q\\cdot E=(1{,}6\\cdot 10^{-6}\\ \\text{C})\\cdot(3\\cdot 10^{6}\\ \\text{V/m})=4{,}8\\ \\text{N}$: **alternativa C**",
  ],
  // UFPR 2022 · Q26
  "800077600": [
    "Imagine o peso decomposto no plano inclinado: uma parte puxa o bloco plano abaixo, $mg\\operatorname{sen}\\theta$, e outra aperta o bloco contra o plano, $mg\\cos\\theta$.",
    "Perpendicular ao plano, a normal equilibra o aperto: $N=mg\\cos\\theta$. Ao longo do plano, no equilíbrio, o atrito segura a descida: $f_{at}=mg\\operatorname{sen}\\theta$.",
    "Na iminência de deslizar, o atrito é o máximo, $f_{at}=\\mu_e N=\\mu_e mg\\cos\\theta$. Igualando: $\\mu_e mg\\cos\\theta=mg\\operatorname{sen}\\theta$.",
    "Cancelando $mg\\cos\\theta$, sobra $\\mu_e=\\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}=\\operatorname{tg}\\theta$: **alternativa A**",
  ],
  // UFPR 2022 · Q27
  "800077601": [
    "Num ciclo fechado no diagrama $P\\times V$, o trabalho é a área cercada pelo ciclo; como o sentido é horário, o gás realiza trabalho positivo.",
    "A figura $ABCDA$ é um paralelogramo: a base horizontal mede $20-10=10\\ \\text{m}^3$ (trecho $BC$) e a altura é a diferença de pressão, $40-20=20\\ \\text{kPa}$.",
    "Área $=10\\ \\text{m}^3\\cdot 20\\ \\text{kPa}=200\\ \\text{kJ}$, pois $1\\ \\text{kPa}\\cdot\\text{m}^3=1\\ \\text{kJ}$.",
    "Logo $W=+200\\ \\text{kJ}$: **alternativa D**",
  ],
  // UFPR 2022 · Q28
  "800077602": [
    "Primeiro passe o calor para calorias, que é a unidade do calor específico dado: $48\\ \\text{kJ}=48000\\ \\text{J}$ e, com $1\\ \\text{cal}=4\\ \\text{J}$, são $12000\\ \\text{cal}$.",
    "Cada grama de água precisa de $1\\ \\text{cal}$ por grau; com $200\\ \\text{g}$, cada grau custa $200\\ \\text{cal}$. Então $\\Delta T=\\dfrac{12000}{200}=60\\ ^\\circ\\text{C}$.",
    "Partindo de $20\\ ^\\circ\\text{C}$, a temperatura final é $T=20+60=80\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // UFPR 2021 · Q23
  "800074170": [
    "Olhe as duas linhas: a de B é horizontal em $x=30\\ \\text{m}$, ou seja, a posição de B não muda com o tempo — B está parado.",
    "A linha de A é reta e sai da origem ($x_0=0\\ \\text{m}$), sinal de velocidade constante; ela atinge $30\\ \\text{m}$ em $15\\ \\text{s}$, logo $v=\\dfrac{30}{15}=2\\ \\text{m/s}$.",
    "O cruzamento das linhas ocorre em $t=15\\ \\text{s}$, que é o encontro dos dois objetos.",
    "Assim, as afirmativas 1, 2, 3 e 4 são todas verdadeiras: **alternativa E**",
  ],
  // UFPR 2021 · Q24
  "800074171": [
    "A espessura de um celular é comparável à largura de um dedo: cerca de $1\\ \\text{cm}$.",
    "Em metros, $1\\ \\text{cm}=0{,}01\\ \\text{m}=10^{-2}\\ \\text{m}$.",
    "Essa é a ordem de grandeza procurada: **alternativa C**",
  ],
  // UFPR 2021 · Q25
  "800074172": [
    "O gráfico mostra $E$ diminuindo linearmente de $15\\ \\text{MV/m}$ (em $x=0$) até $0$ em $x=5\\ \\text{cm}$; a queda é de $3\\ \\text{MV/m}$ por centímetro.",
    "Em $x=4\\ \\text{cm}$, o campo vale $E=15-4\\cdot 3=3\\ \\text{MV/m}=3\\cdot 10^{6}\\ \\text{V/m}$.",
    "Multiplicando pela carga, $F=Q\\cdot E=1{,}6\\cdot 10^{-6}\\cdot 3\\cdot 10^{6}=4{,}8\\ \\text{N}$: **alternativa C**",
  ],
  // UFPR 2021 · Q26
  "800074173": [
    "Decomponha o peso: ao longo do plano age $mg\\operatorname{sen}\\theta$, tentando fazer o bloco descer; contra o plano age $mg\\cos\\theta$, equilibrada pela normal $N=mg\\cos\\theta$.",
    "Estático, o atrito equilibra a componente de descida: $f_{at}=mg\\operatorname{sen}\\theta$.",
    "Na iminência de deslizar, $f_{at}$ é máximo: $f_{at}=\\mu_e N$. Daí $\\mu_e mg\\cos\\theta=mg\\operatorname{sen}\\theta$.",
    "Portanto $\\mu_e=\\operatorname{tg}\\theta$: **alternativa A**",
  ],
  // UFPR 2021 · Q27
  "800074174": [
    "O trabalho num ciclo é a área interna no diagrama $P\\times V$, positiva quando o ciclo é percorrido no sentido horário, como aqui.",
    "O ciclo $ABCDA$ forma um paralelogramo de base $10\\ \\text{m}^3$ (de $10$ a $20\\ \\text{m}^3$ no topo) e altura $40-20=20\\ \\text{kPa}$.",
    "A área vale $10\\cdot 20=200\\ \\text{kJ}$, logo $W=200\\ \\text{kJ}$: **alternativa D**",
  ],
  // UFPR 2021 · Q28
  "800074175": [
    "Converta o calor: $48\\ \\text{kJ}=48000\\ \\text{J}=\\dfrac{48000}{4}=12000\\ \\text{cal}$, usando $1\\ \\text{cal}=4\\ \\text{J}$.",
    "Com $Q=mc\\Delta T$, vem $12000=200\\cdot 1\\cdot\\Delta T$, ou seja, $\\Delta T=60\\ ^\\circ\\text{C}$.",
    "Somando à temperatura inicial, $T=20\\ ^\\circ\\text{C}+60\\ ^\\circ\\text{C}=80\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // UFPR 2020 · Q35
  "800074093": [
    "Milha, pé, polegada e jarda são unidades do sistema imperial, usadas em países de língua inglesa.",
    "No SI, a unidade básica de comprimento é o metro, símbolo $\\text{m}$.",
    "Portanto, a unidade pedida é o metro: **alternativa B**",
  ],
  // UFPR 2020 · Q36
  "800074094": [
    "Pressão é força dividida pela área; aqui a força é o peso do objeto. Assumindo $g=10\\ \\text{m/s}^2$, o peso vale $0{,}400\\ \\text{kg}\\cdot 10\\ \\text{m/s}^2=4{,}0\\ \\text{N}$.",
    "A área precisa estar em metros quadrados: $A=5\\ \\text{cm}^2=5\\cdot 10^{-4}\\ \\text{m}^2$.",
    "Então $P=\\dfrac{4{,}0\\ \\text{N}}{5\\cdot 10^{-4}\\ \\text{m}^2}=8000\\ \\text{Pa}=8{,}0\\ \\text{kPa}$: **alternativa D**",
  ],
  // UFPR 2020 · Q37
  "800074095": [
    "Ao cair de $H$ até $H/2$, o objeto desce uma altura $H/2$ e a energia potencial perdida vira energia cinética.",
    "Assim, $\\dfrac{1}{2}mv^2=mg\\dfrac{H}{2}$; cancelando $m$, fica $v^2=gH$.",
    "Logo $v=\\sqrt{gH}$: **alternativa D**",
  ],
  // UFPR 2020 · Q38
  "800074096": [
    "Entre dois nós sucessivos de uma onda estacionária cabe meia onda: $\\dfrac{\\lambda}{2}=5\\ \\text{mm}$, logo $\\lambda=10\\ \\text{mm}=0{,}010\\ \\text{m}$.",
    "O período é o tempo para a onda avançar um comprimento de onda: $T=\\dfrac{\\lambda}{v}=\\dfrac{0{,}010\\ \\text{m}}{5\\ \\text{m/s}}=0{,}002\\ \\text{s}$.",
    "Ou seja, $T=2\\ \\text{ms}$: **alternativa B**",
  ],
  // UFPR 2020 · Q39
  "800074097": [
    "Para um gás ideal, $\\dfrac{PV}{T}$ é constante. No gráfico, o ponto A tem $P_A=20\\ \\text{MPa}$ e $V_A=50\\ \\text{m}^3$; o ponto B tem $P_B=60\\ \\text{MPa}$ e $V_B=150\\ \\text{m}^3$.",
    "De A para B, a pressão triplicou e o volume também triplicou; o produto $PV$ ficou $9$ vezes maior, então a temperatura absoluta também multiplica por $9$.",
    "Conferindo: $T_B=T_A\\cdot\\dfrac{P_BV_B}{P_AV_A}=50\\cdot\\dfrac{60\\cdot 150}{20\\cdot 50}=50\\cdot 9=450\\ \\text{K}$: **alternativa C**",
  ],
  // UFPR 2020 · Q40
  "800074098": [
    "Leia o gráfico no ponto pedido: quando $\\Delta V=2\\ \\text{V}$, a corrente correspondente é $i=6\\ \\text{mA}$.",
    "A potência dissipada é tensão vezes corrente: $P_R=\\Delta V\\cdot i=2\\ \\text{V}\\cdot 6\\cdot 10^{-3}\\ \\text{A}=12\\cdot 10^{-3}\\ \\text{W}$.",
    "Logo $P_R=12\\ \\text{mW}$: **alternativa D**",
  ],
  // UFPR 2019 · Q28
  "800053341": [
    "Sem atrito, a energia mecânica se conserva: a energia potencial $mgH$ no topo vira energia cinética na base, qualquer que seja o ângulo do plano.",
    "Então $\\dfrac{1}{2}mv^2=mgH$, donde $v=\\sqrt{2gH}$.",
    "A quantidade de movimento é massa vezes velocidade: $Q=mv=m\\sqrt{2gH}$: **alternativa A**",
  ],
  // UFPR 2019 · Q29
  "800053342": [
    "Confira uma a uma: capacitância no SI é medida em farad (1 verdadeira) e campo magnético em tesla (3 verdadeira).",
    "Pressão no SI é pascal (4 verdadeira); já o erg é unidade de energia do sistema CGS, não do SI — no SI é o joule (2 falsa).",
    "São verdadeiras apenas 1, 3 e 4: **alternativa C**",
  ],
  // UFPR 2019 · Q30
  "800053343": [
    "Num gráfico $v\\times t$, o deslocamento é a área sob a curva. De $0$ a $5\\ \\text{s}$, a velocidade cai em linha reta de $2{,}0\\ \\text{m/s}$ até $1{,}0\\ \\text{m/s}$.",
    "A área é a de um trapézio: $\\Delta x=\\dfrac{(2{,}0+1{,}0)\\cdot 5}{2}=7{,}5\\ \\text{m}$.",
    "Portanto $\\Delta x=7{,}5\\ \\text{m}$: **alternativa B**",
  ],
  // UFPR 2019 · Q31
  "800053344": [
    "A Terra se comporta como um grande ímã e tem campo magnético (1 verdadeira); correntes elétricas também geram campo magnético ao seu redor (2 verdadeira).",
    "Polos de mesmo nome se repelem (3 verdadeira). E a força magnética sobre uma carga depende da velocidade dela, $F=qvB\\operatorname{sen}\\theta$: com $v=0$, a força é nula (4 verdadeira).",
    "As quatro afirmativas são verdadeiras: **alternativa A**",
  ],
  // UFPR 2019 · Q32
  "800053345": [
    "A curva de B é uma reta pela origem, ou seja, $V$ é proporcional a $i$: B é ôhmico (1 verdadeira). Em $V=10\\ \\text{V}$, as curvas se cruzam com $i=20\\ \\text{mA}$ para os dois, logo as resistências são iguais nessa tensão (2 verdadeira).",
    "Para A em $20\\ \\text{V}$, o gráfico dá $i=30\\ \\text{mA}$; a potência é $P=20\\cdot 0{,}030=0{,}6\\ \\text{W}$ (3 verdadeira).",
    "Já B em $5\\ \\text{V}$ tem $i=10\\ \\text{mA}$, de modo que $R=\\dfrac{5}{0{,}010}=500\\ \\Omega$, e não $50\\ \\Omega$ (4 falsa).",
    "São verdadeiras 1, 2 e 3: **alternativa D**",
  ],
  // UFPR 2019 · Q33
  "800053346": [
    "Em um período, a onda avança exatamente um comprimento de onda: $\\lambda=v\\cdot T$.",
    "Substituindo, $\\lambda=500\\ \\text{m/s}\\cdot 20\\cdot 10^{-6}\\ \\text{s}=0{,}010\\ \\text{m}$.",
    "Convertendo, $\\lambda=10\\ \\text{mm}$: **alternativa D**",
  ],
  // UFPR 2019 · Q34
  "800053347": [
    "Do gráfico, leia um ponto fácil: com $Q=80\\ \\text{kJ}=80000\\ \\text{J}$, a variação de temperatura é $\\Delta T=40\\ ^\\circ\\text{C}$.",
    "Como $Q=mc\\Delta T$, temos $c=\\dfrac{Q}{m\\Delta T}=\\dfrac{80000}{500\\cdot 40}=4\\ \\text{J/(g}\\cdot^\\circ\\text{C)}$.",
    "Logo o calor específico vale $4\\ \\text{J/(g}\\cdot^\\circ\\text{C)}$: **alternativa B**",
  ],
  // UFPR 2019 · Q35
  "800053348": [
    "Por simetria, as componentes horizontais das duas trações se cancelam; quem segura o peso são as componentes verticais, cada uma igual a $T\\operatorname{sen}30^\\circ$.",
    "O peso vale $mg=10\\cdot 10=100\\ \\text{N}$. No equilíbrio, $2T\\operatorname{sen}30^\\circ=100$, isto é, $2T\\cdot\\dfrac{1}{2}=100$.",
    "Portanto $T=100\\ \\text{N}$ em cada cabo: **alternativa C**",
  ],
  // UFPR 2019 · Q36
  "800053349": [
    "Pressão é $P=\\dfrac{F}{A}$: força maior sobre área menor concentra o efeito.",
    "Se a força quadruplica, a pressão quadruplica; se a área cai pela metade, a pressão dobra — os dois efeitos se multiplicam.",
    "Logo $P_2=\\dfrac{4F}{A/2}=8\\dfrac{F}{A}=8P_1$: **alternativa E**",
  ],
  // UFPR 2018 · Q55
  "800054154": [
    "A ideia é lembrar de onde o newton nasce: força é massa vezes aceleração.",
    "Na fórmula $F = m \\cdot a$, a massa entra em $\\text{kg}$ e a aceleração em $\\text{m/s}^2$.",
    "Juntando as unidades: $1\\ \\text{N} = 1\\ \\text{kg} \\cdot \\dfrac{\\text{m}}{\\text{s}^2}$.",
    "É a única opção com massa, comprimento e tempo ao quadrado no denominador: **alternativa A**",
  ],
  // UFPR 2018 · Q56
  "800054155": [
    "Compare com o modelo do MRUV, $x(t) = x_0 + v_0 t + \\dfrac{a}{2}t^2$: lendo os coeficientes, $x_0 = 5\\ \\text{m}$, $v_0 = -6\\ \\text{m/s}$ e $\\dfrac{a}{2} = 3$, ou seja, $a = 6\\ \\text{m/s}^2$. Logo, a afirmativa 1 é verdadeira.",
    "A força é massa vezes aceleração; com $m = 600\\ \\text{g} = 0{,}6\\ \\text{kg}$, vem $F = 0{,}6 \\cdot 6 = 3{,}6\\ \\text{N}$: afirmativa 2 verdadeira.",
    "A velocidade segue $v(t) = -6 + 6t$; em $t = 1\\ \\text{s}$, $v = -6 + 6 = 0$: afirmativa 3 verdadeira.",
    "Já o deslocamento até $t = 3\\ \\text{s}$ não é nulo: $x(3) = 5 - 18 + 27 = 14\\ \\text{m}$, e $14 - 5 = 9\\ \\text{m} \\neq 0$, então a afirmativa 4 é falsa.",
    "São verdadeiras 1, 2 e 3: **alternativa D**",
  ],
  // UFPR 2018 · Q57
  "800054156": [
    "No gráfico, carga e tensão crescem juntas em linha reta: a inclinação dessa reta é a capacitância.",
    "Lendo um ponto do gráfico, $Q = 64\\ \\mu\\text{C}$ quando $V = 4\\ \\text{V}$, logo $C = \\dfrac{Q}{V} = \\dfrac{64}{4} = 16\\ \\mu\\text{F}$.",
    "A energia guardada é a área do triângulo sob a reta, $U = \\dfrac{1}{2} C V^2$; para $V = 3\\ \\text{V}$, $U = \\dfrac{1}{2} \\cdot 16 \\cdot 3^2 = 72\\ \\mu\\text{J}$.",
    "Portanto, $U = 72\\ \\mu\\text{J}$: **alternativa C**",
  ],
  // UFPR 2018 · Q58
  "800054157": [
    "Vamos uma a uma: 1 atm é, por definição, a pressão atmosférica padrão ao nível do mar (a $0\\ ^\\circ\\text{C}$), então a afirmativa 1 é verdadeira.",
    "Processo a pressão constante chama-se isobárico (iso = igual, baro = pressão): afirmativa 2 verdadeira.",
    "Quanto mais fundo no líquido, maior a coluna de líquido acima empurrando, $p = p_0 + \\rho g h$: afirmativa 3 verdadeira.",
    "E a unidade de pressão no SI é mesmo o pascal, $1\\ \\text{Pa} = 1\\ \\text{N/m}^2$: afirmativa 4 verdadeira.",
    "Todas as quatro são verdadeiras: **alternativa E**",
  ],
  // UFPR 2018 · Q59
  "800054159": [
    "O índice de refração mede quanto o meio 'freia' a luz: quanto maior o índice, menor a velocidade.",
    "A relação é $n = \\dfrac{c}{v}$, ou seja, $v = \\dfrac{c}{n}$: velocidade e índice são inversamente proporcionais.",
    "Se $n_2 = 2n_1$, o denominador dobra e a velocidade cai pela metade: $v_2 = \\dfrac{c}{2n_1} = \\dfrac{v_1}{2}$.",
    "Logo, $v_2 = \\dfrac{v_1}{2}$: **alternativa D**",
  ],
  // UFPR 2018 · Q60
  "800054160": [
    "Numa curva, é preciso uma força apontando para o centro para 'puxar' a moto para dentro da trajetória.",
    "Essa força centrípeta vale $F_{cp} = \\dfrac{m v^2}{R}$; substituindo, $F_{cp} = \\dfrac{250 \\cdot 10^2}{5} = \\dfrac{25000}{5} = 5000\\ \\text{N}$.",
    "Convertendo, $5000\\ \\text{N} = 5\\ \\text{kN}$: **alternativa B**",
  ],
  // UFPR 2018 · Q61
  "800054161": [
    "Primeiro descubra a resistência usando a potência dissipada, que cresce com o quadrado da corrente.",
    "De $P = R i^2$, vem $R = \\dfrac{P}{i^2} = \\dfrac{1}{(0{,}100)^2} = 100\\ \\Omega$.",
    "Com metade da corrente, a tensão também cai pela metade: $V = R i = 100 \\cdot 0{,}050 = 5\\ \\text{V}$.",
    "Portanto, $V = 5\\ \\text{V}$: **alternativa B**",
  ],
  // UFPR 2018 · Q62
  "800054162": [
    "Leia o diagrama: $A = (V_0, P_0)$, $B = (V_0, 3P_0)$, $C = (2V_0, 3P_0)$ e $D = (3V_0, 2P_0)$.",
    "De A para B o volume não muda ($V_0$ o tempo todo), só a pressão sobe: processo isométrico (isovolumétrico), afirmativa 1 verdadeira.",
    "A temperatura acompanha o produto $P \\cdot V$: em C, $3P_0 \\cdot 2V_0 = 6P_0V_0$; em D, $2P_0 \\cdot 3V_0 = 6P_0V_0$. Produtos iguais, mesma temperatura: afirmativa 2 verdadeira.",
    "De B para C o gás expande a pressão constante, então realiza trabalho diferente de zero, e de C para D a pressão cai de $3P_0$ para $2P_0$, logo não é isobárico: afirmativas 3 e 4 falsas.",
    "São verdadeiras somente 1 e 2: **alternativa A**",
  ],
  // UFPR 2018 · Q63
  "800054163": [
    "A velocidade de uma onda é quantos comprimentos de onda passam por segundo: $v = \\lambda f$.",
    "No gráfico, quando $f = 25\\ \\text{Hz}$, o comprimento de onda correspondente é $\\lambda = 30\\ \\text{m}$.",
    "Multiplicando, $v = 30 \\cdot 25 = 750\\ \\text{m/s}$.",
    "Portanto, $v = 750\\ \\text{m/s}$: **alternativa C**",
  ],
  // UFPR 2017 · Q37
  "800054016": [
    "Em série, as resistências simplesmente se somam, $R_{eq} = R_1 + R_2 + \\dots$, então o equivalente é maior que cada resistor sozinho: afirmativa 1 verdadeira.",
    "Capacitores em paralelo ficam todos ligados entre os mesmos dois pontos, logo todos têm a mesma tensão do equivalente — não é soma de tensões: afirmativa 2 falsa.",
    "Em série, a placa de um capacitor induz a mesma carga no vizinho, então todos têm a mesma carga $Q$, e o equivalente também fica com essa carga $Q$: afirmativa 3 verdadeira.",
    "São verdadeiras 1 e 3: **alternativa E**",
  ],
  // UFPR 2017 · Q38
  "800054017": [
    "Mesma massa dos dois materiais: quem ocupa o mesmo volume tem a mesma densidade. Em $T = 0\\ ^\\circ\\text{C}$ as curvas se cruzam (mesmo $V$), logo as densidades são iguais: primeira afirmativa verdadeira (V).",
    "O material Y (pontilhado) desce até o mínimo em $T = 5\\ ^\\circ\\text{C}$ e só depois volta a subir; ele se contrai até $5\\ ^\\circ\\text{C}$, não até $10\\ ^\\circ\\text{C}$: segunda afirmativa falsa (F).",
    "Em $T = 5\\ ^\\circ\\text{C}$, Y está no seu volume mínimo $V_A$, menor que o volume de X nessa temperatura; com a mesma massa em volume menor, Y é mais denso que o líquido X e afunda: terceira afirmativa verdadeira (V).",
    "A sequência é V – F – V: **alternativa A**",
  ],
  // UFPR 2017 · Q39
  "800054018": [
    "Pense área por área: em Eletromagnetismo, carga elétrica se mede em coulomb.",
    "Em Termodinâmica, temperatura absoluta se mede em kelvin; em Mecânica, força se mede em newton.",
    "E em Ondulatória, frequência se mede em hertz.",
    "A ordem coulomb – kelvin – newton – hertz corresponde à: **alternativa B**",
  ],
  // UFPR 2017 · Q40
  "800054019": [
    "Sem variação de volume, o gás não empurra nada: em processo isovolumétrico (isocórico) o trabalho é nulo. Primeira afirmativa verdadeira (V).",
    "Adiabático significa sem troca de calor ($Q = 0$), mas o trabalho pode mudar a energia interna, $\\Delta U = -W$: segunda afirmativa falsa (F).",
    "Isobárico é pressão constante; calor pode sim entrar ou sair, por exemplo para o gás expandir: terceira afirmativa falsa (F).",
    "Isotérmico é temperatura constante por definição, mesmo havendo trabalho (o calor compensa): quarta afirmativa falsa (F).",
    "A sequência é V – F – F – F: **alternativa E**",
  ],
  // UFPR 2017 · Q41
  "800054038": [
    "Num gráfico $x \\times t$, a inclinação é a velocidade: reta inclinada com inclinação constante significa velocidade constante.",
    "Entre $t = 20\\ \\text{s}$ e $t = 30\\ \\text{s}$ o gráfico é uma reta subindo com inclinação fixa, logo a velocidade (e a energia cinética) é constante: afirmativa 1 verdadeira.",
    "Em $t = 15\\ \\text{s}$ o gráfico está horizontal ($x = -20\\ \\text{m}$ parado entre 10 s e 20 s): velocidade nula e sem aceleração, força resultante nula: afirmativa 2 verdadeira.",
    "O deslocamento total é posição final menos inicial: $x(40) - x(0) = 20 - 0 = 20\\ \\text{m} \\neq 0$: afirmativa 3 falsa.",
    "São verdadeiras 1 e 2: **alternativa B**",
  ],
  // UFPR 2017 · Q42
  "800054040": [
    "Com a tensão da casa fixa, a potência acompanha a corrente: maior corrente, maior potência, pois $P = V \\cdot i$.",
    "No gráfico, o pico de corrente do dia é $i = 60\\ \\text{A}$, por volta das 20 h.",
    "Então $P_{máx} = 110 \\cdot 60 = 6600\\ \\text{W} = 6{,}6\\ \\text{kW}$.",
    "A maior potência consumida é $6{,}6\\ \\text{kW}$: **alternativa D**",
  ],
  // UFPR 2017 · Q43
  "800054041": [
    "Num tubo aberto nas duas pontas, o som fundamental encaixa meia onda dentro do tubo: $L = \\dfrac{\\lambda}{2}$.",
    "Com $L = 34\\ \\text{cm} = 0{,}34\\ \\text{m}$, o comprimento de onda é $\\lambda = 2L = 0{,}68\\ \\text{m}$.",
    "A frequência vem de $v = \\lambda f$: $f = \\dfrac{340}{0{,}68} = 500\\ \\text{Hz}$.",
    "A frequência fundamental é $500\\ \\text{Hz}$: **alternativa C**",
  ],
  // UFPR 2017 · Q44
  "800054042": [
    "Energia cinética e momento juntos revelam a velocidade: $K = \\dfrac{1}{2}mv^2$ e $p = mv$, e dividindo uma pela outra sobra $\\dfrac{K}{p} = \\dfrac{v}{2}$.",
    "Logo $v = \\dfrac{2K}{p} = \\dfrac{2 \\cdot 10 \\times 10^6}{1 \\times 10^6} = 20\\ \\text{m/s}$.",
    "Em 10 minutos ($600\\ \\text{s}$) a velocidade constante, o deslocamento é $\\Delta x = v \\cdot t = 20 \\cdot 600 = 12000\\ \\text{m} = 12\\ \\text{km}$.",
    "O deslocamento é de $12\\ \\text{km}$: **alternativa C**",
  ],
  // UFPR 2017 · Q45
  "800054044": [
    "No ponto mais alto a velocidade zera por um instante, mas a gravidade continua puxando: a aceleração continua sendo $g$, não zero. Afirmativa 1 falsa.",
    "Deslocamento é posição final menos inicial; o projétil volta ao mesmo lugar, então o deslocamento total é zero, e não $2H$ (isso seria a distância percorrida). Afirmativa 2 falsa.",
    "Sem resistência do ar, a subida e a descida são espelhadas: mesmo tempo para subir até $H$ e para cair de $H$. Afirmativa 3 verdadeira.",
    "Somente a afirmativa 3 é verdadeira: **alternativa C**",
  ],
  // UFPR 2016
  "800061459": [
    "O sistema mede distância e tempo, então é só velocidade média: $v = \\dfrac{\\Delta x}{\\Delta t}$.",
    "Com $\\Delta x = 3{,}0\\ \\text{m}$ e $\\Delta t = 200\\ \\text{ms} = 0{,}200\\ \\text{s}$, vem $v = \\dfrac{3{,}0}{0{,}200} = 15\\ \\text{m/s}$.",
    "Convertendo para km/h (multiplicar por $3{,}6$): $v = 15 \\cdot 3{,}6 = 54\\ \\text{km/h}$, abaixo do limite de $60\\ \\text{km/h}$.",
    "A velocidade determinada é $54\\ \\text{km/h}$: **alternativa C**",
  ],
  // UFPR 2016 · Q46
  "800033258": [
    "Na figura, a corda $a$ é perpendicular à direção da mola (corda $d$), que faz $30^\\circ$ com a horizontal; o nó está em equilíbrio com o peso pendurado pela corda $c$.",
    "Olhando só ao longo da direção da mola, a tração da corda $a$ não ajuda nem atrapalha (é perpendicular); quem equilibra é a componente do peso nessa direção, $P \\operatorname{sen} 30^\\circ$.",
    "O peso vale $P = mg = 2 \\cdot 10 = 20\\ \\text{N}$, logo a força na mola é $F = 20 \\cdot 0{,}5 = 10\\ \\text{N}$.",
    "Pela lei de Hooke, $F = k x$, com $k = 20\\ \\text{N/cm}$: $x = \\dfrac{10}{20} = 0{,}5\\ \\text{cm}$.",
    "A deformação da mola é $0{,}5\\ \\text{cm}$: **alternativa A**",
  ],
  // UFPR 2016 · Q47
  "800053933": [
    "Sinal viajando em linha reta: tempo é distância dividida pela velocidade, $\\Delta t = \\dfrac{\\Delta x}{v}$.",
    "Substituindo, $\\Delta t = \\dfrac{30000\\ \\text{km}}{300000\\ \\text{km/s}} = 0{,}1\\ \\text{s}$.",
    "O tempo de propagação é $0{,}1\\ \\text{s}$: **alternativa C**",
  ],
  // UFPR 2016 · Q48
  "800053946": [
    "Pela figura, o ramo de cima tem $R + R = 2R$ e o de baixo tem $2R + 2R = 4R$, em paralelo: $R_{eq} = \\dfrac{2R \\cdot 4R}{2R + 4R} = \\dfrac{4R}{3}$ na situação 1.",
    "Os pontos A e B são os pontos médios dos dois ramos (resistores iguais de cada lado), então estão no mesmo potencial: $V_{AB} = 0$ na situação 1.",
    "Ligando A a B (situação 2), ficam $R$ em paralelo com $2R$ de cada lado, $\\dfrac{2R}{3} + \\dfrac{2R}{3} = \\dfrac{4R}{3}$: a resistência equivalente não muda, e a corrente no gerador também não.",
    "Assim: corrente igual (V), resistência diminui (F), corrente aumenta (F), $V_{AB} > 0$ (F) — sequência V – F – F – F: **alternativa D**",
  ],
  // UFPR 2016 · Q49
  "800037340": [
    "Subindo, a bolha sente menos pressão e expande; sem mudança de temperatura, vale $pV = \\text{constante}$ (lei de Boyle).",
    "Na superfície o volume é $50\\%$ maior, $V_f = 1{,}5 V_i$, e a pressão é a atmosférica, $p_f = 10^5\\ \\text{Pa}$; logo, no início, $p_i = 1{,}5 \\cdot 10^5\\ \\text{Pa}$.",
    "O excesso de pressão no fundo vem da coluna de água: $p_i - p_f = \\rho g h$, ou seja, $0{,}5 \\times 10^5 = 1000 \\cdot 10 \\cdot h$.",
    "Resolvendo, $h = \\dfrac{50000}{10000} = 5\\ \\text{m}$: **alternativa C**",
  ],
  // UFPR 2016 · Q50
  "800053934": [
    "O comportamento da lente depende de comparar o índice dela ($1{,}54$) com o do meio: no gás ($1{,}02$), o índice da lente é maior, e ela age como convergente, com distância focal positiva. Primeira afirmativa verdadeira (V).",
    "No líquido ($1{,}67$), o meio passa a ter índice maior que o da lente, e o comportamento se inverte: a lente vira divergente, com distância focal negativa. Segunda afirmativa verdadeira (V).",
    "Como a distância focal muda (até de sinal) ao trocar de meio, ela não é a mesma em qualquer meio: terceira afirmativa falsa (F).",
    "O raio vai do gás ($1{,}02$) para o líquido ($1{,}67$), meio mais refringente, então ele se aproxima da normal, e não se afasta: quarta afirmativa falsa (F).",
    "A sequência é V – V – F – F: **alternativa E**",
  ],
  // UFPR 2016 · Q51
  "800053935": [
    "Entre gelo e vapor, Celsius varia $100$ graus enquanto Fahrenheit varia $212 - 32 = 180$ graus: cada grau Celsius vale $1{,}8$ grau Fahrenheit.",
    "A relação é $T_F = 1{,}8 \\, T_C + 32$; isolando, $T_C = \\dfrac{T_F - 32}{1{,}8}$.",
    "Para $T_F = 74{,}3$: $T_C = \\dfrac{74{,}3 - 32}{1{,}8} = \\dfrac{42{,}3}{1{,}8} = 23{,}5\\ ^\\circ\\text{C}$.",
    "A temperatura é $23{,}5\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // UFPR 2016 · Q52
  "800035651": [
    "O gráfico é o diagrama de fases da água: cada região (sólido, líquido, gasoso) é separada por curvas de equilíbrio entre fases.",
    "Num diagrama de fases, o que decide o estado é o par temperatura e pressão: aquecer ou comprimir muda a fase.",
    "Na figura, a região do líquido fica no alto e a do gasoso embaixo, o que combina com pressão no eixo vertical (ordenadas) e temperatura no eixo horizontal (abscissas).",
    "Abscissas = temperatura e ordenadas = pressão: **alternativa D**",
  ],
  // UFPR 2016 · Q53
  "800027996": [
    "Flutuando em equilíbrio, o empuxo sustenta exatamente o peso: o líquido deslocado pesa o mesmo que o objeto.",
    "O volume submerso é $80\\%$ de $1$ litro, ou seja, $0{,}8\\ \\text{L} = 800\\ \\text{cm}^3$ de líquido deslocado.",
    "Esse líquido tem massa igual à do objeto, $600\\ \\text{g}$, logo a massa específica é $\\rho = \\dfrac{600}{800} = 0{,}75\\ \\text{g/cm}^3$.",
    "A massa específica do líquido é $0{,}75\\ \\text{g/cm}^3$: **alternativa B**",
  ],
  // UFPR 2016 · Q54
  "800053936": [
    "No efeito fotoelétrico, a luz arranca elétrons do metal — mas só se cada fóton tiver energia suficiente, e a energia do fóton depende da frequência, $E = hf$.",
    "Por isso existe uma frequência mínima (de corte), própria de cada metal: abaixo dela, nenhuma intensidade de luz produz emissão.",
    "Isso descarta as opções que falam em intensidade limite, em carga do fóton (o fóton é neutro), em lâmpada incandescente e em faísca entre fios.",
    "Resta a descrição com frequência maior que um valor limite dependente do metal: **alternativa E**",
  ],
  // UFPR 2015
  "800005797": [
    "A ideia é olhar se o fluxo magnético pelo anel muda: sem variação de fluxo, não há força eletromotriz induzida, como em $\\varepsilon = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$.",
    "Com $d$ constante, o fluxo não varia e não surge corrente: a primeira afirmativa é falsa. Na aproximação do polo norte, o fluxo para a direita aumenta; para se opor a isso, o campo induzido aponta para a esquerda e, visto pelo observador à esquerda, o sentido é anti-horário: a segunda também é falsa.",
    "No afastamento, o fluxo para a direita diminui; o campo induzido passa a apontar para a direita, o que, visto pelo observador, corresponde ao sentido horário: a terceira é verdadeira.",
    "Girando o anel em torno do eixo $z$, a área atravessada pelo campo muda e o fluxo varia, surgindo corrente induzida: a quarta é verdadeira. A sequência é F–F–V–V: **alternativa A**",
  ],
  // UFPR 2015
  "800023227": [
    "No equilíbrio, o fio inclinado mostra a disputa entre o peso, para baixo, e a atração elétrica horizontal: a tangente do ângulo compara essas duas forças, $\\operatorname{tg}\\theta = \\dfrac{F_e}{mg}$.",
    "O peso da esfera 1 é $mg = 0{,}020 \\cdot 10 = 0{,}20\\ \\text{N}$; com $\\operatorname{tg}27^\\circ = 0{,}5$, a força elétrica vale $F_e = 0{,}5 \\cdot 0{,}20 = 0{,}10\\ \\text{N}$.",
    "Pela lei de Coulomb, $F_e = \\dfrac{kQq}{d^2}$, com $d = 0{,}10\\ \\text{m}$: $0{,}10 = \\dfrac{9 \\times 10^9 \\cdot 3 \\times 10^{-6} \\cdot q}{(0{,}10)^2}$, o que dá $q = \\dfrac{1}{27} \\times 10^{-6}\\ \\text{C}$ em módulo.",
    "Como a carga da esfera 1 é negativa, $-q = -\\dfrac{1}{27} \\times 10^{-6}\\ \\text{C}$: **alternativa C**",
  ],
  // UFPR 2015 · Q28
  "800031374": [
    "O sistema mede, na prática, quanto tempo o carro leva para percorrer a distância entre os laços: velocidade é distância dividida pelo tempo, $v = \\dfrac{\\Delta s}{\\Delta t}$.",
    "Substituindo, $v = \\dfrac{3{,}0\\ \\text{m}}{0{,}200\\ \\text{s}} = 15\\ \\text{m/s}$.",
    "Para passar a km/h, multiplica-se por $3{,}6$: $v = 15 \\cdot 3{,}6 = 54\\ \\text{km/h}$, abaixo do limite da via: **alternativa C**",
  ],
  // UFPR 2015 · Q29
  "800053199": [
    "A esfera é leve e quer subir: o empuxo vence o peso, e a mola esticada para baixo segura a esfera. No equilíbrio, a força elástica iguala essa diferença, $kx = E - P$.",
    "O empuxo é o peso da água deslocada: são $5{,}0\\ \\text{g} = 0{,}0050\\ \\text{kg}$ de água, logo $E = 0{,}0050 \\cdot 10 = 0{,}050\\ \\text{N}$. O peso da esfera, de $0{,}5\\ \\text{g}$, é $P = 0{,}0005 \\cdot 10 = 0{,}005\\ \\text{N}$.",
    "A diferença é $0{,}050 - 0{,}005 = 0{,}045\\ \\text{N}$ para uma deformação de $0{,}1\\ \\text{cm}$: $k = \\dfrac{0{,}045\\ \\text{N}}{0{,}1\\ \\text{cm}} = 0{,}45\\ \\text{N/cm}$: **alternativa A**",
  ],
  // UFPR 2015 · Q30
  "800053202": [
    "A figura traz correntes e tensões parciais; a ferramenta é a lei dos nós: a corrente que chega a um nó é igual à que sai dele.",
    "Em $R_2$, $i_2 = \\dfrac{U_2}{R_2} = \\dfrac{2}{4} = 0{,}5\\ \\text{A}$. No nó inferior, $i_1 + i_2 = i_3$, logo $i_1 = 1{,}3 - 0{,}5 = 0{,}8\\ \\text{A}$ e $U_1 = R_1 i_1 = 3 \\cdot 0{,}8 = 2{,}4\\ \\text{V}$: a segunda afirmativa é falsa.",
    "No nó superior, $i_4 = i_0 + i_3 = 0{,}2 + 1{,}3 = 1{,}5\\ \\text{A}$; a potência em $R_4$ é $P_4 = R_4 i_4^2 = 4 \\cdot (1{,}5)^2 = 9\\ \\text{W}$: a terceira é verdadeira.",
    "À direita, $i_5 = i_4 - i_6 = 1{,}5 - 1 = 0{,}5\\ \\text{A}$, donde $R_5 = \\dfrac{U_5}{i_5} = \\dfrac{6}{0{,}5} = 12\\ \\Omega$ (primeira falsa) e, como $R_6$ está em paralelo sob os mesmos $6\\ \\text{V}$, $R_6 = \\dfrac{6}{1} = 6\\ \\Omega$ (quarta verdadeira). A sequência é F–F–V–V: **alternativa C**",
  ],
  // UFPR 2015 · Q31
  "800053204": [
    "A energia cinética depende do quadrado da velocidade, $E_c = \\dfrac{1}{2}mv^2$: dobrar a velocidade multiplica a energia por quatro, e não por dois. A primeira afirmativa é falsa.",
    "A energia potencial gravitacional é medida em relação a um nível de referência escolhido: acima dele é positiva, abaixo é negativa e sobre ele é zero. A segunda é verdadeira.",
    "Num sistema oscilatório real há atrito e outras perdas, que transformam energia mecânica em calor; a soma $E_c + E_p$ nem sempre se conserva. A terceira é falsa.",
    "Como a velocidade entra ao quadrado, o sinal dela não importa e a energia cinética nunca é negativa. A quarta é falsa e a sequência é F–V–F–F: **alternativa E**",
  ],
  // UFPR 2015 · Q32
  "800053206": [
    "A ideia é somar as forças ao longo do movimento: a componente de $F$ puxa o sistema, enquanto peso do corpo 2 no plano e os atritos seguram; a tensão é interna e se cancela na soma.",
    "Para o corpo 1, $N_1 = 20 \\cdot 10 - 200 \\cdot \\operatorname{sen}30^\\circ = 100\\ \\text{N}$, logo o atrito vale $0{,}1 \\cdot 100 = 10\\ \\text{N}$. Para o corpo 2, usando $\\operatorname{sen}60^\\circ = \\cos30^\\circ = 0{,}87$, a componente do peso é $60 \\cdot 0{,}87 = 52{,}2\\ \\text{N}$ e o atrito é $0{,}1 \\cdot 60 \\cdot 0{,}5 = 3\\ \\text{N}$.",
    "Somando os dois corpos: $200 \\cdot 0{,}87 - 10 - 52{,}2 - 3 = (20 + 6)a$, ou seja, $108{,}8 = 26a$ e $a \\approx 4{,}18\\ \\text{m/s}^2$.",
    "Olhando só o corpo 2, a tensão precisa vencer peso e atrito e ainda acelerá-lo: $T = 6 \\cdot 4{,}18 + 52{,}2 + 3 \\approx 80{,}3\\ \\text{N}$: **alternativa D**",
  ],
  // UFPR 2015 · Q33
  "800053208": [
    "Pense em quantas moléculas havia e quantas ficaram: a quantidade de gás é proporcional a $\\dfrac{PV}{T}$, e o que escapou é a diferença, medida depois a $1\\ \\text{atm}$ e $27^\\circ\\text{C}$.",
    "Convertendo as temperaturas, $227^\\circ\\text{C} = 500\\ \\text{K}$ e $27^\\circ\\text{C} = 300\\ \\text{K}$. No início, $\\dfrac{PV}{T} = \\dfrac{4 \\cdot 25}{500} = 0{,}20$; no fim, dentro do cilindro, $\\dfrac{1 \\cdot 25}{300} \\approx 0{,}083$.",
    "Escapou o equivalente a $0{,}20 - 0{,}083 = 0{,}117$ nessa proporção. A $1\\ \\text{atm}$ e $300\\ \\text{K}$, o volume é $V = 0{,}117 \\cdot 300 \\approx 35\\ \\text{litros}$: **alternativa B**",
  ],
  // UFPR 2015 · Q34
  "800053210": [
    "No gráfico $V \\times r$, o campo elétrico é a inclinação da curva em módulo, $E = \\left|\\dfrac{\\Delta V}{\\Delta r}\\right|$: trecho horizontal significa campo nulo e trecho reto significa campo uniforme.",
    "Em $r = 8\\ \\text{cm}$ o gráfico é horizontal, logo $E = 0$ e a força sobre a carga é nula: a afirmativa 1 é falsa. Em $r = 2{,}5\\ \\text{cm}$, $E = \\dfrac{5{,}0\\ \\text{mV}}{5\\ \\text{cm}} = 0{,}1\\ \\text{N/C}$: a afirmativa 2 é verdadeira.",
    "Entre $10\\ \\text{cm}$ e $20\\ \\text{cm}$ a curva é uma reta, com inclinação constante: o campo é uniforme e a afirmativa 3 é verdadeira.",
    "Levando o elétron de $10\\ \\text{cm}$ ($V = 5{,}0\\ \\text{mV}$) a $20\\ \\text{cm}$ ($V = 0$), $\\Delta U = q\\Delta V = (-1{,}6 \\times 10^{-19}) \\cdot (-5{,}0 \\times 10^{-3}) = 8{,}0 \\times 10^{-22}\\ \\text{J}$ de aumento: a afirmativa 4 é verdadeira. Valem 2, 3 e 4: **alternativa D**",
  ],
  // UFPR 2015 · Q35
  "800053212": [
    "A imagem é 20 vezes menor que o objeto, ou seja, o aumento tem módulo $\\dfrac{1}{20}$: pela relação dada, $\\dfrac{p'}{p} = \\dfrac{1}{20}$, logo $p = 20p'$.",
    "Na equação da lente, $\\dfrac{1}{f} = \\dfrac{1}{p} + \\dfrac{1}{p'} = \\dfrac{1}{20p'} + \\dfrac{1}{p'} = \\dfrac{21}{20p'}$, com $f = 30\\ \\text{mm}$.",
    "Daí $p' = \\dfrac{21 \\cdot 30}{20} = 31{,}5\\ \\text{mm}$ e a distância do objeto é $p = 20 \\cdot 31{,}5 = 630\\ \\text{mm}$: **alternativa A**",
  ],
  // UFPR 2015 · Q36
  "800053214": [
    "A frequência de batimento é a diferença entre as duas frequências: $|f_1 - f_2| = 4\\ \\text{Hz}$, com $f_2 = 88\\ \\text{Hz}$, restando $f_1 = 84\\ \\text{Hz}$ ou $f_1 = 92\\ \\text{Hz}$.",
    "Quem decide é o comprimento de onda: como $\\lambda_2 > \\lambda_1$ e, no mesmo meio, maior comprimento de onda significa menor frequência, tem-se $f_2 < f_1$.",
    "Portanto $f_1 = 88 + 4 = 92\\ \\text{Hz}$: **alternativa D**",
  ],
  // UFPR 2014
  "800005162": [
    "Para uma lente convergente formar imagem real, maior e invertida, o objeto precisa estar entre o foco e o dobro da distância focal: aqui, entre $1\\ \\text{cm}$ e $2\\ \\text{cm}$ da objetiva. A primeira afirmativa, que pede mais de $2\\ \\text{cm}$, é falsa.",
    "Com o objeto a $1{,}5\\ \\text{cm}$, $\\dfrac{1}{p'} = \\dfrac{1}{f} - \\dfrac{1}{p} = 1 - \\dfrac{1}{1{,}5} = \\dfrac{1}{3}$, logo a imagem da objetiva fica a $p' = 3\\ \\text{cm}$ dela: a segunda é verdadeira.",
    "A ocular funciona como lupa sobre essa imagem intermediária, formando imagem virtual e direita em relação a ela; como a intermediária já estava invertida, a final é virtual, invertida e maior que o objeto: a terceira é verdadeira.",
    "Para a ocular agir como lupa, a imagem intermediária deve estar a menos de $4\\ \\text{cm}$ dela (dentro da distância focal), e não a mais: a quarta é falsa. A sequência é F–V–V–F: **alternativa B**",
  ],
  // UFPR 2014
  "800005496": [
    "Na figura, $B$ sai da página e $v$ aponta para cima; pela regra da mão direita, uma carga positiva é empurrada para a direita e descreve as trajetórias I, II e III, enquanto a negativa vai para a esquerda, na trajetória IV. A primeira afirmativa é verdadeira.",
    "O raio da trajetória é $r = \\dfrac{mv}{|q|B}$: com cargas iguais, raio maior significa massa maior. Como $r_2 > r_1$, a partícula II tem massa maior que a I: a segunda é verdadeira.",
    "Com massas iguais, raio maior significa carga menor; como $r_3 > r_2$, a carga de III é menor que a de II: a terceira é falsa.",
    "Aumentar $B$ aperta as curvas, diminuindo todos os raios: a quarta é falsa. A sequência é V–V–F–F: **alternativa D**",
  ],
  // UFPR 2014
  "800035647": [
    "Com andares de $2{,}5\\ \\text{m}$, o piso do décimo andar está a $25\\ \\text{m}$ do chão. Em queda livre, a velocidade após cair uma altura $h$ é $v = \\sqrt{2gh}$, sem depender da massa.",
    "O teto do 1º andar está a $5\\ \\text{m}$ do chão, então o martelo já caiu $20\\ \\text{m}$: $v = \\sqrt{2 \\cdot 10 \\cdot 20} = 20\\ \\text{m/s}$. A afirmativa 1 é verdadeira.",
    "O piso do 5º andar está a $12{,}5\\ \\text{m}$, ou seja, queda de $12{,}5\\ \\text{m}$; a energia cinética é $E_c = mgh = 0{,}5 \\cdot 10 \\cdot 12{,}5 = 62{,}5\\ \\text{J}$, menor que $100\\ \\text{J}$: a afirmativa 2 é falsa.",
    "O tempo de queda não depende da massa, pois todos os corpos caem com a mesma aceleração $g$: dobrar a massa não muda o tempo. A afirmativa 3 é falsa e só vale a 1: **alternativa A**",
  ],
  // UFPR 2014
  "800037342": [
    "A pressão no fundo é a pressão do ar na superfície mais a pressão da coluna de água: $P = P_{atm} + \\rho g h$.",
    "A parcela da água vale $\\rho g h = 1{,}0 \\times 10^3 \\cdot 10 \\cdot 3600 = 3{,}6 \\times 10^7\\ \\text{N/m}^2$, ou seja, $360$ vezes a pressão atmosférica de $1{,}0 \\times 10^5\\ \\text{N/m}^2$.",
    "Somando a parcela do ar, a pressão externa é $360 + 1 = 361$ vezes a pressão interna: **alternativa C**",
  ],
  // UFPR 2013
  "800004944": [
    "Dispositivo ôhmico é aquele cujo gráfico $i \\times V$ é uma reta passando pela origem, pois só assim a resistência $R = \\dfrac{V}{i}$ fica constante.",
    "Na figura, apenas $D_1$ é uma reta; $D_2$ e $D_3$ são curvas, portanto não ôhmicos nas faixas indicadas.",
    "Lendo um ponto de $D_1$, a $30\\ \\text{V}$ a corrente é $5{,}0\\ \\text{mA}$: $R = \\dfrac{30}{5{,}0 \\times 10^{-3}} = 6000\\ \\Omega = 6\\ \\text{k}\\Omega$, valendo também em $-30\\ \\text{V}$ pela simetria da reta.",
    "Logo, $D_1$ é ôhmico de $-30\\ \\text{V}$ a $+30\\ \\text{V}$ com resistência de $6\\ \\text{k}\\Omega$: **alternativa D**",
  ],
  // UFPR 2013
  "800033469": [
    "A chave é a distância ao planeta: na órbita circular de $S_B$ ela é constante, mas na elipse de $S_A$ ela muda ao longo do caminho, e a força gravitacional depende dessa distância.",
    "Assim, a força sobre $S_A$ varia e a afirmativa 1, que diz que os dois módulos são constantes, é falsa.",
    "Como $S_A$ e $S_B$ se aproximam e se afastam um do outro, a distância entre eles varia e a energia potencial gravitacional entre os dois também: a afirmativa 2 é verdadeira.",
    "Na elipse, $S_A$ acelera ao se aproximar do planeta e freia ao se afastar, variando energia cinética e velocidade angular: a afirmativa 3 é falsa. Só vale a 2: **alternativa B**",
  ],
  // UFPR 2013
  "800035652": [
    "Numa curva de aquecimento, trechos inclinados são aquecimento de uma fase e trechos horizontais são mudança de fase, com temperatura constante absorvendo calor latente.",
    "Na figura, $BC$ é o patamar a $0^\\circ\\text{C}$, a fusão; depois o líquido aquece em $CD$ até $100^\\circ\\text{C}$.",
    "O patamar seguinte, $DE$, a $100^\\circ\\text{C}$, é a vaporização, e é dele que se obtém o calor latente de vaporização; $EF$ já é aquecimento do vapor. O intervalo é $DE$: **alternativa C**",
  ],
  // UFPR 2012
  "800004470": [
    "Primeiro, quantas voltas a roda traseira dá: a $18\\ \\text{km/h} = 5\\ \\text{m/s}$, com circunferência $\\pi D = 3 \\cdot 0{,}70 = 2{,}1\\ \\text{m}$, ela gira $\\dfrac{5}{2{,}1}$ voltas por segundo.",
    "A corrente impõe a mesma velocidade tangencial nas duas rodas dentadas: a do pedal, com diâmetro $20\\ \\text{cm}$, gira mais devagar que a traseira, de $7{,}0\\ \\text{cm}$, na razão $\\dfrac{7{,}0}{20} = 0{,}35$.",
    "A frequência do pedal é $\\dfrac{5}{2{,}1} \\cdot 0{,}35 \\approx 0{,}83$ volta por segundo, ou seja, $0{,}83 \\cdot 60 = 50$ voltas por minuto: **alternativa E**",
  ],
  // UFPR 2011
  "800004565": [
    "No gráfico, $n$ diminui quando $\\lambda$ aumenta e fica constante em $1{,}2$ a partir de $650\\ \\text{nm}$; a velocidade no vidro é $v = \\dfrac{c}{n}$, então $n$ maior significa luz mais lenta.",
    "Entre $450\\ \\text{nm}$ e $550\\ \\text{nm}$, $n$ varia, logo as velocidades não são iguais. A frequência de $600\\ \\text{nm}$ é $f = \\dfrac{c}{\\lambda} = \\dfrac{3{,}0 \\times 10^8}{600 \\times 10^{-9}} = 5{,}0 \\times 10^{14}\\ \\text{Hz}$, e o maior $n$ corresponde ao menor $\\lambda$, isto é, à maior frequência.",
    "Para $700\\ \\text{nm}$, o gráfico dá $n = 1{,}2$: $v = \\dfrac{3{,}0 \\times 10^8}{1{,}2} = 2{,}5 \\times 10^8\\ \\text{m/s}$. E o menor $n$ dá a maior velocidade, não a menor: **alternativa D**",
  ],
  // UFPR 2011
  "800004946": [
    "Comportamento ôhmico aparece onde o gráfico $i \\times \\Delta V$ é uma reta pela origem: isso só acontece de $0\\ \\text{V}$ a $1\\ \\text{V}$, onde a corrente sobe proporcionalmente até $100\\ \\text{mA}$. A afirmativa 1 é verdadeira.",
    "A $4\\ \\text{V}$, a corrente é $200\\ \\text{mA}$: $R = \\dfrac{\\Delta V}{i} = \\dfrac{4}{0{,}200} = 20\\ \\Omega$. A afirmativa 2 é verdadeira.",
    "Entre $1\\ \\text{V}$ e $3\\ \\text{V}$ a corrente fica constante em $100\\ \\text{mA}$, então $R = \\dfrac{\\Delta V}{i}$ cresce com $\\Delta V$: a afirmativa 3 é falsa.",
    "A $2\\ \\text{V}$, a potência é $P = \\Delta V \\cdot i = 2 \\cdot 0{,}100 = 0{,}2\\ \\text{W}$, e não $1\\ \\text{W}$: a afirmativa 4 é falsa. Valem 1 e 2: **alternativa C**",
  ],
  // UFPR 2011
  "800032712": [
    "Se as galáxias se afastam com velocidade constante, o tempo desde que estavam juntas é distância dividida pela velocidade; pela lei de Hubble, esse tempo é simplesmente $\\dfrac{1}{H_0}$, igual para todas.",
    "Com $H_0 = 75\\ \\text{km/s}$ por Mpc e $1\\ \\text{Mpc} = 10^6 \\cdot 3 \\times 10^{16}\\ \\text{m} = 3 \\times 10^{19}\\ \\text{km}$, o tempo é $t = \\dfrac{3 \\times 10^{19}\\ \\text{km}}{75\\ \\text{km/s}} = 4 \\times 10^{17}\\ \\text{s}$.",
    "Passando para horas, $t = \\dfrac{4 \\times 10^{17}}{3600} \\approx 1{,}11 \\times 10^{14}\\ \\text{h}$: **alternativa E**",
  ],
  // UFPR 2010
  "800033471": [
    "Para comparar as forças, olhe $F \\propto \\dfrac{m}{r^2}$: Io dá $\\dfrac{9}{4^2} = 0{,}56$ e Ganimedes dá $\\dfrac{15}{10^2} = 0{,}15$, nas unidades da tabela; a força sobre Io é maior, e a primeira afirmativa é falsa.",
    "O período orbital depende do raio da órbita, não da massa do satélite, então a segunda é falsa. A circunferência de Calisto é $\\dfrac{20}{6} \\approx 3{,}3$ vezes a de Europa, e não quatro: a terceira também é falsa.",
    "Quem tem maior período gira mais devagar: Calisto tem a menor velocidade angular, e não a maior, de modo que a quarta é falsa.",
    "Pela terceira lei de Kepler, $\\dfrac{T_{Europa}}{T_{Io}} = \\left(\\dfrac{6}{4}\\right)^{3/2} \\approx 1{,}8$, aproximadamente o dobro: **alternativa E**",
  ],
  // UFPR 2010
  "800035650": [
    "A moeda parte do repouso e acelera com $g$: a distância de queda cresce com o quadrado do tempo, $h = \\dfrac{1}{2}gt^2$.",
    "Com $t = 6\\ \\text{s}$ e $g = 10\\ \\text{m/s}^2$, $h = \\dfrac{1}{2} \\cdot 10 \\cdot 6^2 = 5 \\cdot 36$.",
    "Portanto, a altura do mirante é de aproximadamente $180\\ \\text{m}$: **alternativa A**",
  ],
  // UFPR 2007
  "800037456": [
    "Cargas elétricas são fontes e sumidouros das linhas de campo elétrico: as linhas nascem nas cargas positivas e terminam nas negativas. A afirmativa 1 é verdadeira.",
    "Aproximar cargas de mesmo sinal exige trabalho contra a repulsão, e esse trabalho fica guardado como energia potencial elétrica, que aumenta, e não diminui: a afirmativa 2 é falsa.",
    "Uma espira com corrente gera campo magnético como um ímã, com polos norte e sul definidos pelo sentido da corrente, pela regra da mão direita: a afirmativa 3 é verdadeira. Valem 1 e 3: **alternativa D**",
  ],
  // UFPR 2006
  "800005839": [
    "O transformador funciona por indução: só há tensão no secundário se o fluxo magnético no núcleo variar, por isso ele serve para corrente alternada, e não para contínua.",
    "A relação entre tensões segue o número de espiras, $\\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1}$; num transformador ideal, a potência do primário é igual à do secundário, de modo que tensão maior vem com corrente menor.",
    "Se $N_1 < N_2$, então $U_2 > U_1$: o aparelho eleva a tensão e a corrente no secundário é menor que no primário: **alternativa E**",
  ],
  // UFPR 2006
  "800036507": [
    "Sem resistência do ar, a única força sobre cada bola é o peso; como as massas são iguais, as forças são iguais, estejam elas subindo, descendo ou paradas. A afirmativa I é falsa.",
    "Na mesma altura, quem tem maior velocidade para cima ainda sobe mais: $b_4$ tem o maior vetor velocidade para cima da figura, logo atingirá a maior altura. A afirmativa II é verdadeira.",
    "Todas estão só sob a gravidade, aceleradas para baixo com a mesma aceleração $g$, inclusive $b_3$, momentaneamente parada no topo. A afirmativa III é verdadeira e valem II e III: **alternativa D**",
  ],
  // UFRGS 2020
  "800054519": [
    "A ideia é somar três etapas por quilograma: aquecer o gelo de $-2\\ ^\\circ\\text{C}$ até $0\\ ^\\circ\\text{C}$, derreter e aquecer a água até $10\\ ^\\circ\\text{C}$.",
    "Aquecer o gelo: $q_1 = 2{,}1 \\cdot 2 = 4{,}2\\ \\text{kJ/kg}$. Derreter: $q_2 = 330\\ \\text{kJ/kg}$, que é a etapa que mais consome calor.",
    "O calor específico da água é o dobro do do gelo, $4{,}2\\ \\text{kJ/(kg}\\cdot^\\circ\\text{C)}$, logo aquecer a água pede $q_3 = 4{,}2 \\cdot 10 = 42\\ \\text{kJ/kg}$.",
    "Somando: $q = 4{,}2 + 330 + 42 = 376{,}2\\ \\text{kJ/kg}$: **alternativa C**",
  ],
  // UFRGS 2019
  "800059778": [
    "A condição diz que a circunferência da órbita acomoda um número inteiro de comprimentos de onda de de Broglie, $2\\pi r = N\\lambda$: o elétron é tratado como partícula em órbita e como onda ao mesmo tempo, então I é verdadeira.",
    "Nada nessa condição obriga a órbita a ser circunferencial em geral; ela apenas quantiza as órbitas permitidas no modelo, então II é falsa.",
    "O inteiro $N = 1, 2, 3, \\ldots$ é justamente o número quântico principal que rotula a órbita ocupada, então III é verdadeira.",
    "Estão corretas I e III: **alternativa C**",
  ],
  // UFRGS 2018
  "800032698": [
    "Pense na velocidade em relação ao solo: é a soma da velocidade da esteira com a da pessoa sobre ela, pois os sentidos coincidem.",
    "Para percorrer $48\\ \\text{m}$ em $30\\ \\text{s}$, a velocidade em relação ao solo é $v = \\dfrac{48}{30} = 1{,}6\\ \\text{m/s}$.",
    "Descontando a ajuda da esteira: $v_{\\text{pessoa}} = 1{,}6 - 1{,}0 = 0{,}6\\ \\text{m/s}$: **alternativa E**",
  ],
  // UFRGS 2018
  "800032830": [
    "Do gráfico, leio um ponto fácil da reta: para $\\Delta T = 40\\ ^\\circ\\text{C}$, a barra alonga $\\Delta l = 0{,}8\\ \\text{mm}$.",
    "A ideia da dilatação linear é $\\Delta l = l_0 \\alpha \\Delta T$; com $l_0 = 1\\ \\text{m} = 1000\\ \\text{mm}$, isolo o coeficiente: $\\alpha = \\dfrac{\\Delta l}{l_0 \\Delta T}$.",
    "Substituindo: $\\alpha = \\dfrac{0{,}8}{1000 \\cdot 40} = 2{,}0 \\times 10^{-5}\\ /^\\circ\\text{C} = 20 \\times 10^{-6}\\ /^\\circ\\text{C}$: **alternativa D**",
  ],
  // UFRGS 2018
  "800035681": [
    "Para o gás ideal com quantidade fixa, vale $\\dfrac{p_i V_i}{T_i} = \\dfrac{p_f V_f}{T_f}$; a pressão cai muito, então o volume deve crescer muito.",
    "Primeiro converto as temperaturas para kelvin: $T_i = 27 + 273 = 300\\ \\text{K}$ e $T_f = -23 + 273 = 250\\ \\text{K}$.",
    "Isolando a razão: $\\dfrac{V_f}{V_i} = \\dfrac{p_i}{p_f} \\cdot \\dfrac{T_f}{T_i} = \\dfrac{1}{0{,}005} \\cdot \\dfrac{250}{300} = 200 \\cdot \\dfrac{5}{6} \\approx 167$: **alternativa D**",
  ],
  // UFRGS 2017
  "800030434": [
    "Na figura, o polo norte do ímã aponta para o observador e o ímã se aproxima da espira 1, afastando-se da espira 2.",
    "Na espira 1, o fluxo magnético em direção ao observador aumenta; pela lei de Lenz, a corrente induzida cria campo em sentido oposto, o que, visto pelo observador, é o sentido horário.",
    "Na espira 2, o ímã se afasta e o fluxo em direção ao observador diminui; a corrente induzida tenta manter esse fluxo, circulando no sentido anti-horário visto pelo observador.",
    "Logo, horário na espira 1 e anti-horário na espira 2: **alternativa C**",
  ],
  // UFRGS 2017
  "800037439": [
    "Por simetria, cada carga tem uma oposta do outro lado do centro, à mesma distância $R$; os campos dessas duplas se cancelam, e o campo resultante no centro é nulo. I é falsa.",
    "O potencial, ao contrário do campo, é escalar e soma: cada carga contribui com $kQ/R$ no centro, totalizando $V = 6kQ/R$.",
    "Trazer a carga $q$ do infinito (potencial zero) até o centro exige trabalho externo de módulo $|W| = qV = 6kQq/R$: II é verdadeira.",
    "Como o campo no centro é nulo, a força sobre $q$ ali também é nula, $\\vec{F} = q\\vec{E} = 0$: III é verdadeira. Corretas II e III: **alternativa D**",
  ],
  // UFRGS 2017
  "800050720": [
    "O fluido é incompressível, então o volume que passa por segundo é o mesmo nas duas seções: $A_1 V_1 = A_2 V_2$.",
    "Como o trecho estrangulado tem área quatro vezes menor, $A_2 = A_1/4$, a velocidade ali precisa ser quatro vezes maior para dar conta da mesma vazão.",
    "Logo, $\\dfrac{V_2}{V_1} = \\dfrac{A_1}{A_2} = 4$: **alternativa A**",
  ],
  // UFRGS 2017
  "800055170": [
    "Por simetria, cada carga tem uma oposta do outro lado do centro, à mesma distância $R$; os campos dessas duplas se cancelam, e o campo resultante no centro é nulo. I é falsa.",
    "O potencial, ao contrário do campo, é escalar e soma: cada carga contribui com $kQ/R$ no centro, totalizando $V = 6kQ/R$.",
    "Trazer a carga $q$ do infinito (potencial zero) até o centro exige trabalho externo $W = qV = 6kQq/R$: II é verdadeira.",
    "Como o campo no centro é nulo, a força sobre $q$ ali também é nula, $\\vec{F} = q\\vec{E} = 0$: III é verdadeira. Corretas II e III: **alternativa D**",
  ],
  // UFRGS 2016
  "800004939": [
    "O gráfico $i \\times V$ é curvo, e não uma reta pela origem; a resistência muda com a tensão, então o filamento não é ôhmico e I é falsa.",
    "Em $V = 6\\ \\text{V}$, leio no gráfico $i = 1{,}0\\ \\text{A}$; a resistência nesse ponto é $R = \\dfrac{V}{i} = \\dfrac{6}{1{,}0} = 6\\ \\Omega$: II é verdadeira.",
    "Em $V = 8\\ \\text{V}$, a corrente é $i \\approx 1{,}2\\ \\text{A}$, e a potência dissipada é $P = Vi \\approx 8 \\cdot 1{,}2 = 9{,}6\\ \\text{W}$, bem diferente de $0{,}15\\ \\text{W}$: III é falsa.",
    "Apenas II está correta: **alternativa B**",
  ],
  // UFRGS 2016
  "800015660": [
    "O objeto está a $60\\ \\text{cm}$ do vértice, além do centro de curvatura ($2f = 40\\ \\text{cm}$); a imagem de um espelho côncavo nessa situação é real e invertida, entre o foco e o centro.",
    "Pela equação de Gauss: $\\dfrac{1}{f} = \\dfrac{1}{p} + \\dfrac{1}{p'}$, ou seja, $\\dfrac{1}{20} = \\dfrac{1}{60} + \\dfrac{1}{p'}$.",
    "Resolvendo, $\\dfrac{1}{p'} = \\dfrac{1}{20} - \\dfrac{1}{60} = \\dfrac{2}{60}$, donde $p' = 30\\ \\text{cm}$.",
    "Imagem real, invertida, a $30\\ \\text{cm}$ do vértice: **alternativa B**",
  ],
  // UFRGS 2016
  "800015891": [
    "O impulso sobre a partícula é a variação da sua quantidade de movimento; o detalhe é que ela volta, então a velocidade final tem sinal contrário ao da inicial.",
    "Tomando o sentido inicial como positivo: $I = m v_f - m v_i = m\\left(-\\dfrac{v_i}{2}\\right) - m v_i = -\\dfrac{3}{2} m v_i$.",
    "O sinal só indica o sentido contrário ao movimento inicial; em módulo, $|I| = 1{,}5\\, m v_i$: **alternativa E**",
  ],
  // UFRGS 2016
  "800015920": [
    "Na figura, a corda forma três fusos (três meios comprimentos de onda) entre as extremidades fixas: $L = \\dfrac{3\\lambda}{2}$.",
    "Com $L = 50\\ \\text{cm} = 0{,}50\\ \\text{m}$, o comprimento de onda é $\\lambda = \\dfrac{2L}{3} = \\dfrac{1{,}0}{3}\\ \\text{m}$.",
    "A frequência sai de $v = \\lambda f$: $f = \\dfrac{v}{\\lambda} = \\dfrac{40}{1/3} = 120\\ \\text{Hz}$: **alternativa E**",
  ],
  // UFRGS 2015
  "800004500": [
    "O trabalho da gravidade depende só da queda de altura, não do caminho: $W = mgh$.",
    "Convertendo a massa, $m = 100\\ \\text{g} = 0{,}1\\ \\text{kg}$, e usando $g = 10\\ \\text{m/s}^2$ e $h = 0{,}2\\ \\text{m}$.",
    "Então $W = 0{,}1 \\cdot 10 \\cdot 0{,}2 = 0{,}20\\ \\text{J}$: **alternativa B**",
  ],
  // UFRGS 2015
  "800004510": [
    "A energia guardada na mola comprimida é toda gasta pelo atrito até o bloco parar; o bloco parte de $-x$ e para em $4x$, deslizando $5x$ no total.",
    "Energia da mola: $\\dfrac{1}{2} k x^2$. Trabalho do atrito cinético em módulo: $\\mu_C m g \\cdot 5x$.",
    "Igualando: $\\dfrac{1}{2} k x^2 = 5 \\mu_C m g x$, e cancelando um $x$ dos dois lados, $x = \\dfrac{10 \\mu_C m g}{k}$: **alternativa E**",
  ],
  // UFRGS 2015
  "800005758": [
    "A partícula parte do repouso, então quem a põe em movimento é só o campo elétrico, acelerando-a ao longo da direção do próprio campo.",
    "Como os campos são antiparalelos, a velocidade fica sempre paralela ou antiparalela ao campo magnético; assim, a força magnética $q\\vec{v} \\times \\vec{B}$ é sempre nula e nunca curva a trajetória.",
    "Sem força transversal, o movimento segue em linha reta na direção dos campos: **alternativa E**",
  ],
  // UFRGS 2015
  "800015867": [
    "O impulso é a área sob o gráfico $F \\times t$: um retângulo de $0$ a $1\\ \\text{s}$ mais um triângulo de $1$ a $2\\ \\text{s}$.",
    "Área $= 4 \\cdot 1 + \\dfrac{4 \\cdot 1}{2} = 4 + 2 = 6\\ \\text{N}\\cdot\\text{s}$, no mesmo sentido do movimento.",
    "Com $m = 1\\ \\text{kg}$, a variação de velocidade é $\\Delta v = \\dfrac{I}{m} = 6\\ \\text{m/s}$, e a velocidade final fica $v = 3 + 6 = 9\\ \\text{m/s}$: **alternativa E**",
  ],
  // UFRGS 2015
  "800036521": [
    "Separe o movimento em duas componentes: na horizontal não há força (sem resistência do ar), então $v_x$ fica constante durante todo o voo.",
    "Na vertical, a gravidade freia a subida e acelera a descida: $v_y$ diminui linearmente com o tempo, zera no ponto mais alto e fica negativa na queda.",
    "Na figura da prova, o gráfico de $v_x$ constante é o II e o da reta decrescente de $v_y$ é o V, ou seja, II e V: **alternativa B**",
  ],
  // UFRGS 2014
  "800004504": [
    "O trabalho mínimo precisa pagar duas contas: elevar a caixa de $1{,}5\\ \\text{m}$ contra a gravidade e vencer o atrito ao longo dos $5\\ \\text{m}$ de rampa.",
    "Contra a gravidade: $W_g = mgh = 120 \\cdot 9{,}8 \\cdot 1{,}5 = 1764\\ \\text{J}$. Contra o atrito: $W_{at} = 564 \\cdot 5 = 2820\\ \\text{J}$.",
    "Somando as duas parcelas: $W = 1764 + 2820 = 4584\\ \\text{J}$: **alternativa E**",
  ],
  // UFRGS 2014
  "800004546": [
    "Potência é energia por tempo: aqui, o trabalho de elevar o carvão dividido por um minuto. Uso $g = 9{,}8\\ \\text{m/s}^2$.",
    "A massa elevada é $3{,}30 \\times 10^{4} \\cdot 0{,}454 \\approx 1{,}50 \\times 10^{4}\\ \\text{kg}$, erguida de $0{,}305\\ \\text{m}$ em $60\\ \\text{s}$.",
    "Então $P = \\dfrac{mgh}{\\Delta t} = \\dfrac{1{,}50 \\times 10^{4} \\cdot 9{,}8 \\cdot 0{,}305}{60} \\approx 746\\ \\text{W}$, ou seja, $1\\ \\text{hp} \\approx 746\\ \\text{W}$: **alternativa E**",
  ],
  // UFRGS 2014
  "800005096": [
    "Antes da colisão, a força de $2\\ \\text{N}$ por $6\\ \\text{s}$ dá impulso de $12\\ \\text{N}\\cdot\\text{s}$; com $m = 2\\ \\text{kg}$, a velocidade sobe de $4$ para $4 + \\dfrac{12}{2} = 10\\ \\text{m/s}$.",
    "Na colisão, a velocidade vai de $+10\\ \\text{m/s}$ para $-3\\ \\text{m/s}$; o impulso do obstáculo, em módulo, é $|I| = m|\\Delta v| = 2 \\cdot 13 = 26\\ \\text{N}\\cdot\\text{s}$.",
    "A variação da energia cinética na colisão é $\\Delta E_c = \\dfrac{1}{2} \\cdot 2 \\cdot (3^2 - 10^2) = 9 - 100 = -91\\ \\text{J}$.",
    "Portanto, $26\\ \\text{N}\\cdot\\text{s}$ e $-91\\ \\text{J}$: **alternativa A**",
  ],
  // UFRGS 2014
  "800005651": [
    "Da figura, $v^2 = 0{,}998\\,c^2$; o fator relativístico é $\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}} = \\dfrac{1}{\\sqrt{0{,}002}} \\approx 22{,}4$.",
    "No referencial da Terra, o tempo de vida do múon é dilatado: $t = \\gamma t_0 \\approx 22{,}4 \\cdot 2 \\times 10^{-6} \\approx 4{,}5 \\times 10^{-5}\\ \\text{s}$.",
    "Viajando praticamente a $c \\approx 3{,}0 \\times 10^{8}\\ \\text{m/s}$, ele percorre $d \\approx c\\,t \\approx 3{,}0 \\times 10^{8} \\cdot 4{,}5 \\times 10^{-5} \\approx 13{,}5 \\times 10^{3}\\ \\text{m}$: **alternativa C**",
  ],
  // UFRGS 2014
  "800005770": [
    "Ao subir, a esquadria se aproxima do fio e o campo magnético do fio através dela fica mais intenso: o fluxo magnético aumenta e surge corrente induzida na esquadria.",
    "Pela lei de Lenz, a corrente induzida se opõe a esse aumento; no lado superior da esquadria, ela circula em sentido contrário ao da corrente do fio.",
    "Correntes contrárias se repelem: o fio empurra a esquadria para baixo, e o trabalhador a sente mais pesada.",
    "É a repulsão entre a corrente do fio e a corrente induzida, pela lei de Faraday-Lenz: **alternativa D**",
  ],
  // UFRGS 2014
  "800015569": [
    "Na figura, A e B estão sobre a equipotencial de $1\\ \\text{V}$ e D sobre a de $0\\ \\text{V}$; o trabalho da força elétrica de D até A é $W = q(V_D - V_A) = 1 \\cdot (0 - 1) = -1\\ \\text{J}$: I é verdadeira.",
    "O campo é mais intenso onde as equipotenciais estão mais juntas; perto de C as linhas estão bem mais próximas entre si do que perto de B, logo $|E_C| > |E_B|$: II é verdadeira.",
    "Em D as equipotenciais vizinhas têm potenciais diferentes, então o campo ali não é nulo: III é falsa.",
    "Estão corretas I e II: **alternativa C**",
  ],
  // UFRGS 2014
  "800015826": [
    "As partículas de luz são os fótons (V), e a energia de cada fóton é dada pela frequência da onda, $E = h\\nu$ (V).",
    "O efeito fotoelétrico é justamente a evidência do comportamento corpuscular da luz, e não do ondulatório (F).",
    "Interferência e difração, ao contrário, evidenciam o caráter ondulatório, e não o corpuscular (F).",
    "A sequência é V – V – F – F: **alternativa E**",
  ],
  // UFRGS 2014
  "800036605": [
    "Na câmara escura, os raios que saem do topo do objeto e passam pelo orifício chegam à parte de baixo do papel, e os da base chegam à parte de cima: a imagem sai invertida.",
    "Isso acontece porque cada raio segue em trajetória retilínea em meio homogêneo, sem se curvar ao passar pelo orifício.",
    "O fenômeno ilustrado é a propagação retilínea da luz: **alternativa D**",
  ],
  // UFRGS 2013
  "800004431": [
    "A correia não desliza: o ponto da borda da coroa A e o ponto da borda da catraca B têm a mesma velocidade linear, $v_A=v_B$.",
    "Como $v=\\omega r$, fica $\\omega_A r_A=\\omega_B r_B$. Pela figura, a coroa é maior que a catraca, $r_A>r_B$; para o produto ser igual, a coroa gira mais devagar: $\\omega_A<\\omega_B$.",
    "A catraca B é solidária à roda traseira R, ou seja, as duas dão juntas o mesmo número de voltas por segundo: $\\omega_B=\\omega_R$.",
    "Juntando: $\\omega_A<\\omega_B=\\omega_R$: **alternativa A**",
  ],
  // UFRGS 2013
  "800004501": [
    "Só a componente da força na direção do deslocamento realiza trabalho. Em X e em Y, a força faz o mesmo ângulo $\\alpha$ com a horizontal, logo a componente útil é a mesma: $F\\cos\\alpha$.",
    "Assim, para o mesmo deslocamento $d$: $W_X=W_Y=F\\cos\\alpha\\cdot d$. O fato de uma empurrar para baixo e a outra puxar para cima não muda a componente horizontal.",
    "Em Z a força é toda horizontal, sem desperdício em componente vertical: $W_Z=Fd$, maior que $F\\cos\\alpha\\cdot d$, pois $\\cos\\alpha<1$.",
    "Portanto $W_X=W_Y<W_Z$: **alternativa B**",
  ],
  // UFRGS 2013
  "800005386": [
    "Baixando devagar, a tensão total dos três cabos equilibra o peso: $3T=mg$, ou seja, $T=mg/3$. Comparar as tensões é comparar os pesos, isto é, os valores de $g$.",
    "A gravidade na superfície é $g=GM/R^2$: cresce com a massa e cai com o quadrado do raio.",
    "Em Marte, a massa é $10$ vezes menor, mas o raio é $2$ vezes menor, o que por si só aumentaria $g$ por $2^2=4$. No balanço: $\\dfrac{g_M}{g_T}=\\dfrac{1/10}{(1/2)^2}=\\dfrac{0{,}1}{0{,}25}=0{,}4$.",
    "Como $T\\propto g$, $\\dfrac{T_M}{T_T}\\approx0{,}4$: **alternativa C**",
  ],
  // UFRGS 2013
  "800015869": [
    "Os blocos apenas trocam as velocidades: antes, os módulos são $V_{1i}$ e $V_{2i}$; depois, $V_{2i}$ e $V_{1i}$. Com massas iguais, a energia cinética total, proporcional a $V_1^2+V_2^2$, é a mesma antes e depois.",
    "Energia cinética conservada é a marca da colisão perfeitamente elástica.",
    "Durante o contato, a força que um bloco faz no outro tem reação igual e oposta, pelo mesmo intervalo de tempo; logo, os impulsos têm o mesmo módulo.",
    "A colisão foi perfeitamente elástica e o impulso sobre o bloco 2 foi o mesmo que sobre o bloco 1: **alternativa D**",
  ],
  // UFRGS 2013
  "800020385": [
    "Na dilatação volumétrica, $\\dfrac{\\Delta V}{V}=\\gamma\\,\\Delta T$, com $\\gamma=3\\alpha$ para um sólido isotrópico.",
    "Os dois sofrem a mesma variação de temperatura, então a razão entre os aumentos percentuais de volume é a razão entre os coeficientes: $\\dfrac{\\gamma_X}{\\gamma_Y}=\\dfrac{1\\%}{5\\%}=\\dfrac{1}{5}$.",
    "Como $\\gamma=3\\alpha$ para os dois materiais, o fator $3$ cancela: $\\dfrac{\\alpha_X}{\\alpha_Y}=\\dfrac{1}{5}$: **alternativa D**",
  ],
  // UFRGS 2013
  "800037350": [
    "Linha de campo nasce em carga positiva e morre em carga negativa. Quando as cargas têm o mesmo sinal, as linhas não ligam uma carga à outra: elas se repelem, como nas figuras 1 e 4.",
    "Nas figuras 2 e 3, ao contrário, as linhas saem de uma carga e chegam à outra, sinal de cargas opostas.",
    "O número de linhas é proporcional ao módulo da carga. Nas figuras 1 e 2, uma carga concentra muito mais linhas que a outra, logo as magnitudes são distintas; em 3 e 4, os números de linhas são iguais.",
    "Mesmo sinal em 1 e 4; magnitudes distintas em 1 e 2: **alternativa A**",
  ],
  // UFRGS 2012
  "800004098": [
    "Numa pista circular, a direção da velocidade muda o tempo todo, mesmo que o módulo variasse pouco. Mudar a direção exige aceleração apontando para o centro da curva.",
    "Essa é a componente centrípeta, $a_c=v^2/R\\neq0$, pois o carro está em movimento sobre a curva.",
    "Como $v_1>v_2$, o carro está freando: a componente tangencial é oposta à velocidade, e não no mesmo sentido. Logo o movimento não é circular uniforme, e velocidade e aceleração não são perpendiculares, pois há componente tangencial.",
    "A afirmação correta é a da componente centrípeta diferente de zero: **alternativa A**",
  ],
  // UFRGS 2012
  "800004330": [
    "A energia potencial de um par é $U=kq_1q_2/r$. No sistema inicial, $U=\\dfrac{k(2Q)(-2Q)}{R}=-\\dfrac{4kQ^2}{R}$.",
    "Pela figura, a carga $+Q$ entra no meio, a $R/2$ de cada carga inicial. O par $+2Q$ e $+Q$ contribui com $\\dfrac{k(2Q)(Q)}{R/2}=+\\dfrac{4kQ^2}{R}$.",
    "O par $-2Q$ e $+Q$ contribui com $\\dfrac{k(-2Q)(Q)}{R/2}=-\\dfrac{4kQ^2}{R}$. As duas contribuições novas se cancelam exatamente.",
    "Sobra só a energia original do par $+2Q$ e $-2Q$, ou seja, $U$: **alternativa D**",
  ],
  // UFRGS 2012
  "800005098": [
    "Na colisão, sem forças externas horizontais, a quantidade de movimento se conserva. Chamando de $m$ a massa de cada bloco: $mv=(m+m)v_f$, logo $v_f=v/2$. A afirmação III está correta.",
    "A energia cinética inicial é $\\dfrac{1}{2}mv^2$. Depois, os dois juntos têm $\\dfrac{1}{2}(2m)(v/2)^2=\\dfrac{1}{4}mv^2$, metade da inicial. Logo, antes ela era o dobro da de depois: a afirmação I está correta.",
    "Se a energia cinética caiu pela metade, a colisão não é elástica; é perfeitamente inelástica, pois os blocos seguem grudados. A afirmação II está errada.",
    "Estão corretas apenas I e III: **alternativa D**",
  ],
  // UFRGS 2012
  "800005309": [
    "O período do pêndulo simples é $T=2\\pi\\sqrt{L/g}$: ele cresce com a raiz quadrada do comprimento.",
    "Reduzir $L$ a $1/4$ reduz $T$ à metade, pois $\\sqrt{1/4}=1/2$. O novo período é $T=8/2=4\\ \\text{s}$.",
    "A frequência é o inverso do período: $f=\\dfrac{1}{T}=\\dfrac{1}{4}\\ \\text{Hz}$: **alternativa C**",
  ],
  // UFRGS 2011
  "800004379": [
    "Em equilíbrio eletrostático, toda a carga de um condutor fica na superfície externa e o campo no interior do material é nulo; para a casca oca, o campo também é nulo em todo o espaço interior. A afirmação III está correta.",
    "Se houvesse componente do campo tangente à superfície, ela moveria as cargas livres, contra o equilíbrio. Logo, na superfície externa o campo é perpendicular a ela: a afirmação II está correta.",
    "Pelo mesmo motivo, não há diferença de potencial entre pontos da superfície: ela é uma equipotencial. A afirmação I está correta.",
    "As três afirmações estão corretas: **alternativa E**",
  ],
  // UFRGS 2011
  "800005654": [
    "A expressão da figura é a contração do comprimento: $L=L_0\\sqrt{1-v^2/c^2}$. Quem se move rápido mede a distância menor.",
    "Com $v=0{,}6c$: $\\sqrt{1-(0{,}6)^2}=\\sqrt{1-0{,}36}=\\sqrt{0{,}64}=0{,}8$.",
    "Logo $L=0{,}8\\times1{,}5\\times10^{11}\\ \\text{m}=1{,}2\\times10^{11}\\ \\text{m}$: **alternativa D**",
  ],
  // UFRGS 2011
  "800005810": [
    "Ao aproximar a espira B da espira A, o fluxo magnético através de B aumenta. Pela lei de Faraday, a f.e.m. induzida é proporcional à rapidez dessa variação, que depende da velocidade de aproximação $v$. A afirmação I está correta.",
    "A corrente induzida em B, como qualquer corrente, gera seu próprio campo magnético ao redor da espira. A afirmação II está correta.",
    "Mas a corrente é $i=\\mathcal{E}/R$: para a mesma f.e.m., uma resistência maior dá corrente menor. Logo, ela depende da resistência do circuito B, e a afirmação III está errada.",
    "Estão corretas apenas I e II: **alternativa D**",
  ],
  // UFRGS 2011
  "800037324": [
    "B e C estão em contato e A encosta em B: as três esferas idênticas formam um único condutor, e a carga total $Q$ se reparte igualmente entre elas.",
    "Ao separar, cada esfera fica com $Q/3$. Como A e B têm cargas de mesmo sinal, a força entre elas é repulsiva.",
    "O módulo é $F=k_0\\dfrac{(Q/3)(Q/3)}{d^2}=\\dfrac{k_0Q^2}{9d^2}$.",
    "Força repulsiva, de intensidade $k_0Q^2/(9d^2)$: **alternativa A**",
  ],
  // UFRGS 2010
  "800003967": [
    "O atrito estático não tem valor fixo: ele se ajusta para impedir o deslizamento, até um máximo $f_{e,\\text{máx}}=\\mu_e N$.",
    "A normal vale o peso: $N=mg=1{,}0\\times10{,}0=10\\ \\text{N}$. Logo, $f_{e,\\text{máx}}=0{,}30\\times10=3{,}0\\ \\text{N}$.",
    "A força aplicada, $2{,}0\\ \\text{N}$, é menor que esse máximo, então o cubo não sai do lugar e o atrito apenas equilibra a força: $f_e=2{,}0\\ \\text{N}$: **alternativa B**",
  ],
  // UFRGS 2010
  "800003968": [
    "O atrito estático máximo é $\\mu_e mg=0{,}30\\times1{,}0\\times10{,}0=3{,}0\\ \\text{N}$. A força de $6{,}0\\ \\text{N}$ vence esse limite, e o cubo desliza.",
    "Deslizando, quem atua é o atrito cinético: $f_c=\\mu_c mg=0{,}25\\times1{,}0\\times10{,}0=2{,}5\\ \\text{N}$, contrário ao movimento.",
    "A força resultante é $6{,}0-2{,}5=3{,}5\\ \\text{N}$. Pela segunda lei, $a=\\dfrac{3{,}5}{1{,}0}=3{,}5\\ \\text{m/s}^2$: **alternativa C**",
  ],
  // UFRGS 2010
  "800004430": [
    "Um ponto do equador dá uma volta completa, de comprimento $2\\pi R_T$, em um dia, ou seja, em $24\\ \\text{h}$.",
    "A circunferência vale $2\\times3{,}14\\times6000\\ \\text{km}\\approx37700\\ \\text{km}$.",
    "Dividindo pelo tempo: $v=\\dfrac{37700}{24}\\approx1570\\ \\text{km/h}$, aproximadamente $1600\\ \\text{km/h}$: **alternativa D**",
  ],
  // UFRGS 2010
  "800004503": [
    "Sem dissipação, a energia mecânica se conserva: a energia elástica guardada na mola comprimida vira energia potencial gravitacional no ponto mais alto da rampa.",
    "Isso se escreve $\\dfrac{1}{2}kx^2=Mgh$.",
    "Isolando a compressão: $x^2=\\dfrac{2Mgh}{k}$, ou seja, $x=\\left(\\dfrac{2Mgh}{k}\\right)^{1/2}$: **alternativa A**",
  ],
  // UFRGS 2010
  "800004825": [
    "Os cubos têm o mesmo volume $V$, então suas massas são $m_1=\\rho_1V$ e $m_2=\\rho_2V$. Sem atrito, a quantidade de movimento se conserva na colisão.",
    "Antes: $\\rho_1Vv_0$. Depois, juntos a $3v_0/4$: $(\\rho_1+\\rho_2)V\\cdot\\dfrac{3v_0}{4}$. Igualando e cancelando $Vv_0$: $\\rho_1=\\dfrac{3}{4}(\\rho_1+\\rho_2)$.",
    "Multiplicando por $4$: $4\\rho_1=3\\rho_1+3\\rho_2$, logo $3\\rho_2=\\rho_1$ e $\\rho_2=\\rho_1/3$: **alternativa E**",
  ],
  // UFRGS 2010
  "800037097": [
    "O objeto está a $50\\ \\text{cm}$ da lente, exatamente o dobro da distância focal de $25\\ \\text{cm}$: ele está sobre o ponto antiprincipal.",
    "Pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}$, ou seja, $\\dfrac{1}{25}=\\dfrac{1}{50}+\\dfrac{1}{p'}$, o que dá $p'=50\\ \\text{cm}$, do outro lado da lente.",
    "O aumento é $A=-\\dfrac{p'}{p}=-1$: imagem real, invertida e do mesmo tamanho do objeto, com $10\\ \\text{cm}$.",
    "Imagem real e de mesmo tamanho que o objeto: **alternativa A**",
  ],
  // UFRGS 2010
  "800037449": [
    "Pela figura, as equipotenciais vizinhas diferem de $100\\ \\text{V}$ e estão separadas por $0{,}1\\ \\text{m}$. Num campo uniforme, $E=\\dfrac{\\Delta V}{\\Delta x}=\\dfrac{100}{0{,}1}=1000\\ \\text{V/m}$.",
    "O potencial diminui da esquerda para a direita ($600\\ \\text{V}$ até $100\\ \\text{V}$), e o campo aponta no sentido da diminuição do potencial: para a direita.",
    "O próton sai da equipotencial de $500\\ \\text{V}$ em A e chega à de $200\\ \\text{V}$ em B: $\\Delta V=200-500=-300\\ \\text{V}$. O trabalho mínimo do agente externo é $W=q\\Delta V=(+e)(-300\\ \\text{V})=-300\\ \\text{eV}$; o sinal negativo indica que o campo faz o trabalho.",
    "Campo de $1000\\ \\text{V/m}$ para a direita e trabalho de $-300\\ \\text{eV}$: **alternativa A**",
  ],
  // UFRGS 2008
  "800003571": [
    "Ideia primeiro: quem acende o fósforo é o calor que consegue atravessar o cubo e chegar ao topo; não basta olhar só a massa. A rapidez dessa propagação é medida pela difusividade térmica, que combina condutividade, densidade e calor específico.",
    "Como os cubos têm o mesmo tamanho e o mesmo calor específico, compare $\\dfrac{k}{\\rho c}$: para o ouro, $\\dfrac{317}{19600\\cdot130}\\approx1{,}2\\times10^{-4}\\ \\mathrm{m^2/s}$; para o chumbo, $\\dfrac{35}{11400\\cdot130}\\approx2{,}4\\times10^{-5}\\ \\mathrm{m^2/s}$. A temperatura sobe no topo do ouro cerca de cinco vezes mais depressa, logo o fósforo acende primeiro no cubo A.",
    "No equilíbrio, os dois sofreram a mesma variação de temperatura e partiram da mesma aresta. A dilatação é $\\Delta L=L_0\\alpha\\Delta T$, e o coeficiente do chumbo, $29\\times10^{-6}\\ \\mathrm{K^{-1}}$, é maior que o do ouro, $15\\times10^{-6}\\ \\mathrm{K^{-1}}$; portanto o cubo B dilata mais e a aresta de A fica menor que a de B: **alternativa A**",
  ],
  // UFRGS 2008
  "800003606": [
    "Ideia primeiro: sem atrito e desprezando oscilações, toda a energia guardada na mola comprimida vira energia cinética da própria mola ao ser liberada.",
    "Convertendo as unidades, $m=1{,}0\\ \\mathrm{g}=1{,}0\\times10^{-3}\\ \\mathrm{kg}$ e $x=1{,}0\\ \\mathrm{mm}=1{,}0\\times10^{-3}\\ \\mathrm{m}$. A energia elástica é $E_{el}=\\dfrac{1}{2}kx^2=\\dfrac{1}{2}\\cdot4000\\cdot(10^{-3})^2=2{,}0\\times10^{-3}\\ \\mathrm{J}$.",
    "Igualando à energia cinética máxima, $\\dfrac{1}{2}mv^2=2{,}0\\times10^{-3}$, ou seja, $v^2=\\dfrac{2\\cdot2{,}0\\times10^{-3}}{1{,}0\\times10^{-3}}=4$, donde $v=2\\ \\mathrm{m/s}$: **alternativa A**",
  ],
  // UFRGS 2008
  "800004331": [
    "Ideia primeiro: de muito longe, a Terra carregada se comporta, para o potencial, como uma carga pontual; o potencial cai com o inverso da distância e mantém o sinal da carga.",
    "A carga é $Q=-10^6\\ \\mathrm{C}$ e a distância Terra–Lua é $d\\approx3{,}8\\times10^8\\ \\mathrm{m}$, muito maior que os raios dos dois astros, de modo que usamos essa distância diretamente.",
    "Então $V=\\dfrac{k_0Q}{d}=\\dfrac{9\\times10^9\\cdot(-10^6)}{3{,}8\\times10^8}\\approx-2{,}4\\times10^7\\ \\mathrm{V}$: **alternativa A**",
  ],
  // UFRGS 2008
  "800005310": [
    "Ideia primeiro: no pêndulo simples, quem manda no período é o comprimento até o artista; massa não entra na conta.",
    "Com $L=5{,}0\\ \\mathrm{m}$ e $g=10\\ \\mathrm{m/s^2}$, $T=2\\pi\\sqrt{\\dfrac{L}{g}}=2\\pi\\sqrt{\\dfrac{5{,}0}{10}}=2\\pi\\sqrt{0{,}5}=\\pi\\sqrt{2}\\ \\mathrm{s}$, aproximadamente $4{,}4\\ \\mathrm{s}$.",
    "Para o período aumentar, é preciso aumentar $L$, isto é, o artista deve descer mais na corda: **alternativa B**",
  ],
  // UFRGS 2007
  "800004332": [
    "Ideia primeiro: potencial é escalar e se soma com sinal. Para zerar, a contribuição positiva de $+2q$ tem de cancelar exatamente a negativa de $-q$.",
    "Escrevendo $V=k\\left(\\dfrac{2q}{r_+}-\\dfrac{q}{r_-}\\right)=0$, obtemos $\\dfrac{2}{r_+}=\\dfrac{1}{r_-}$, ou seja, o ponto precisa estar ao dobro da distância da carga $+2q$ em relação à distância da carga $-q$.",
    "Na malha da figura, K está a 2 unidades de $+2q$ e a 1 unidade de $-q$; L está a 6 unidades de $+2q$ e a 3 unidades de $-q$. Nos dois casos vale a razão 2 para 1, enquanto I e J não a satisfazem. Logo, o potencial é zero em K e L: **alternativa E**",
  ],
  // UFRGS 2007
  "800004828": [
    "Ideia primeiro: quantidade de movimento é vetorial. Os blocos saem em sentidos opostos, então os módulos não se somam: eles se subtraem.",
    "Tomando como positivo o sentido de $M_1$, $Q_1=M_1v_1=1\\cdot4=4\\ \\mathrm{kg\\cdot m/s}$ e $Q_2=-M_2v_2=-2\\cdot2=-4\\ \\mathrm{kg\\cdot m/s}$.",
    "A quantidade de movimento total é $Q=Q_1+Q_2=4-4=0$, como devia ser, pois o sistema partiu do repouso e não há impulso externo horizontal: **alternativa A**",
  ],
  // UFRGS 2006
  "800004995": [
    "Ideia primeiro: em série, a mesma corrente atravessa pilhas, resistor e motor, e as tensões se somam ao longo da malha.",
    "As três pilhas somam $3\\cdot1{,}5=4{,}5\\ \\mathrm{V}$. Como o motor fica com $4{,}0\\ \\mathrm{V}$, sobram $4{,}5-4{,}0=0{,}5\\ \\mathrm{V}$ para o resistor de $1\\ \\Omega$, logo a corrente é $i=\\dfrac{0{,}5}{1}=0{,}5\\ \\mathrm{A}$.",
    "A potência elétrica consumida pelo motor é $P=Vi=4{,}0\\cdot0{,}5=2{,}0\\ \\mathrm{W}$: **alternativa D**",
  ],
  // UFRGS 2006
  "800005538": [
    "Ideia primeiro: o que decide qual diodo acende é o sentido da corrente induzida, e esse sentido inverte sempre que a variação do fluxo magnético inverte o sinal. Tomamos como referência a situação descrita: introduzir o ímã com orientação S–N acende o diodo 1.",
    "Na afirmação I, retirar o ímã inverte a variação de fluxo em relação à introdução, então a corrente induzida inverte e acende o diodo 2: I está correta.",
    "Na afirmação II, introduzir com orientação invertida N–S também inverte a variação de fluxo, logo acenderia o diodo 2, e não o 1: II está errada. Na III há duas inversões ao mesmo tempo — retirar e inverter a orientação — que se cancelam, voltando ao caso de referência, com o diodo 1 aceso: III também está errada. Só I está correta: **alternativa A**",
  ],
  // UFRGS 2006
  "800005849": [
    "Ideia primeiro: a agulha se orienta pelo campo magnético do fio no ponto onde ela está. Para inverter a agulha, é preciso inverter esse campo.",
    "Inverter o sentido da corrente inverte o campo em todos os pontos ao redor do fio: o procedimento I funciona. Passar o fio para baixo da bússola também inverte o campo no ponto da bússola, pois ela passa a estar do outro lado do fio: o procedimento II também funciona.",
    "No procedimento III as duas inversões ocorrem juntas e se cancelam, mantendo a orientação original da agulha. Funcionam apenas I e II: **alternativa D**",
  ],
  // UFRGS 2005
  "800003757": [
    "Ideia primeiro: o nível que vemos é uma disputa entre o volume do bulbo de vidro e o volume do mercúrio. Se o bulbo cresce primeiro, o mercúrio tem mais espaço e a coluna desce.",
    "Ao mergulhar o termômetro na água quente, o vidro, em contato direto com a água, se aquece e se dilata antes de o mercúrio interno acompanhar a temperatura; por isso o nível cai um pouco no início.",
    "Em seguida o mercúrio se aquece e se dilata bem mais que o vidro — seu coeficiente de dilatação volumétrica é maior —, fazendo a coluna subir muito acima do nível inicial: **alternativa A**",
  ],
  // UFRGS 2005
  "800004334": [
    "Ideia primeiro: numa esfera condutora isolada, a carga depositada se espalha pela superfície e, para pontos externos, tudo se passa como se a carga estivesse concentrada no centro.",
    "O ponto S está a $2R$ da superfície, portanto a distância dele ao centro é $R+2R=3R$. É essa distância que entra na fórmula do potencial, e não apenas $2R$.",
    "Como a carga total é $-Q$, $V_S=\\dfrac{k(-Q)}{3R}=-\\dfrac{kQ}{3R}$: **alternativa B**",
  ],
  // UFRGS 2004
  "800037101": [
    "Ideia primeiro: o centro de gravidade fica mais perto da esfera mais pesada, dividindo a distância na razão inversa das massas.",
    "Medindo a partir do centro de X, a posição do centro de massa é a média ponderada: $x=\\dfrac{5\\cdot0+3\\cdot0{,}8}{5+3}=\\dfrac{2{,}4}{8}$.",
    "Logo, $x=0{,}3\\ \\mathrm{m}$ a partir do centro da esfera X, ou seja, mais perto dela, como esperado por ser a mais pesada: **alternativa B**",
  ],
  // UFRGS 2002
  "800003753": [
    "Ideia primeiro: a água tem a famosa dilatação anômala entre $2\\ ^\\circ\\mathrm{C}$ e $6\\ ^\\circ\\mathrm{C}$: ao aquecer de $2\\ ^\\circ\\mathrm{C}$ até $4\\ ^\\circ\\mathrm{C}$ ela se contrai, e só depois de $4\\ ^\\circ\\mathrm{C}$ passa a se expandir.",
    "Assim, o volume diminui até um mínimo em $4\\ ^\\circ\\mathrm{C}$ e depois aumenta: é a curva em forma de vale do gráfico V2.",
    "Como a massa é fixa, densidade e volume variam ao contrário: a densidade aumenta até um máximo em $4\\ ^\\circ\\mathrm{C}$ e depois diminui, que é a curva em forma de morro do gráfico D2. O par é V2–D2: **alternativa D**",
  ],
  // UFRGS 2002
  "800005774": [
    "Ideia primeiro: pela regra da mão direita, com a corrente para a direita, o campo do fio sai da página acima dele, onde está $e_1$, e entra na página abaixo dele, onde está $e_2$.",
    "Como a corrente $i$ aumenta, o fluxo através das duas espiras aumenta em módulo. Pela lei de Lenz, cada espira induz uma corrente que tenta compensar esse aumento, criando fluxo no sentido contrário ao do fio.",
    "Em $e_1$, é preciso criar fluxo entrando na página, o que corresponde a corrente em sentido horário. Em $e_2$, é preciso criar fluxo saindo da página, o que corresponde a corrente em sentido anti-horário: **alternativa E**",
  ],
  // UFRGS 2001
  "800004919": [
    "Ideia primeiro: uma lente só desvia a luz por causa do contraste de índices de refração entre ela e o meio. Quanto menor o contraste, mais fraca a lente; se o contraste inverte o sinal, ela troca de comportamento.",
    "Na afirmação I, com o meio de mesmo índice que a lente, não há refração nas superfícies e o feixe paralelo segue paralelo, sem convergir para P: I está errada. Na II, o meio com índice entre 1 e $1{,}5$ reduz o contraste, a distância focal aumenta e o foco vai para um ponto P' mais afastado: II está correta.",
    "Na III, com o meio de índice maior que o da lente, o contraste muda de sinal e a lente, antes convergente, passa a divergir o feixe: III está correta. Estão corretas apenas II e III: **alternativa D**",
  ],
  // UFRGS 2000
  "800003564": [
    "Ideia primeiro: vale lembrar o meio de que cada processo precisa. A radiação viaja como onda eletromagnética e é justamente assim que a energia do Sol chega até nós atravessando o vácuo.",
    "Portanto a afirmação I está errada. A convecção é o transporte de energia pelo movimento do próprio fluido, com porções quentes subindo e frias descendo: a afirmação II está correta.",
    "A condução transfere energia de região mais quente para região mais fria; sem diferença de temperatura, não há fluxo líquido de calor por condução: a afirmação III está correta. Estão corretas apenas II e III: **alternativa E**",
  ],
  // UFRGS 2000
  "800003775": [
    "Ideia primeiro: o gráfico mostra o coeficiente $\\gamma$, e não o volume. O sinal de $\\gamma$ diz se o volume cresce ou diminui ao aquecer, pois $\\Delta V=\\gamma V_0\\Delta T$; já o valor de $\\gamma$ diz apenas a rapidez dessa variação.",
    "Entre $T_1$ e $T_2$, $\\gamma$ diminui, mas continua positivo: o volume continua aumentando, só que com acréscimos cada vez menores a cada grau.",
    "Acima de $T_2$, $\\gamma$ fica constante e positivo: o volume segue aumentando, agora com acréscimos iguais a cada grau. Nos dois trechos o volume aumenta: **alternativa A**",
  ],
  // UFRGS 1998
  "800004921": [
    "Ideia primeiro: imagem real, formada por uma única lente a partir de objeto real, só pode vir de lente convergente. Isso já confirma a afirmação I.",
    "A imagem tem metade da altura do objeto, logo o aumento linear em módulo é $\\dfrac{1}{2}=\\dfrac{p'}{p}$, com $p=12\\ \\mathrm{cm}$. Assim, $p'=6\\ \\mathrm{cm}$, e não $12\\ \\mathrm{cm}$: a afirmação III está errada.",
    "Pela equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}=\\dfrac{1}{12}+\\dfrac{1}{6}=\\dfrac{1}{4}$, ou seja, $f=4\\ \\mathrm{cm}$, e não $6\\ \\mathrm{cm}$: a afirmação II também está errada. Só a I está correta: **alternativa A**",
  ],
  // UFRGS 1998
  "800005311": [
    "Ideia primeiro: $x=-A$ é um dos extremos da oscilação, o ponto de retorno do movimento. Ali a massa para instantaneamente antes de voltar.",
    "Por isso a velocidade em $x=-A$ é nula, e não máxima; a velocidade máxima ocorre ao passar pela posição de equilíbrio $x=0$.",
    "Já a aceleração é máxima nos extremos, pois é ali que o deslocamento em relação ao equilíbrio é maior, e ela sempre aponta de volta para o equilíbrio: de $x=-A$, aponta para a direita: **alternativa C**",
  ],
  // UFRGS 1998
  "800005776": [
    "Ideia primeiro: ao girar, o fluxo magnético através da espira varia como um cosseno do ângulo de giro, e a corrente induzida acompanha a taxa de variação desse fluxo, como um seno.",
    "Num ciclo completo, o seno muda de sinal duas vezes: uma em cada meia-volta, quando o fluxo passa por um extremo e começa a variar no sentido contrário.",
    "Portanto, a cada ciclo completo, o sentido da corrente induzida se inverte duas vezes: **alternativa B**",
  ],
  // UFRGS 1998
  "800005777": [
    "Ideia primeiro: o fluxo é máximo quando o campo atravessa a espira de frente, isto é, quando o plano da espira é perpendicular ao campo; e é nulo quando o campo desliza ao longo do plano, sem atravessá-lo.",
    "Com $\\theta=0$, o plano da espira é o plano $yz$, perpendicular ao eixo $x$, direção do campo $\\vec{B}$: o fluxo é máximo em módulo.",
    "Com $\\theta=90^\\circ$, o plano da espira contém o eixo $x$ e fica paralelo ao campo, de modo que nenhum fluxo a atravessa: o fluxo é nulo. Máximo em zero e nulo em $90^\\circ$: **alternativa B**",
  ],
  // UFRGS 1998
  "800012279": [
    "A ideia é ler o movimento como um ângulo que cresce com o tempo: são $2$ voltas por segundo, e cada volta vale $2\\pi$ rad, logo a velocidade angular é $\\omega = 2 \\cdot 2\\pi = 4\\pi\\ \\text{rad/s}$.",
    "Num círculo de raio $1$ que parte de $(1,0)$, as coordenadas são $x=\\cos\\theta$ e $y=\\operatorname{sen}\\theta$, com $\\theta=\\omega t=4\\pi t$ se o giro fosse anti-horário.",
    "Como o giro é horário, o ponto desce primeiro para $y<0$: o sinal do seno inverte, enquanto o cosseno, que é par, fica igual. Assim, $x=\\cos 4\\pi t$ e $y=-\\operatorname{sen} 4\\pi t$: **alternativa D**",
  ],
  // UFRGS 1997
  "800004839": [
    "A ideia é que a lâmina tem faces paralelas: as normais às duas faces são paralelas entre si, e o raio dentro do vidro cruza essas normais como uma transversal.",
    "Por isso o ângulo de refração na primeira face é igual ao ângulo de incidência na segunda: $r_1=i_2$ (ângulos alternos internos).",
    "Aplicando Snell nas duas faces, $n_{\\text{ar}}\\operatorname{sen} i_1=n_{\\text{vidro}}\\operatorname{sen} r_1$ e $n_{\\text{vidro}}\\operatorname{sen} i_2=n_{\\text{ar}}\\operatorname{sen} r_2$; como $r_1=i_2$, os lados do vidro são iguais e sobra $\\operatorname{sen} i_1=\\operatorname{sen} r_2$.",
    "Ângulos de incidência e emergência entre $0$ e $90^\\circ$ com o mesmo seno são iguais, ou seja, o raio sai paralelo ao que entrou, só deslocado: $i_1=r_2$: **alternativa A**",
  ],
  // UFRGS 1997
  "800005829": [
    "A ideia do transformador ideal é que a tensão acompanha o número de espiras: mais espiras, mais tensão, na mesma proporção.",
    "Então $\\dfrac{V_2}{V_1}=\\dfrac{N_2}{N_1}$. Como $\\dfrac{N_1}{N_2}=10$, o secundário tem $10$ vezes menos espiras que o primário: $\\dfrac{N_2}{N_1}=\\dfrac{1}{10}$.",
    "Logo a tensão também cai $10$ vezes: $V_2=\\dfrac{V_1}{10}$: **alternativa B**",
  ],
  // UFRGS 1996
  "800003776": [
    "A ideia é comparar quanto cada um dilata: quem dilata mais, o líquido ou a capacidade do recipiente, decide se o nível sobe ou desce.",
    "O recipiente dilata como um bloco do material das paredes: seu coeficiente volumétrico é $\\beta_{\\text{recipiente}}=3\\alpha_{\\text{vidro}}=3\\cdot 27\\times10^{-6}=81\\times10^{-6}\\ ^\\circ\\text{C}^{-1}=0{,}81\\times10^{-4}\\ ^\\circ\\text{C}^{-1}$.",
    "A glicerina tem $\\beta_{\\text{glicerina}}=5{,}0\\times10^{-4}\\ ^\\circ\\text{C}^{-1}$, bem maior que $0{,}81\\times10^{-4}\\ ^\\circ\\text{C}^{-1}$: para a mesma variação de $40\\ ^\\circ\\text{C}$, o volume da glicerina cresce muito mais que a capacidade do recipiente.",
    "Portanto o nível se eleva, apesar de a capacidade do recipiente também aumentar: **alternativa D**",
  ],
  // UFRGS 1996
  "800004146": [
    "A afirmação I é verdadeira: numa curva, o automóvel gira e cada pessoa está a uma distância diferente do centro da curva; como $v=\\omega r$, quem está do lado de fora, com $r$ maior, tem velocidade linear maior em relação à estrada.",
    "A afirmação II é verdadeira: na vertical, os dois corpos só têm a gravidade agindo, partem da mesma altura $h$ com velocidade vertical inicial nula, então o tempo de queda $t=\\sqrt{2h/g}$ é o mesmo; a velocidade horizontal não interfere na queda.",
    "A afirmação III é falsa: velocidade de módulo constante pode mudar de direção, como no movimento circular uniforme, e aí existe aceleração centrípeta.",
    "Corretas são apenas I e II: **alternativa D**",
  ],
  // UFRGS 1996
  "800004428": [
    "A ideia do rolamento sem deslizar é que o centro avança exatamente o que a borda gira: $v_{\\text{centro}}=\\omega R$.",
    "Com $R=28\\ \\text{cm}=0{,}28\\ \\text{m}$ e $v_{\\text{centro}}=4\\ \\text{m/s}$, vem $\\omega=\\dfrac{4}{0{,}28}\\approx 14{,}3\\ \\text{rad/s}$; essa velocidade angular é a mesma para todos os pontos do disco rígido.",
    "Em relação ao centro, um ponto a $21\\ \\text{cm}=0{,}21\\ \\text{m}$ gira com $v=\\omega r\\approx 14{,}3\\cdot 0{,}21\\approx 3{,}0\\ \\text{m/s}$.",
    "Portanto, $14{,}3\\ \\text{rad/s}$ e $3\\ \\text{m/s}$: **alternativa E**",
  ],
  // UFRGS 1996
  "800005554": [
    "A afirmação I é verdadeira: campo elétrico saindo da página no interior do condutor indica corrente saindo da página; pela regra da mão direita, com o polegar saindo, os dedos enrolam no sentido anti-horário, que é o sentido das linhas de indução magnética em torno do condutor.",
    "A afirmação II é falsa: com o ímã se aproximando sempre no mesmo sentido, o fluxo magnético na bobina varia sempre no mesmo sentido, e a corrente induzida mantém o sentido (pode variar de intensidade), sem alternar como numa corrente alternada.",
    "A afirmação III é verdadeira pela lei de Lenz: a corrente induzida cria um polo que se opõe ao afastamento do ímã, ou seja, atrai o ímã de volta para a bobina.",
    "Corretas são apenas I e III: **alternativa C**",
  ],
  // UFU 2022 · Q17
  "800077276": [
    "A ideia é travar duas grandezas na equação $\\dfrac{P_1V_1}{T_1}=\\dfrac{P_2V_2}{T_2}$ e ver como as outras duas se relacionam.",
    "Num processo isobárico a pressão não muda, $P_1=P_2$, e ela cancela dos dois lados, sobrando $\\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2}$.",
    "Isso diz que volume e temperatura (em kelvin) crescem na mesma proporção: a temperatura é diretamente proporcional ao volume: **alternativa C**",
  ],
  // UFU 2022 · Q18
  "800077277": [
    "A ideia é a difração: uma onda contorna obstáculos e aberturas tanto melhor quanto maior for seu comprimento de onda em comparação com o tamanho do obstáculo.",
    "O som audível tem comprimento de onda da ordem de centímetros a metros, enquanto a luz visível tem $\\lambda$ da ordem de $10^{-7}\\ \\text{m}$: o $\\lambda$ do som é milhões de vezes maior.",
    "Por isso o som difrata nas bordas da porta e chega ao corredor, mas a luz, praticamente sem difração nessas escalas, segue em linha reta e não contorna a parede: **alternativa C**",
  ],
  // UFU 2022 · Q19
  "800077278": [
    "A afirmação I é verdadeira: dentro do forno formam-se ondas estacionárias, com regiões de campo intenso e regiões de campo fraco (nós); o prato giratório faz cada ponto da lasanha passar pelas regiões intensas, evitando partes frias.",
    "A afirmação II é verdadeira: o campo elétrico oscilante força as moléculas de água, que são polares, a oscilar e girar acompanhando o campo; esse movimento desordenado vira agitação térmica, ou seja, aquecimento.",
    "A afirmação III é falsa: as micro-ondas penetram só alguns centímetros no alimento e são absorvidas no caminho, de modo que o interior aquece muito por condução a partir das camadas externas, e não de forma homogênea por atravessamento total.",
    "Corretas são apenas I e II: **alternativa D**",
  ],
  // UFU 2022 · Q20 (adaptada_UFU_2022)
  "800077279": [
    "A ideia é que, sem resistência do ar, só a gravidade age: a aceleração é constante e para baixo durante todo o voo, na subida e na descida. Adotando $g=10\\ \\text{m/s}^2$ e o sentido para cima como positivo, $a=-10\\ \\text{m/s}^2$, uma reta horizontal abaixo do eixo $t$, de $0$ a $8\\ \\text{s}$.",
    "Com aceleração constante, a velocidade varia em linha reta: $v=v_0-gt$. Ela começa positiva, diminui, zera no ponto mais alto, na metade do tempo, em $t=4\\ \\text{s}$, e fica negativa na descida.",
    "Ao voltar à mão em $t=8\\ \\text{s}$, a bola tem a mesma rapidez do lançamento, mas para baixo: a reta da velocidade termina negativa, com o mesmo módulo inicial.",
    "É o gráfico de velocidade em reta decrescente cruzando o zero em $4\\ \\text{s}$, com aceleração constante abaixo do eixo: **alternativa C**",
  ],
  // UFU 2022 · Q21
  "800077280": [
    "A afirmação I é verdadeira: o objeto $P$ está entre o ponto antiprincipal e o foco da objetiva, região em que uma lente convergente forma imagem real, invertida e maior; essa imagem $P'$ se forma dentro da distância focal da ocular e passa a ser o objeto dela.",
    "A afirmação II é falsa: a ocular funciona como lupa sobre $P'$, formando imagem virtual e maior, mas sem inverter de novo; como $P'$ já era invertida em relação a $P$, a imagem final $P''$ continua invertida em relação a $P$, como mostra a figura.",
    "A afirmação III é verdadeira: o aumento total é o produto dos aumentos, $A=A_{\\text{objetiva}}\\cdot A_{\\text{ocular}}$, pois a ocular amplia a imagem já ampliada pela objetiva.",
    "Corretas são I e III, apenas: **alternativa D**",
  ],
  // UFU 2022 · Q22
  "800077281": [
    "A ideia é igualar o calor que a água precisa receber com a parte útil da energia da lenha. Primeiro, $10.000$ litros de água são $10.000\\ \\text{kg}$, e o calor necessário é $Q=mc\\Delta T=10.000\\cdot 4200\\cdot 10=4{,}2\\times10^{8}\\ \\text{J}=420\\ \\text{MJ}$.",
    "Cada quilograma de lenha libera $14{,}3\\ \\text{MJ}$, mas a caldeira aproveita só $70\\%$: a energia útil por quilo é $0{,}70\\cdot 14{,}3\\approx 10{,}0\\ \\text{MJ/kg}$.",
    "Dividindo o que a água pede pelo que cada quilo entrega, $m=\\dfrac{420\\ \\text{MJ}}{10{,}0\\ \\text{MJ/kg}}\\approx 42\\ \\text{kg}$: **alternativa A**",
  ],
  // UFU 2022 · Q23
  "800077282": [
    "A ideia da observação de Hubble é que o afastamento das galáxias não é um movimento comum dentro de um espaço fixo: quanto mais distante a galáxia, mais rápido ela se afasta, como pontos desenhados num balão que infla.",
    "Isso fundamenta um Universo em expansão, em que é o próprio espaço que se expande; voltando no tempo, tudo estava mais junto e quente, na origem associada à criação do próprio espaço e do tempo.",
    "Não é uma explosão a partir de um ponto central onde estaria a Via Láctea, nem um Universo estático ou em rotação: **alternativa A**",
  ],
  // UFU 2022 · Q24
  "800077283": [
    "A ideia é o equilíbrio de flutuação: com o navio parado no nível $N$, o empuxo equilibra o peso total, $E=P_{\\text{total}}$, e o empuxo depende do volume submerso, que é fixado pela posição $N$ no casco.",
    "Ao retirar a carga, o peso total diminui e o navio tenderia a subir, saindo do nível $N$, com menor volume submerso e menor empuxo.",
    "Para manter o mesmo nível $N$, é preciso repor o peso retirado enchendo o reservatório com água de lastro, preservando o peso total original e, com o mesmo volume submerso, o mesmo empuxo: **alternativa D**",
  ],
  // UFU 2021 · Q16
  "800073583": [
    "A ideia é o impulso: a força média é a variação da quantidade de movimento dividida pelo tempo da colisão, $F_{\\text{média}}=\\dfrac{\\Delta p}{\\Delta t}$.",
    "Convertendo a velocidade, $36\\ \\text{km/h}=10\\ \\text{m/s}$, a pessoa perde toda a quantidade de movimento: $\\Delta p=mv=65\\cdot 10=650\\ \\text{kg}\\cdot\\text{m/s}$.",
    "Isso acontece em $0{,}2\\ \\text{s}$, logo $F_{\\text{média}}=\\dfrac{650}{0{,}2}=3.250\\ \\text{N}$: **alternativa D**",
  ],
  // UFU 2021 · Q17
  "800073478": [
    "A ideia é que, numa curva plana, quem faz o papel de força centrípeta é o atrito com o pavimento; no limite de derrapar, $\\mu mg=\\dfrac{mv^2}{R}$.",
    "Cancelando a massa e usando $g=10\\ \\text{m/s}^2$, o coeficiente mínimo é $\\mu_{\\text{mín}}=\\dfrac{v^2}{Rg}=\\dfrac{12^2}{30\\cdot 10}=\\dfrac{144}{300}=0{,}48$.",
    "Pela tabela da figura, os coeficientes são: asfalto seco $0{,}5$, asfalto molhado $0{,}2$, cimento seco $0{,}6$ e cimento molhado $0{,}4$. Só ficam acima de $0{,}48$ o asfalto seco e o cimento seco.",
    "Portanto servem asfalto e cimento secos: **alternativa A**",
  ],
  // UFU 2021 · Q18
  "800073479": [
    "A ideia é comparar os comprimentos de onda: a radiação que vem do Sol, (A), é principalmente luz visível e infravermelho próximo, de menor comprimento de onda; a emitida pelos componentes aquecidos do carro, (B), é infravermelho de maior comprimento de onda.",
    "O vidro é transparente para a radiação (A), que entra e aquece o interior, mas é praticamente opaco para a radiação (B), que não consegue sair pelo vidro.",
    "Com energia entrando e a saída bloqueada, o interior esquenta mais que o exterior, como num efeito estufa em miniatura: **alternativa C**",
  ],
  // UFU 2021 · Q18
  "800073585": [
    "A ideia é que a temperatura de ebulição da água depende da pressão sobre ela: quanto menor a pressão, menor a temperatura em que a água ferve.",
    "Na serra, a pressão atmosférica é menor que em Santos, ao nível do mar, então a água da panela comum ferve abaixo de $100\\ ^\\circ\\text{C}$; aumentar a chama só faz ferver mais rápido, sem passar dessa temperatura, e a batata cozinha pior.",
    "Na panela de pressão, o vapor fica preso, a pressão interna sobe e a água entra em ebulição a uma temperatura mais alta, cozinhando como antes: **alternativa B**",
  ],
  // UFU 2021 · Q19
  "800073480": [
    "A afirmação I é falsa no detalhe: a corrente que chega à Europa vem fluindo pela superfície, trazendo água quente; é depois de esfriar e ficar mais salina e densa no Atlântico Norte que ela afunda e retorna em profundidade.",
    "A afirmação II é falsa: aumentar a salinidade aumenta a densidade da água, e não diminui; água mais densa tende a afundar, não a fluir pela superfície.",
    "A afirmação III é verdadeira: é a convecção, com água quente subindo e fluindo pela superfície e água fria e densa descendo, que transporta calor pelo globo nas correntes oceânicas.",
    "A afirmação IV também é verdadeira: água mais quente é menos densa e flui mais superficialmente que a água fria e densa. Corretas são apenas III e IV: **alternativa D**",
  ],
  // UFU 2021 · Q19
  "800073587": [
    "A ideia está no gráfico: para $T=1600\\ \\text{K}$, $2400\\ \\text{K}$ e $3200\\ \\text{K}$, o pico de intensidade se desloca para a direita, ou seja, para frequências de pico cada vez maiores conforme a temperatura aumenta.",
    "Frequência maior significa comprimento de onda menor, pois $\\lambda=\\dfrac{c}{f}$: o corpo mais quente irradia predominantemente comprimentos de onda mais curtos.",
    "Encurtando o comprimento de onda, a emissão sai do infravermelho, passa pelo visível e tende ao ultravioleta: **alternativa C**",
  ],
  // UFU 2021 · Q20
  "800073481": [
    "Pense primeiro em quem enxerga melhor de longe: Carlos melhorou ao ir para o fundo, logo tem dificuldade para perto, ou seja, hipermetropia. Nesse caso a imagem se formaria atrás da retina.",
    "Na figura, o globo C tem o foco atrás do globo ocular, exatamente essa situação; lente convergente aumenta a convergência e traz o foco para a retina.",
    "Júlia melhorou ao chegar perto do quadro: enxerga mal de longe, ou seja, miopia, com imagem formada antes da retina. É o globo A, cujo foco está dentro do globo, antes do fundo.",
    "Para a miopia usa-se lente divergente, que afasta o foco até a retina. Carlos: globo C com convergentes; Júlia: globo A com divergentes: **alternativa B**",
  ],
  // UFU 2021 · Q20
  "800073589": [
    "Compare o custo para rodar a mesma distância, por exemplo $300\\ \\text{km}$, nos dois modelos.",
    "Elétrico: a potência é $110\\ \\text{V}\\times20\\ \\text{A}=2200\\ \\text{W}=2{,}2\\ \\text{kW}$. Em $12\\ \\text{h}$, a energia é $2{,}2\\times12=26{,}4\\ \\text{kWh}$, que custa $26{,}4\\times0{,}85\\approx22{,}44$, ou seja, R$ 22,44 para $300\\ \\text{km}$.",
    "Combustão: são $300/10=30$ litros para os mesmos $300\\ \\text{km}$, custando $30\\times5{,}80=174{,}00$, ou seja, R$ 174,00.",
    "A razão é $174/22{,}44\\approx7{,}8$, ou seja, cerca de $8$ vezes mais caro: **alternativa D**",
  ],
  // UFU 2021 · Q21
  "800073482": [
    "A ideia é a do rompimento do isolamento: o ar normalmente é isolante, mas só até certo campo elétrico, chamado rigidez dielétrica.",
    "Com muitas cargas acumuladas na nuvem, o campo elétrico entre nuvem e solo cresce até ultrapassar essa rigidez.",
    "Aí o ar se ioniza, vira um caminho condutor e as cargas fluem de uma vez: é o raio. Não é diminuir a ddp nem ddp infinita, e o campo magnético terrestre não entra nisso: **alternativa A**",
  ],
  // UFU 2021 · Q21
  "800073590": [
    "Um ser vivo é uma estrutura organizada, de baixa entropia, e tende naturalmente a se desorganizar, como tudo na natureza.",
    "A $2^\\text{a}$ Lei da Termodinâmica diz que a entropia total sempre aumenta; manter a organização interna exige receber energia de fora e exportar desordem para o ambiente.",
    "Sem esse fluxo contínuo de energia, o organismo morre e se desintegra. É exatamente o que a lei descreve: **alternativa A**",
  ],
  // UFU 2021 · Q22
  "800073483": [
    "O Big Bang produziu quase só os elementos leves, hidrogênio e hélio; oxigênio, fósforo e enxofre são pesados demais para isso.",
    "Elementos pesados nascem nas reações nucleares dentro das estrelas, ao longo de bilhões de anos.",
    "Como o Sol e a Terra se formaram de material já enriquecido, esses elementos vieram de gerações anteriores de estrelas, que existiram antes do Sol e espalharam esse material ao morrer: **alternativa C**",
  ],
  // UFU 2021 · Q22
  "800073592": [
    "Na charge, o Sol perde $600$ milhões de toneladas de massa por segundo, e mesmo assim continua lá, com o mesmo aspecto.",
    "Essa massa não some por evaporação: no núcleo, a fusão nuclear converte massa em energia, na relação $E=mc^2$ de Einstein.",
    "É essa conversão que fornece a luz e o calor do Sol. Como sua massa total é gigantesca, o combustível dura ainda alguns bilhões de anos: **alternativa B**",
  ],
  // UFU 2021 · Q23
  "800073484": [
    "Michelson e Morley procuravam o éter, a suposta substância que preencheria o espaço e afetaria a velocidade da luz conforme a direção, como a correnteza afeta um barco.",
    "Na figura, os feixes I (perpendicular ao movimento orbital da Terra) e II (paralelo) percorrem caminhos iguais, de comprimento $d$, ida e volta.",
    "O resultado, confirmado pelos conhecimentos atuais, é que não há diferença: a velocidade da luz é a mesma nos dois feixes, o que mostra que o éter não existe: **alternativa A**",
  ],
  // UFU 2021 · Q23
  "800073593": [
    "O princípio de Bartolomeu é o mesmo do empuxo: um corpo sobe no fluido se for, em média, mais leve que o fluido que desloca.",
    "No balão, o ar interno é aquecido, dilata-se e fica menos denso, ou seja, mais leve que o ar frio de fora, para o mesmo volume.",
    "Assim o empuxo do ar externo, força externa para cima, supera o peso total do balão e ele sobe: **alternativa B**",
  ],
  // UFU 2021 · Q24
  "800073595": [
    "Na roda de Barlow, a corrente sobe pela roda metálica dentro do campo magnético do ímã; corrente em campo magnético sofre força magnética, $\\vec{F}=i\\,\\vec{L}\\times\\vec{B}$. A afirmativa I é verdadeira.",
    "Quem faz a roda girar é o torque dessa força magnética, e não uma força elétrica: II é falsa.",
    "Invertendo o sentido da corrente, a força magnética inverte e a rotação também inverte; logo III é falsa. Invertendo os polos do ímã, o campo inverte e a rotação também: IV é verdadeira.",
    "São corretas apenas I e IV: **alternativa C**",
  ],
  // UFU 2020 · Q17
  "800073364": [
    "Na curva, o piloto precisa de aceleração voltada para o centro da curva; sem ela, seguiria em linha reta, por inércia. É a aceleração centrípeta, aqui de $6{,}5\\,g$.",
    "Quem fornece essa força são as partes do carro, banco e cintos, empurrando o piloto para dentro da curva, por contato.",
    "Não é força para cima, nem peso, nem força para fora: no referencial do solo, a resultante aponta para dentro da curva: **alternativa D**",
  ],
  // UFU 2020 · Q18
  "800073365": [
    "Rendimento é a fração da energia do combustível que vira energia de movimento: $\\eta=E_{\\text{útil}}/E_{\\text{total}}$.",
    "A energia útil é a cinética final: $E_c=\\frac{1}{2}mv^2=\\frac{1}{2}\\times1000\\times30^2=450000\\ \\text{J}=0{,}45\\ \\text{MJ}$.",
    "A energia do combustível: $50\\ \\text{mL}=0{,}050\\ \\text{L}$, vezes $20\\ \\text{MJ/L}$, dá $1{,}0\\ \\text{MJ}$.",
    "Logo $\\eta=0{,}45/1{,}0=0{,}45$, ou seja, $45\\%$: **alternativa A**",
  ],
  // UFU 2020 · Q19
  "800073366": [
    "Geoestacionário quer dizer parado em relação ao solo: o satélite gira junto com a Terra, sempre sobre o mesmo ponto do equador.",
    "Para acompanhar a Terra, o período da órbita tem de ser igual ao período de rotação terrestre, cerca de $24\\ \\text{h}$.",
    "Ele não está parado em relação ao Sol, não fica sobre os polos e o raio da órbita não depende da massa do satélite: **alternativa C**",
  ],
  // UFU 2020 · Q20
  "800073367": [
    "Pelo texto, as estrelas produzem elementos pesados por reações nucleares e os espalham por vento estelar ou explosões, alimentando novas estrelas e planetas.",
    "Essas reações são de fusão, não de fissão; convecção é transporte de energia por movimento de matéria, não por irradiação; e o Big Bang não teve centro na nossa galáxia.",
    "Quando uma estrela massiva explode, o núcleo remanescente pode colapsar sob a própria gravidade e originar um buraco negro: **alternativa D**",
  ],
  // UFU 2020 · Q21
  "800073368": [
    "Relâmpago e trovão nascem juntos, mas viajam em velocidades muito diferentes até nós.",
    "A luz é onda eletromagnética, com velocidade de cerca de $3\\times10^8\\ \\text{m/s}$; o som é onda mecânica, com cerca de $340\\ \\text{m/s}$ no ar.",
    "Por isso vemos o clarão quase instantaneamente e só depois ouvimos o trovão: **alternativa C**",
  ],
  // UFU 2020 · Q23
  "800073370": [
    "No microscópio composto, a objetiva forma primeiro uma imagem real, invertida e ampliada do objeto: é a imagem 1 da Figura B.",
    "Essa imagem 1 fica perto do foco da ocular e passa a funcionar como objeto para ela, que age como lupa e forma a imagem final, virtual e bem maior, a imagem 2.",
    "Portanto a objetiva não forma imagem virtual, a imagem final vista não é real, e a ampliação total é o produto, não a soma, das ampliações: **alternativa B**",
  ],
  // UFU 2020 · Q24
  "800073371": [
    "A pilha faz corrente circular pela bobina de fio enrolado, que fica perto do ímã permanente.",
    "Corrente elétrica dentro de campo magnético sofre força magnética, $\\vec{F}=i\\,\\vec{L}\\times\\vec{B}$; nos lados opostos da bobina as forças têm sentidos opostos e formam o torque que gira o conjunto.",
    "É a interação da corrente da bobina com o campo do ímã que gera as forças de rotação, convertendo energia elétrica em mecânica: **alternativa C**",
  ],
  // UFU 2019 · Q11
  "800053852": [
    "Ligados um ao outro, gerador e resistor trabalham no mesmo ponto: mesma ddp e mesma corrente. No gráfico, esse ponto é o cruzamento das duas curvas.",
    "Lendo a Figura B, o cruzamento ocorre em $U=10\\ \\text{V}$ e $i=0{,}14\\ \\text{A}$.",
    "A potência entregue ao resistor é $P=U\\,i=10\\times0{,}14=1{,}40\\ \\text{W}$: **alternativa D**",
  ],
  // UFU 2019 · Q12
  "800053853": [
    "Propriedade termométrica é qualquer grandeza que muda de forma conhecida e repetível com a temperatura, para podermos medir a temperatura por ela.",
    "A resistência elétrica de um fio varia com a temperatura, e a pressão de um gás a volume constante também varia proporcionalmente a ela: as duas servem.",
    "Velocidade da luz no vácuo é constante, massa de um sólido não muda com a temperatura e o ponto triplo da água é um valor fixo de referência, não uma propriedade que varia: **alternativa A**",
  ],
  // UFU 2019 · Q13
  "800053854": [
    "Partículas carregadas de alta energia são desviadas pelo campo magnético terrestre e guiadas para as regiões polares, onde excitam a atmosfera e produzem as auroras: I é verdadeira.",
    "A agulha da bússola é um pequeno ímã livre, que se alinha com o campo terrestre, apontando aproximadamente na direção Norte-Sul: II é verdadeira.",
    "Mas o campo terrestre não é uniforme: módulo, direção e sentido mudam de ponto a ponto da superfície, como num ímã gigante inclinado. III é falsa, e o padrão é V, V, F: **alternativa B**",
  ],
  // UFU 2019 · Q14
  "800053855": [
    "Esfregar o balão no cabelo é eletrização por atrito: o balão fica carregado eletricamente, não magnetizado nem simplesmente aquecido.",
    "Ao aproximar o balão carregado, ele induz separação de cargas no palito e nas moedas, mesmo através do copo plástico isolante.",
    "A parte do palito mais próxima fica com carga de sinal oposto e é atraída, fazendo o palito girar acompanhando o balão: é indução eletrostática: **alternativa D**",
  ],
  // UFU 2019 · Q15
  "800053856": [
    "Ao decair do nível $E_2$ para o $E_1$, o elétron perde a diferença de energia, que sai como um fóton: $E_{\\text{fóton}}=E_2-E_1$.",
    "Numericamente, $E_{\\text{fóton}}=-1{,}28-(-2{,}93)=1{,}65\\ \\text{eV}=1{,}65\\times1{,}6\\times10^{-19}\\approx2{,}64\\times10^{-19}\\ \\text{J}$.",
    "Com $E=h\\,f$, vem $f=E/h=2{,}64\\times10^{-19}/(6{,}6\\times10^{-34})=4{,}0\\times10^{14}\\ \\text{Hz}$: **alternativa A**",
  ],
  // UFU 2019 · Q16
  "800046403": [
    "Se a Terra se move e nós nos movemos junto com ela, por que não sentimos esse movimento nem somos deixados para trás?",
    "Pela inércia: um corpo mantém seu estado de movimento se nenhuma força resultante agir sobre ele. Nós, o ar e os objetos já compartilhamos o movimento da Terra.",
    "É esse conceito que sustenta a ideia de uma Terra em movimento sem efeitos perceptíveis no dia a dia: **alternativa C**",
  ],
  // UFU 2019 · Q17
  "800053857": [
    "Cuidado com a ida e volta: o som sai do morcego, bate no obstáculo e volta; o tempo de $0{,}3\\ \\text{s}$ é o do percurso inteiro, $2d$.",
    "A distância total percorrida é $v\\,t=340\\times0{,}3=102\\ \\text{m}$.",
    "Logo a distância até o obstáculo é a metade: $d=102/2=51\\ \\text{m}$: **alternativa B**",
  ],
  // UFU 2019 · Q18
  "800053858": [
    "O peso na superfície depende da gravidade local, $g=GM/R^2$: cresce com a massa do planeta e diminui com o quadrado do raio.",
    "Saturno tem massa cerca de $100$ vezes a da Terra, mas raio cerca de $9$ vezes maior, e o raio entra ao quadrado: $9^2=81$.",
    "A razão fica $g_{\\text{Saturno}}/g_{\\text{Terra}}\\approx100/81\\approx1{,}2$. O objeto pesaria cerca de $1{,}2P$: **alternativa D**",
  ],
  // UFU 2019 · Q19
  "800053859": [
    "Na situação I, as três caixas têm a mesma massa sobre a prateleira horizontal, logo empurram a prateleira para baixo com a mesma força, o peso $mg$, estejam onde estiverem os centros de massa a, b e c. I é verdadeira.",
    "Ao inclinar a prateleira, o que decide o tombamento é a posição do centro de massa de cada caixa em relação à sua própria base, e não a altura em que a caixa está na prateleira: estar mais alto, como a caixa 3, não a faz tombar. II é falsa.",
    "E como os centros de massa estão em lugares diferentes, as caixas não se comportam todas igual só por terem a mesma massa e a mesma inclinação de $30^\\circ$. III é falsa, e o padrão é V, F, F: **alternativa A**",
  ],
  // UFU 2018 · Q11
  "800052814": [
    "Pense na fumaça como ar com partículas: quente, ela fica menos densa que o ar ao redor e sobe; fria, as partículas pesam e ela tende a descer.",
    "Fora da garrafa, a fumaça está junto à chama, bem quente e leve: por isso sobe, como mostra a figura.",
    "Dentro da garrafa, a fumaça já esfriou ao atravessar o canudo; sendo uma suspensão de partículas à temperatura ambiente, sua densidade é maior que a do ar, e ela desce — não é o ar entrando pela boca que a arrasta.",
    "Assim, I é falsa (dentro, a fumaça é mais densa), II é falsa e III é verdadeira: **alternativa D**",
  ],
  // UFU 2018 · Q12
  "800052815": [
    "A ideia é comparar pacotes de energia: quanto o relâmpago entrega e quanto cada lâmpada consome nos 10 minutos.",
    "Energia do relâmpago: $E=U\\cdot i\\cdot \\Delta t=3{,}0\\times10^{8}\\cdot 3{,}6\\times10^{4}\\cdot 1=1{,}08\\times10^{13}\\ \\text{J}$.",
    "Cada lâmpada consome $E_{\\text{lâmpada}}=60\\ \\text{W}\\cdot 600\\ \\text{s}=3{,}6\\times10^{4}\\ \\text{J}$ em 10 minutos.",
    "Dividindo os pacotes: $N=\\dfrac{1{,}08\\times10^{13}}{3{,}6\\times10^{4}}=3{,}0\\times10^{8}$ lâmpadas: **alternativa A**",
  ],
  // UFU 2018 · Q13
  "800052816": [
    "Cada fóton carrega um pacotinho de energia $E=hf$; e como $f=\\dfrac{c}{\\lambda}$, vale $E=\\dfrac{hc}{\\lambda}$.",
    "Logo, quanto menor o comprimento de onda $\\lambda$, maior a energia do fóton: I é verdadeira.",
    "A velocidade da radiação no vácuo é sempre $c$, não importa a energia do fóton: II é falsa.",
    "Um feixe de frequência fixa só pode ter $E=nhf$, com $n$ inteiro: energia discreta, múltipla do mínimo $hf$. III é verdadeira: **alternativa B**",
  ],
  // UFU 2018 · Q14
  "800052817": [
    "Leia a figura: as partículas entram para a direita numa região com campo magnético entrando na página ($\\otimes$) e curvam para baixo.",
    "Para uma carga positiva, a força $\\vec{F}=q\\,\\vec{v}\\times\\vec{B}$ apontaria para cima (velocidade para a direita, campo para dentro); como a curva é para baixo, as cargas são negativas.",
    "O raio sai de $r=\\dfrac{mv}{|q|B}$ com $\\dfrac{1}{2}mv^{2}=|q|V$, ou seja, $r=\\dfrac{1}{B}\\sqrt{\\dfrac{2mV}{|q|}}$: maior carga, menor raio; maior relação $m/|q|$, maior raio — C e D estão invertidas.",
    "E o período $T=\\dfrac{2\\pi m}{|q|B}$ depende de $m/|q|$, diferente para cada trajetória. Resta a carga negativa das duas: **alternativa B**",
  ],
  // UFU 2018 · Q15
  "800052818": [
    "Na figura, o gás recebe calor, o êmbolo sobe e a resistência externa muda de $R_0$ para $R_F$: a pressão não fica constante durante a expansão.",
    "Por isso o trabalho não é simplesmente $P_0(V_F-V_0)$ (isso valeria a pressão constante) — é a área sob a curva no diagrama $P\\times V$: A é falsa.",
    "Como o gás aquece, $T_F>T_0$ e $PV=nRT$ cresce: o produto $PV$ não é constante (B falsa); e pela primeira lei, $Q=\\Delta U+W$, com $\\Delta U>0$, logo $W<Q$ (D falsa).",
    "Temperatura maior significa moléculas mais rápidas em média: a soma das energias cinéticas no final é maior que a inicial: **alternativa C**",
  ],
  // UFU 2018 · Q16
  "800052819": [
    "No pêndulo simples, quem manda é o comprimento e a gravidade: $T=2\\pi\\sqrt{\\dfrac{L}{g}}$, sem a massa aparecer.",
    "Como os comprimentos são iguais, os períodos de A e B são iguais, mesmo com densidades diferentes: I é verdadeira.",
    "Descendo da mesma altura, a energia dá $mgh=\\dfrac{1}{2}mv^{2}$, ou seja, $v=\\sqrt{2gh}$ para os dois — a massa cancela e B não passa três vezes mais rápido: II é falsa.",
    "No ponto mais baixo, a aceleração centrípeta é $a=\\dfrac{v^{2}}{L}$, igual para A e B: III é falsa. Fica V–F–F: **alternativa D**",
  ],
  // UFU 2018 · Q17
  "800052820": [
    "Primeiro monte a massa de Laniakea: $10^{17}$ estrelas de $2\\times10^{30}\\ \\text{kg}$ dão $M=2\\times10^{47}\\ \\text{kg}$.",
    "A massa do neutrino precisa estar na mesma unidade: $4\\times10^{-33}\\ \\text{g}=4\\times10^{-36}\\ \\text{kg}$.",
    "A razão é $\\dfrac{2\\times10^{47}}{4\\times10^{-36}}=5\\times10^{82}$, ou seja, ordem de grandeza $10^{82}$ vezes maior.",
    "Portanto, a ordem de grandeza da massa de Laniakea é $10^{82}$ vezes a do neutrino: **alternativa A**",
  ],
  // UFU 2018 · Q18
  "800052821": [
    "Seu peso na superfície é a força gravitacional da estrela sobre você: $P=\\dfrac{GMm}{R^{2}}$, com $M$ a massa da estrela e $R$ a distância ao centro.",
    "No colapso, a massa da estrela se conserva, mas o raio diminui: você fica mais perto do centro.",
    "Como $R$ aparece ao quadrado no denominador, diminuir $R$ aumenta o peso com o quadrado do inverso da distância ao centro.",
    "Logo, o peso aumentaria conforme o quadrado do inverso da distância ao centro da estrela: **alternativa D**",
  ],
  // UFU 2018 · Q19
  "800037346": [
    "No eclipse total da Lua, o alinhamento é Sol–Terra–Lua: a Terra fica entre o Sol e a Lua e projeta sua sombra sobre ela.",
    "Quem está na face da Lua voltada para a Terra olha justamente para a Terra, que está na direção do Sol.",
    "Para esse observador, é a Terra que bloqueia totalmente o disco do Sol — o mesmo fenômeno, visto do outro lado.",
    "Ele presenciaria um eclipse total do Sol: **alternativa A**",
  ],
  // UFU 2018 · Q20
  "800052822": [
    "Na borda interna do cilindro, é a aceleração centrípeta que faz o papel da gravidade: $a_{c}=\\omega^{2}R$.",
    "Pedindo $a_{c}=10\\ \\text{m/s}^{2}$ com $R=1\\ \\text{km}=1000\\ \\text{m}$: $\\omega=\\sqrt{\\dfrac{10}{1000}}=0{,}10\\ \\text{rad/s}$.",
    "Convertendo para rotações por minuto: $f=\\dfrac{\\omega}{2\\pi}\\approx 0{,}016\\ \\text{Hz}\\approx 1\\ \\text{rpm}$.",
    "Portanto, o hábitat deve girar a aproximadamente $1\\ \\text{rpm}$: **alternativa B**",
  ],
  // UFU 2017 · Q15
  "800026338": [
    "As duas pessoas giram junto com a Terra, completando uma volta no mesmo tempo: a velocidade angular é a mesma, $\\omega_A=\\omega_B$.",
    "Mas a velocidade escalar é $v=\\omega r$, onde $r$ é o raio do círculo descrito em torno do eixo da Terra.",
    "Ottawa, a $45^{\\circ}$ de latitude, descreve um círculo menor que Caracas, a $10^{\\circ}$, mais perto do equador: $r_A<r_B$ e, portanto, $v_A<v_B$.",
    "Logo, $\\omega_A=\\omega_B$ e $v_A<v_B$: **alternativa C**",
  ],
  // UFU 2017 · Q16
  "800026339": [
    "Sem deslizamento, quem freia o carro é o atrito estático máximo: $f_{at}=\\mu_e mg$, o que dá desaceleração $a=\\mu_e g$ — repare que a massa cancela.",
    "Com Torricelli, $0=v_0^{2}-2a\\,d$, a distância de frenagem fica $d=\\dfrac{v_0^{2}}{2\\mu_e g}$.",
    "Lendo a fórmula: $d$ não depende da massa (I falsa), é inversamente proporcional a $\\mu_e$ (II verdadeira), depende sim de $g$ (III falsa) e cresce com o quadrado da velocidade inicial (IV verdadeira).",
    "Apenas II e IV estão corretas: **alternativa B**",
  ],
  // UFU 2017 · Q18
  "800026347": [
    "Espalhamento numa fenda (difração) e interferência são fenômenos típicos de onda: pedem a descrição ondulatória.",
    "A refração também é descrita pelo modelo ondulatório, com a mudança de velocidade da luz entre meios.",
    "Já arrancar elétrons de uma placa metálica com luz é o efeito fotoelétrico: a energia chega em pacotes, os fótons, e cada fóton entrega sua energia a um elétron.",
    "Portanto, o fenômeno mais bem explicado pela natureza corpuscular é a absorção de luz com emissão de elétrons: **alternativa D**",
  ],
  // UFU 2017 · Q19
  "800026352": [
    "A altura $h$ da coluna de mercúrio cresce de forma linear com a temperatura, então a equação é do tipo $\\theta=ah+b$, com $h$ em centímetros.",
    "No gelo em fusão: $\\theta=0\\ ^\\circ\\text{C}$ quando $h=2\\ \\text{cm}$, ou seja, $0=2a+b$.",
    "Na água em ebulição: $\\theta=100\\ ^\\circ\\text{C}$ quando $h=27\\ \\text{cm}$, ou seja, $100=27a+b$. Subtraindo as duas: $100=25a$, donde $a=4$ e $b=-8$.",
    "A equação do estudante é $\\theta=4h-8$: **alternativa C**",
  ],
  // UFU 2017 · Q20
  "800026362": [
    "A bobina ligada à corrente alternada produz no núcleo um campo magnético que varia o tempo todo, acompanhando a corrente.",
    "Esse fluxo magnético variável atravessa o anel de alumínio e, pela lei de Faraday, induz nele uma corrente elétrica.",
    "A corrente induzida cria seu próprio campo, que pela lei de Lenz se opõe à variação que a gerou — daí a repulsão que levanta e sustenta o anel. Com corrente contínua, o campo seria constante e nada seria induzido.",
    "Logo, a levitação vem do campo magnético variável que induz corrente no anel: **alternativa D**",
  ],
  // UFU 2017 · Q21
  "800026363": [
    "Micro-ondas ficam entre cerca de $0{,}3\\ \\text{GHz}$ e $300\\ \\text{GHz}$: é a faixa de frequências altíssimas, acima das ondas de rádio comuns.",
    "O controle remoto usa infravermelho, o tomógrafo usa raios X e o rádio de ondas curtas trabalha em dezenas de megahertz, abaixo da faixa dada.",
    "O telefone celular se comunica justamente em frequências da ordem de gigahertz, na faixa das micro-ondas.",
    "Portanto, o aparelho que funciona com micro-ondas é o telefone celular: **alternativa B**",
  ],
  // UFU 2016
  "800026247": [
    "Enxergamos a fronteira entre dois meios porque a luz muda de velocidade nela: parte reflete e parte refrata, desviando.",
    "Se o índice de refração do acrílico fosse bem diferente do da água, veríamos reflexos e desvios denunciando o suporte.",
    "Como os índices são muito próximos, a luz atravessa a interface água–acrílico quase sem refletir nem desviar, e o suporte some de vista.",
    "Logo, o acrílico é quase transparente porque seu índice de refração é muito próximo ao da água: **alternativa A**",
  ],
  // UFU 2016
  "800026248": [
    "Na levitação eletrodinâmica, o ímã do veículo se move em relação ao trilho condutor, e o fluxo magnético através do condutor varia.",
    "Essa variação induz correntes elétricas no material condutor, pela lei de Faraday.",
    "As correntes induzidas criam um campo magnético que, pela lei de Lenz, se opõe à variação do campo do ímã — gerando a repulsão que sustenta o veículo sobre os trilhos.",
    "Portanto, a explicação correta é a do movimento relativo que gera correntes e repulsão pela lei de Lenz: **alternativa C**",
  ],
  // UFU 2016 · Q11
  "800026245": [
    "As duas ondas saem juntas do epicentro, mas a primária é mais rápida: a diferença de chegada, $100\\ \\text{s}$ (de 18h42min20s a 18h44min00s), mede o atraso da secundária.",
    "Para uma distância $d$, os tempos são $t_p=\\dfrac{d}{8{,}0}$ e $t_s=\\dfrac{d}{4{,}5}$, com $d$ em quilômetros e tempos em segundos.",
    "Igualando a diferença: $\\dfrac{d}{4{,}5}-\\dfrac{d}{8{,}0}=100$, o que dá $d\\approx 1029\\ \\text{km}$.",
    "A distância até o epicentro é de aproximadamente $1030\\ \\text{km}$: **alternativa D**",
  ],
  // UFU 2016 · Q12
  "800026246": [
    "Iceberg flutuando já desloca um volume de água com peso igual ao seu: ao derreter, ele vira exatamente esse volume de água, sem mudar o nível do oceano.",
    "Chuvas e evaporação apenas reciclam a água que já está no ciclo, sem acrescentar massa nova aos oceanos.",
    "O que eleva o nível é água nova entrando no mar: o gelo apoiado sobre os continentes, nas calotas polares, que ao fundir escoa para os oceanos.",
    "Portanto, é preciso que o gelo das calotas polares sobre os continentes se funda: **alternativa C**",
  ],
  // UFU 2016 · Q15
  "800026249": [
    "A gravidade na superfície liga massa e raio da Terra: $g=\\dfrac{GM}{R^{2}}$, e a massa se escreve pela densidade, $M=\\dfrac{4}{3}\\pi R^{3}\\rho$.",
    "Juntando as duas, $g=\\dfrac{4}{3}\\pi GR\\rho$, e isolando a densidade: $\\rho=\\dfrac{3g}{4\\pi GR}$.",
    "Com os dados: $\\rho=\\dfrac{3\\cdot 10}{4\\cdot 3\\cdot 6{,}6\\times10^{-11}\\cdot 6{,}3\\times10^{6}}\\approx 6{,}0\\times10^{3}\\ \\text{kg/m}^{3}$, valor próximo dos $5{,}9\\times10^{3}\\ \\text{kg/m}^{3}$ da alternativa.",
    "A densidade média da Terra é de aproximadamente $5{,}9\\times10^{3}\\ \\text{kg/m}^{3}$: **alternativa B**",
  ],
  // UFU 2016 · Q16
  "800026250": [
    "Leia a figura chamando de $U$ a tensão de cada pilha e de $R$ a resistência de cada lâmpada: circuito 1 tem uma pilha e uma lâmpada, $i_1=\\dfrac{U}{R}$.",
    "No circuito 2, duas lâmpadas em série dobram a resistência: $i_2=\\dfrac{U}{2R}$. No circuito 3, duas pilhas em série dobram a tensão: $i_3=\\dfrac{2U}{R}$.",
    "No circuito 4, as pilhas estão em paralelo: a tensão continua $U$ e $i_4=\\dfrac{U}{R}=i_1$. Comparando: $i_2<i_4$ (I verdadeira), $i_1<i_3$ (II verdadeira) e $i_1=i_4$ (III falsa).",
    "E no circuito 2, em série, a corrente é a mesma em A e em B (IV falsa). Apenas I e II: **alternativa A**",
  ],
  // UFU 2016 · Q17
  "800026251": [
    "Leia o ciclo na figura no sentido das setas: $1\\to 2$ sobe pelo lado do trabalho, $2\\to 3$ passa pelo ambiente quente, $3\\to 4$ desce pelo lado do trabalho e $4\\to 1$ passa pelo ambiente frio.",
    "Os trechos que trocam calor são $2\\to 3$ (rejeita calor no ambiente quente) e $4\\to 1$ (retira calor do ambiente frio).",
    "Sobram os trechos de trabalho, adiabáticos: em $1\\to 2$ o fluido é comprimido (compressão adiabática) e em $3\\to 4$ ele se expande empurrando o meio (expansão adiabática).",
    "Logo, expansão adiabática entre 3 e 4 e compressão adiabática entre 1 e 2: **alternativa C**",
  ],
  // UFU 2016 · Q18
  "800026252": [
    "Primeiro transforme a energia anual em joules: $170000\\ \\text{GWh}=1{,}7\\times10^{14}\\ \\text{Wh}$, e cada watt-hora vale $3600\\ \\text{J}$.",
    "Assim, $E=1{,}7\\times10^{14}\\cdot 3600\\approx 6{,}1\\times10^{17}\\ \\text{J}$.",
    "Pela relação de Einstein, $E=mc^{2}$, a massa equivalente é $m=\\dfrac{E}{c^{2}}=\\dfrac{6{,}1\\times10^{17}}{(3\\times10^{8})^{2}}\\approx 6{,}8\\ \\text{kg}$.",
    "Bastariam aproximadamente $7\\ \\text{kg}$ de matéria convertida em energia: **alternativa B**",
  ],
  // UFU 2016 · Q19
  "800026253": [
    "No esquema, o ar frio vindo do oceano fica embaixo e o ar quente do deserto passa por cima, formando a camada de inversão.",
    "Ar frio é mais denso que ar quente: a camada fria, com o smog, fica presa embaixo porque é mais pesada e não consegue subir através da camada quente, menos densa.",
    "Sem subir, os poluentes não se dispersam e se acumulam sobre a cidade — é a diferença de densidade que segura o smog.",
    "Portanto, a principal propriedade física envolvida é a densidade: **alternativa C**",
  ],
  // UFU 2016 · Q20
  "800026254": [
    "Voltagem mede energia por unidade de carga: a energia envolvida é $E=q\\cdot U$.",
    "Se a quantidade de carga $q$ for bem pequena, mesmo uma voltagem altíssima corresponde a pouca energia total — como numa faísca de eletricidade estática.",
    "Potencial constante, campo uniforme ou força baixa, sozinhos, não garantem pouca energia.",
    "Logo, alta voltagem pode significar pouca energia se a quantidade de carga envolvida for baixa: **alternativa B**",
  ],
  // UFU 2015 · Q12
  "800025578": [
    "Na colisão perfeitamente inelástica os corpos grudam; como o conjunto para, a quantidade de movimento total inicial é zero.",
    "Isso quer dizer que os módulos das quantidades de movimento se igualam: $m_1v_1=m_2v_2$.",
    "Como $m_2=\\dfrac{m_1}{4}$, fica $m_1v_1=\\dfrac{m_1}{4}v_2$, e cancelando $m_1$: $v_1=\\dfrac{v_2}{4}$ — o corpo mais leve precisa vir quatro vezes mais rápido para equilibrar o mais pesado.",
    "Portanto, a relação entre as velocidades é $v_1=\\dfrac{v_2}{4}$: **alternativa B**",
  ],
  // UFU 2015 · Q13
  "800025579": [
    "A ideia é o efeito Doppler: estrela se aproximando do observador comprime a luz (frequência maior, comprimento de onda menor); se afastando, estica a luz (frequência menor, comprimento de onda maior).",
    "Pelas setas da figura, E1 em A se move para a esquerda e em A' para a direita. Para O1 (à esquerda), em A ela se aproxima e em A' se afasta: a frequência em A é maior, não menor — I é falsa. Para O2 (à direita) é o contrário: em A ela se afasta e em A' se aproxima, logo a frequência em A é menor — II é falsa.",
    "Ainda para O2, em A' E1 se aproxima, então o comprimento de onda visto é menor do que em A, quando ela se afasta — III é verdadeira.",
    "E2 em B se move para a esquerda, afastando-se de O2, e em B' se move para a direita, aproximando-se: o comprimento de onda em B é maior do que em B' — IV é verdadeira. Corretas: III e IV: **alternativa A**",
  ],
  // UFU 2015 · Q14
  "800025580": [
    "O raio de luz muda de meio ao entrar na atmosfera terrestre, passando do vácuo para o ar, cada vez mais denso perto do solo.",
    "Ao mudar de meio, a luz muda de velocidade e sua trajetória se curva aos poucos: é a refração, como o canudo que parece quebrado no copo d'água.",
    "Por essa curvatura, o raio chega aos nossos olhos vindo de uma direção mais alta, e enxergamos o Sol acima do horizonte antes de ele realmente nascer: **alternativa C**",
  ],
  // UFU 2015 · Q15
  "800025581": [
    "O frasco é tampado quente, com o ar e o vapor lá dentro a $80\\ ^\\circ\\text{C}$, e o anel de vedação impede troca de ar com o exterior.",
    "Ao esfriar até $25\\ ^\\circ\\text{C}$, o volume interno praticamente não muda (frasco e tampa rígidos), mas a pressão do ar aprisionado cai, pois pressão e temperatura absoluta variam juntas a volume constante.",
    "Com a pressão de dentro menor que a atmosférica, o ar de fora 'empurra' a tampa contra o frasco, dificultando a retirada: **alternativa B**",
  ],
  // UFU 2015 · Q16
  "800025582": [
    "Para os carrinhos não se encostarem, os polos que ficam frente a frente entre carrinhos vizinhos precisam ser iguais, pois polos iguais se repelem; polos diferentes se atrairiam e os carrinhos colariam.",
    "Cada carrinho tem um polo em cada extremidade, então basta conferir, em cada sequência, os dois pares de polos que se encaram no meio do trilho.",
    "Na ordem 2 – 1 – 6 – 5 – 3 – 4, os polos que se encaram são 1 com 6 e 5 com 3, pares de mesma polaridade segundo o esquema: há repulsão dos dois lados e nenhum carrinho encosta no outro: **alternativa D**",
  ],
  // UFU 2015 · Q17
  "800025583": [
    "Potência é energia dividida pelo tempo: basta repartir a energia dos alimentos por um dia inteiro.",
    "A energia diária é $2000\\ \\text{kcal}=2{,}0\\times10^{6}\\ \\text{cal}$, que em joules vale $2{,}0\\times10^{6}\\times4{,}18\\approx8{,}4\\times10^{6}\\ \\text{J}$.",
    "Um dia tem $24\\times3600=86400\\ \\text{s}$, logo $P=\\dfrac{8{,}4\\times10^{6}}{86400}\\approx97\\ \\text{W}$.",
    "É a potência de uma lâmpada comum de $100\\ \\text{W}$: **alternativa C**",
  ],
  // UFU 2015 · Q19
  "800025585": [
    "No equilíbrio, o calor que a amostra perde ao esfriar de $25\\ ^\\circ\\text{C}$ para $20\\ ^\\circ\\text{C}$ é o calor que a água ganha ao aquecer de $10\\ ^\\circ\\text{C}$ para $20\\ ^\\circ\\text{C}$.",
    "A água ganha $Q=200\\times1\\times(20-10)=2000\\ \\text{cal}$; como a amostra esfria $5\\ ^\\circ\\text{C}$, sua capacidade térmica é $C=\\dfrac{2000}{5}=400\\ \\text{cal/}^\\circ\\text{C}$.",
    "Nos gráficos, a inclinação $\\dfrac{Q}{\\Delta T}$ é a capacidade térmica de cada amostra: I dá $\\dfrac{2000}{5}=400$, II dá $200$, III dá $300$ e IV dá $100\\ \\text{cal/}^\\circ\\text{C}$.",
    "Quem tem capacidade de $400\\ \\text{cal/}^\\circ\\text{C}$ é a amostra I: **alternativa C**",
  ],
  // UFU 2015 · Q20
  "800025586": [
    "A gaiola funciona porque as cargas se rearranjam na superfície externa do condutor e cancelam o campo elétrico no interior — o campo dentro é nulo, inclusive no centro, mesmo se a gaiola for esférica. II é falsa, e IV também: as cargas ficam na superfície externa, não na interna.",
    "Para ondas, a malha só blinda se os buracos forem bem menores que o comprimento de onda; se o comprimento de onda for muito menor que as aberturas, a radiação atravessa a malha — I é verdadeira.",
    "O papel alumínio envolvendo todo o celular forma uma gaiola fechada e bloqueia as ondas do sinal, então ele não recebe chamadas — III é verdadeira. Corretas: I e III: **alternativa B**",
  ],
  // UFU 2007
  "800005094": [
    "Descendo sem atrito de $1{,}8\\ \\text{m}$, a esfera maior troca altura por velocidade: $v=\\sqrt{2gh}=\\sqrt{2\\times10\\times1{,}8}=6{,}0\\ \\text{m/s}$ ao chegar embaixo.",
    "No choque inelástico as esferas grudam e a quantidade de movimento se conserva: como $M_1=2M_2$, a massa total é $3M_2$ e $2M_2\\times6{,}0=3M_2\\,v'$, ou seja, $v'=4{,}0\\ \\text{m/s}$.",
    "Subindo juntas sem atrito, elas convertem essa velocidade de volta em altura: $h'=\\dfrac{v'^2}{2g}=\\dfrac{16}{20}=0{,}8\\ \\text{m}$.",
    "Portanto, as esferas atingem $0{,}8\\ \\text{m}$ em relação à base: **alternativa C**",
  ],
  // MACKENZIE 2019
  "800054407": [
    "A amplitude térmica é a diferença entre os extremos: $\\Delta T=50-(-10)=60\\ ^\\circ\\text{C}$.",
    "Na dilatação superficial, o coeficiente da área é o dobro do linear: $\\beta=2\\alpha=2\\times1{,}2\\times10^{-5}=2{,}4\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "O aumento de área é $\\Delta A=A_0\\,\\beta\\,\\Delta T=5\\times2{,}4\\times10^{-5}\\times60=7{,}2\\times10^{-3}\\ \\text{m}^2$: **alternativa D**",
  ],
  // MACKENZIE 2019
  "800060236": [
    "Pense no movimento da moto em relação ao caminhão: ela parte do repouso, mas o caminhão já anda a $20\\ \\text{m/s}$, então a moto precisa vencer a distância até a dianteira e ainda compensar o avanço do caminhão.",
    "A distância inicial até a dianteira é $42+22{,}5=64{,}5\\ \\text{m}$. Igualando as posições, $\\dfrac{1{,}0\\,t^2}{2}=64{,}5+20\\,t$, ou seja, $t^2-40t-129=0$, cuja raiz positiva é $t=43\\ \\text{s}$.",
    "Nesse instante, a velocidade da moto é $v=at=1{,}0\\times43=43\\ \\text{m/s}$, que em km/h vale $43\\times3{,}6\\approx155\\ \\text{km/h}$: **alternativa E**",
  ],
  // MACKENZIE 2018
  "800037094": [
    "Os raios do Sol chegam praticamente paralelos e o espelho côncavo os concentra no seu foco: o ponto de queima é o foco do espelho.",
    "O foco fica a uma distância $f=\\dfrac{R}{2}$ do vértice, medida ao longo do eixo. Como o ponto de queima está a uma distância $d$ do vértice e a uma altura $h$ do eixo, por Pitágoras a distância ao longo do eixo é $\\sqrt{d^2-h^2}$.",
    "Igualando, $\\dfrac{R}{2}=\\sqrt{d^2-h^2}$, logo $R=2\\sqrt{d^2-h^2}$: **alternativa C**",
  ],
  // MACKENZIE 2018
  "800037424": [
    "Parede e chão lisos só empurram perpendicularmente: a parede empurra a escada na horizontal em B e o chão sustenta os pesos na vertical. O cabo AC, horizontal, segura a base A.",
    "Use o torque em relação ao ponto A, onde atuam o cabo e a reação do chão: só sobram a reação horizontal da parede, aplicada a $2{,}00\\ \\text{m}$ de altura, e os pesos da escada ($200\\ \\text{N}$, no centro) e da pessoa ($800\\ \\text{N}$, em D), ambos a $0{,}500\\ \\text{m}$ na horizontal de A.",
    "Equilibrando os torques: $N_B\\times2{,}00=(200+800)\\times0{,}500$, donde $N_B=250\\ \\text{N}$.",
    "Na horizontal, a tração do cabo equilibra esse empurrão da parede: $T=N_B=250\\ \\text{N}$: **alternativa D**",
  ],
  // MACKENZIE 2018
  "800037432": [
    "A carga negativa entre as duas positivas é atraída para os dois lados; o equilíbrio ocorre onde as duas atrações têm o mesmo módulo, mais perto da carga menor.",
    "Chamando de $x$ a distância até a carga de $+1{,}0\\ \\mu\\text{C}$, a distância até a de $+6{,}0\\ \\mu\\text{C}$ é $1{,}0-x$, e igualar as forças dá $\\dfrac{6}{(1-x)^2}=\\dfrac{1}{x^2}$.",
    "Tirando a raiz, $\\sqrt{6}\\,x=1-x$, com $\\sqrt{6}=\\sqrt{2}\\cdot\\sqrt{3}\\approx1{,}4\\times1{,}7\\approx2{,}4$: $x=\\dfrac{1}{3{,}4}\\approx0{,}3\\ \\text{m}$: **alternativa A**",
  ],
  // MACKENZIE 2017
  "800061641": [
    "Entre gelo fundente e água fervente, a escala A varia $70-20=50$ graus, enquanto a B varia $90-10=80$ graus: cada grau de A vale $\\dfrac{80}{50}=1{,}6$ grau de B.",
    "Contando a partir do gelo fundente, onde A marca $20$ e B marca $10$: $\\theta_B-10=1{,}6\\,(\\theta_A-20)$.",
    "Desenvolvendo, $\\theta_B=1{,}6\\,\\theta_A-32+10=1{,}6\\,\\theta_A-22$: **alternativa C**",
  ],
  // MACKENZIE 2016
  "800032745": [
    "A esteira é a hipotenusa de um triângulo em que o desnível de $5{,}00\\ \\text{m}$ é o cateto oposto ao ângulo de $30^\\circ$.",
    "O comprimento percorrido é $L=\\dfrac{5{,}00}{\\sin 30^\\circ}=\\dfrac{5{,}00}{0{,}5}=10{,}0\\ \\text{m}$, em $10{,}0\\ \\text{s}$.",
    "A velocidade média é $v=\\dfrac{10{,}0}{10{,}0}=1{,}0\\ \\text{m/s}=3{,}6\\ \\text{km/h}$: **alternativa D**",
  ],
  // MACKENZIE 2016
  "800036831": [
    "Para o corpo não cair, o atrito com a parede vertical do carro precisa segurar o peso dele: $f_{at}=mg$.",
    "Quem aperta o corpo contra a parede é a aceleração do carro: a normal vale $N=ma$, e o atrito máximo disponível é $\\mu N=\\mu ma$.",
    "Exigindo $\\mu ma\\geq mg$, a massa cancela e sobra $a\\geq\\dfrac{g}{\\mu}$: **alternativa C**",
  ],
  // MACKENZIE 2016
  "800036832": [
    "O corpo B está pendurado numa polia móvel, então a tração no fio que puxa A plano acima é metade do peso de B: $T=\\dfrac{200}{2}=100\\ \\text{N}$.",
    "No peso máximo de A, ele está na iminência de escorregar plano abaixo, e o atrito ajuda a tração segurando plano acima: $P_A\\sin\\theta=T+\\mu P_A\\cos\\theta$.",
    "Substituindo: $0{,}600\\,P_A=100+0{,}500\\times0{,}800\\,P_A$, ou seja, $0{,}200\\,P_A=100$ e $P_A=500\\ \\text{N}$: **alternativa D**",
  ],
  // MACKENZIE 2015
  "800003811": [
    "Esferas idênticas em contato dividem a carga total igualmente entre si.",
    "A ($-20{,}0\\ \\mu\\text{C}$) com B neutra: cada uma fica com $\\dfrac{-20{,}0+0}{2}=-10{,}0\\ \\mu\\text{C}$.",
    "Depois B ($-10{,}0\\ \\mu\\text{C}$) encosta em C ($50{,}0\\ \\mu\\text{C}$): cada uma fica com $\\dfrac{-10{,}0+50{,}0}{2}=20{,}0\\ \\mu\\text{C}$.",
    "Logo, a carga final de B é $20{,}0\\ \\mu\\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 2014
  "800004836": [
    "Olhando de cima, os raios que saem do fundo refratam ao passar da água para o ar e chegam aos olhos como se viessem de um ponto mais raso: é a profundidade aparente.",
    "Na visada perpendicular, $\\dfrac{\\text{profundidade aparente}}{\\text{profundidade real}}=\\dfrac{n_{ar}}{n_{água}}=\\dfrac{1}{4/3}=\\dfrac{3}{4}$.",
    "A profundidade aparente é $3{,}00\\times\\dfrac{3}{4}=2{,}25\\ \\text{m}$, ou seja, o fundo parece $3{,}00-2{,}25=0{,}75\\ \\text{m}$ mais próximo: **alternativa C**",
  ],
  // MACKENZIE 2014
  "800061690": [
    "A energia da queda por unidade de massa é $gh=10\\times2{,}10=21\\ \\text{J/kg}$, e $80\\%$ dela vira calor na panela: $0{,}80\\times21=16{,}8\\ \\text{J/kg}$.",
    "O calor específico, passando para quilograma, é $100\\ \\text{cal/kg}$ por grau, ou $100\\times4{,}2=420\\ \\text{J/kg}$ por grau Celsius.",
    "A elevação de temperatura é $\\Delta T=\\dfrac{16{,}8}{420}=0{,}04\\ ^\\circ\\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 2012
  "800015611": [
    "Nordeste e sudeste são direções perpendiculares, então os dois deslocamentos formam os catetos de um triângulo retângulo.",
    "O deslocamento resultante é a hipotenusa: $\\sqrt{120^2+160^2}=\\sqrt{40000}=200\\ \\text{km}$.",
    "Em um quarto de hora ($0{,}25\\ \\text{h}$), a velocidade vetorial média é $\\dfrac{200}{0{,}25}=800\\ \\text{km/h}$: **alternativa E**",
  ],
  // MACKENZIE 2012
  "800061691": [
    "Primeiro converta a variação de temperatura: de $212\\ ^\\circ\\text{F}$ a $392\\ ^\\circ\\text{F}$ são $180\\ ^\\circ\\text{F}$ de variação, que correspondem a $180\\times\\dfrac{5}{9}=100\\ ^\\circ\\text{C}$.",
    "O calor recebido é $Q=mc\\Delta T=1000\\times0{,}215\\times100=21500\\ \\text{cal}$.",
    "Em joules, $Q=21500\\times4{,}2\\approx90300\\ \\text{J}\\approx90\\ \\text{kJ}$: **alternativa B**",
  ],
  // MACKENZIE 2010
  "800003752": [
    "A chapa de $1\\ \\text{m}^2=10^6\\ \\text{mm}^2$ dilatou $0{,}36\\ \\text{mm}^2$: a dilatação relativa da área é $\\dfrac{0{,}36}{10^6}=3{,}6\\times10^{-7}$, que corresponde a $2\\alpha\\Delta T$.",
    "Para o volume, a dilatação relativa é $3\\alpha\\Delta T$, ou seja, $\\dfrac{3}{2}$ da relativa da área: $1{,}5\\times3{,}6\\times10^{-7}=5{,}4\\times10^{-7}$.",
    "O cubo tem $1\\ \\text{dm}^3=10^6\\ \\text{mm}^3$, logo dilata $5{,}4\\times10^{-7}\\times10^6=0{,}54\\ \\text{mm}^3$: **alternativa B**",
  ],
  // MACKENZIE 2010
  "800003792": [
    "Converta a temperatura final: $176\\ ^\\circ\\text{F}$ corresponde a $\\dfrac{(176-32)\\times5}{9}=80\\ ^\\circ\\text{C}$, então a placa aqueceu $\\Delta T=80-(-20)=100\\ ^\\circ\\text{C}$.",
    "Na dilatação superficial, $\\beta=2\\alpha=4\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$ e $\\Delta A=A_0\\,\\beta\\,\\Delta T=2{,}4\\times4\\times10^{-5}\\times100=9{,}6\\times10^{-3}\\ \\text{m}^2$.",
    "Convertendo, $9{,}6\\times10^{-3}\\ \\text{m}^2=96\\ \\text{cm}^2$: **alternativa C**",
  ],
  // MACKENZIE 2010
  "800003965": [
    "Afastando o corpo da parede, a mola estica e puxa de volta; o equilíbrio se mantém enquanto o atrito estático consegue segurar essa puxada.",
    "O atrito máximo é $f_{at}=\\mu N=0{,}4\\times30=12\\ \\text{N}$, e a força da mola é $F=kx=20\\,x$: no limite, $20\\,x=12$, ou seja, $x=0{,}60\\ \\text{m}$ de deformação.",
    "Somando o comprimento natural de $20\\ \\text{cm}$, a maior distância da parede é $20+60=80\\ \\text{cm}$: **alternativa C**",
  ],
  // MACKENZIE 2010
  "800003966": [
    "O bloco só começa a deslizar quando a tração do fio, igual ao peso do balde com água, vencer o atrito estático máximo com o solo.",
    "O atrito máximo é $f_{at}=\\mu_E\\,m_{bloco}\\,g=0{,}4\\times12\\times10=48\\ \\text{N}$, o que exige massa total suspensa de $\\dfrac{48}{10}=4{,}8\\ \\text{kg}$.",
    "Descontando os $0{,}4\\ \\text{kg}$ do balde, são $4{,}4\\ \\text{kg}$ de água, ou $4{,}4\\ \\text{L}$; com vazão de $0{,}2\\ \\text{L/s}$, o tempo é $\\dfrac{4{,}4}{0{,}2}=22\\ \\text{s}$: **alternativa A**",
  ],
  // MACKENZIE 2010
  "800004837": [
    "Ao mudar de meio, a luz mantém a frequência — quem manda nela é a fonte, não o meio.",
    "Passando da água ($n=1{,}3$) para o ar ($n=1{,}0$), a velocidade aumenta, pois $v=\\dfrac{c}{n}$.",
    "Como $v=\\lambda f$ e $f$ não muda, o comprimento de onda aumenta junto com a velocidade: **alternativa E**",
  ],
  // MACKENZIE 2010
  "800005853": [
    "Leia os pontos fixos nas figuras: no gelo ($0\\ ^\\circ\\text{C}$), A marca $10\\ ^\\circ\\text{A}$ e B marca $-10\\ ^\\circ\\text{B}$; na ebulição ($100\\ ^\\circ\\text{C}$), A marca $80\\ ^\\circ\\text{A}$ e B marca $90\\ ^\\circ\\text{B}$.",
    "A ideia é a fração do caminho entre gelo e ebulição: A sobe $70$ graus nesse intervalo e, marcando $17\\ ^\\circ\\text{A}$, está $7$ graus acima do gelo, ou seja, $\\dfrac{7}{70}=\\dfrac{1}{10}$ do caminho.",
    "Um décimo do intervalo em Celsius é $\\dfrac{1}{10}\\cdot100=10\\ ^\\circ\\text{C}$; em B, que sobe $100$ graus no intervalo, um décimo são $10$ graus a partir de $-10$, chegando a $0\\ ^\\circ\\text{B}$.",
    "Portanto, B indica $0\\ ^\\circ\\text{B}$ e Celsius indica $10\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // MACKENZIE 2010
  "800037450": [
    "Energia potencial é escalar: some a contribuição de cada carga, sem se preocupar com direção. A carga $q_3$, no vértice do ângulo reto, está a $3{,}00\\ \\text{mm}$ de $q_1$ e também de $q_2$ (os catetos).",
    "Então $E_p=\\dfrac{kq_3}{d}(q_1+q_2)$, com $d=3{,}00\\times10^{-3}\\ \\text{m}$.",
    "Substituindo: $E_p=\\dfrac{9\\times10^9\\cdot1{,}00\\times10^{-6}}{3{,}00\\times10^{-3}}(3{,}00+4{,}00)\\times10^{-6}=21{,}0\\ \\text{J}$.",
    "A energia potencial adquirida é $21{,}0\\ \\text{J}$: **alternativa C**",
  ],
  // MACKENZIE 2010
  "800037451": [
    "A carga positiva 'desce' do potencial maior para o menor, e a energia potencial elétrica perdida vira energia cinética.",
    "A perda é $q(V_A-V_B)=40\\times10^{-6}\\cdot(300-100)=8\\times10^{-3}\\ \\text{J}$.",
    "Igualando à energia cinética, com $m=1\\ \\text{g}=10^{-3}\\ \\text{kg}$: $\\dfrac{1}{2}\\cdot10^{-3}v^2=8\\times10^{-3}$, logo $v^2=16$.",
    "Portanto, $v=4\\ \\text{m/s}$ ao chocar-se com o anteparo: **alternativa A**",
  ],
  // MACKENZIE 2009
  "800003585": [
    "Na figura, a placa de cima é positiva e a de baixo, negativa: o campo aponta para baixo ($-y$) e o próton, positivo, acelera para baixo, mantendo a velocidade horizontal.",
    "O campo entre as placas vale $E=\\dfrac{U}{d}=\\dfrac{1{,}67\\times10^3}{1{,}00\\times10^{-3}}=1{,}67\\times10^6\\ \\text{V/m}$, e a aceleração vertical é $a=\\dfrac{qE}{m}=\\dfrac{1{,}60\\times10^{-19}\\cdot1{,}67\\times10^6}{1{,}67\\times10^{-27}}=1{,}60\\times10^{14}\\ \\text{m/s}^2$.",
    "Da energia inicial, $\\dfrac{1}{2}mv_x^2=0{,}334\\ \\text{MeV}=0{,}334\\times1{,}6\\times10^{-13}\\ \\text{J}$, sai $v_x=8{,}0\\times10^6\\ \\text{m/s}$; para avançar $x=4{,}00\\ \\text{mm}$, o tempo é $t=\\dfrac{4{,}00\\times10^{-3}}{8{,}0\\times10^6}=5{,}0\\times10^{-10}\\ \\text{s}$.",
    "Nesse tempo, a queda é $y=-\\dfrac{1}{2}at^2=-\\dfrac{1}{2}\\cdot1{,}60\\times10^{14}\\cdot(5{,}0\\times10^{-10})^2=-2{,}0\\times10^{-5}\\ \\text{m}=-20{,}0\\ \\mu\\text{m}$: **alternativa E**",
  ],
  // MACKENZIE 2009
  "800003785": [
    "Os dois fios partem do mesmo comprimento; a diferença final vem só de um dilatar mais que o outro: $\\Delta L_2-\\Delta L_1=L_0(\\alpha_2-\\alpha_1)\\Delta T$.",
    "A diferença de coeficientes é $(2{,}6-1{,}0)\\times10^{-5}=1{,}6\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "Logo $8{,}0\\times10^{-3}=10{,}000\\cdot1{,}6\\times10^{-5}\\cdot\\Delta T$, ou seja, $\\Delta T=\\dfrac{8{,}0\\times10^{-3}}{1{,}6\\times10^{-4}}=50\\ ^\\circ\\text{C}$.",
    "A variação de temperatura necessária é $50\\ ^\\circ\\text{C}$: **alternativa C**",
  ],
  // MACKENZIE 2009
  "800037455": [
    "Na malha da figura, cada quadradinho tem $1\\ \\text{cm}$: o ponto A está a $2\\ \\text{cm}$ da carga Q e o ponto B, a $3\\ \\text{cm}$.",
    "O trabalho (em módulo) para levar a carga de $2\\ \\mu\\text{C}$ de A até B é $q|V_B-V_A|=qkQ\\left|\\dfrac{1}{r_B}-\\dfrac{1}{r_A}\\right|$.",
    "Substituindo: $9=2\\times10^{-6}\\cdot9\\times10^9\\cdot Q\\left(\\dfrac{1}{0{,}02}-\\dfrac{1}{0{,}03}\\right)=3\\times10^5\\,Q$, donde $Q=3\\times10^{-5}\\ \\text{C}$.",
    "Portanto, $Q=30\\ \\mu\\text{C}$: **alternativa C**",
  ],
  // MACKENZIE 2008
  "800004193": [
    "Enquanto o corpo 1 descreve o arco BC, ele está em movimento circular de raio $R$ com velocidade $v_1$: a resultante das forças aponta para o centro da circunferência.",
    "A intensidade dessa resultante centrípeta é sempre $F_C=\\dfrac{mv_1^2}{R}$, com $m$ a massa do corpo 1 — os dados de ângulo não entram nessa intensidade.",
    "Logo, $F_C=\\dfrac{m\\cdot v_1^2}{R}$: **alternativa E**",
  ],
  // MACKENZIE 2008
  "800004352": [
    "Para uma carga puntiforme, $V=\\dfrac{kQ}{r}$ e $E=\\dfrac{kQ}{r^2}$: dividindo um pelo outro, $\\dfrac{V}{E}=r$, a distância até a carga aparece sozinha.",
    "Assim, $r=\\dfrac{18\\times10^3}{9{,}0\\times10^3}=2{,}0\\ \\text{m}$.",
    "Voltando ao potencial: $Q=\\dfrac{Vr}{k}=\\dfrac{18\\times10^3\\cdot2{,}0}{9\\times10^9}=4{,}0\\times10^{-6}\\ \\text{C}$.",
    "Portanto, a carga vale $4{,}0\\ \\mu\\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 2008
  "800015515": [
    "Primeiro converta a leitura inicial: $122\\ ^\\circ\\text{F}$ corresponde a $\\dfrac{122-32}{1{,}8}=50\\ ^\\circ\\text{C}$, e a ebulição ao nível do mar é $100\\ ^\\circ\\text{C}$ — faltam $50\\ ^\\circ\\text{C}$.",
    "São $2{,}0$ litros, ou seja, $2000\\ \\text{g}$ de água: o calor necessário é $Q=mc\\Delta T=2000\\cdot1{,}0\\cdot50=1{,}0\\times10^5\\ \\text{cal}=4{,}2\\times10^5\\ \\text{J}$.",
    "Com potência útil de $1{,}0\\ \\text{kW}=1000\\ \\text{J/s}$, o tempo é $\\Delta t=\\dfrac{4{,}2\\times10^5}{1000}=420\\ \\text{s}$.",
    "Ou seja, $420\\ \\text{s}=7\\ \\text{min}$: **alternativa D**",
  ],
  // MACKENZIE 2008
  "800037330": [
    "No baricentro, a partícula está a $\\dfrac{2}{3}$ da altura de cada vértice: $d=\\dfrac{2}{3}\\cdot45\\ \\text{cm}=30\\ \\text{cm}$. A resultante que a acelera vale $F=ma=10^{-3}\\cdot5{,}0\\times10^2=0{,}50\\ \\text{N}$, no sentido de A para M.",
    "As cargas negativas $Q_B$ e $Q_C$ atraem a partícula positiva: cada força vale $\\dfrac{k\\cdot2{,}0\\times10^{-6}\\cdot1{,}0\\times10^{-6}}{(0{,}30)^2}=0{,}20\\ \\text{N}$, e sua componente ao longo da altura é $0{,}20\\cos60^\\circ=0{,}10\\ \\text{N}$; juntas, contribuem com $0{,}20\\ \\text{N}$ no sentido de A para M.",
    "Faltam $0{,}50-0{,}20=0{,}30\\ \\text{N}$ vindos da carga em A, empurrando a partícula para longe de A — logo $Q_A$ é positiva, com $\\dfrac{kQ_A\\cdot1{,}0\\times10^{-6}}{(0{,}30)^2}=0{,}30$.",
    "Resolvendo, $Q_A=\\dfrac{0{,}30\\cdot0{,}09}{9\\times10^9\\cdot10^{-6}}=3{,}0\\times10^{-6}\\ \\text{C}$, isto é, $Q_A=+3{,}0\\ \\mu\\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 2003
  "800003786": [
    "As barras partem iguais; ao aquecer, a diferença de comprimento é só a diferença das dilatações: $\\Delta L=L_0(\\alpha_1-\\alpha_2)\\Delta T$.",
    "A diferença de coeficientes é $(2{,}2-1{,}7)\\times10^{-5}=0{,}5\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$ e $\\Delta T=100\\ ^\\circ\\text{C}$.",
    "Logo $1\\times10^{-3}=L_0\\cdot0{,}5\\times10^{-5}\\cdot100=L_0\\cdot5\\times10^{-4}$, donde $L_0=2{,}0\\ \\text{m}$.",
    "O comprimento inicial das barras era $2{,}0\\ \\text{m}$: **alternativa E**",
  ],
  // MACKENZIE 2003
  "800003796": [
    "Esferas idênticas em contato dividem a carga igualmente: a carga total $4{,}8\\times10^{-9}\\ \\text{C}$ se reparte, e cada esfera fica com $2{,}4\\times10^{-9}\\ \\text{C}$.",
    "A esfera E2 perdeu $4{,}8\\times10^{-9}-2{,}4\\times10^{-9}=2{,}4\\times10^{-9}\\ \\text{C}$ de carga positiva — na prática, quem se move são elétrons: E2 recebeu elétrons de E1 (prótons não se transferem).",
    "O número de elétrons é $n=\\dfrac{2{,}4\\times10^{-9}}{1{,}6\\times10^{-19}}=1{,}5\\times10^{10}$.",
    "Portanto, E2 recebeu $1{,}5\\times10^{10}$ elétrons de E1: **alternativa C**",
  ],
  // MACKENZIE 2003
  "800003971": [
    "Velocidade constante significa resultante nula: ao longo da prancha, a tração equilibra a componente do peso mais o atrito, que aponta rampa abaixo porque o bloco sobe.",
    "Assim, $T=P\\sin30^\\circ+\\mu_c P\\cos30^\\circ$, com $T=0{,}57P$ e $\\sin30^\\circ=0{,}50$.",
    "Cancelando $P$: $0{,}57=0{,}50+\\mu_c\\cdot0{,}87$, logo $\\mu_c=\\dfrac{0{,}07}{0{,}87}\\approx0{,}08$ (o ritmo de $1{,}00\\ \\text{m}$ a cada $4{,}0\\ \\text{s}$ só confirma o movimento uniforme).",
    "O coeficiente de atrito dinâmico é aproximadamente $0{,}08$: **alternativa E**",
  ],
  // MACKENZIE 2003
  "800004336": [
    "A energia potencial do par de cargas é $E_p=\\dfrac{kQq}{d}$, com $d=40\\ \\text{cm}=0{,}40\\ \\text{m}$ e $q=2{,}0\\ \\mu\\text{C}$.",
    "Substituindo: $0{,}54=\\dfrac{9\\times10^9\\cdot Q\\cdot2{,}0\\times10^{-6}}{0{,}40}=4{,}5\\times10^4\\,Q$.",
    "Logo $Q=\\dfrac{0{,}54}{4{,}5\\times10^4}=1{,}2\\times10^{-5}\\ \\text{C}=12\\ \\mu\\text{C}$.",
    "A carga do corpúsculo é $12\\ \\mu\\text{C}$: **alternativa B**",
  ],
  // MACKENZIE 2003
  "800004838": [
    "Cuidado: na figura, $\\alpha$ e $\\beta$ são medidos em relação à superfície de separação, e não à normal. Os ângulos com a normal são $90^\\circ-\\alpha$ (incidência) e $90^\\circ-\\beta$ (refração).",
    "Como $\\alpha<\\beta$, o ângulo de incidência é maior que o de refração: o raio se aproxima da normal ao entrar no meio B, sinal de meio mais refringente.",
    "Pela lei de Snell, $n_A\\sin(90^\\circ-\\alpha)=n_B\\sin(90^\\circ-\\beta)$ dá $n_B>n_A$; como $n=\\dfrac{c}{v}$, a velocidade é menor em B.",
    "Portanto, no meio A a velocidade de propagação da luz é maior que no meio B: **alternativa C**",
  ],
  // MACKENZIE 2003
  "800005855": [
    "A coluna sobe proporcionalmente à variação de temperatura: $2{,}7\\ \\text{cm}$ para $3{,}6\\ ^\\circ\\text{C}$ são $\\dfrac{2{,}7}{3{,}6}=0{,}75\\ \\text{cm}$ por grau Celsius.",
    "Um aquecimento de $3{,}6\\ ^\\circ\\text{F}$ é um intervalo menor: como $\\Delta T_F=1{,}8\\,\\Delta T_C$, ele equivale a $\\dfrac{3{,}6}{1{,}8}=2{,}0\\ ^\\circ\\text{C}$.",
    "A subida é então $2{,}0\\cdot0{,}75=1{,}5\\ \\text{cm}$.",
    "A coluna subiria $1{,}5\\ \\text{cm}$: **alternativa E**",
  ],
  // MACKENZIE 2003
  "800015497": [
    "Os dois carros chegam ao cruzamento C ao mesmo tempo: o tempo de A é o tempo de B.",
    "Pela figura, A percorre $50\\ \\text{m}$ a $20\\ \\text{m/s}$: $\\Delta t=\\dfrac{50}{20}=2{,}5\\ \\text{s}$.",
    "Nesse tempo, B percorre os $30\\ \\text{m}$ da figura: $v_B=\\dfrac{30}{2{,}5}=12\\ \\text{m/s}$.",
    "A velocidade escalar de B é $12\\ \\text{m/s}$: **alternativa A**",
  ],
  // MACKENZIE 2001
  "800003749": [
    "O furo dilata como se fosse feito do próprio material da placa: é a área do furo que cresce, enquanto o disco, mantido a $10\\ ^\\circ\\text{C}$, não muda.",
    "A área inicial do furo é $A=\\pi(10\\ \\text{cm})^2=100\\pi\\ \\text{cm}^2$, o coeficiente superficial é $\\beta=2\\alpha=2{,}0\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$ e $\\Delta T=510-10=500\\ ^\\circ\\text{C}$.",
    "O aumento de área é $\\Delta A=A\\beta\\Delta T=100\\pi\\cdot2{,}0\\times10^{-5}\\cdot500=\\pi\\approx3{,}14\\ \\text{cm}^2$, que é justamente a área da coroa de folga.",
    "A folga tem área de $3{,}14\\ \\text{cm}^2$: **alternativa E**",
  ],
  // MACKENZIE 2001
  "800003787": [
    "Aquecida, a régua dilata e suas divisões ficam mais espaçadas: o erro relativo da medida é a própria dilatação relativa da régua, $\\dfrac{\\Delta L}{L}=\\alpha\\Delta T$.",
    "O erro de $0{,}05$% corresponde a $\\dfrac{\\Delta L}{L}=5\\times10^{-4}$.",
    "Logo $5\\times10^{-4}=2{,}0\\times10^{-5}\\cdot\\Delta T$, ou seja, $\\Delta T=25\\ ^\\circ\\text{C}$ acima da aferição.",
    "A medida foi feita a $20+25=45\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // MACKENZIE 2001
  "800003847": [
    "Na figura, $C_3$ está a $30\\ \\text{cm}$ de $C_1$ e de $C_2$, com ângulo de $120^\\circ$ em $C_3$. Cada carga fixa repele $C_3$ com força $F=\\dfrac{kq^2}{d^2}=\\dfrac{9{,}0\\times10^9\\cdot(1{,}0\\times10^{-6})^2}{(0{,}30)^2}=0{,}10\\ \\text{N}$.",
    "As duas forças iguais formam $120^\\circ$ entre si; pela regra do paralelogramo, a resultante tem o mesmo módulo de cada uma, $0{,}10\\ \\text{N}$, apontando para cima, na bissetriz.",
    "No equilíbrio, essa resultante sustenta o peso: $mg=0{,}10$, com $g=10\\ \\text{m/s}^2$.",
    "Logo $m=\\dfrac{0{,}10}{10}=0{,}010\\ \\text{kg}=10\\ \\text{g}$: **alternativa A**",
  ],
  // MACKENZIE 2001
  "800003972": [
    "Pela figura, $AB=2{,}0\\ \\text{m}$ e o choque é no ponto médio C: cada caixa percorre $1{,}0\\ \\text{m}$ até colidir, partindo a $7{,}2\\ \\text{km/h}=2{,}0\\ \\text{m/s}$.",
    "No choque, a velocidade de uma em relação à outra é $7{,}2\\ \\text{km/h}=2{,}0\\ \\text{m/s}$; por simetria, cada uma está a $1{,}0\\ \\text{m/s}$ (a velocidade relativa é a soma dos módulos).",
    "O atrito desacelera cada caixa de $2{,}0$ para $1{,}0\\ \\text{m/s}$ em $1{,}0\\ \\text{m}$: $v^2=v_0^2-2a\\Delta s$ dá $1=4-2a$, ou seja, $a=1{,}5\\ \\text{m/s}^2$.",
    "Como $a=\\mu_C g$, vem $\\mu_C=\\dfrac{1{,}5}{10}=0{,}15$: **alternativa C**",
  ],
  // MACKENZIE 2001
  "800004102": [
    "Contra a correnteza, a velocidade em relação às margens é $v-c$; a favor, é $v+c$. A mesma distância nos dois sentidos dá as duas velocidades.",
    "Na subida: $1\\ \\text{h}\\ 18\\ \\text{min}=1{,}3\\ \\text{h}$, logo $v-c=\\dfrac{2{,}34}{1{,}3}=1{,}8\\ \\text{km/h}$. Na descida: $26\\ \\text{min}=\\dfrac{26}{60}\\ \\text{h}$, logo $v+c=\\dfrac{2{,}34}{26/60}=5{,}4\\ \\text{km/h}$.",
    "Subtraindo as duas: $2c=5{,}4-1{,}8=3{,}6\\ \\text{km/h}$.",
    "Portanto, a correnteza tem $c=1{,}8\\ \\text{km/h}$: **alternativa E**",
  ],
  // MACKENZIE 2001
  "800004337": [
    "Pela figura, A está a $3\\ \\text{cm}$ da carga Q e B está $6\\ \\text{cm}$ além de A, ou seja, a $9\\ \\text{cm}$ de Q.",
    "O trabalho da força elétrica de A até B é $\\tau=q(V_A-V_B)=qkQ\\left(\\dfrac{1}{0{,}03}-\\dfrac{1}{0{,}09}\\right)=1{,}0\\times10^{-6}\\cdot9\\times10^9\\cdot Q\\cdot\\dfrac{200}{9}=2{,}0\\times10^5\\,Q$.",
    "Esse trabalho iguala o do peso na queda de $40\\ \\text{m}$: $mgh=1{,}0\\times10^{-3}\\cdot10\\cdot40=0{,}40\\ \\text{J}$.",
    "Logo $Q=\\dfrac{0{,}40}{2{,}0\\times10^5}=2{,}0\\times10^{-6}\\ \\text{C}=2{,}0\\ \\mu\\text{C}$: **alternativa B**",
  ],
  // MACKENZIE 2001
  "800005023": [
    "Com a chave k aberta, o ramo da direita está desligado e só existe a malha da esquerda: os geradores de $12\\ \\text{V}$ e $6\\ \\text{V}$ estão em oposição, restando $12-6=6\\ \\text{V}$ sobre $1+2+R$ ohms.",
    "Como o amperímetro marca $i=1\\ \\text{A}$, vem $1=\\dfrac{6}{3+R}$, donde $R=3\\ \\Omega$.",
    "Com k fechada, chame de $U$ a tensão do nó superior central em relação ao fio inferior comum. As correntes que saem desse nó pelos três ramos são $\\dfrac{U-12}{3}$ (esquerda, pelo amperímetro), $\\dfrac{U-6}{3}$ (centro, por R) e $\\dfrac{U+26}{6}$ (direita, $2+4\\ \\Omega$ com o gerador de $26\\ \\text{V}$), e a soma delas é zero.",
    "Resolvendo $\\dfrac{U-12}{3}+\\dfrac{U-6}{3}+\\dfrac{U+26}{6}=0$, obtém-se $U=2\\ \\text{V}$; a corrente no ramo do amperímetro tem módulo $\\dfrac{12-2}{3}=\\dfrac{10}{3}\\ \\text{A}$.",
    "Portanto, o amperímetro assinalará $\\dfrac{10}{3}i$: **alternativa E**",
  ],
  // MACKENZIE 1999
  "800003754": [
    "Dente e restauração sofrem juntos as variações de temperatura dos alimentos: se um dilatar mais que o outro, surgem tensões na interface, que podem trincar ou quebrar o dente.",
    "Para não haver tensão, os dois devem variar de volume na mesma proporção, qualquer que seja a temperatura.",
    "Isso exige coeficientes de dilatação volumétrica iguais para o material de restauração e para o dente: **alternativa A**",
  ],
  // MACKENZIE 1999
  "800003788": [
    "Leia o gráfico: a $0\\ ^\\circ\\text{C}$ a haste mede $20{,}00\\ \\text{cm}$ e a $100\\ ^\\circ\\text{C}$ mede $20{,}04\\ \\text{cm}$, ou seja, dilatou $\\Delta L=0{,}04\\ \\text{cm}$.",
    "Da dilatação linear, $\\Delta L=L_0\\alpha\\Delta T$: $0{,}04=20{,}00\\cdot\\alpha\\cdot100$.",
    "Logo $\\alpha=\\dfrac{0{,}04}{2000}=2{,}0\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "O coeficiente de dilatação linear da prata é $2{,}0\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$: **alternativa C**",
  ],
  // MACKENZIE 1999
  "800004065": [
    "Leia um ponto do gráfico: a $d=1{,}0\\times10^{-2}\\ \\text{m}$, o campo vale $E=28{,}8\\times10^{4}\\ \\text{V/m}$ (confere com o outro ponto: triplicando $d$, $E$ cai para um nono, $3{,}2\\times10^{4}\\ \\text{V/m}$).",
    "Para uma carga puntiforme, $E=\\dfrac{k_0 Q}{d^2}$, logo $Q=\\dfrac{Ed^2}{k_0}=\\dfrac{28{,}8\\times10^{4}\\cdot(1{,}0\\times10^{-2})^2}{9\\times10^{9}}=3{,}2\\times10^{-9}\\ \\text{C}$.",
    "Como a esfera está eletrizada positivamente, faltam elétrons: o excesso é de prótons, em número $n=\\dfrac{Q}{e}=\\dfrac{3{,}2\\times10^{-9}}{1{,}6\\times10^{-19}}=2\\times10^{10}$.",
    "Portanto, há um excesso de $2\\times10^{10}$ prótons em relação ao número de elétrons: **alternativa D**",
  ],
  // MACKENZIE 1999
  "800004144": [
    "Velocidade em relação à rua é soma vetorial: velocidade do ônibus em relação à rua mais velocidade do passageiro em relação ao ônibus.",
    "Pela figura, o passageiro caminha em sentido oposto ao do deslocamento do ônibus, então os módulos se subtraem em vez de se somarem.",
    "Como $v_1>v_2$, o passageiro ainda avança no sentido do ônibus, com módulo $v_1-v_2$ em relação a qualquer ponto fixo da rua, como o ponto B.",
    "Logo, o módulo pedido é $v_1-v_2$: **alternativa B**",
  ],
  // MACKENZIE 1998
  "800003669": [
    "Decomponha os vetores: os dois horizontais apontam para a direita com módulo $8\\ \\text{u}$ cada um, somando $16\\ \\text{u}$ nessa direção.",
    "Os quatro vetores inclinados fazem $60^\\circ$ com a horizontal; a componente horizontal de cada um é $8\\cos60^\\circ=4\\ \\text{u}$, e todos apontam para a direita, somando $4\\cdot4=16\\ \\text{u}$.",
    "As componentes verticais se cancelam aos pares (dois para cima e dois para baixo, com o mesmo módulo).",
    "A resultante é horizontal, de módulo $16+16=32\\ \\text{u}$: **alternativa B**",
  ],
  // MACKENZIE 1998
  "800003789": [
    "Mesmo material e mesma variação de temperatura: a dilatação $\\Delta\\ell=\\ell_0\\alpha\\Delta\\theta$ é proporcional ao comprimento inicial de cada barra.",
    "Como $\\dfrac{\\ell_A}{\\ell_B}=0{,}75$, a barra B é mais comprida e dilata mais, na razão inversa: $\\Delta\\ell_B=\\dfrac{\\Delta\\ell_A}{0{,}75}$.",
    "Substituindo, $\\Delta\\ell_B=\\dfrac{0{,}3\\ \\text{cm}}{0{,}75}=0{,}40\\ \\text{cm}$.",
    "O aumento do comprimento da barra B foi de $0{,}40\\ \\text{cm}$: **alternativa A**",
  ],
  // MACKENZIE 1998
  "800004194": [
    "É um pêndulo cônico: a tração do fio se decompõe em componente vertical, que equilibra o peso, e componente horizontal, que faz o papel de resultante centrípeta.",
    "Dividindo as duas componentes, $\\tan60^\\circ=\\dfrac{m\\omega^2 r}{mg}$, com o ângulo de $60^\\circ$ da figura e o raio da trajetória $r=0{,}1\\sqrt{3}\\ \\text{m}$.",
    "Logo $\\omega^2=\\dfrac{g\\tan60^\\circ}{r}=\\dfrac{10\\cdot\\sqrt{3}}{0{,}1\\sqrt{3}}=100$, ou seja, $\\omega=10\\ \\text{rad/s}$.",
    "A velocidade angular do disco é $10\\ \\text{rad/s}$: **alternativa E**",
  ],
  // MACKENZIE 1998
  "800004295": [
    "Os estados A e B estão sobre a mesma isoterma, a de $300\\ \\text{K}$ indicada no diagrama: em A, $P=2\\ \\text{atm}$ e $V=1\\ \\text{litro}$; em B, $P=1\\ \\text{atm}$.",
    "De B para C o volume não muda (transformação isocórica) e a pressão dobra, de $1$ para $2\\ \\text{atm}$; a temperatura absoluta dobra junto.",
    "Assim, $T_C=2\\cdot300=600\\ \\text{K}$, que em Celsius é $600-273=327\\ ^\\circ\\text{C}$.",
    "A temperatura do gás no estado C é $327\\ ^\\circ\\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 1998
  "800004354": [
    "Para uma carga puntiforme, $E=\\dfrac{k|Q|}{d^2}$ e $V=\\dfrac{kQ}{d}$; comparando as duas, $V=E\\cdot d$ em cada ponto.",
    "Em A: $V_A=9{,}0\\times10^{5}\\cdot0{,}10=9{,}0\\times10^{4}\\ \\text{V}$. Em B: $V_B=1{,}0\\times10^{5}\\cdot0{,}30=3{,}0\\times10^{4}\\ \\text{V}$.",
    "A d.d.p. entre A e B é a diferença: $V_A-V_B=9{,}0\\times10^{4}-3{,}0\\times10^{4}=6{,}0\\times10^{4}\\ \\text{V}$.",
    "Portanto, a d.d.p. vale $6{,}0\\times10^{4}\\ \\text{V}$: **alternativa C**",
  ],
  // MACKENZIE 1998
  "800005025": [
    "Olhe o circuito como três ramos em paralelo entre A e B, e repare que os três são idênticos: um gerador ideal de $12\\ \\text{V}$ em série com um resistor de $3\\ \\Omega$, todos com o polo positivo voltado para o lado de A.",
    "Como os três ramos têm a mesma f.e.m., nenhum deles empurra corrente pelos outros: a corrente em cada resistor é nula e não há queda de tensão nos resistores.",
    "Sem queda nos resistores, a d.d.p. entre A e B é a própria f.e.m. de cada gerador: $U_{AB}=12\\ \\text{V}$.",
    "Logo, a d.d.p. entre A e B é $12\\ \\text{V}$: **alternativa C**",
  ],
  // MACKENZIE 1998
  "800005194": [
    "Com a chave em X, o gerador alimenta o resistor de $6{,}5\\ \\Omega$ em série com sua resistência interna de $1\\ \\Omega$: $\\varepsilon=i(6{,}5+1)=0{,}4\\cdot7{,}5=3{,}0\\ \\text{V}$.",
    "Com a chave em Y, o capacitor carrega até a corrente parar; sem corrente, não há queda na resistência interna e o capacitor fica com a f.e.m. inteira, $U=3{,}0\\ \\text{V}$.",
    "A energia armazenada é $E=\\dfrac{1}{2}CU^2=\\dfrac{1}{2}\\cdot1\\times10^{-9}\\cdot3{,}0^2=4{,}5\\times10^{-9}\\ \\text{J}$.",
    "Portanto, a energia no capacitor é $4{,}5\\times10^{-9}\\ \\text{J}$: **alternativa B**",
  ],
  // MACKENZIE 1998
  "800015522": [
    "Mesmo material e mesma variação de temperatura: a dilatação $\\Delta\\ell=\\ell_0\\alpha\\Delta\\theta$ é proporcional ao comprimento inicial de cada barra.",
    "Como $\\dfrac{\\ell_A}{\\ell_B}=0{,}75$, a barra B é mais comprida e dilata mais, na razão inversa: $\\Delta\\ell_B=\\dfrac{\\Delta\\ell_A}{0{,}75}$.",
    "Substituindo, $\\Delta\\ell_B=\\dfrac{0{,}3\\ \\text{cm}}{0{,}75}=0{,}40\\ \\text{cm}$.",
    "O aumento do comprimento da barra B foi de $0{,}40\\ \\text{cm}$: **alternativa A**",
  ],
  // MACKENZIE 1997
  "800003588": [
    "Separe os movimentos: na horizontal não há força, então o elétron atravessa as placas de comprimento $\\ell$ em $t=\\dfrac{\\ell}{v}$; na vertical, a força elétrica $eE$ produz aceleração $a=\\dfrac{eE}{m}$.",
    "Ele entra no meio da distância entre as placas e tangencia a placa superior ao sair, ou seja, desvia verticalmente $\\dfrac{d}{2}$ nesse tempo.",
    "Logo $\\dfrac{d}{2}=\\dfrac{1}{2}at^2=\\dfrac{1}{2}\\cdot\\dfrac{eE}{m}\\cdot\\dfrac{\\ell^2}{v^2}$, e isolando o campo, $E=\\dfrac{mdv^2}{e\\ell^2}$.",
    "A intensidade do campo elétrico é $E=\\dfrac{mdv^2}{e\\ell^2}$: **alternativa D**",
  ],
  // MACKENZIE 1997
  "800004195": [
    "O ponto B é o topo do looping de raio $r=0{,}2\\ \\text{m}$, ou seja, está a $0{,}4\\ \\text{m}$ de altura; o corpo partiu do repouso a $1{,}0\\ \\text{m}$.",
    "Conservando a energia, a descida líquida de $1{,}0-0{,}4=0{,}6\\ \\text{m}$ vira velocidade: $v_B^2=2g\\cdot0{,}6=12\\ \\text{m}^2/\\text{s}^2$.",
    "No topo, peso e normal apontam para o centro e somam a resultante centrípeta: $mg+N=\\dfrac{mv_B^2}{r}=\\dfrac{0{,}1\\cdot12}{0{,}2}=6{,}0\\ \\text{N}$; como $mg=1{,}0\\ \\text{N}$, vem $N=5{,}0\\ \\text{N}$.",
    "Pela ação e reação, é essa a força que o corpo exerce no trilho em B: **alternativa B**",
  ],
  // MACKENZIE 1997
  "800004196": [
    "Sem atrito, a energia mecânica se conserva: o corpo partiu do repouso a $1{,}0\\ \\text{m}$ de altura, e essa é a altura máxima que ele pode voltar a atingir.",
    "O ponto C está a $1{,}45\\ \\text{m}$, acima do ponto de partida; chegar lá exigiria ganhar energia do nada.",
    "Portanto, o corpo sobe a rampa até $1{,}0\\ \\text{m}$, para e volta, sem alcançar C.",
    "Logo, o corpo não chegará ao ponto C, devido à conservação da energia: **alternativa A**",
  ],
  // MACKENZIE 1997
  "800005107": [
    "No choque elástico entre A ($2\\ \\text{kg}$, $10\\ \\text{m/s}$) e B ($1\\ \\text{kg}$, parado), as velocidades depois são $v_A'=\\dfrac{2-1}{2+1}\\cdot10=\\dfrac{10}{3}\\ \\text{m/s}$ e $v_B'=\\dfrac{2\\cdot2}{2+1}\\cdot10=\\dfrac{40}{3}\\ \\text{m/s}$.",
    "B percorre os $4\\ \\text{m}$ até a parede em $t=\\dfrac{4}{40/3}=0{,}3\\ \\text{s}$; nesse tempo, A avança $\\dfrac{10}{3}\\cdot0{,}3=1{,}0\\ \\text{m}$.",
    "B bate na parede e volta com $\\dfrac{40}{3}\\ \\text{m/s}$ ao encontro de A: a distância entre eles é $4-1=3\\ \\text{m}$ e a velocidade de aproximação é $\\dfrac{40}{3}+\\dfrac{10}{3}=\\dfrac{50}{3}\\ \\text{m/s}$, levando $0{,}18\\ \\text{s}$, em que A anda mais $\\dfrac{10}{3}\\cdot0{,}18=0{,}6\\ \\text{m}$.",
    "Somando os dois trechos, A percorre $1{,}0+0{,}6=1{,}6\\ \\text{m}$ entre os dois choques com B: **alternativa D**",
  ],
  // MACKENZIE 1997
  "800005108": [
    "O choque da bala com o bloco é rápido, então a quantidade de movimento se conserva: $mv=(M+m)V$, ou seja, $0{,}5\\cdot200=10V$ e o conjunto sai com $V=10\\ \\text{m/s}$.",
    "Depois, essa energia cinética vira energia potencial elástica na compressão máxima da mola, que é a amplitude $A$ do MHS.",
    "Igualando, $\\dfrac{1}{2}\\cdot10\\cdot10^2=\\dfrac{1}{2}\\cdot1000\\cdot A^2$, isto é, $500=500A^2$ e $A=1{,}00\\ \\text{m}$.",
    "A amplitude do movimento harmônico simples é $1{,}00\\ \\text{m}$: **alternativa C**",
  ],
  // MACKENZIE 1997
  "800005195": [
    "Na superfície da esfera, $V=\\dfrac{k_0 Q}{R}$, logo a carga é $Q=\\dfrac{VR}{k_0}=\\dfrac{100\\cdot9{,}0\\times10^{-2}}{9\\times10^{9}}=1{,}0\\times10^{-9}\\ \\text{C}$.",
    "Essa mesma carga num capacitor de $1{,}0\\ \\text{nF}$ produz d.d.p. $U=\\dfrac{Q}{C}=\\dfrac{1{,}0\\times10^{-9}}{1{,}0\\times10^{-9}}=1{,}0\\ \\text{V}$ entre as placas.",
    "Com placas a $1{,}0\\ \\text{mm}$, o campo uniforme é $E=\\dfrac{U}{d}=\\dfrac{1{,}0}{1{,}0\\times10^{-3}}=1\\times10^{3}\\ \\text{V/m}$.",
    "Portanto, a intensidade do campo é $1\\times10^{3}\\ \\text{V/m}$: **alternativa D**",
  ],
  // MACKENZIE 1997
  "800015511": [
    "As duas cargas $Q_1$ e $Q_2$ repelem $q$ ao longo dos lados do triângulo, a $3{,}0\\ \\text{cm}$ de distância; as componentes horizontais se cancelam e as verticais, cada uma $F\\sin30^\\circ$, somam para cima.",
    "No equilíbrio, essa soma equilibra o peso: $2F\\sin30^\\circ=mg$, ou seja, $F=mg=0{,}010\\cdot10=0{,}10\\ \\text{N}$.",
    "Como $F=\\dfrac{k_0 Qq}{r^2}$, vem $q=\\dfrac{Fr^2}{k_0 Q}=\\dfrac{0{,}10\\cdot(3{,}0\\times10^{-2})^2}{9{,}0\\times10^{9}\\cdot1{,}0\\times10^{-7}}=1{,}0\\times10^{-7}\\ \\text{C}$.",
    "O valor da terceira carga é $1{,}0\\times10^{-7}\\ \\text{C}$: **alternativa A**",
  ],
  // MACKENZIE 1996
  "800003755": [
    "A dilatação linear relativa mede $\\alpha\\Delta\\theta$: se o comprimento cresce $0{,}1\\%$, então $\\alpha\\Delta\\theta=0{,}1\\%$ para essa variação de temperatura.",
    "Para o volume, o coeficiente é o triplo do linear, $\\gamma=3\\alpha$, pois o bloco dilata nas três dimensões.",
    "Com a mesma variação de temperatura, a dilatação volumétrica relativa é $\\gamma\\Delta\\theta=3\\cdot0{,}1\\%=0{,}3\\%$.",
    "Portanto, o volume aumenta $0{,}3\\%$: **alternativa B**",
  ],
  // MACKENZIE 1996
  "800003756": [
    "A barra aumentou $0{,}16\\%$ do comprimento ao variar $80\\ ^\\circ\\text{C}$: $\\alpha\\Delta\\theta=0{,}0016$, logo $\\alpha=\\dfrac{0{,}0016}{80}=2\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "O coeficiente de dilatação volumétrica é o triplo do linear: $\\gamma=3\\alpha$.",
    "Assim, $\\gamma=3\\cdot2\\times10^{-5}=6\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "O coeficiente volumétrico do material é $6\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$: **alternativa A**",
  ],
  // MACKENZIE 1996
  "800003790": [
    "A haste sai do gelo fundente ($0\\ ^\\circ\\text{C}$) para a água em ebulição ($100\\ ^\\circ\\text{C}$): a variação de temperatura é $\\Delta\\theta=100\\ ^\\circ\\text{C}$.",
    "A dilatação linear é $\\Delta\\ell=\\ell_0\\alpha\\Delta\\theta=50\\ \\text{cm}\\cdot1{,}2\\times10^{-5}\\cdot100=0{,}060\\ \\text{cm}$.",
    "Convertendo, $0{,}060\\ \\text{cm}=0{,}60\\ \\text{mm}$.",
    "A variação de comprimento da haste foi de $0{,}60\\ \\text{mm}$: **alternativa D**",
  ],
  // MACKENZIE 1996
  "800003791": [
    "Da primeira haste tiramos o coeficiente do metal: $2\\times10^{-2}\\ \\text{mm}$ de aumento em $1\\ \\text{m}$ para $1\\ ^\\circ\\text{C}$ significa $\\alpha=2\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "Para a segunda haste, $\\Delta\\ell=\\ell_0\\alpha\\Delta\\theta=0{,}80\\cdot2\\times10^{-5}\\cdot20=3{,}2\\times10^{-4}\\ \\text{m}$.",
    "Convertendo, $3{,}2\\times10^{-4}\\ \\text{m}=0{,}32\\ \\text{mm}$.",
    "O aumento de comprimento é $0{,}32\\ \\text{mm}$: **alternativa B**",
  ],
  // MACKENZIE 1996
  "800003973": [
    "O bloco A parte do repouso e percorre $45\\ \\text{cm}$ em $1{,}5\\ \\text{s}$: de $\\Delta s=\\dfrac{1}{2}at^2$, vem $0{,}45=\\dfrac{1}{2}a\\cdot1{,}5^2$, ou seja, $a=0{,}40\\ \\text{m/s}^2$.",
    "No sistema, quem puxa é o peso de B e quem freia é o atrito em A: $P_B-f_{at}=(m_A+m_B)a$.",
    "Substituindo, $20-\\mu\\cdot8\\cdot10=10\\cdot0{,}40$, logo $80\\mu=16$ e $\\mu=0{,}2$.",
    "O coeficiente de atrito cinético é $0{,}2$: **alternativa B**",
  ],
  // MACKENZIE 1996
  "800004064": [
    "O campo elétrico é a força por unidade de carga colocada no ponto: $E=\\dfrac{F}{q}$.",
    "Substituindo, $E=\\dfrac{1{,}2\\ \\text{N}}{4{,}0\\times10^{-6}\\ \\text{C}}=3{,}0\\times10^{5}\\ \\text{N/C}$.",
    "A intensidade do campo no ponto P é $3{,}0\\times10^{5}\\ \\text{N/C}$: **alternativa A**",
  ],
  // MACKENZIE 1996
  "800005862": [
    "Para variação de temperatura, não entra o $32$ da conversão: cada grau Celsius corresponde a $1{,}8$ grau Fahrenheit.",
    "A queda foi de $5{,}4$ graus Fahrenheit, ou seja, $\\Delta\\theta_C=\\dfrac{5{,}4}{1{,}8}=3{,}0\\ ^\\circ\\text{C}$.",
    "Na escala Celsius, a queda de temperatura foi de $3{,}0\\ ^\\circ\\text{C}$: **alternativa B**",
  ],
  // MACKENZIE 1996
  "800005863": [
    "A relação entre as leituras é linear: quando A varia de $22$ para $74$ (variação de $52$), B varia de $20$ para $70$ (variação de $50$), então $B-20=\\dfrac{50}{52}(A-22)$.",
    "Na temperatura em que os dois marcam o mesmo valor $x$, vale $x-20=\\dfrac{25}{26}(x-22)$, o que dá $26x-520=25x-550$ e $x=-30\\ ^\\circ\\text{C}$.",
    "Convertendo para kelvin, $T=-30+273=243\\ \\text{K}$.",
    "O valor comum corresponde a $243\\ \\text{K}$: **alternativa D**",
  ],
  // MACKENZIE 1996
  "800020384": [
    "Para a área, o coeficiente é o dobro do linear: $\\beta=2\\alpha=2\\cdot2{,}2\\times10^{-5}=4{,}4\\times10^{-5}\\ ^\\circ\\text{C}^{-1}$.",
    "A chapa vai de $20\\ ^\\circ\\text{C}$ a $270\\ ^\\circ\\text{C}$, uma variação de $\\Delta\\theta=250\\ ^\\circ\\text{C}$.",
    "A dilatação superficial relativa é $\\beta\\Delta\\theta=4{,}4\\times10^{-5}\\cdot250=0{,}011$, ou seja, $1{,}1\\%$.",
    "Portanto, a área aumenta $1{,}1\\%$ em relação à inicial: **alternativa B**",
  ],
  // EFOMM 2021
  "800064451": [
    "No pêndulo cônico, o fio fica inclinado: o raio da circunferência é $L/3$, então $\\sin\\theta=\\dfrac{L/3}{L}=\\dfrac{1}{3}$ e $\\cos\\theta=\\dfrac{2\\sqrt{2}}{3}$, onde $\\theta$ é o ângulo com a vertical.",
    "A tração se reparte: a componente vertical segura o peso, $T\\cos\\theta=mg$, e a horizontal faz o papel de centrípeta, $T\\sin\\theta=m\\omega^2\\dfrac{L}{3}$.",
    "Dividindo uma pela outra, $\\tan\\theta=\\dfrac{\\omega^2 L}{3g}$; como $\\tan\\theta=\\dfrac{1}{2\\sqrt{2}}$, vem $\\omega^2=\\dfrac{3g}{2\\sqrt{2}\\,L}$.",
    "O período é $T=\\dfrac{2\\pi}{\\omega}$, logo $T=\\left(\\dfrac{8\\sqrt{2}\\,\\pi^2 L}{3g}\\right)^{1/2}$: **alternativa A**",
  ],
  // EFOMM 2021
  "800066343": [
    "A amplitude é $A=20\\ \\text{cm}$, então $X=-10\\ \\text{cm}$ é o ponto $-A/2$: no círculo de referência, passar por $-A/2$ indo para a esquerda e voltar por $-A/2$ indo para a direita corresponde a varrer $120^\\circ$, ou seja, um terço do período.",
    "Como esse trecho levou $1\\ \\text{s}$, o período inteiro é $T=3\\ \\text{s}$ e $\\omega=\\dfrac{2\\pi}{T}=\\dfrac{2\\cdot 3}{3}=2\\ \\text{rad/s}$ (com $\\pi=3$).",
    "No sistema massa-mola, $\\omega^2=\\dfrac{k}{m}$, então $k=m\\omega^2=0{,}2\\cdot 2^2=0{,}8\\ \\text{N/m}$: **alternativa C**",
  ],
  // EFOMM 2021
  "800066709": [
    "A gravidade cai com o quadrado da distância ao centro do planeta: na superfície ela vale $g=\\dfrac{GM}{R^2}$.",
    "A uma altura $h$, a distância ao centro vira $R+h$, então $g'=\\dfrac{GM}{(R+h)^2}$.",
    "Dividindo as duas expressões, $GM$ cancela e sobra $g'=g\\dfrac{R^2}{(R+h)^2}$: **alternativa B**",
  ],
  // EFOMM 2020
  "800056756": [
    "Com $90^\\circ$ entre os fios, cada fio faz $45^\\circ$ com a vertical e a distância entre as esferas é a hipotenusa do triângulo isósceles: $d=D\\sqrt{2}=0{,}30\\sqrt{2}\\ \\text{m}$.",
    "A repulsão elétrica vale $F_e=\\dfrac{kq^2}{d^2}=\\dfrac{9{,}0\\cdot 10^9\\cdot (2{,}0\\cdot 10^{-6})^2}{(0{,}30\\sqrt{2})^2}=\\dfrac{0{,}036}{0{,}18}=0{,}20\\ \\text{N}$.",
    "No equilíbrio, o triângulo de forças dá $\\tan 45^\\circ=\\dfrac{F_e}{mg}$, ou seja, $mg=F_e=0{,}20\\ \\text{N}$.",
    "Com $g=10\\ \\text{m/s}^2$, $m=0{,}020\\ \\text{kg}=20\\ \\text{g}$: **alternativa A**",
  ],
  // EFOMM 2020
  "800060618": [
    "Primeiro, veja se o gelo derrete todo: aquecer o gelo até $0^\\circ\\text{C}$ pede $100\\cdot 0{,}53\\cdot 20=1060\\ \\text{cal}$ e derretê-lo pede $100\\cdot 79{,}5=7950\\ \\text{cal}$, total $9010\\ \\text{cal}$.",
    "A água, esfriando até $0^\\circ\\text{C}$, liberaria $300\\cdot 1{,}0\\cdot 65=19500\\ \\text{cal}$, bem mais que o necessário: o gelo derrete todo e sobra calor para aquecer a mistura.",
    "Chamando de $T$ a temperatura final, o balanço é $300(65-T)=9010+100T$, pois os $100\\ \\text{g}$ de gelo derretido também aquecem até $T$.",
    "Resolvendo, $400T=10490$, ou seja, $T\\approx 26^\\circ\\text{C}$: **alternativa D**",
  ],
  // EFOMM 2020
  "800060661": [
    "O bloco precisa de aceleração tangencial $a_t=\\alpha d$ (constante) e centrípeta $a_c=\\omega^2 d=(\\alpha t)^2 d$ (crescente); quem fornece as duas é o atrito, cuja resultante máxima é $\\mu g$.",
    "Ele começa a deslizar quando $\\sqrt{a_t^2+a_c^2}=\\mu g$, isto é, $\\alpha^2 d^2+\\alpha^4 t^4 d^2=\\mu^2 g^2$.",
    "Isolando o tempo, $t^4=\\dfrac{\\mu^2 g^2}{\\alpha^4 d^2}-\\dfrac{1}{\\alpha^2}=\\left(\\dfrac{\\mu g}{\\alpha^2 d}\\right)^2-\\dfrac{1}{\\alpha^2}$.",
    "Logo $t=\\left[\\left(\\dfrac{\\mu g}{\\alpha^2 d}\\right)^2-\\dfrac{1}{\\alpha^2}\\right]^{1/4}$: **alternativa D**",
  ],
  // EFOMM 2020
  "800061397": [
    "Em Carnot, as temperaturas entram em kelvin: fonte quente a $200+273=473\\ \\text{K}$ e fria a $100+273=373\\ \\text{K}$.",
    "O rendimento é $\\eta=1-\\dfrac{373}{473}=\\dfrac{100}{473}\\approx 0{,}21$: de cada $100\\ \\text{J}$ absorvidos, só uns $21\\ \\text{J}$ viram trabalho.",
    "Para entregar $200\\ \\text{J}$ de trabalho por segundo, ela precisa absorver $Q=\\dfrac{200}{\\eta}=200\\cdot\\dfrac{473}{100}=946\\ \\text{J}$ por segundo, aproximadamente $950\\ \\text{J}$: **alternativa E**",
  ],
  // EFOMM 2020
  "800062644": [
    "Ao desligar da fonte, a carga do capacitor de $150\\ \\text{pF}$ fica presa: $Q=150\\cdot 100=15000\\ \\text{pC}$.",
    "Ligado em paralelo com o desconhecido, essa mesma carga se reparte pelos dois, agora sob $60\\ \\text{V}$: $Q=(150+C)\\cdot 60$.",
    "Igualando, $150+C=\\dfrac{15000}{60}=250\\ \\text{pF}$, donde $C=100\\ \\text{pF}$: **alternativa C**",
  ],
  // EFOMM 2020
  "800063750": [
    "Pela figura, entram $1{,}0\\ \\text{A}$ pelo ramo de cima e $2{,}0\\ \\text{A}$ pelo ramo do meio, ambos para a esquerda; pela conservação da carga no nó da direita, o ramo de baixo carrega $3{,}0\\ \\text{A}$ para a direita.",
    "O resistor de $2{,}0\\ \\Omega$ do ramo de baixo fica então com $3{,}0\\cdot 2{,}0=6{,}0\\ \\text{V}$ entre os lados esquerdo e direito do circuito.",
    "No ramo do meio, essa mesma diferença é $E-2{,}0\\cdot 1{,}0=E-2{,}0$ (a fonte $E$ menos a queda no resistor de $1{,}0\\ \\Omega$), logo $E=8{,}0\\ \\text{V}$.",
    "No ramo de cima, $6{,}0=10{,}0-1{,}0\\cdot R$, donde $R=4{,}0\\ \\Omega$: **alternativa C**",
  ],
  // EFOMM 2020
  "800066344": [
    "Para o bloco acompanhar a mesa sem deslizar, o atrito precisa fornecer a aceleração máxima do MHS, $a_{\\text{máx}}=A\\omega^2$, e o atrito estático máximo vale $\\mu mg$.",
    "No limite, $A\\omega^2=\\mu g$, ou seja, $0{,}10\\,\\omega^2=0{,}6\\cdot 10=6$, donde $\\omega^2=60$ e $\\omega=2\\sqrt{15}\\ \\text{rad/s}$.",
    "A frequência é $f=\\dfrac{\\omega}{2\\pi}=\\dfrac{\\sqrt{15}}{\\pi}\\ \\text{Hz}$: **alternativa D**",
  ],
  // EFOMM 2019
  "800040382": [
    "O shunt fica em paralelo com o galvanômetro e desvia o excesso de corrente: dos $200\\ \\text{mA}$ do fundo de escala, só $20\\ \\text{mA}$ passam pelo galvanômetro e $180\\ \\text{mA}$ vão pelo shunt.",
    "A tensão sobre o galvanômetro no fundo de escala é $U=0{,}80\\cdot 0{,}020=0{,}016\\ \\text{V}$, a mesma sobre o shunt, então $R_s=\\dfrac{0{,}016}{0{,}180}=\\dfrac{0{,}2}{2{,}25}\\ \\Omega\\approx 0{,}089\\ \\Omega$.",
    "A resistência do miliamperímetro é a tensão dividida pela corrente total: $\\dfrac{0{,}016}{0{,}200}=0{,}08\\ \\Omega$: **alternativa A**",
  ],
  // EFOMM 2019
  "800040562": [
    "Adotando $g=10\\ \\text{m/s}^2$, o peso da barra é $30\\cdot 10=300\\ \\text{N}$, mas as duas molas deformadas de $0{,}100\\ \\text{m}$ só sustentam $2\\cdot 500\\cdot 0{,}100=100\\ \\text{N}$.",
    "Para a deformação não mudar, a força magnética precisa empurrar a barra para cima com os $200\\ \\text{N}$ que faltam: $BiL=200$, ou seja, $8{,}0\\cdot i\\cdot 5=200$ e $i=5\\ \\text{A}$.",
    "Com o campo entrando na página ($\\otimes$ na figura), a regra da mão esquerda mostra que força para cima pede corrente para a direita na barra.",
    "A corrente deve ser de $5\\ \\text{A}$, para a direita: **alternativa D**",
  ],
  // EFOMM 2019
  "800057263": [
    "Em $B$, a mola mede o diâmetro $2R$ e seu comprimento natural é $R$, então a deformação inicial é $R$ e a energia elástica guardada é $\\dfrac{1}{2}kR^2$.",
    "Num ponto $P$ qualquer, a corda $AP$ vale $2R\\cos\\theta$ (triângulo retângulo inscrito na circunferência), e a deformação da mola passa a ser $2R\\cos\\theta-R=R(2\\cos\\theta-1)$.",
    "Conservando a energia mecânica (sem atrito), $\\dfrac{1}{2}kR^2=\\dfrac{1}{2}kR^2(2\\cos\\theta-1)^2+\\dfrac{1}{2}mv^2$.",
    "Simplificando, $v^2=\\dfrac{4kR^2}{m}(\\cos\\theta-\\cos^2\\theta)$, ou seja, $v=2R\\sqrt{\\dfrac{k}{m}(\\cos\\theta-\\cos^2\\theta)}$: **alternativa D**",
  ],
  // EFOMM 2019
  "800062254": [
    "Galvanômetro sem corrente é ponte de Wheatstone equilibrada: a razão entre os resistores de um lado iguala a do outro, $\\dfrac{5}{y}=\\dfrac{2+8}{3+5}=\\dfrac{10}{8}$, donde $y=4\\ \\Omega$.",
    "A ponte vira dois ramos em paralelo, $(5+4)\\ \\Omega$ e $(2+8+3+5)\\ \\Omega$, isto é, $9\\ \\Omega$ em paralelo com $18\\ \\Omega$, equivalente a $6\\ \\Omega$.",
    "Somando os resistores em série com a fonte, $5+1+4=10\\ \\Omega$, a resistência total é $16\\ \\Omega$ e a corrente é $i=\\dfrac{48}{16}=3{,}0\\ \\text{A}$: **alternativa D**",
  ],
  // EFOMM 2019
  "800066361": [
    "Os blocos $m_1$ e $m_2$ formam uma máquina de Atwood: a tração no fio vale $T=\\dfrac{2m_1m_2}{m_1+m_2}g$.",
    "A roldana pendurada na extremidade direita da barra é puxada para baixo pelos dois lados do fio, com força $2T$.",
    "Para a barra equilibrar sobre o vértice, os torques se igualam: $m_3gL_1=2TL_2=\\dfrac{4m_1m_2}{m_1+m_2}gL_2$.",
    "Cancelando $g$, $m_3=\\dfrac{4m_1m_2}{m_1+m_2}\\dfrac{L_2}{L_1}$: **alternativa A**",
  ],
  // EFOMM 2019
  "800066711": [
    "Pela segunda lei de Kepler, o planeta varre áreas iguais em tempos iguais; num intervalo $\\Delta t$ bem pequeno, a área varrida é proporcional ao produto da distância ao Sol pelo deslocamento.",
    "Como $\\Delta t$ é o mesmo no afélio e no periélio, $r_{\\text{af}}\\,v_{\\text{af}}=r_{\\text{per}}\\,v_{\\text{per}}$ (conservação do momento angular).",
    "Se a distância no afélio é o dobro da do periélio, a velocidade lá é a metade: $\\dfrac{v_{\\text{af}}}{v_{\\text{per}}}=\\dfrac{1}{2}$: **alternativa A**",
  ],
  // EFOMM 2019
  "800070002": [
    "O tempo das $53$ voltas foi $1\\ \\text{h}\\ 16\\ \\text{min}\\ 54\\ \\text{s}=4614\\ \\text{s}$, então cada volta levou em média $\\dfrac{4614}{53}\\approx 87\\ \\text{s}$.",
    "Em $2$ horas ($7200\\ \\text{s}$), mantendo esse ritmo, ele completaria $\\dfrac{7200}{4614}\\cdot 53\\approx 82{,}7$ voltas, ou seja, $82$ voltas completas.",
    "São $82-53=29$ voltas a mais que as $53$ originais: **alternativa A**",
  ],
  // EFOMM 2018
  "800022399": [
    "Chamando de $t$ o tempo de queda do primeiro objeto, ele cai $H=\\dfrac{1}{2}gt^2=5t^2$; o segundo cai $120\\ \\text{m}$ a menos em $2{,}0\\ \\text{s}$ a menos: $H-120=5(t-2)^2$.",
    "Subtraindo as duas equações, $120=5t^2-5(t-2)^2=20t-20$, donde $t=7\\ \\text{s}$.",
    "Voltando à primeira, $H=5\\cdot 7^2=245\\ \\text{m}$: **alternativa D**",
  ],
  // EFOMM 2018
  "800024287": [
    "Ao sair da mesa, a esfera cai $1{,}25\\ \\text{m}$ em queda livre: $1{,}25=5t^2$ dá $t=0{,}5\\ \\text{s}$ de voo.",
    "Nesse tempo ela avança $5\\ \\text{m}$ na horizontal, logo saiu da mola com $v=\\dfrac{5}{0{,}5}=10\\ \\text{m/s}$.",
    "A energia da mola comprimida de $0{,}10\\ \\text{m}$ virou energia cinética: $\\dfrac{1}{2}k(0{,}10)^2=\\dfrac{1}{2}\\cdot 0{,}050\\cdot 10^2$.",
    "Resolvendo, $k=\\dfrac{0{,}050\\cdot 100}{0{,}010}=500\\ \\text{N/m}$: **alternativa E**",
  ],
  // EFOMM 2018
  "800024357": [
    "O pneu gira a $900$ rotações por minuto, ou seja, $f=\\dfrac{900}{60}=15\\ \\text{Hz}$.",
    "Rolando sem deslizar, o carro avança com a velocidade da borda do pneu: $v=2\\pi Rf$, com $\\pi=3{,}1$ como indica a figura.",
    "Substituindo, $v=2\\cdot 3{,}1\\cdot 0{,}3\\cdot 15=27{,}9\\ \\text{m/s}$, aproximadamente $28\\ \\text{m/s}$: **alternativa B**",
  ],
  // EFOMM 2018
  "800024363": [
    "Pela figura, o gerador de $18\\ \\text{V}$ está em série com a bateria de $10\\ \\text{V}$ em oposição, então os ramos da direita ficam sob $18-10=8\\ \\text{V}$.",
    "No ramo do amperímetro, $I_A=\\dfrac{8}{12}=\\dfrac{2}{3}\\ \\text{A}$; como a razão entre a leitura do voltímetro e a do amperímetro vale $2$, a tensão sobre $R$ é $\\dfrac{4}{3}\\ \\text{V}$.",
    "Sobram $8-\\dfrac{4}{3}=\\dfrac{20}{3}\\ \\text{V}$ no resistor de $2\\ \\Omega$, que carrega $\\dfrac{10}{3}\\ \\text{A}$; a corrente total do gerador é $\\dfrac{2}{3}+\\dfrac{10}{3}=4\\ \\text{A}$.",
    "A potência elétrica entregue é $18\\cdot 4=72\\ \\text{W}$, e o rendimento frente aos $80\\ \\text{W}$ luminosos é $\\dfrac{72}{80}=90\\%$: **alternativa D**",
  ],
  // EFOMM 2018
  "800024741": [
    "Com $2/3$ da régua de $30\\ \\text{cm}$ sobre a mesa, sobram $10\\ \\text{cm}$ suspensos e o centro de massa da régua, no seu meio, fica $5\\ \\text{cm}$ para dentro da borda da mesa.",
    "O corpo de massa $2M$, a uma distância $x$ da borda livre, fica a $10-x$ centímetros para fora da borda da mesa.",
    "No limite do equilíbrio, os torques em torno da borda se igualam: $Mg\\cdot 5=2Mg(10-x)$, donde $10-x=2{,}5$ e $x=7{,}5\\ \\text{cm}$: **alternativa D**",
  ],
  // EFOMM 2018
  "800025486": [
    "Fechando a chave $K$, o capacitor das placas ($5\\ \\mu\\text{F}$) fica em paralelo com $20\\ \\mu\\text{F}$ e $15\\ \\mu\\text{F}$, formando $40\\ \\mu\\text{F}$ em série com o capacitor de $20\\ \\mu\\text{F}$ sob $60\\ \\text{V}$; a tensão nas placas é a do conjunto de $40\\ \\mu\\text{F}$, $20\\ \\text{V}$.",
    "O campo entre as placas, afastadas de $4\\ \\text{cm}$, vale $E=\\dfrac{20}{0{,}04}=500\\ \\text{V/m}$ e acelera o corpo na horizontal com $a=\\dfrac{qE}{m}=\\dfrac{4\\cdot 10^{-6}\\cdot 500}{0{,}002}=1\\ \\text{m/s}^2$.",
    "Partindo do meio, ele percorre $2\\ \\text{cm}$ até a placa em $0{,}02=\\dfrac{1}{2}\\cdot 1\\cdot t^2$, ou seja, $t=0{,}2\\ \\text{s}$ depois do fechamento da chave.",
    "Na vertical, ele já caíra $\\dfrac{1}{2}\\cdot 10\\cdot 0{,}6^2=1{,}8\\ \\text{m}$ antes da chave e cai mais $6\\cdot 0{,}2+5\\cdot 0{,}2^2=1{,}4\\ \\text{m}$ depois, total $3{,}2\\ \\text{m}$; como as placas têm $4\\ \\text{m}$, o choque ocorre a $0{,}8\\ \\text{m}$ da borda inferior: **alternativa D**",
  ],
  // EFOMM 2018
  "800025918": [
    "Chamando de $V_1$ o volume imerso no líquido leve, o volume total do corpo é $V_1+10{,}0\\ \\text{cm}^3$ e seu peso é $0{,}6(V_1+10{,}0)g$.",
    "O empuxo vem dos dois líquidos: $0{,}4V_1g$ da parte de cima e $1{,}0\\cdot 10{,}0\\,g$ da parte de baixo.",
    "Igualando peso e empuxo, $0{,}6V_1+6{,}0=0{,}4V_1+10{,}0$, donde $0{,}2V_1=4{,}0$ e $V_1=20{,}0\\ \\text{cm}^3$: **alternativa D**",
  ],
  // EFOMM 2018
  "800028482": [
    "Pulando com a mesma velocidade inicial, a altura alcançada é inversamente proporcional à gravidade do planeta; se no segundo planeta ele sobe $6$ vezes mais, lá $g_2=\\dfrac{g_1}{6}$.",
    "Para um planeta de densidade uniforme, $g=\\dfrac{GM}{R^2}$ com $M$ proporcional a $\\rho R^3$, ou seja, $g$ é proporcional a $\\rho R$.",
    "Então $\\dfrac{g_2}{g_1}=\\dfrac{2\\mu/3}{\\mu}\\cdot\\dfrac{R_2}{R_1}=\\dfrac{2}{3}\\dfrac{R_2}{R_1}=\\dfrac{1}{6}$, donde $\\dfrac{R_2}{R_1}=\\dfrac{1}{4}$: **alternativa B**",
  ],
  // EFOMM 2018
  "800028483": [
    "No terceiro harmônico de um fio preso nas duas extremidades cabem três meios comprimentos de onda: $2\\ \\text{m}=3\\dfrac{\\lambda}{2}$, logo $\\lambda=\\dfrac{4}{3}\\ \\text{m}$.",
    "Com pulsos de $100\\ \\text{Hz}$, a velocidade da onda é $v=100\\cdot\\dfrac{4}{3}\\approx 133\\ \\text{m/s}$, e $v=\\sqrt{\\dfrac{T}{\\mu}}$ dá a tração $T=10^{-3}\\cdot 133^2\\approx 17{,}8\\ \\text{N}$.",
    "Essa tração sustenta panela mais água: massa total $\\dfrac{17{,}8}{10}\\approx 1{,}78\\ \\text{kg}$; tirando os $0{,}5\\ \\text{kg}$ da panela, restam aproximadamente $1{,}28\\ \\text{kg}$ de água: **alternativa A**",
  ],
  // EFOMM 2018
  "800028484": [
    "O tubo de ensaio é fechado numa extremidade e aberto na outra; no harmônico fundamental cabe um quarto de onda no seu comprimento: $L=\\dfrac{\\lambda}{4}=\\dfrac{340}{4\\cdot 1020}\\approx 0{,}083\\ \\text{m}=8{,}3\\ \\text{cm}$.",
    "Tratando o tubo como cilindro de volume $100\\ \\text{cm}^3$, $\\pi R^2 L=100$ com $\\pi=3$ dá $R^2=\\dfrac{100}{3\\cdot 8{,}3}\\approx 4{,}0$.",
    "Logo $R\\approx 2{,}0\\ \\text{cm}$, dentro do intervalo de $1{,}9$ a $2{,}1\\ \\text{cm}$: **alternativa C**",
  ],
  // EFOMM 2018
  "800029563": [
    "A esfera pesa $0{,}5\\cdot 10=5\\ \\text{N}$, mas imersa na água recebe empuxo igual ao peso da água deslocada: $1000\\cdot 0{,}1\\cdot 10^{-3}\\cdot 10=1\\ \\text{N}$ (o volume é $0{,}1\\ \\text{dm}^3$).",
    "A tração na corda é o que sobra, $T=5-1=4\\ \\text{N}$.",
    "Com densidade linear $1{,}2\\ \\text{g/m}=1{,}2\\cdot 10^{-3}\\ \\text{kg/m}$, a onda se propaga a $v=\\sqrt{\\dfrac{T}{\\mu}}=\\sqrt{\\dfrac{4}{1{,}2\\cdot 10^{-3}}}\\approx 57{,}7\\ \\text{m/s}$: **alternativa E**",
  ],
  // EFOMM 2018
  "800030426": [
    "Força e peso têm dimensão $[M][L][T]^{-2}$, velocidade $[L][T]^{-1}$ e aceleração $[L][T]^{-2}$.",
    "O numerador, força vezes velocidade, fica $[M][L]^2[T]^{-3}$; o denominador, peso ao quadrado vezes aceleração ao cubo, fica $[M]^2[L]^5[T]^{-10}$.",
    "Dividindo, a grandeza tem dimensão $[M]^{-1}[L]^{-3}[T]^7$, ou seja, $[L]^{-3}[M]^{-1}[T]^7$: **alternativa E**",
  ],
  // EFOMM 2018
  "800037698": [
    "A água esfriando até $0^\\circ\\text{C}$ libera $1000\\cdot 1{,}0\\cdot 40=40000\\ \\text{cal}$; aquecer o gelo de $-10^\\circ\\text{C}$ até $0^\\circ\\text{C}$ consome $500\\cdot 0{,}55\\cdot 10=2750\\ \\text{cal}$.",
    "Sobram $37250\\ \\text{cal}$ para derreter gelo, o que derrete $\\dfrac{37250}{80}\\approx 466\\ \\text{g}$ dos $500\\ \\text{g}$: o equilíbrio fica a $0^\\circ\\text{C}$, com um pouco de gelo restante.",
    "A massa de água no calorímetro é $1000+466=1466\\ \\text{g}$: **alternativa E**",
  ],
  // EFOMM 2018 · 800040563
  "800040563": [
    "Imagine a partícula desenhando um arco de circunferência no campo: ela entra em $(0,0)$ e sai em $(0,3R)$, ou seja, percorreu um diâmetro igual a $3R$.",
    "Logo o raio da trajetória é $r=\\dfrac{3R}{2}=1{,}5R$ e a velocidade angular vale $\\omega=\\dfrac{v}{r}=\\dfrac{v}{1{,}5R}$.",
    "A componente $x$ da velocidade é a projeção que começa máxima e oscila como cosseno: $v_x=v\\cos(\\omega t)$.",
    "Substituindo $\\omega$, $v_x=v\\cos\\left(\\dfrac{vt}{1{,}5R}\\right)$: **alternativa D**",
  ],
  // EFOMM 2017 · 800004792
  "800004792": [
    "Imagine P indo para a direita e T para a esquerda: a quantidade de movimento inicial é $15\\cdot 5-13\\cdot 3=36\\ \\text{kg}\\cdot\\text{m/s}$, e ela se conserva no choque.",
    "A velocidade de aproximação é $5+3=8\\ \\text{m/s}$; com restituição $e=3/4$, a velocidade de afastamento depois é $\\dfrac{3}{4}\\cdot 8=6\\ \\text{m/s}$.",
    "Chamando de $v_P'$ e $v_T'$ as velocidades finais com sinal, $15v_P'+13v_T'=36$ e $v_T'-v_P'=6$.",
    "Resolvendo, $v_P'=-1{,}5\\ \\text{m/s}$ (P volta) e $v_T'=4{,}5\\ \\text{m/s}$ (T volta): **alternativa B**",
  ],
  // EFOMM 2017 · 800005378
  "800005378": [
    "Imagine a elipse com a Terra num foco: a distância do foco ao centro é $c=\\sqrt{a^2-b^2}=\\sqrt{(16\\times 10^3)^2-(9\\times 10^3)^2}\\approx 13{,}2\\times 10^3\\ \\text{km}$.",
    "No perigeu, o satélite está o mais perto possível da Terra: $r_p=a-c\\approx 2{,}77\\times 10^6\\ \\text{m}$.",
    "A energia mecânica é cinética mais potencial: $E_c=E-\\left(-\\dfrac{GMm}{r_p}\\right)=-2{,}0\\times 10^{10}+\\dfrac{G\\cdot 6\\times 10^{24}\\cdot 300}{2{,}77\\times 10^6}$.",
    "Isso dá $E_c\\approx -2{,}0\\times 10^{10}+6{,}5\\times 10^{20}G=2\\times 10^{10}\\left(3{,}25\\times 10^{10}G-1\\right)\\ \\text{J}$: **alternativa A**",
  ],
  // EFOMM 2017 · 800022226
  "800022226": [
    "Imagine o calor do aquecedor primeiro esquentando os $30\\ \\text{g}$ de água de $0^\\circ\\text{C}$ até $100^\\circ\\text{C}$: $Q_1=30\\cdot 1{,}0\\cdot 100=3000\\ \\text{cal}=12600\\ \\text{J}$.",
    "Sobram $24200-12600=11600\\ \\text{J}$ para vaporizar parte da água: $m_v=\\dfrac{11600}{540\\cdot 4{,}2}\\approx 5{,}11\\ \\text{g}$, ou seja, $n=\\dfrac{5{,}11}{18}\\approx 0{,}284\\ \\text{mol}$ de vapor.",
    "Esse vapor a $1\\ \\text{atm}$ e $373\\ \\text{K}$ ocupa $V=\\dfrac{nRT}{p}=0{,}284\\cdot 0{,}082\\cdot 373\\approx 8{,}7\\ \\text{L}=8700\\ \\text{cm}^3$.",
    "O pistão sobe $h=\\dfrac{V}{S}=\\dfrac{8700}{512}\\approx 17\\ \\text{cm}$: **alternativa C**",
  ],
  // EFOMM 2017 · 800022227
  "800022227": [
    "Imagine o suco pagando a conta do gelo: são $194\\ \\text{g}$ de suco a $30^\\circ\\text{C}$ e $2\\cdot 15=30\\ \\text{g}$ de gelo a $-4^\\circ\\text{C}$.",
    "Para o gelo chegar a $0^\\circ\\text{C}$ e fundir, ele recebe $30\\cdot 0{,}5\\cdot 4+30\\cdot 80=60+2400=2460\\ \\text{cal}$, e depois a água formada ainda aquece até a temperatura final $T$.",
    "Balanço térmico: o que o suco perde, o gelo ganha: $194\\cdot 1\\cdot (30-T)=2460+30\\cdot 1\\cdot T$.",
    "Logo $5820-2460=224T$, isto é, $T=\\dfrac{3360}{224}=15^\\circ\\text{C}$: **alternativa D**",
  ],
  // EFOMM 2017 · 800022277
  "800022277": [
    "Imagine o gráfico velocidade × tempo do trem: ele acelera, anda no teto de velocidade e freia, formando um trapézio cuja área é os $4\\ \\text{km}$.",
    "A velocidade máxima é $72\\ \\text{km/h}=20\\ \\text{m/s}$; com aceleração de $5\\ \\text{m/s}^2$, ele leva $\\dfrac{20}{5}=4\\ \\text{s}$ para chegar lá, percorrendo $\\dfrac{20\\cdot 4}{2}=40\\ \\text{m}$, e o mesmo na frenagem.",
    "Sobram $4000-80=3920\\ \\text{m}$ em velocidade constante: $\\dfrac{3920}{20}=196\\ \\text{s}$.",
    "Tempo total $4+196+4=204\\ \\text{s}=3{,}4\\ \\text{min}$: **alternativa E**",
  ],
  // EFOMM 2017 · 800022278
  "800022278": [
    "Imagine o painel como uma torneira de energia: ele recebe $2{,}0\\times 10^3\\ \\text{W/m}^2$ em $20\\ \\text{m}^2$, ou seja, $40000\\ \\text{W}$, e aproveita $60\\%$, restando $24000\\ \\text{W}$ para a água.",
    "A vazão é $6{,}0$ litros por minuto, isto é, $0{,}10\\ \\text{kg}$ de água aquecida a cada segundo.",
    "Em um segundo, $24000\\ \\text{J}$ aquecem $0{,}10\\ \\text{kg}$: $\\Delta T=\\dfrac{24000}{0{,}10\\cdot 4200}$, usando $c=1{,}0\\ \\text{cal/g}^\\circ\\text{C}=4200\\ \\text{J/kg}^\\circ\\text{C}$.",
    "Resulta $\\Delta T\\approx 57{,}1^\\circ\\text{C}$: **alternativa E**",
  ],
  // EFOMM 2017 · 800024359
  "800024359": [
    "Imagine dois pontos no mesmo raio da polia: quem está mais longe do centro anda mais rápido, e a diferença de velocidades denuncia a rotação.",
    "A está na borda com $60\\ \\text{cm/s}=0{,}60\\ \\text{m/s}$ e B, $10\\ \\text{cm}$ mais para dentro, com $0{,}30\\ \\text{m/s}$: $\\omega=\\dfrac{0{,}60-0{,}30}{0{,}10}=3{,}0\\ \\text{rad/s}$.",
    "O raio da polia sai da velocidade da borda: $R=\\dfrac{v_A}{\\omega}=\\dfrac{0{,}60}{3{,}0}=0{,}20\\ \\text{m}$.",
    "Logo o diâmetro é $40\\ \\text{cm}$ e a velocidade angular é $3{,}0\\ \\text{rad/s}$: **alternativa C**",
  ],
  // EFOMM 2017 · 800025481
  "800025481": [
    "Imagine a lente encolhendo o poste: a ampliação é a razão entre imagem e objeto, $\\dfrac{4{,}0}{270}=\\dfrac{p'}{p}$, onde $p$ é a distância do poste e $p'$ a da imagem.",
    "Da equação de Gauss, $\\dfrac{1}{f}=\\dfrac{1}{p}+\\dfrac{1}{p'}$, com $f=8{,}0\\ \\text{cm}$.",
    "Como $p'=\\dfrac{4{,}0}{270}p$, fica $\\dfrac{1}{8}=\\dfrac{1}{p}+\\dfrac{270}{4p}=\\dfrac{68{,}5}{p}$.",
    "Portanto $p=68{,}5\\cdot 8=548\\ \\text{cm}$ do poste: **alternativa E**",
  ],
  // EFOMM 2017 · 800026047
  "800026047": [
    "Imagine a bolinha no ponto mais baixo: para cima puxam a tração e o empuxo, para baixo o peso, e a sobra é a força centrípeta.",
    "A massa é $10\\ \\text{cm}^3\\cdot 2{,}5\\ \\text{g/cm}^3=25\\ \\text{g}$, peso $0{,}25\\ \\text{N}$; o empuxo vale $\\rho Vg=1000\\cdot 10\\times 10^{-6}\\cdot 10=0{,}10\\ \\text{N}$.",
    "Com tração de $0{,}25\\ \\text{N}$: $T+E-P=\\dfrac{mv^2}{L}$, ou seja, $0{,}25+0{,}10-0{,}25=0{,}10=\\dfrac{mv^2}{0{,}12}$.",
    "A energia cinética é metade disso vezes o comprimento: $E_c=\\dfrac{1}{2}mv^2=\\dfrac{0{,}10\\cdot 0{,}12}{2}=0{,}006\\ \\text{J}$: **alternativa B**",
  ],
  // EFOMM 2017 · 800029564
  "800029564": [
    "Imagine o cubo afundando um pouquinho a mais: o empuxo extra funciona como uma mola, empurrando o cubo de volta para cima.",
    "Se ele desce $x$, o volume submerso aumenta de $A\\cdot x$, com $A=5{,}0^2=25\\ \\text{m}^2$, e a força restauradora é $\\rho gAx$ (com $\\rho=1000\\ \\text{kg/m}^3$ e $g=10\\ \\text{m/s}^2$).",
    "Comparando com a mola, $k=\\rho gA=1000\\cdot 10\\cdot 25=250000\\ \\text{N/m}$ e $\\omega=\\sqrt{\\dfrac{k}{m}}=\\sqrt{\\dfrac{250000}{25}}$.",
    "Logo $\\omega=100\\ \\text{rad/s}$: **alternativa B**",
  ],
  // EFOMM 2017 · 800029566
  "800029566": [
    "Imagine a partícula ganhando energia na placa e depois fazendo curva no campo magnético: as duas informações juntas revelam a massa.",
    "Na aceleração, $qU=\\dfrac{1}{2}mv^2$, ou seja, $5{,}0\\times 10^{-6}\\cdot 100=5{,}0\\times 10^{-4}\\ \\text{J}$ de energia cinética.",
    "Na curva de raio $0{,}20\\ \\text{m}$, $mv=qBr=5{,}0\\times 10^{-6}\\cdot 2{,}0\\times 10^{-2}\\cdot 0{,}20=2{,}0\\times 10^{-8}\\ \\text{kg}\\cdot\\text{m/s}$.",
    "Como $E_c=\\dfrac{(mv)^2}{2m}$, vem $m=\\dfrac{(2{,}0\\times 10^{-8})^2}{2\\cdot 5{,}0\\times 10^{-4}}=4{,}0\\times 10^{-13}\\ \\text{kg}$: **alternativa E**",
  ],
  // EFOMM 2017 · 800029567
  "800029567": [
    "Imagine o quadrado entrando no campo: o fluxo magnético cresce de zero até $B\\cdot A$ e essa variação induz uma corrente no fio.",
    "A área é $0{,}60^2=0{,}36\\ \\text{m}^2$, logo a fem induzida é $\\dfrac{\\Delta\\Phi}{\\Delta t}=\\dfrac{10{,}0\\cdot 0{,}36}{0{,}90}=4{,}0\\ \\text{V}$ e $i_1=\\dfrac{4{,}0}{5}=0{,}80\\ \\text{A}$.",
    "No fio reto, a força magnética é $F=Bi_2L$: $8{,}0=10{,}0\\cdot i_2\\cdot 2{,}0$, donde $i_2=0{,}40\\ \\text{A}$.",
    "A razão é $\\dfrac{i_1}{i_2}=\\dfrac{0{,}80}{0{,}40}=2{,}0$: **alternativa D**",
  ],
  // EFOMM 2017 · 800029568
  "800029568": [
    "Imagine a corda com 6 ventres em $3{,}0\\ \\text{m}$: cada ventre é meio comprimento de onda, então $6\\cdot\\dfrac{\\lambda_1}{2}=3{,}0$ e $\\lambda_1=1{,}0\\ \\text{m}$.",
    "A tração é o peso do corpo, $2{,}5\\cdot 10=25\\ \\text{N}$ (com $g=10\\ \\text{m/s}^2$), e a velocidade da onda na corda é $v=\\sqrt{\\dfrac{T}{\\mu}}=\\sqrt{\\dfrac{25}{0{,}250}}=10\\ \\text{m/s}$, logo $f_1=\\dfrac{10}{1{,}0}=10\\ \\text{Hz}$.",
    "No tubo com água, a primeira ressonância acontece quando a coluna de ar vale um quarto de onda: $0{,}425=\\dfrac{\\lambda_2}{4}$, ou seja, $\\lambda_2=1{,}70\\ \\text{m}$.",
    "Com a velocidade do som de $340\\ \\text{m/s}$, $f_2=\\dfrac{340}{1{,}70}=200\\ \\text{Hz}$ e a razão é $\\dfrac{f_2}{f_1}=\\dfrac{200}{10}=20$: **alternativa C**",
  ],
  // EFOMM 2017 · 800037942
  "800037942": [
    "Imagine o quadrado entrando no campo: o fluxo magnético cresce de zero até $B\\cdot A$ e essa variação induz uma corrente no fio.",
    "A área é $0{,}60^2=0{,}36\\ \\text{m}^2$, logo a fem induzida é $\\dfrac{\\Delta\\Phi}{\\Delta t}=\\dfrac{10{,}0\\cdot 0{,}36}{0{,}90}=4{,}0\\ \\text{V}$ e $i_1=\\dfrac{4{,}0}{5}=0{,}80\\ \\text{A}$.",
    "No fio reto, a força magnética é $F=Bi_2L$: $8{,}0=10{,}0\\cdot i_2\\cdot 2{,}0$, donde $i_2=0{,}40\\ \\text{A}$.",
    "A razão é $\\dfrac{i_1}{i_2}=\\dfrac{0{,}80}{0{,}40}=2{,}0$: **alternativa D**",
  ],
  // EFOMM 2017 · 800038662
  "800038662": [
    "Imagine o raio entrando na borda do aquário e se aproximando da normal: por Snell, $1\\cdot\\sin 60^\\circ=\\sqrt{3}\\sin r$, donde $\\sin r=\\dfrac{1}{2}$ e $r=30^\\circ$ com a normal horizontal.",
    "Ao passar da borda para o líquido sem desvio, o líquido tem o mesmo índice da borda, $n=\\sqrt{3}$, e o raio segue fazendo $30^\\circ$ com a horizontal.",
    "Na superfície do líquido, a normal é vertical, então o ângulo de incidência em C é $90^\\circ-30^\\circ=60^\\circ$.",
    "Tentando sair para o ar, $\\sin r'=\\sqrt{3}\\sin 60^\\circ=\\dfrac{3}{2}>1$, maior que o seno do ângulo limite: há reflexão total e o feixe não emerge: **alternativa E**",
  ],
  // EFOMM 2017 · 800040105
  "800040105": [
    "Imagine a balança equilibrada: do lado da esfera mergulhada, quem puxa o fio não é o peso inteiro, pois a água ajuda com o empuxo.",
    "O empuxo equivale ao peso de $1{,}2\\ \\text{cm}^3$ de água, ou seja, $1{,}2\\ \\text{g}$ de massa aparente a menos.",
    "A esfera 2, de $2{,}0\\ \\text{g}$, pesa na água como se tivesse $2{,}0-1{,}2=0{,}8\\ \\text{g}$.",
    "Para equilibrar, a esfera 1 tem $m_1=0{,}8\\ \\text{g}$: **alternativa D**",
  ],
  // EFOMM 2017 · 800040107
  "800040107": [
    "Imagine o manômetro em U: o lado do gás está mais baixo, sinal de que o gás empurra mais forte que a atmosfera.",
    "A diferença de nível do mercúrio é $h_2-h_1=8{,}0-5{,}0=3{,}0\\ \\text{cm}=0{,}030\\ \\text{m}$.",
    "Essa coluna a mais mede a pressão manométrica: $p=\\rho g\\Delta h=13{,}6\\times 10^3\\cdot 10\\cdot 0{,}030$.",
    "Logo $p=4{,}08\\times 10^3\\ \\text{Pa}$: **alternativa B**",
  ],
  // EFOMM 2017 · 800040305
  "800040305": [
    "Imagine a chave aberta e tudo parado: capacitor carregado bloqueia a corrente, então não há queda de tensão nos resistores.",
    "Assim, o nó esquerdo fica a $10\\ \\text{V}$ e o direito a $0\\ \\text{V}$; o capacitor $C_1$, entre $10\\ \\text{V}$ e o nó direito, guarda $Q_1=C_1\\cdot 10=2{,}0\\times 10^{-9}\\cdot 10=20\\ \\text{nC}$.",
    "Fechando a chave, os nós laterais viram um só e $R_1$ e $R_2$ ficam em série entre $10\\ \\text{V}$ e o terra: o nó comum fica a $10\\cdot\\dfrac{R_2}{R_1+R_2}=10\\cdot\\dfrac{1{,}5}{4{,}0}=3{,}75\\ \\text{V}$.",
    "Agora $C_1$ fica com $10-3{,}75=6{,}25\\ \\text{V}$ e carga $2{,}0\\times 10^{-9}\\cdot 6{,}25=12{,}5\\ \\text{nC}$; a variação é $12{,}5-20=-7{,}5\\ \\text{nC}$: **alternativa A**",
  ],
  // EFOMM 2017 · 800060621
  "800060621": [
    "Imagine a água quente tentando derreter todo o gelo: esfriando até $0^\\circ\\text{C}$, ela entrega $1000\\cdot 1{,}0\\cdot 40=40000\\ \\text{cal}$.",
    "O gelo precisa de $500\\cdot 0{,}55\\cdot 10=2750\\ \\text{cal}$ só para chegar a $0^\\circ\\text{C}$ e de $500\\cdot 80=40000\\ \\text{cal}$ para fundir inteiro: total $42750\\ \\text{cal}$, mais do que a água tem.",
    "Faltam $42750-40000=2750\\ \\text{cal}$, que correspondem a $\\dfrac{2750}{80}\\approx 34{,}4\\ \\text{g}$ de gelo que não derrete; o equilíbrio fica a $0^\\circ\\text{C}$.",
    "A massa de água final é $1000+(500-34{,}4)\\approx 1466\\ \\text{g}$: **alternativa E**",
  ],
  // EFOMM 2016 · 800004793
  "800004793": [
    "Imagine a balsa como um tabuleiro sem atrito com a água: sem força externa horizontal, a quantidade de movimento total continua zero, como no início.",
    "Antes de colidirem, os dois carros já atingiram $20\\ \\text{m/s}$ em relação à balsa (eles levam no máximo $4\\ \\text{s}$ para isso e nesse tempo se aproximam bem menos que os $200\\ \\text{m}$ iniciais).",
    "Chamando de $V$ a velocidade da balsa, com A indo para um lado e B para o outro: $(2000+800+900)V+800\\cdot 20-900\\cdot 20=0$.",
    "Logo $3700V=2000$ e $V\\approx 0{,}540\\ \\text{m/s}$: **alternativa B**",
  ],
  // EFOMM 2016 · 800015922
  "800015922": [
    "Imagine a proveta como um tubo fechado pela água: o som reforça pela primeira vez quando a coluna de ar cabe um quarto do comprimento de onda.",
    "O comprimento de onda do diapasão é $\\lambda=\\dfrac{v}{f}=\\dfrac{320}{400}=0{,}80\\ \\text{m}$.",
    "A primeira altura de ressonância é $h=\\dfrac{\\lambda}{4}=\\dfrac{0{,}80}{4}=0{,}20\\ \\text{m}$.",
    "Ou seja, $h=20\\ \\text{cm}$: **alternativa D**",
  ],
  // EFOMM 2016 · 800022228
  "800022228": [
    "Imagine o gráfico velocidade × tempo: para gastar o menor tempo, o carro acelera no máximo ($2{,}0\\ \\text{m/s}^2$) e logo freia no máximo ($3{,}0\\ \\text{m/s}^2$), formando um triângulo de área $375\\ \\text{m}$.",
    "Se a velocidade máxima é $v$, a distância acelerando é $\\dfrac{v^2}{2\\cdot 2{,}0}$ e freando é $\\dfrac{v^2}{2\\cdot 3{,}0}$.",
    "Somando: $\\dfrac{v^2}{4}+\\dfrac{v^2}{6}=375$, ou seja, $\\dfrac{5v^2}{12}=375$ e $v=30\\ \\text{m/s}$.",
    "O tempo total é $\\dfrac{30}{2{,}0}+\\dfrac{30}{3{,}0}=15+10=25\\ \\text{s}$: **alternativa B**",
  ],
  // EFOMM 2016 · 800022229
  "800022229": [
    "Imagine aquecer a chaleira e a água juntas de $20^\\circ\\text{C}$ para $30^\\circ\\text{C}$: são $10^\\circ\\text{C}$ de subida para os dois.",
    "O calor necessário é $Q=(0{,}50\\cdot 0{,}39+5{,}0\\cdot 4{,}18)\\cdot 10\\approx 211\\ \\text{kJ}$, quase tudo para a água.",
    "Cada metro cúbico de gás libera $37\\ \\text{MJ}$ na combustão, então $V=\\dfrac{211\\times 10^3}{37\\times 10^6}\\approx 5{,}7\\times 10^{-3}\\ \\text{m}^3$.",
    "Convertendo, $V\\approx 5{,}7$ litros de gás: **alternativa B**",
  ],
  // EFOMM 2016 · 800022279
  "800022279": [
    "Imagine os dois aparelhos em lados opostos da Terra: pelo cabo, o sinal precisa dar meia volta ao planeta para chegar e outra meia volta para voltar.",
    "O percurso total é a circunferência inteira, $2\\pi R$, com $R=\\dfrac{1}{15}\\times 10^8\\ \\text{m}$.",
    "O tempo é $t=\\dfrac{2\\pi R}{c}=\\dfrac{2\\pi\\cdot\\dfrac{1}{15}\\times 10^8}{3\\times 10^8}=\\dfrac{2\\pi}{45}\\approx 0{,}14\\ \\text{s}$.",
    "Isso é aproximadamente $\\dfrac{2}{15}\\ \\text{s}$: **alternativa C**",
  ],
  // EFOMM 2016 · 800022280
  "800022280": [
    "Imagine a gotinha flutuando parada entre as placas: a força elétrica para cima equilibra exatamente o peso.",
    "A massa é $1{,}60\\ \\text{pg}=1{,}60\\times 10^{-15}\\ \\text{kg}$, peso $1{,}60\\times 10^{-14}\\ \\text{N}$ com $g=10\\ \\text{m/s}^2$, e a carga é $4\\cdot 1{,}60\\times 10^{-19}=6{,}40\\times 10^{-19}\\ \\text{C}$.",
    "Do equilíbrio, $qE=mg$, logo $E=\\dfrac{1{,}60\\times 10^{-14}}{6{,}40\\times 10^{-19}}=2{,}5\\times 10^4\\ \\text{V/m}$.",
    "Com placas a $1{,}8\\ \\text{cm}$, $V=E\\cdot d=2{,}5\\times 10^4\\cdot 0{,}018=450\\ \\text{V}$: **alternativa D**",
  ],
  // EFOMM 2016 · 800022408
  "800022408": [
    "Imagine o oxigênio que saiu do tanque expandindo até a pressão atmosférica: é esse volume que a questão pede.",
    "A pressão caiu de $30$ para $25\\ \\text{atm}$, ou seja, saiu o equivalente a $5\\ \\text{atm}$ dentro do tanque de $1{,}0\\ \\text{m}^3$, sem mudar a temperatura.",
    "Expandindo esse gás até $1\\ \\text{atm}$, por Boyle: $5\\cdot 1{,}0=1\\cdot V$.",
    "Logo o volume consumido, medido à pressão atmosférica, é $V=5{,}0\\ \\text{m}^3$: **alternativa A**",
  ],
  // EFOMM 2016 · 800022410
  "800022410": [
    "Imagine a esfera pequena ligada à cúpula: condutores ligados ficam no mesmo potencial, como dois reservatórios ligados por um cano.",
    "Para uma esfera, $V=\\dfrac{kQ}{R}$ e a densidade superficial é $\\sigma=\\dfrac{Q}{4\\pi R^2}$; juntando, $V=4\\pi k\\sigma R$, ou seja, no mesmo potencial a densidade é inversamente proporcional ao raio.",
    "A esfera tem raio $R_1=\\dfrac{R_0}{4}$, quatro vezes menor que o da cúpula.",
    "Portanto $\\dfrac{\\sigma_1}{\\sigma_0}=\\dfrac{R_0}{R_1}=4$: **alternativa A**",
  ],
  // EFOMM 2016 · 800022623
  "800022623": [
    "Imagine dois caminhos de A até D no diagrama: a variação de energia interna só depende dos pontos inicial e final, então dá para calcular pelo caminho conhecido, ABD.",
    "Nesse caminho o calor recebido é $120+500=620\\ \\text{J}$ e o trabalho é só o da expansão BD, a $70\\ \\text{kPa}$: $W=70\\times 10^3\\cdot(4000-2500)\\times 10^{-6}=105\\ \\text{J}$.",
    "Pela primeira lei, $\\Delta U=Q-W=620-105=515\\ \\text{J}$ de A até D.",
    "Como o processo ACD liga os mesmos pontos, sua variação de energia interna também é $515\\ \\text{J}$: **alternativa C**",
  ],
  // EFOMM 2016 · 800022626
  "800022626": [
    "Pela figura, passam $9{,}00\\times 10^{22}$ elétrons por hora; corrente é carga por tempo, então primeiro transformamos esse número de elétrons em carga, com $e=1{,}6\\times 10^{-19}\\ \\text{C}$.",
    "A carga que atravessa a seção em uma hora é $Q=ne=9{,}00\\times 10^{22}\\cdot 1{,}6\\times 10^{-19}=1{,}44\\times 10^{4}\\ \\text{C}$.",
    "Uma hora são $3600\\ \\text{s}$, logo $i=\\dfrac{Q}{\\Delta t}=\\dfrac{1{,}44\\times 10^{4}}{3600}=4{,}00\\ \\text{A}$.",
    "A corrente média vale $4{,}00\\ \\text{A}$: **alternativa D**",
  ],
  // EFOMM 2016 · 800023780
  "800023780": [
    "No espelho plano, o raio que sai do topo da árvore e chega aos olhos faz $10^\\circ$ com a normal horizontal; dado da figura: $\\tan 10^\\circ\\approx 0{,}18$, ou seja, a cada metro horizontal o raio sobe cerca de $0{,}18\\ \\text{m}$.",
    "Dos olhos (a $1{,}50\\ \\text{m}$) até o espelho são $2{,}00\\ \\text{m}$: o raio atinge o espelho a $1{,}50+2{,}00\\cdot 0{,}18=1{,}86\\ \\text{m}$ de altura.",
    "A árvore está a $18{,}0\\ \\text{m}$ do observador, do lado oposto ao espelho, logo a $20{,}0\\ \\text{m}$ do espelho; nesse trecho o raio sobe mais $20{,}0\\cdot 0{,}18=3{,}60\\ \\text{m}$.",
    "Somando: $H=1{,}86+3{,}60=5{,}46\\approx 5{,}5\\ \\text{m}$: **alternativa C**",
  ],
  // EFOMM 2016 · 800024099
  "800024099": [
    "A bola avança com velocidade horizontal constante de $5{,}0\\ \\text{m/s}$ enquanto cai; se ela atinge o barranco a uma distância horizontal $D$ da torre, o tempo de voo é $t=\\dfrac{D}{5}$.",
    "Na vertical ela cai de $85\\ \\text{m}$ com $g=10\\ \\text{m/s}^2$: sua altura no impacto é $y=85-\\dfrac{1}{2}\\cdot 10\\cdot t^2=85-\\dfrac{D^2}{5}$.",
    "Pela figura, o barranco começa a $10\\ \\text{m}$ da torre e sobe $8\\ \\text{m}$ para cada $1\\ \\text{m}$ horizontal, ou seja, na distância $D$ sua altura é $y=8(D-10)$.",
    "Igualando as alturas: $85-\\dfrac{D^2}{5}=8D-80$, que vira $D^2+40D-825=0$, com raiz positiva $D=15\\ \\text{m}$.",
    "A distância horizontal até o ponto de impacto é $15\\ \\text{m}$: **alternativa A**",
  ],
  // EFOMM 2016 · 800024366
  "800024366": [
    "Enquanto desce com velocidade constante, o bloco está em equilíbrio na mola; quando o elevador para de repente, o bloco continua descendo a $2{,}0\\ \\text{m/s}$ em relação ao novo equilíbrio, e é essa velocidade que vira oscilação.",
    "Numa oscilação, a velocidade máxima é $v_{\\text{máx}}=\\omega A$, com $\\omega=\\sqrt{\\dfrac{k}{m}}=\\sqrt{\\dfrac{200}{0{,}500}}=\\sqrt{400}=20\\ \\text{rad/s}$.",
    "Logo a amplitude é $A=\\dfrac{v_{\\text{máx}}}{\\omega}=\\dfrac{2{,}0}{20}=0{,}10\\ \\text{m}=10{,}0\\ \\text{cm}$.",
    "A amplitude da oscilação é $10{,}0\\ \\text{cm}$: **alternativa D**",
  ],
  // EFOMM 2016 · 800025181
  "800025181": [
    "Num meio de índice $n$, a luz anda mais devagar: $v=\\dfrac{c}{n}$, então atravessar um comprimento $L$ leva $t=\\dfrac{nL}{c}$ — quanto maior o índice, maior o tempo.",
    "A diferença entre os dois líquidos é $t_2-t_1=\\dfrac{(n_2-n_1)L}{c}=\\dfrac{(1{,}63-1{,}47)\\cdot 20}{3{,}0\\times 10^{8}}$, usando $c=3{,}0\\times 10^{8}\\ \\text{m/s}$.",
    "Calculando: $t_2-t_1=\\dfrac{0{,}16\\cdot 20}{3{,}0\\times 10^{8}}\\approx 1{,}07\\times 10^{-8}\\ \\text{s}\\approx 11\\ \\text{ns}$.",
    "A diferença de tempos é de aproximadamente $11$ nanossegundos: **alternativa E**",
  ],
  // EFOMM 2016 · 800026023
  "800026023": [
    "No tubo em U em equilíbrio, a pressão no nível da superfície de separação tem de ser a mesma dos dois lados, senão o líquido se moveria.",
    "De um lado essa pressão é a da coluna A, $\\rho_A g H_A$; do outro, a da coluna B, $\\rho_B g H_B$ (a pressão atmosférica, igual nas duas bocas, cancela).",
    "Igualando e cortando $g$: $\\rho_B=\\rho_A\\dfrac{H_A}{H_B}=1{,}4\\cdot\\dfrac{35{,}0}{50{,}0}=0{,}980\\ \\text{g/cm}^3$.",
    "A densidade do líquido B é $0{,}980\\ \\text{g/cm}^3$: **alternativa A**",
  ],
  // EFOMM 2016 · 800029795
  "800029795": [
    "Corrente induzida só aparece quando o fluxo magnético através da espira varia no tempo; fluxo constante, sem corrente.",
    "Aqui a espira está totalmente imersa num campo uniforme e constante, sem girar nem mudar de área: o fluxo $\\Phi=BA$ é o mesmo em todos os instantes, mesmo com a espira se movendo.",
    "É a uniformidade e a constância de $\\vec{B}$ que mantêm o fluxo invariável (o fluxo não é nulo, só não muda).",
    "A corrente é nula porque o vetor $\\vec{B}$ é uniforme e constante no tempo: **alternativa B**",
  ],
  // EFOMM 2016 · 800037767
  "800037767": [
    "Pela figura, A está num plano de $30^\\circ$ e B num de $60^\\circ$, ambos pesando $1000\\ \\text{N}$; a componente do peso ao longo do plano vale $1000\\sin 60^\\circ\\approx 870\\ \\text{N}$ para B e $1000\\sin 30^\\circ=500\\ \\text{N}$ para A, então B tende a descer puxando A plano acima.",
    "Como B está na iminência de movimento, o atrito nele é máximo e aponta plano acima: $f_B=\\mu N_B=0{,}60\\cdot 1000\\cos 60^\\circ=0{,}60\\cdot 500=300\\ \\text{N}$.",
    "No equilíbrio de B, tração mais atrito seguram a componente do peso: $T=870-300=570\\ \\text{N}$.",
    "Em A, a tração de $570\\ \\text{N}$ plano acima equilibra os $500\\ \\text{N}$ do peso plano abaixo mais o atrito, que se opõe à tendência de subir: $f_A=570-500=70\\ \\text{N}$.",
    "A força de atrito entre A e o plano vale $70\\ \\text{N}$: **alternativa B**",
  ],
  // EFOMM 2016 · 800040103
  "800040103": [
    "O empuxo do ar revela o volume da pessoa: $E=\\rho_{\\text{ar}}Vg$, ou seja, $V=\\dfrac{0{,}900}{1{,}20\\cdot g}$ (com $g=10\\ \\text{m/s}^2$, $V=0{,}0750\\ \\text{m}^3$).",
    "Flutuando completamente submersa e imóvel no lago, o empuxo do lago iguala o peso: $\\rho_{\\text{lago}}Vg=mg$, logo $\\rho_{\\text{lago}}=\\dfrac{m}{V}=\\dfrac{100}{0{,}0750}\\approx 1333\\ \\text{kg/m}^3$.",
    "Em relação à água, de densidade $1000\\ \\text{kg/m}^3$, a densidade relativa é $\\dfrac{1333}{1000}\\approx 1{,}33$.",
    "A densidade relativa do lago é $1{,}33$: **alternativa C**",
  ],
  // EFOMM 2016 · 800040304
  "800040304": [
    "Ao fechar a chave, os dois capacitores ficam em paralelo; se a tensão $V_1$ não mudou nada, é porque $C_2$ já estava exatamente com a mesma tensão de $C_1$, sem precisar trocar carga.",
    "Num capacitor plano, o campo entre as placas é $E=\\dfrac{V}{d}$; como os dois têm a mesma distância $d$ e a mesma tensão, o campo é o mesmo nos dois.",
    "Já carga, capacitância e energia dependem também da área das placas, que o enunciado não garante ser igual — só o campo fica assegurado.",
    "Os dois capacitores têm o mesmo valor do campo elétrico uniforme entre as placas: **alternativa E**",
  ],
  // EEAR 2021 · 800065361
  "800065361": [
    "Da figura, as coordenadas são $A(4,2)$, $B(2,1)$ e $C(6,3)$, com massas $1\\ \\text{kg}$, $2\\ \\text{kg}$ e $2\\ \\text{kg}$; o centro de massa é a média das posições ponderada pelas massas.",
    "Em $x$: $x_{CM}=\\dfrac{1\\cdot 4+2\\cdot 2+2\\cdot 6}{1+2+2}=\\dfrac{20}{5}=4\\ \\text{m}$.",
    "Em $y$: $y_{CM}=\\dfrac{1\\cdot 2+2\\cdot 1+2\\cdot 3}{1+2+2}=\\dfrac{10}{5}=2\\ \\text{m}$.",
    "As coordenadas do centro de massa são $(4,2)$: **alternativa C**",
  ],
  // EEAR 2020 · 800061872
  "800061872": [
    "Na subida até parar, o objeto percorre $\\Delta x_S=\\dfrac{1}{2}gt_S^2$ — é a mesma distância que ele cairia, do repouso, no tempo $t_S$.",
    "Na descida a partir do repouso, em apenas $\\dfrac{t_S}{4}$ ele cai $\\Delta x_D=\\dfrac{1}{2}g\\left(\\dfrac{t_S}{4}\\right)^2=\\dfrac{1}{16}\\cdot\\dfrac{1}{2}gt_S^2$: tempo quatro vezes menor, distância dezesseis vezes menor, porque a queda cresce com o quadrado do tempo.",
    "Portanto $\\dfrac{\\Delta x_S}{\\Delta x_D}=16$.",
    "A razão entre os deslocamentos é $16$: **alternativa D**",
  ],
  // EEAR 2020 · 800062083
  "800062083": [
    "Calor sempre flui espontaneamente do corpo mais quente para o mais frio.",
    "A pele está mais quente que a camada de ar renovada pelo vento, então ela perde calor continuamente para essa camada — é por isso que o vento aumenta a sensação de frio.",
    "Há troca constante de calor da pele para a camada de ar: **alternativa C**",
  ],
  // EEAR 2019 · 800039002
  "800039002": [
    "No contato entre esferas metálicas idênticas, a carga total se reparte igualmente entre as duas.",
    "C ($-Q$) encosta em A ($3Q$): somam $2Q$ e cada uma fica com $Q$; depois C ($Q$) encosta em B, neutra: cada uma fica com $\\dfrac{Q}{2}$.",
    "Por fim C ($\\dfrac{Q}{2}$) encosta em D, neutra: reparte de novo e fica com $\\dfrac{Q}{4}$.",
    "A carga final da esfera C é $\\dfrac{Q}{4}$: **alternativa A**",
  ],
  // EEAR 2019 · 800039884
  "800039884": [
    "Num condutor em equilíbrio eletrostático, a carga em excesso vai toda para a superfície externa, qualquer que seja o sinal (I correta), e o campo no interior é nulo.",
    "Logo fora da superfície o campo não é nulo: ele é perpendicular (normal) à superfície (III correta, II falsa).",
    "E como não há campo tangencial para mover cargas ao longo da superfície, ela inteira está no mesmo potencial: a diferença de potencial entre dois pontos dela é nula (IV correta).",
    "Estão corretas I, III e IV: **alternativa C**",
  ],
  // EEAR 2019 · 800039893
  "800039893": [
    "Um ponto material não gira, só translada; para ele ficar em equilíbrio, basta que as forças se cancelem.",
    "Isso significa resultante nula: sem força resultante, não há aceleração e o ponto permanece em repouso ou em movimento retilíneo uniforme.",
    "É necessário e suficiente que a resultante das forças seja nula: **alternativa A**",
  ],
  // EEAR 2019 · 800040117
  "800040117": [
    "Do gráfico, a reta passa por $100\\ \\text{V}$ com $200\\ \\text{mA}$: a resistência é $R=\\dfrac{V}{i}=\\dfrac{100}{0{,}200}=500\\ \\Omega$.",
    "Pela segunda lei de Ohm, $R=\\rho\\dfrac{L}{A}$, a área é $A=\\dfrac{\\rho L}{R}=\\dfrac{1{,}75\\times 10^{-6}\\cdot 2}{500}=7{,}0\\times 10^{-9}\\ \\text{m}^2$.",
    "Convertendo para centímetros quadrados ($1\\ \\text{m}^2=10^{4}\\ \\text{cm}^2$): $A=0{,}7\\times 10^{-4}\\ \\text{cm}^2$.",
    "A área é $0{,}7\\times 10^{-4}\\ \\text{cm}^2$ e a resistência é $500\\ \\Omega$: **alternativa B**",
  ],
  // EEAR 2019 · 800040307
  "800040307": [
    "Cada quadradinho tem lado $1$ (área numericamente $1$), e um ciclo completo da onda ocupa $8$ quadradinhos no eixo do tempo: o período é $T=8\\ \\text{s}$.",
    "A velocidade de propagação é o comprimento de onda dividido pelo período: $v=\\dfrac{\\lambda}{T}=\\dfrac{8}{8}=1\\ \\text{m/s}$.",
    "A velocidade de propagação é $1\\ \\text{m/s}$: **alternativa B**",
  ],
  // EEAR 2019 · 800040386
  "800040386": [
    "Nas substâncias diamagnéticas, os ímãs elementares se orientam em sentido contrário ao campo aplicado, e o material é repelido pelo ímã.",
    "É o comportamento oposto ao das paramagnéticas e ferromagnéticas, que se orientam a favor do campo e são atraídas.",
    "O termo correto é diamagnéticas: **alternativa A**",
  ],
  // EEAR 2019 · 800040559
  "800040559": [
    "Lançada perpendicularmente ao campo, a partícula sofre força magnética $F=qvB$, com tudo perpendicular.",
    "Isolando o campo: $B=\\dfrac{F}{qv}=\\dfrac{1{,}6\\times 10^{2}}{3{,}2\\times 10^{-6}\\cdot 2\\times 10^{4}}=\\dfrac{1{,}6\\times 10^{2}}{6{,}4\\times 10^{-2}}=2{,}5\\times 10^{3}\\ \\text{T}$.",
    "A intensidade do campo magnético é $2{,}5\\times 10^{3}\\ \\text{T}$: **alternativa B**",
  ],
  // EEAR 2019 · 800040802
  "800040802": [
    "Onda mecânica precisa de meio material para se propagar, então a I é falsa; o som, por exemplo, não se propaga no vácuo e é uma onda longitudinal, não transversal, o que torna a IV falsa também.",
    "Nas ondas longitudinais, a vibração ocorre na mesma direção da propagação (II verdadeira), e as ondas eletromagnéticas se propagam até no vácuo (III verdadeira).",
    "As afirmações verdadeiras são II e III: **alternativa C**",
  ],
  // EEAR 2019 · 800040803
  "800040803": [
    "Voz fina ou grossa é questão de frequência: sons agudos têm frequência alta, sons graves têm frequência baixa.",
    "Essa qualidade do som, ligada à frequência, chama-se altura — diferente do timbre (que distingue as fontes) e da intensidade (volume).",
    "A qualidade referida é a altura: **alternativa A**",
  ],
  // EEAR 2019 · 800054471
  "800054471": [
    "Caindo do repouso de $5\\ \\text{m}$, o atleta troca altura por velocidade: $mgh=\\dfrac{1}{2}mv^2$, e a massa cancela.",
    "Logo $v=\\sqrt{2gh}=\\sqrt{2\\cdot 10\\cdot 5}=\\sqrt{100}=10\\ \\text{m/s}$.",
    "Ele atinge a água com $10\\ \\text{m/s}$: **alternativa A**",
  ],
  // EEAR 2019 · 800054482
  "800054482": [
    "Na curva de aquecimento, os trechos horizontais são mudanças de estado: o segundo patamar, a $85^\\circ\\text{C}$, é a vaporização, que vai de $11000\\ \\text{cal}$ a $15000\\ \\text{cal}$.",
    "O calor gasto só nessa mudança é $Q=15000-11000=4000\\ \\text{cal}$, sem variar a temperatura.",
    "Para a amostra de $200\\ \\text{g}$: $L=\\dfrac{Q}{m}=\\dfrac{4000}{200}=20\\ \\text{cal/g}$.",
    "O calor latente de vaporização é aproximadamente $20\\ \\text{cal/g}$: **alternativa B**",
  ],
  // EEAR 2018 · 800035687
  "800035687": [
    "Velocidade média é distância total sobre tempo total — não é a média simples das velocidades, porque o trecho lento dura mais tempo.",
    "Chamando o percurso de $d$: o primeiro terço leva $\\dfrac{d/3}{2}=\\dfrac{d}{6}$ e o restante leva $\\dfrac{2d/3}{8}=\\dfrac{d}{12}$, totalizando $\\dfrac{d}{6}+\\dfrac{d}{12}=\\dfrac{d}{4}$.",
    "Logo $v_m=\\dfrac{d}{d/4}=4\\ \\text{km/h}$.",
    "A velocidade média em todo o percurso foi $4\\ \\text{km/h}$: **alternativa A**",
  ],
  // EEAR 2018 · 800037676
  "800037676": [
    "Chamando os módulos de $a$ e $b$: na mesma direção e sentido eles somam, $a+b=8$; perpendiculares, a resultante é a hipotenusa, $a^2+b^2=(4\\sqrt{2})^2=32$.",
    "Elevando a soma ao quadrado: $(a+b)^2=a^2+b^2+2ab$, ou seja, $64=32+2ab$, donde $ab=16$.",
    "Dois números com soma $8$ e produto $16$ são iguais: $a=b=4$ (de fato, $(a-b)^2=64-4\\cdot 16=0$).",
    "Os módulos dos vetores são $4$ e $4$: **alternativa D**",
  ],
  // EEAR 2018 · 800037683
  "800037683": [
    "O gráfico é uma parábola com raízes em $t=3\\ \\text{s}$ e $t=5\\ \\text{s}$, então a posição tem a forma $x=k(t-3)(t-5)$.",
    "Num movimento com aceleração constante, o coeficiente de $t^2$ é $\\dfrac{a}{2}$; como $|a|=2\\ \\text{m/s}^2$ e a parábola abre para cima, $k=1$, ou seja, $x=(t-3)(t-5)=t^2-8t+15$.",
    "A posição inicial é o valor em $t=0$: $x_0=15\\ \\text{m}$.",
    "A posição inicial do móvel era $15\\ \\text{m}$: **alternativa C**",
  ],
  // EEAR 2018 · 800037685
  "800037685": [
    "Com velocidade angular de $10\\ \\text{rad/s}$ durante $100\\ \\text{s}$, o ângulo total percorrido é $\\Delta\\theta=10\\cdot 100=1000\\ \\text{rad}$.",
    "Cada volta completa vale $2\\pi\\approx 6\\ \\text{rad}$ (com $\\pi=3$), logo o número de voltas é $\\dfrac{1000}{6}\\approx 166{,}7$.",
    "Voltas completas são só as inteiras: $166$.",
    "O ponto completa $166$ voltas: **alternativa B**",
  ],
  // EEAR 2018 · 800039892
  "800039892": [
    "Pela figura, o trecho $AB$ avança $40\\ \\text{cm}$ na horizontal e desce $30\\ \\text{cm}$: é um triângulo $3$-$4$-$5$, com $AB=50\\ \\text{cm}$, e a componente vertical da tração é a fração $\\dfrac{30}{50}=0{,}6$ dela.",
    "Por simetria, os trechos $AB$ e $CB$ têm a mesma tração $T$, e suas componentes horizontais se cancelam; as verticais, juntas, seguram o peso da luminária, $6\\cdot 10=60\\ \\text{N}$.",
    "Então $2\\cdot T\\cdot 0{,}6=60$, ou seja, $T=\\dfrac{60}{1{,}2}=50\\ \\text{N}$.",
    "A tração no pedaço $AB$ vale $50\\ \\text{N}$: **alternativa C**",
  ],
  // EEAR 2018 · 800040115
  "800040115": [
    "Pense no caminho da corrente: ela atravessa a barra no comprimento de $20\\ \\text{cm}=0{,}20\\ \\text{m}$, entrando por uma face e saindo pela outra.",
    "A área dessa face, pela figura, é $A=5{,}0\\cdot 2{,}0=10\\ \\text{mm}^2$.",
    "Pela segunda lei de Ohm, $R=\\rho\\dfrac{L}{A}=75\\cdot\\dfrac{0{,}20}{10}=1{,}5\\ \\Omega$.",
    "A resistência entre A e B vale $1{,}5\\ \\Omega$: **alternativa C**",
  ],
  // EEAR 2018 · 800040116
  "800040116": [
    "O amperímetro ideal tem resistência nula: ligado em paralelo com $R_2$, ele funciona como um fio que desvia toda a corrente, curto-circuitando $R_2$.",
    "Sobram no circuito apenas $R_1=10\\ \\Omega$ e $R_3=30\\ \\Omega$ em série: $R_{eq}=10+30=40\\ \\Omega$.",
    "A corrente da fonte, que é a que passa pelo amperímetro, vale $i=\\dfrac{V_t}{R_{eq}}=\\dfrac{12}{40}=0{,}3\\ \\text{A}$.",
    "O amperímetro indica $0{,}3\\ \\text{A}$: **alternativa C**",
  ],
  // EEAR 2018 · 800040308
  "800040308": [
    "Quem manda na frequência é a fonte que produziu a onda: ao trocar de meio, a frequência não muda.",
    "Como $v=\\lambda f$, se a velocidade aumenta e $f$ fica igual, o comprimento de onda precisa aumentar na mesma proporção.",
    "No novo meio, mais rápido, a onda fica mais 'esticada': **alternativa C**",
  ],
  // EEAR 2018 · 800040309
  "800040309": [
    "Na extremidade fixa, a corda não pode se mover: o pulso refletido precisa cancelar o deslocamento no ponto de fixação.",
    "Para isso, ele volta de cabeça para baixo, isto é, com a fase invertida, mantendo velocidade, frequência e comprimento de onda, pois o meio é o mesmo.",
    "O pulso retorna em sentido contrário e com inversão de fase: **alternativa A**",
  ],
  // EEAR 2018 · 800040387
  "800040387": [
    "Repare no sinal da reação: ser repelido pelos dois polos significa que o material cria um campo contrário ao campo aplicado.",
    "Essa é a assinatura dos materiais diamagnéticos, fracamente repelidos por um ímã intenso, ao contrário dos paramagnéticos e ferromagnéticos, que são atraídos.",
    "As substâncias descritas são as diamagnéticas: **alternativa A**",
  ],
  // EEAR 2018 · 800040389
  "800040389": [
    "Primeiro o raio: o diâmetro é $10\\pi\\ \\text{cm}$, logo $r=5\\pi\\ \\text{cm}=0{,}05\\pi\\ \\text{m}$, e a corrente é $500\\ \\text{mA}=0{,}5\\ \\text{A}$.",
    "No centro da espira, $B=\\dfrac{\\mu_0 i}{2r}=\\dfrac{4\\pi\\cdot 10^{-7}\\cdot 0{,}5}{2\\cdot 0{,}05\\pi}$.",
    "Os $\\pi$ cancelam e sobra $B=2\\cdot 10^{-6}\\ \\text{T}$, ou seja, o número que completa a lacuna é $2$: **alternativa B**",
  ],
  // EEAR 2018 · 800040782
  "800040782": [
    "Força eletromotriz induzida só aparece quando o fluxo magnético através da espira varia com o tempo.",
    "Aqui nada varia: o campo é uniforme e constante, a espira está imóvel e sua área não muda, por maior que seja o valor de $B$.",
    "Com fluxo constante, $\\varepsilon=-\\dfrac{\\Delta\\Phi}{\\Delta t}=0$: **alternativa A**",
  ],
  // EEAR 2018 · 800040804
  "800040804": [
    "A mesma nota significa mesma frequência (altura) e pode ter a mesma intensidade nos dois instrumentos.",
    "O que muda é a forma da onda, a mistura de harmônicos característica de cada instrumento: isso é o timbre.",
    "A qualidade que permite distinguir a viola do violino é o timbre: **alternativa B**",
  ],
  // EEAR 2016 · 800022108
  "800022108": [
    "O marcador saiu do nível máximo sem vazamento: o volume do diesel passou a ocupar uma fração menor da capacidade do tanque.",
    "Isso acontece quando, ao aquecer de $10^\\circ\\text{C}$ para $30^\\circ\\text{C}$, a capacidade do tanque cresce proporcionalmente mais do que o volume do combustível.",
    "Entre as afirmações, a que descreve essa situação é a de que o tanque tem coeficiente de dilatação maior que o do combustível: **alternativa C**",
  ],
  // EEAR 2016 · 800022270
  "800022270": [
    "O portão pode crescer no máximo o tamanho do vão: $\\Delta L=48\\ \\text{mm}=0{,}048\\ \\text{m}$, sobre um comprimento de $4\\ \\text{m}$.",
    "Da dilatação linear, $\\Delta L=L_0\\alpha\\Delta T$, vem $\\Delta T=\\dfrac{0{,}048}{4\\cdot 12\\cdot 10^{-6}}=1000^\\circ\\text{C}$.",
    "Somando à temperatura inicial: $T=25+1000=1025^\\circ\\text{C}$: **alternativa C**",
  ],
  // EEAR 2016 · 800022404
  "800022404": [
    "Na subida, a velocidade vai sendo 'gasta' pela gravidade até zerar no ponto mais alto, a $9{,}8\\ \\text{m}$.",
    "Por Torricelli, $0=v_0^2-2g\\Delta h$, ou seja, $v_0=\\sqrt{2\\cdot 10\\cdot 9{,}8}=\\sqrt{196}$.",
    "A velocidade de lançamento foi de $14\\ \\text{m/s}$: **alternativa B**",
  ],
  // EEAR 2016 · 800022798
  "800022798": [
    "Na tirinha, o Cebolinha puxa a toalha de uma vez e os pratos ficam praticamente onde estavam, sem acompanhar a toalha.",
    "Um corpo em repouso tende a permanecer em repouso se nenhuma força resultante agir sobre ele por tempo suficiente: é a inércia.",
    "A lei usada pelo personagem é a 1ª Lei de Newton: **alternativa A**",
  ],
  // EEAR 2016 · 800022799
  "800022799": [
    "Ao cair, o paraquedista ganha velocidade e, com ela, cresce a força de resistência do ar, contrária ao movimento.",
    "Chega um instante em que essa força iguala o peso: a resultante zera e a velocidade para de aumentar, ficando constante.",
    "A explicação é o equilíbrio entre atrito com o ar e peso: **alternativa B**",
  ],
  // EEAR 2016 · 800022800
  "800022800": [
    "Os raios de Sol chegam paralelos, então a haste e a torre formam triângulos semelhantes com suas sombras.",
    "A proporção é altura sobre sombra: $\\dfrac{H}{30}=\\dfrac{1}{2}$.",
    "Logo $H=15\\ \\text{m}$: **alternativa B**",
  ],
  // EEAR 2016 · 800022801
  "800022801": [
    "De cabeça para baixo, o mostrador $12:25$ já aparece virado, como na figura: lê-se $52:21$.",
    "O espelho plano ainda troca esquerda e direita: a ordem dos algarismos se inverte e cada algarismo aparece espelhado.",
    "Aplicando essa inversão ao mostrador virado, a leitura na imagem é $15:52$: **alternativa C**",
  ],
  // EEAR 2016 · 800022802
  "800022802": [
    "Em curto-circuito, os terminais da bateria são ligados por um fio ideal e toda a tensão cai na resistência interna de $0{,}1\\ \\Omega$.",
    "A corrente fica limitada só por ela: $i_{cc}=\\dfrac{\\varepsilon}{r}=\\dfrac{9}{0{,}1}$.",
    "A corrente de curto-circuito vale $90\\ \\text{A}$: **alternativa C**",
  ],
  // EEAR 2016 · 800022803
  "800022803": [
    "Tratando o caminho do raio como um resistor, vale a lei de Ohm: $R=\\dfrac{U}{i}$.",
    "Com $U=3\\cdot 10^{8}\\ \\text{V}$ e corrente da ordem de $10^{5}\\ \\text{A}$, temos $R=\\dfrac{3\\cdot 10^{8}}{10^{5}}=3\\cdot 10^{3}\\ \\Omega$.",
    "A resistência média do ar é de cerca de $3.000\\ \\Omega$: **alternativa C**",
  ],
  // EEAR 2016 · 800024101
  "800024101": [
    "Segurar o elástico esticado (trecho 1) é usar força para guardar energia potencial elástica.",
    "Soltar (trecho 2) converte essa energia elástica em cinética; subindo (trecho 3), a cinética vira potencial gravitacional.",
    "Na queda (trecho 4), a potencial gravitacional volta a virar cinética, por isso o acerto é violento.",
    "A sequência é $2-3-4-1$: **alternativa B**",
  ],
  // EEAR 2016 · 800024360
  "800024360": [
    "A correia não desliza, então a borda das duas polias anda com a mesma velocidade linear: $v=2\\pi r f$ é igual para as duas.",
    "Logo $r_1 f_1=r_2 f_2$, ou seja, $f_2=\\dfrac{20\\cdot 3600}{50}$.",
    "A polia maior gira a $1.440\\ \\text{rpm}$, mais devagar por ser maior: **alternativa C**",
  ],
  // EEAR 2016 · 800024768
  "800024768": [
    "Os garotos estão à mesma distância do apoio, $d=1\\ \\text{m}$ (metade da gangorra de $2\\ \\text{m}$), então sobra um desequilíbrio de $40-35=5\\ \\text{kg}$ a $1\\ \\text{m}$ do apoio.",
    "O saco de areia, do lado do garoto mais leve, precisa compensar esse torque: $10\\cdot x=5\\cdot 1$ (o $g$ cancela dos dois lados).",
    "Portanto $x=0{,}5\\ \\text{m}$ do apoio: **alternativa D**",
  ],
  // EEAR 2016 · 800025182
  "800025182": [
    "O índice de refração compara a velocidade da luz no vácuo com a do meio: $n=\\dfrac{c}{v}$.",
    "Assim, $v=\\dfrac{c}{n}=\\dfrac{3\\cdot 10^{8}}{1{,}5}=2{,}0\\cdot 10^{8}\\ \\text{m/s}$.",
    "Convertendo para quilômetros por segundo, $v=2{,}0\\cdot 10^{5}\\ \\text{km/s}$: **alternativa B**",
  ],
  // EEAR 2016 · 800026019
  "800026019": [
    "A força sobre o êmbolo precisa vencer a pressão do pneu agindo na área do êmbolo: $F=pA$.",
    "O raio é metade do diâmetro, $r=3\\ \\text{cm}=0{,}03\\ \\text{m}$, e com $\\pi=3$ a área vale $A=3\\cdot(0{,}03)^2=27\\cdot 10^{-4}\\ \\text{m}^2$.",
    "Logo $F=2{,}5\\cdot 10^{5}\\cdot 27\\cdot 10^{-4}=675\\ \\text{N}$: **alternativa C**",
  ],
  // EEAR 2016 · 800026035
  "800026035": [
    "Entrando perpendicular ao campo, a força magnética faz o papel de centrípeta: $F_{cp}=qvB=20\\cdot 10^{-6}\\cdot 500\\cdot 400=4\\ \\text{N}$.",
    "Igualando à centrípeta, $qvB=\\dfrac{mv^2}{r}$, o raio fica $r=\\dfrac{mv}{qB}=\\dfrac{0{,}010\\cdot 500}{20\\cdot 10^{-6}\\cdot 400}$.",
    "Resulta $F_{cp}=4\\ \\text{N}$ e $r=625\\ \\text{m}$: **alternativa D**",
  ],
  // EEAR 2016 · 800028999
  "800028999": [
    "No SI, frequência é medida em hertz, ou seja, rotações por segundo; basta trocar minutos por segundos.",
    "$f=\\dfrac{2800}{60}\\approx 46{,}7\\ \\text{Hz}$ (o valor de $\\pi$ não entra nesta conta).",
    "A frequência da hélice é de aproximadamente $46{,}7\\ \\text{Hz}$: **alternativa D**",
  ],
  // EEAR 2016 · 800029000
  "800029000": [
    "Como $\\lambda=\\dfrac{v}{f}$, o menor comprimento de onda corresponde à maior frequência audível, $20.000\\ \\text{Hz}$.",
    "$\\lambda_{\\text{mín}}=\\dfrac{340}{20.000}=0{,}017\\ \\text{m}$.",
    "Em notação científica, $1{,}7\\cdot 10^{-2}\\ \\text{m}$: **alternativa D**",
  ],
  // EEAR 2016 · 800037773
  "800037773": [
    "No plano inclinado, quem aperta o bloco contra a superfície é a componente do peso perpendicular ao plano: $N=mg\\cos 60^\\circ$.",
    "Adotando $g=10\\ \\text{m/s}^2$, $N=2\\cdot 10\\cdot 0{,}5=10\\ \\text{N}$.",
    "O atrito dinâmico vale $F_{at}=\\mu N=0{,}2\\cdot 10=2\\ \\text{N}$: **alternativa A**",
  ],
  // EEAR 2016 · 800039885
  "800039885": [
    "Campo elétrico é vetor: o resultante é a soma vetorial $\\vec{E}_p=\\vec{E}_1+\\vec{E}_2$, e não a soma dos módulos, ainda mais com $\\vec{E}_1$ e $\\vec{E}_2$ perpendiculares na figura.",
    "Potencial elétrico é escalar: o resultante é a soma algébrica $V_p=V_1+V_2$, sem seta de vetor.",
    "Assim, as expressões são F, V, V e F, nessa ordem: **alternativa D**",
  ],
  // EEAR 2016 · 800040005
  "800040005": [
    "Chame de $x$ a distância do apoio ao garoto de $60\\ \\text{kg}$; o outro garoto fica a $4-x$ do apoio e o centro da prancha, a $2-x$, do lado do garoto leve.",
    "Equilibrando os torques (o $g$ cancela): $60x=10(4-x)+30(2-x)$.",
    "Resolvendo, $60x=100-40x$, ou seja, $x=1\\ \\text{m}$: **alternativa A**",
  ],
  // EEAR 2016 · 800040057
  "800040057": [
    "Para começar a fundir, o gelo só precisa chegar a $0^\\circ\\text{C}$: aquecer $1\\ \\text{kg}=1000\\ \\text{g}$ de $2^\\circ\\text{C}$ pede $Q=mc\\Delta T=1000\\cdot 0{,}5\\cdot 2=1000\\ \\text{cal}$.",
    "Em joules, $Q=1000\\cdot 4{,}2=4200\\ \\text{J}$, recebidos a $14\\ \\text{J}$ por segundo.",
    "O tempo é $\\dfrac{4200}{14}=300\\ \\text{s}=5\\ \\text{min}$: **alternativa C**",
  ],
};
