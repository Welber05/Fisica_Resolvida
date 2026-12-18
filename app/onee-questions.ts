import type { Question } from './questions';

// ONEE importada em 17/12/2026 das fontes oficiais (onee.org.br/provas-e-gabaritos):
// 30 questões do EM 2026 (15 prova digital + 15 prova impressa, conjuntos distintos,
// estreia do 1º/2º anos EM) e 13 itens íntegros da era EF do PDF "Exames Anteriores"
// (2025), marcados como nível EF separado. Gabaritos oficiais conferidos resolvendo;
// questões de cidadania/sustentabilidade etiquetadas no tema "Energia e sustentabilidade".
// Figuras recortadas dos PDFs oficiais em public/sources/onee-2026/.
// Inventário, excluídas e pendências em workspace/olimpiadas-ano-a-ano-2026-12-17/onee/relatorio.md.
// Não edite manualmente; regenere com o gerador dessa pasta.

export const oneeQuestions: Question[] = [
  {
    "id": 98010001,
    "code": "ONEE 2026 · Digital EM · Q01",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 1,
    "topic": "Eletricidade",
    "level": "Fácil",
    "title": "Circuito aberto e circuito fechado",
    "text": "João Pedro montou dois circuitos elétricos simples utilizando pilhas, fios e lâmpadas para testar o funcionamento de alguns componentes elétricos. No primeiro circuito, todos os fios estavam conectados corretamente e a lâmpada acendeu. No segundo circuito, um dos fios estava desconectado e a lâmpada permaneceu apagada. Considerando o funcionamento dos dois circuitos descritos, assinale a alternativa CORRETA.",
    "options": [
      "O primeiro circuito é aberto, pois a corrente elétrica consegue circular completamente.",
      "O primeiro circuito é fechado, pois existe um caminho completo para a passagem da corrente elétrica.",
      "O segundo circuito é fechado, pois a lâmpada não recebeu energia elétrica suficiente.",
      "Os dois circuitos são fechados, pois são montados com pilhas e fios elétricos.",
      "Os dois circuitos são abertos, pois utilizam lâmpadas que têm a capacidade de acender."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Um circuito é fechado quando existe um caminho condutor completo, sem interrupções, para a corrente sair da pilha, passar pela lâmpada e voltar.",
      "No primeiro circuito esse caminho existe e a lâmpada acende; no segundo, o fio desconectado abre o caminho e a corrente não circula.",
      "Logo, o primeiro circuito é fechado: **alternativa B**"
    ]
  },
  {
    "id": 98010002,
    "code": "ONEE 2026 · Digital EM · Q02",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 2,
    "topic": "Energia",
    "level": "Fácil",
    "title": "Rendimento: motor a combustão × motor elétrico",
    "text": "O professor Adriano Bresolin ressalta (...) o rendimento energético. “O motor a combustão tem um rendimento de cerca de 25%, ou seja, de cada R$10 gastos em gasolina, apenas R$2,50 se convertem em energia nas rodas. Já nos elétricos, 95% da energia é convertida em movimento”, explica. OLIVEIRA, Maykon. Posso converter meu carro comum em elétrico? Instituto Federal de Santa Catarina, 29 jul. 2025. Disponível em: https://www.ifsc.edu.br/web/ifsc-verifica/w/posso-converter-meu-carro-comum-em-eletrico-. Acesso em: 06 jun. 2026. [Fragmento] Considerando a afirmação apresentada, é CORRETO concluir que:",
    "options": [
      "Carros a combustão e elétricos convertem energia em movimento de maneira similar, mas o custo do deslocamento é bem diferente entre eles.",
      "O veículo a combustão apresenta maior eficiência energética pois, além de produzir movimento, há aumento da temperatura no motor.",
      "O rendimento energético nem sempre influencia o consumo de combustível dos veículos, já que pode ser usado combustível fóssil ou de outro tipo.",
      "O carro elétrico aproveita uma parcela muito maior da energia recebida para produzir movimento do que o carro movido a combustão.",
      "Apesar de serem mais sustentáveis, os veículos a combustão ainda apresentam um rendimento energético menor que os veículos elétricos."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Rendimento é a fração da energia de entrada que vira trabalho útil: $\\eta = \\dfrac{E_{\\text{útil}}}{E_{\\text{total}}}$.",
      "No carro a combustão, $\\eta \\approx 25\\%$: de cada $\\text{R\\textdollar}\\ 10$ de gasolina, só $\\text{R\\textdollar}\\ 2{,}50$ viram movimento; o resto vira calor. No elétrico, $\\eta \\approx 95\\%$.",
      "Logo, o elétrico aproveita uma parcela muito maior da energia recebida: **alternativa D**"
    ]
  },
  {
    "id": 98010003,
    "code": "ONEE 2026 · Digital EM · Q03",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 3,
    "topic": "Eletricidade",
    "level": "Fácil",
    "title": "Função do transformador 127 V × 220 V",
    "text": "Em muitas regiões do Brasil, as residências utilizam tensões elétricas diferentes, como 127 V e 220 V. Por isso, alguns aparelhos precisam de transformadores para funcionarem corretamente e evitar danos ao equipamento. Observe as situações representadas na imagem abaixo, que mostram o uso de transformadores de voltagem para conectar aparelhos elétricos em tomadas com tensões diferentes. Analisando as situações A e B apresentadas na imagem, qual alternativa explica corretamente a função do transformador utilizado nesses casos?",
    "options": [
      "O transformador adequa a tensão elétrica entre a tomada e o aparelho nas duas situações.",
      "O transformador reduz a tensão de 220 V para 127 V na situação A.",
      "O transformador aumenta a tensão de 127 V para 220 V na situação B.",
      "O transformador impede a passagem de corrente elétrica para proteger os aparelhos nas duas situações.",
      "O transformador altera a frequência da corrente elétrica para adaptar o aparelho à tomada nas duas situações."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "O transformador muda o valor da tensão alternada: pode elevar ou reduzir, conforme a ligação, sem alterar a frequência da rede.",
      "Na situação A, o aparelho de $220$ V é ligado numa tomada de $127$ V: o transformador eleva a tensão. Na situação B, o aparelho de $127$ V vai numa tomada de $220$ V: ele reduz. As alternativas B e C invertem os dois casos.",
      "Logo, nas duas situações o transformador adequa a tensão entre tomada e aparelho: **alternativa A**"
    ],
    "figureImages": [
      "/sources/onee-2026/digital-q03-transformador.png"
    ]
  },
  {
    "id": 98010004,
    "code": "ONEE 2026 · Digital EM · Q04",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 4,
    "topic": "Eletricidade",
    "level": "Médio",
    "title": "Da usina à tomada: transmissão de energia elétrica",
    "text": "Observe a imagem, que representa o fluxo energético em determinado sistema. Sobre os processos envolvidos nesse sistema, assinale a alternativa CORRETA:",
    "options": [
      "A eletricidade gerada na usina tem a tensão modificada em uma subestação antes de ser transportada pelas linhas de transmissão.",
      "Transformadores de tensão presentes em postes de rua elevam a tensão para adequar a eletricidade ao uso nas unidades consumidoras.",
      "Nas linhas de transmissão, a energia elétrica gerada na usina é convertida em energia mecânica, o que permite o seu transporte.",
      "É possível eliminar as perdas técnicas em sistemas energéticos como este, de modo que a energia consumida corresponda à energia útil.",
      "Por serem feitos de materiais isolantes elétricos, como o cobre e o alumínio, os cabos das linhas de transmissão evitam a dissipação de energia."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Para transmitir longe perdendo pouco por efeito Joule ($P = R i^2$), eleva-se a tensão na subestação da usina: com tensão maior, a mesma potência vai com corrente menor.",
      "Perto do consumo, transformadores de poste fazem o caminho inverso e reduzem a tensão para $127$ V ou $220$ V — não elevam. E cobre e alumínio são condutores, não isolantes; as perdas podem ser reduzidas, nunca eliminadas.",
      "Logo, a tensão é modificada em subestação antes da transmissão: **alternativa A**"
    ],
    "figureImages": [
      "/sources/onee-2026/digital-q04-fluxo-energetico.png"
    ]
  },
  {
    "id": 98010005,
    "code": "ONEE 2026 · Digital EM · Q05",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 5,
    "topic": "Eletricidade",
    "level": "Médio",
    "title": "Benjamim, sobrecarga e fio descascado",
    "text": "Rafael estava utilizando um “benjamim” – adaptador que permite conectar vários aparelhos a uma única tomada –, para alimentar simultaneamente o computador, o videogame, o carregador do celular e um aquecedor portátil. Esse tipo de adaptador requer cuidado, pois a ligação de vários aparelhos pode ultrapassar a capacidade da tomada e da instalação elétrica. Durante uma forte chuva na região onde mora, começaram a ocorrer oscilações na rede elétrica. Ao tentar desligar um dos aparelhos, Rafael encostou em uma extensão elétrica que apresentava parte do fio descascado. Considerando especificamente o uso do adaptador e o estado da extensão, qual alternativa apresenta CORRETAMENTE dois riscos elétricos presentes na situação?",
    "options": [
      "Divisão inadequada da tensão entre os aparelhos conectados e risco de choque pelo contato com a parte externa da extensão.",
      "Sobrecarga da tomada pelo uso simultâneo dos aparelhos e aumento da tensão elétrica provocado diretamente pelo funcionamento do aquecedor.",
      "Sobrecarga da tomada pelo uso simultâneo dos aparelhos e risco de choque pelo contato com a parte exposta do fio.",
      "Danos aos aparelhos pelas oscilações da rede e risco de choque causado pelo contato com qualquer parte externa da extensão.",
      "Aquecimento do adaptador pelo uso do carregador e proteção completa contra choques proporcionada pelo aterramento da tomada utilizada."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "No benjamim, os aparelhos ficam em paralelo: a tensão é a mesma para todos, mas as correntes se somam na tomada — com aquecedor junto, a corrente total pode passar do limite da tomada e da fiação, gerando sobrecarga e aquecimento.",
      "O fio descascado expõe o condutor energizado: encostar nele fecha caminho para a corrente passar pelo corpo, com risco de choque.",
      "Os dois riscos são sobrecarga da tomada e choque no fio exposto: **alternativa C**"
    ]
  },
  {
    "id": 98010006,
    "code": "ONEE 2026 · Digital EM · Q06",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 6,
    "topic": "Energia",
    "level": "Médio",
    "title": "Conversões de energia numa usina eólica (diagrama)",
    "text": "A imagem a seguir ilustra o funcionamento de uma usina eólica. Assinale a alternativa em que as correspondências entre números e fenômenos estão CORRETAS:",
    "options": [
      "1: Conversão de energia mecânica em energia elétrica e 2: Conversão de energia elétrica em energia mecânica.",
      "4: Conversão de energia elétrica em energia luminosa e 6: Conversão de energia luminosa em energia elétrica.",
      "2: Conversão de energia cinética em energia mecânica e 5: Conversão de energia mecânica em energia elétrica.",
      "3: Conversão de energia luminosa em energia elétrica e 7: Conversão de energia elétrica em energia predominantemente térmica.",
      "3: Conversão de energia mecânica em energia elétrica e 7: Conversão de energia elétrica em energia predominantemente luminosa."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Siga o fluxo do diagrama: o vento gira as pás (energia cinética do ar virando energia mecânica de rotação) e o gerador converte essa rotação em energia elétrica — é a conversão indicada pelo número 3.",
      "No fim da cadeia, a eletricidade alimenta a lâmpada da casa, convertendo energia elétrica predominantemente em energia luminosa — número 7.",
      "Logo, as correspondências corretas são 3 e 7: **alternativa E**"
    ],
    "figureImages": [
      "/sources/onee-2026/digital-q06-usina-eolica.png"
    ]
  },
  {
    "id": 98010007,
    "code": "ONEE 2026 · Digital EM · Q07",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 7,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Matriz energética brasileira: renováveis × não renováveis",
    "text": "(...) Nosso país, com sua vasta diversidade de recursos naturais, tem grande potencial para liderar o movimento global rumo ao uso de fontes não poluentes. Com uma matriz energética mais segura e estável, o Brasil não apenas atende às metas climáticas, mas também contribui para a qualidade de vida da população. Objetivos como a diminuição da dependência de combustíveis fósseis e a descarbonização trazem benefícios econômicos, sociais e ambientais, impactando toda a sociedade. Para eles serem alcançados, é essencial a conscientização de toda a comunidade, além do investimento em infraestrutura, inovações tecnológicas e políticas públicas. (...) O QUE é matriz energética: entenda o conceito e sua importância para o setor elétrico. IDEC, 28 out. 2024. Disponível em: https://idec.org.br/dicas-e-direitos/o-que-e-matriz-energetica. Acesso em: 19 jun. 2026. [Fragmento] Sobre a matriz energética brasileira, é CORRETO afirmar:",
    "options": [
      "A principal fonte não renovável é o carvão mineral, seguido da energia nuclear.",
      "A principal fonte renovável é a energia solar, seguida da energia eólica.",
      "Derivados da cana-de-açúcar têm participação mínima, menor do que a hidráulica.",
      "Nossa matriz apresenta equilíbrio entre fontes renováveis e não renováveis.",
      "O gás natural supera petróleo e derivados na participação na matriz."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Na matriz energética brasileira (toda a energia do país, não só a elétrica), petróleo e derivados são a maior fonte individual, e os derivados da cana são a maior fonte renovável — acima até da hidráulica.",
      "Somando os dois lados, renováveis e não renováveis ficam perto de metade cada uma (cerca de $51\\%$ × $50\\%$ nos dados da EPE de 2024): há equilíbrio.",
      "Logo: **alternativa D**"
    ]
  },
  {
    "id": 98010008,
    "code": "ONEE 2026 · Digital EM · Q08",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 8,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Eficiência energética contra retrocessos na transição",
    "text": "Carvão ou energia limpa? Mais de 45 dias após o início da guerra envolvendo Irã, Estados Unidos e Israel, a crise energética global já funciona como um teste para a transição energética. (...) A crise também expôs as fragilidades da transição energética. Pelo menos oito países, incluindo Japão, Alemanha e Itália, aumentaram temporariamente o uso de carvão ou adiaram o fechamento de usinas para garantir segurança no abastecimento no curto prazo. SCHUCK, Sofia. Impactos da guerra: 60 países reagem à crise energética com quase 200 medidas. Exame, 20 abr. 2026. Disponível em: https://exame.com/esg/impactos-da-guerra-60-paises-reagem-a-crise-energetica-com-quase-200-medidas/. Acesso em: 20 jun. 2026. [Fragmento] Nesse contexto, a eficiência energética pode atuar como uma estratégia para evitar retrocessos na transição energética porque",
    "options": [
      "aumenta a demanda energética da economia, destacando a necessidade de recorrer a combustíveis fósseis adicionais em períodos de crise.",
      "com maior eficiência energética é possível aumentar a segurança energética de um país sem aumentar a geração e o consumo de energia de fontes não renováveis.",
      "impede oscilações nos preços internacionais dos combustíveis fósseis, levando à redução da exploração de fontes de energia não renováveis.",
      "reduz os impactos econômicos das guerras ao estimular a descoberta e a exploração de petróleo em países de outras regiões do planeta.",
      "substitui integralmente as políticas de expansão das fontes renováveis, reduzindo a necessidade de aumento de geração de energia."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Eficiência energética é entregar o mesmo serviço (iluminar, refrigerar, produzir) gastando menos energia — ela reduz a demanda em vez de aumentá-la.",
      "Com demanda menor, o país precisa gerar menos em crise e não é empurrado de volta ao carvão: ganha segurança energética sem expandir fontes não renováveis.",
      "Logo: **alternativa B**"
    ]
  },
  {
    "id": 98010009,
    "code": "ONEE 2026 · Digital EM · Q09",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 9,
    "topic": "Eletricidade",
    "level": "Médio",
    "title": "Bandeira vermelha: conta maior com consumo menor",
    "text": "Priscila comemorou o aniversário no mês de abril e, durante a festa, utilizou um freezer adicional, uma fritadeira elétrica (air fryer) e uma churrasqueira elétrica, aumentando o consumo de energia elétrica da residência. No mês de maio, preocupada com os gastos, ela reduziu o tempo de uso desses equipamentos e adotou hábitos para economizar energia. Ao comparar as contas, encontrou as seguintes informações: Abril — consumo de 200 kWh, bandeira tarifária verde, tarifa de energia de R$ 0,90 por kWh. Maio — consumo de 190 kWh, bandeira tarifária vermelha patamar 1, tarifa de energia de R$ 0,90 por kWh mais acréscimo de R$ 0,05 por kWh. Qual situação explica corretamente por que o valor da energia consumida em maio foi maior, mesmo com a redução do consumo?",
    "options": [
      "A distribuidora transferiu para maio parte do consumo dos equipamentos utilizados na festa, fazendo a cobrança ocorrer somente no mês seguinte.",
      "A redução do consumo colocou a residência em uma faixa tarifária mais cara, aumentando automaticamente o preço cobrado por cada quilowatt-hora utilizado.",
      "O acréscimo da bandeira vermelha superou a economia obtida com a redução do consumo, tornando o valor de maio ligeiramente maior.",
      "A utilização simultânea dos equipamentos em abril gerou uma cobrança adicional de potência, que foi acrescentada somente à conta emitida em maio.",
      "A economia realizada em maio elevou proporcionalmente os impostos sobre a energia, compensando a redução do consumo e aumentando o valor final da conta."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Abril (bandeira verde, sem acréscimo): $200 \\times 0{,}90 = \\text{R\\textdollar}\\ 180{,}00$.",
      "Maio (bandeira vermelha): cada kWh custa $0{,}90 + 0{,}05 = \\text{R\\textdollar}\\ 0{,}95$, e $190 \\times 0{,}95 = \\text{R\\textdollar}\\ 180{,}50$.",
      "Ela economizou $10$ kWh, mas o acréscimo da bandeira sobre os $190$ kWh pesou mais: a conta de maio ficou ligeiramente maior: **alternativa C**"
    ]
  },
  {
    "id": 98010010,
    "code": "ONEE 2026 · Digital EM · Q10",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 10,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Matriz elétrica brasileira 2024 (gráfico)",
    "text": "Observe o gráfico sobre a Matriz Elétrica brasileira em 2024: (*incluindo lenha, biodiesel e outras renováveis; **incluindo óleo combustível, gás de coqueria, outras secundárias e outras não renováveis; Lixívia ou Licor negro: fluido proveniente do processo de cozimento da madeira para extração de celulose e que é utilizado como combustível em termelétricas). Sobre a Matriz Elétrica Brasileira 2024, é CORRETO afirmar:",
    "options": [
      "Há equilíbrio entre fontes renováveis e não renováveis de energia.",
      "A principal fonte da energia elétrica gerada no Brasil em 2026 é uma fonte limpa.",
      "As fontes não renováveis de energia elétrica dessa matriz são fontes não limpas.",
      "As fontes de energia renovável dessa matriz são dependentes de condições climáticas.",
      "Os impactos negativos da geração de energia se restringem ao uso de fontes não renováveis."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Some as renováveis do gráfico: hidráulica $55{,}3\\%$ + eólica $14{,}1\\%$ + solar $9{,}3\\%$ + bagaço de cana $4{,}9\\%$ + lixívia $2{,}3\\%$ + outras $0{,}9\\% \\approx 86{,}8\\%$ — diferente da matriz energética, aqui não há equilíbrio com as não renováveis.",
      "Essas fontes renováveis dependem do clima: chuva para os reservatórios, vento para as turbinas e sol para os painéis. E nem toda fonte não renovável é “não limpa” em emissões (a nuclear é o exemplo clássico), nem impacto ambiental é exclusividade dos fósseis.",
      "Logo, as renováveis dessa matriz são dependentes de condições climáticas: **alternativa D**"
    ],
    "figureImages": [
      "/sources/onee-2026/digital-q10-matriz-eletrica-2024.png"
    ]
  },
  {
    "id": 98010011,
    "code": "ONEE 2026 · Digital EM · Q11",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 11,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Energia limpa × energia renovável",
    "text": "Quando se fala em sustentabilidade e preocupação ambiental diante dos desafios climáticos que o planeta vem enfrentando, entram em destaque dois conceitos: energia renovável e energia limpa. Atualmente, esses termos estão no centro do debate mundial pela redução do uso de combustíveis fósseis como forma de frear o aquecimento global. Afinal, fontes limpas e renováveis estão no sentido contrário dos chamados combustíveis fósseis, provenientes de fontes que se esgotam e que emitem CO₂ na sua queima – como petróleo, carvão e gás. Em ambos os conceitos, a redução de impacto está presente (...). QUAL a diferença entre energia limpa e energia renovável? Auren, 15 out. 2025. Disponível em: https://blog.aurenenergia.com.br/energia/energia-limpa-e-renovavel/. Acesso em: 21 jul. 2026. Os termos “energia limpa” e “energia renovável” são frequentemente utilizados como sinônimos, embora possuam significados diferentes. Qual alternativa expressa CORRETAMENTE essa diferença?",
    "options": [
      "As fontes renováveis não provocam impactos negativos sociais e ambientais sendo, portanto, limpas em relação à geração de energia.",
      "Energia limpa refere-se à capacidade de reposição contínua da fonte, enquanto energia renovável refere-se às baixas emissões de poluentes.",
      "A diferença entre os dois conceitos é basicamente uma questão de ponto de vista, já que a aplicação de cada um deles depende do contexto em que são empregados.",
      "Para ser considerada como uma fonte de energia limpa, é preciso que a fonte seja não apenas renovável, mas também extraída de depósitos inesgotáveis.",
      "Energia renovável vem de processos naturais contínuos ou possuem grande disponibilidade na natureza, enquanto energia limpa está relacionada à baixa emissão de gases de efeito estufa."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Renovável fala da reposição da fonte: processos naturais contínuos (sol, vento, água, biomassa) que não se esgotam na escala humana.",
      "Limpa fala das emissões: baixa liberação de gases de efeito estufa e poluentes. Uma fonte pode ser renovável e ainda assim emitir (biomassa queimada) ou não renovável e de baixa emissão (nuclear).",
      "Logo, a diferença está corretamente expressa em: **alternativa E**"
    ]
  },
  {
    "id": 98010012,
    "code": "ONEE 2026 · Digital EM · Q12",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 12,
    "topic": "Energia e sustentabilidade",
    "level": "Difícil",
    "title": "Biocombustíveis no Brasil",
    "text": "O Brasil se destaca no uso de biocombustíveis com 22% da demanda de transporte atendida com combustíveis de fontes renováveis. Segundo a OCDE (Organização para Cooperação e Desenvolvimento Econômico), o país é o único que usa mais de 10% de biocombustíveis no mundo. Assim, é uma referência no cenário Net Zero Emissions by 2050, da AIE (Agência Internacional de Energia). A organização tem uma expectativa que cada país use 10% de biocombustíveis em sua frota. Ou seja, o Brasil já supera a expectativa em 12%. BIOCOMBUSTÍVEIS: o futuro da energia renovável. Petrobrás, 24 jun. 2026. Disponível em: https://nossaenergia.petrobras.com.br/w/transicao-energetica/biocombustiveis. Acesso em: 12 jul. 2026. [Fragmento] Assinale a alternativa CORRETA sobre o uso de biocombustíveis e combustíveis sustentáveis no Brasil:",
    "options": [
      "O etanol da cana-de-açúcar é o principal biocombustível nacional.",
      "O biogás, que tem origem na modificação do gás natural, origina o biometano.",
      "O SAF, combustível sustentável da aviação, não inclui matéria-prima vegetal em sua composição.",
      "Gorduras animais representam a principal matéria-prima do biodiesel nacional.",
      "Combustíveis com composição parcialmente renovável são inadequados para uso náutico."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 12,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "O etanol de cana-de-açúcar, usado puro e misturado à gasolina há décadas, é de longe o biocombustível mais consumido no Brasil.",
      "As demais trocam os fatos: biogás vem da decomposição de matéria orgânica (não do gás natural), o SAF pode sim vir de matéria-prima vegetal, o biodiesel nacional é majoritariamente de óleo de soja e há combustíveis parcialmente renováveis em uso náutico.",
      "Logo: **alternativa A**"
    ]
  },
  {
    "id": 98010013,
    "code": "ONEE 2026 · Digital EM · Q13",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 13,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Geração distribuída: créditos de energia solar",
    "text": "A Lei nº 14.300/2022 regulamentou a Geração Distribuída de energia elétrica no Brasil. Nesse modelo, consumidores podem contratar cotas de energia provenientes de usinas solares compartilhadas, sem a necessidade de instalar painéis fotovoltaicos em suas residências. A energia gerada pela usina solar é convertida em créditos de energia, que são utilizados para reduzir o consumo faturado pela distribuidora. Uma residência consumiu 450 kWh em determinado mês e possui um contrato que lhe garante créditos equivalentes a 180 kWh. Considere que a tarifa de energia elétrica seja de R$ 0,82 por kWh, desconsiderando impostos, iluminação pública e outras taxas. Qual será o valor da energia elétrica cobrado pela distribuidora após a compensação dos créditos provenientes da usina solar compartilhada?",
    "options": [
      "R$ 147,60.",
      "R$ 188,60.",
      "R$ 221,40.",
      "R$ 303,40.",
      "R$ 369,00."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 13,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Os créditos abatem o consumo faturado: $450 - 180 = 270$ kWh continuam sendo cobrados.",
      "Multiplicando pela tarifa: $270 \\times 0{,}82 = \\text{R\\textdollar}\\ 221{,}40$.",
      "Logo, o valor cobrado após a compensação é R$ 221,40: **alternativa C**"
    ]
  },
  {
    "id": 98010014,
    "code": "ONEE 2026 · Digital EM · Q14",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 14,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Tarifa Social indígena/quilombola: regra antiga × nova",
    "text": "O Objetivo de Desenvolvimento Sustentável 7 – Energia Acessível e Limpa busca ampliar o acesso à energia elétrica e reduzir as desigualdades por meio de políticas públicas. Uma dessas políticas é a Tarifa Social de Energia Elétrica, que passou por mudanças em julho de 2025. Até junho de 2025, famílias indígenas e quilombolas beneficiárias recebiam: • 100% de desconto sobre os primeiros 50 kWh consumidos no mês; • 40% de desconto sobre os 50 kWh seguintes (de 51 a 100 kWh); • acima de 100 kWh, não havia desconto. A partir de 5 de julho de 2025, essas famílias passaram a receber 100% de desconto sobre os primeiros 80 kWh consumidos no mês, pagando o valor integral da tarifa apenas pelo consumo excedente. Fonte: Agência Nacional de Energia Elétrica. Considere que a tarifa de energia elétrica seja de R$ 0,90 por kWh e desconsidere impostos, iluminação pública e outras taxas. Uma família quilombola consumiu 140 kWh de energia elétrica em um mês. Comparando a regra anterior com a nova regra, qual foi a redução no valor da conta de energia obtida após a mudança?",
    "options": [
      "R$ 6,00.",
      "R$ 9,00.",
      "R$ 10,00.",
      "R$ 18,00.",
      "R$ 27,00."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 14,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Regra antiga, para $140$ kWh: os primeiros $50$ kWh são grátis; os $50$ seguintes têm $40\\%$ de desconto, ou seja, paga-se $60\\%$: $50 \\times 0{,}90 \\times 0{,}60 = \\text{R\\textdollar}\\ 27{,}00$; os $40$ kWh restantes são integrais: $40 \\times 0{,}90 = \\text{R\\textdollar}\\ 36{,}00$. Total: $\\text{R\\textdollar}\\ 63{,}00$.",
      "Regra nova: os primeiros $80$ kWh são grátis e pagam-se só $140 - 80 = 60$ kWh: $60 \\times 0{,}90 = \\text{R\\textdollar}\\ 54{,}00$.",
      "A redução foi de $63{,}00 - 54{,}00 = \\text{R\\textdollar}\\ 9{,}00$: **alternativa B**"
    ]
  },
  {
    "id": 98010015,
    "code": "ONEE 2026 · Digital EM · Q15",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova digital · 1º e 2º anos EM",
    "year": 2026,
    "number": 15,
    "topic": "Energia e sustentabilidade",
    "level": "Difícil",
    "title": "Geração mundial de eletricidade 2023–2024 (gráfico IEA)",
    "text": "Observe a evolução da geração mundial de energia elétrica por diversas fontes em 2023 e 2024. Fonte: International Energy Agency, 2025. Analise o gráfico e marque a CORRETA.",
    "options": [
      "A geração de energia eólica caiu bastante em 2023, mas registrou uma recuperação expressiva no decorrer do ano de 2024.",
      "O carvão mineral foi a fonte que apresentou a maior queda absoluta na produção de eletricidade ao longo do ano de 2024.",
      "A geração de energia hidráulica em 2024 se recuperou parcialmente da queda que havia apresentado no ano anterior.",
      "O petróleo obteve um crescimento tímido em 2023 e um crescimento ainda mais reduzido no ano seguinte.",
      "A geração de energia solar cresceu nos dois períodos, registrando o maior aumento absoluto em 2024 ao superar os 400 TWh."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 15,
    "sourceFile": "ONEE2026_PROVA_DIGITAL_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova digital oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "O gráfico mostra a mudança anual de geração: a barra da energia solar é positiva nos dois anos (cerca de $+310$ TWh em 2023 e $+485$ TWh em 2024), e a de 2024 é a maior de todas as fontes, superando os $400$ TWh.",
      "Eólica também cresceu nos dois períodos (não caiu em 2023), o carvão cresceu em 2024 (não caiu) e a hidráulica, após cair cerca de $95$ TWh em 2023, subiu cerca de $185$ TWh em 2024 — recuperação mais que total, não apenas parcial.",
      "Logo, a leitura correta é a do crescimento solar nos dois períodos: **alternativa E**"
    ],
    "figureImages": [
      "/sources/onee-2026/digital-q15-geracao-mundial.png"
    ]
  },
  {
    "id": 98020001,
    "code": "ONEE 2026 · Impressa EM · Q01",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 1,
    "topic": "Energia",
    "level": "Fácil",
    "title": "Formas de energia e suas transformações",
    "text": "A energia pode se apresentar de várias formas na natureza e nos equipamentos energéticos, como mostram os exemplos abaixo. Sobre formas de energia e suas transformações, é CORRETO afirmar:",
    "options": [
      "A energia nuclear é proveniente de reações que ocorrem no núcleo de átomos radioativos, por exemplo, o hidrogênio.",
      "A energia térmica ou calor é a transferência de energia entre corpos ou objetos com diferentes temperaturas.",
      "Nas usinas hidrelétricas, a energia potencial da água é convertida em energia cinética e, depois, em energia elétrica no gerador.",
      "A energia elétrica está associada à movimentação de elétrons que ocorre quando não há diferença de potencial elétrico entre dois pontos de um corpo ou superfície.",
      "A energia armazenada pelas plantas no processo de fotossíntese tem origem na energia química dos raios solares."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Na hidrelétrica, a água represada tem energia potencial gravitacional; ao descer pela tubulação, essa energia vira energia cinética da água em movimento.",
      "A água em movimento gira a turbina, e o gerador converte essa energia mecânica de rotação em energia elétrica: potencial $\\rightarrow$ cinética $\\rightarrow$ elétrica.",
      "As demais trocam os conceitos: calor é a energia em trânsito (não a energia térmica armazenada), a corrente exige diferença de potencial e a fotossíntese guarda energia luminosa como energia química. Logo: **alternativa C**"
    ],
    "figureImages": [
      "/sources/onee-2026/impressa-q01-formas-de-energia.png"
    ]
  },
  {
    "id": 98020002,
    "code": "ONEE 2026 · Impressa EM · Q02",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 2,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Transição energética: fonte recomendável para expansão",
    "text": "Atualmente, quando falamos de transição energética, estamos destacando a mudança de uma fonte de energia para outra de forma mais sustentável, ou seja, uma matriz que reduza as emissões de gases de efeito estufa. Além disso, a transição energética tem sido apontada como um dos grandes pilares para o crescimento econômico e social dos países, de forma justa e inclusiva. (...) A transição energética é um conjunto de políticas fundamentais para o setor energético e para o desenvolvimento socioeconômico do país. O grande desafio é conciliar geração de emprego, renda, inclusão social, combate às desigualdades, melhoria da qualidade de vida do brasileiro, reindustrialização, preservação da biodiversidade e da qualidade ambiental, entre outros. TRANSIÇÃO energética: a mudança de energia que o planeta precisa. Ministério de Minas e Energia, 03 out. 2023. Disponível em: https://www.gov.br/mme/pt-br/assuntos/noticias/transicao-energetica-a-mudanca-de-energia-que-o-planeta-precisa. Acesso em: 10 mai. 2026. [Fragmento] Qual das seguintes fontes de energia é a mais recomendável para expansão no processo de transição energética atual?",
    "options": [
      "Energia solar.",
      "Óleo diesel.",
      "Gás natural.",
      "Carvão mineral.",
      "Biomassa."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "A transição energética busca reduzir emissões de gases de efeito estufa; óleo diesel, gás natural e carvão mineral são combustíveis fósseis, logo vão na direção contrária.",
      "A biomassa é renovável, mas sua queima emite $\\mathrm{CO_2}$ e poluentes locais; a energia solar fotovoltaica gera eletricidade sem combustão e sem emissão direta.",
      "Entre as opções, a fonte mais recomendável para expansão é a solar: **alternativa A**"
    ]
  },
  {
    "id": 98020003,
    "code": "ONEE 2026 · Impressa EM · Q03",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 3,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Definição de pegada de carbono",
    "text": "Leia abaixo trecho do texto sobre pegada de carbono publicado pelo Instituto de Energia e Ambiente da Universidade de São Paulo em dezembro de 2024. O tema ganhou notoriedade a cada evidência científica sobre aquecimento global, que comprova o quanto a pegada de carbono se tornou um indicador imprescindível e central nas discussões sobre sustentabilidade, assim como políticas ambientais e estratégias de minimização de mudanças climáticas. O impacto ambiental trazido pela pegada de carbono é alarmante e temos um exemplo recente para destacar: a tragédia no Rio Grande do Sul. A ligação é direta entre a pauta e o evento no Sul do país, que foi caracterizado por chuvas, inundações e deslizamentos de terra. Isso porque, a concentração de CO₂ na atmosfera está associada ao aquecimento global, e isso, por sua vez, intensifica eventos climáticos extremos como os que foram vistos pouco tempo atrás. PEGADA de carbono: impactos, desafios e caminhos para um futuro sustentável. Instituto de Energia e Ambiente USP, 6 dez. 2024. Disponível em: https://www.iee.usp.br/noticia/pegada-de-carbono-impactos-desafios-e-caminhos-para-um-futuro-sustentavel/. Acesso em: 20 jul. 2026. Conhecer a pegada de carbono ajuda a tomar decisões e atitudes mais sustentáveis no dia a dia. Marque a alternativa que define o que é a pegada de carbono.",
    "options": [
      "É a quantidade de carvão consumida por uma indústria ou comunidade ao longo de um determinado intervalo de tempo.",
      "É a área ocupada por atividades agropecuárias e industriais em uma região, cidade ou país ao longo de um determinado período.",
      "É o consumo total por uma população de recursos naturais finitos, como água e minerais, que comprometem sua disponibilidade para futuras gerações.",
      "É a marca deixada no solo causada pela utilização de calçados e pneus produzidos com materiais sintetizados a partir de combustíveis fósseis.",
      "É a quantidade total de gases de efeito estufa emitidos direta ou indiretamente por uma pessoa, organização, produto ou atividade."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "A pegada de carbono é um indicador de emissões: soma os gases de efeito estufa (em especial o $\\mathrm{CO_2}$) emitidos direta e indiretamente por uma pessoa, organização, produto ou atividade.",
      "Não é consumo de carvão, área ocupada nem marca física no solo — o nome é uma metáfora para o rastro de emissões.",
      "Logo, a definição correta é a da emissão total de gases de efeito estufa: **alternativa E**"
    ]
  },
  {
    "id": 98020004,
    "code": "ONEE 2026 · Impressa EM · Q04",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 4,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Hábitos energeticamente corretos",
    "text": "A adoção de hábitos de utilização de energia elétrica mais eficientes, mantendo as condições de conforto e de produtividade, é uma necessidade diante do reconhecimento dos custos econômicos e socioambientais da geração de energia. Assinale a alternativa que apresenta apenas hábitos energeticamente CORRETOS:",
    "options": [
      "Preferir usar lavadoras com pequena quantidade de roupa e dirigir em velocidades moderadas.",
      "Preferir o uso de iluminação natural à iluminação artificial e evitar abrir a porta da geladeira sem necessidade.",
      "Dar preferência a equipamentos com o selo Procel e mantê-los em standby quando fora de uso.",
      "Evitar infiltração de ar quente em ambientes condicionados e transportar sempre a carga máxima suportada pelos veículos.",
      "Manter a pressão dos pneus um pouco abaixo do limite recomendado e evitar banhos demorados."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Eficiência é fazer o mesmo serviço gastando menos: aproveitar a luz natural dispensa lâmpadas, e abrir menos a geladeira evita a entrada de ar quente que força o compressor a trabalhar mais.",
      "Nas outras há um hábito errado embutido: lavar pouca roupa por vez, manter standby, rodar sempre com carga máxima e pneus murchos aumentam o consumo.",
      "A única dupla totalmente correta é iluminação natural + porta da geladeira fechada: **alternativa B**"
    ]
  },
  {
    "id": 98020005,
    "code": "ONEE 2026 · Impressa EM · Q05",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 5,
    "topic": "Energia",
    "level": "Médio",
    "title": "Conversões energéticas numeradas no diagrama",
    "text": "A imagem representa alguns exemplos de conversões energéticas. Adaptado de LOUREIRO, Andréa; LINS, Vania; EITLER, Kitta (orgs.). Energia que transforma: conceitos e contextos. [recurso eletrônico] Rio de Janeiro: Fundação Roberto Marinho, 2020, p. 13. Assinale a alternativa em que o termo está associado à conversão energética de maneira CORRETA:",
    "options": [
      "2: Motor elétrico.",
      "1: Fotossíntese.",
      "3: Tecido muscular.",
      "4: Célula fotovoltaica.",
      "5: Reator nuclear."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Leia as setas do diagrama: 1 vai de energia de radiação para energia química; 2, de radiação para elétrica; 3, de elétrica para mecânica; 4, de nuclear para térmica; 5, de química para mecânica.",
      "Radiação $\\rightarrow$ química é exatamente a fotossíntese, que guarda a luz do Sol em moléculas. As outras trocam: 2 é a célula fotovoltaica, 3 é o motor elétrico, 4 é o reator nuclear e 5 é o tecido muscular.",
      "Logo, a associação correta é 1: Fotossíntese: **alternativa B**"
    ],
    "figureImages": [
      "/sources/onee-2026/impressa-q05-conversoes-energeticas.png"
    ]
  },
  {
    "id": 98020006,
    "code": "ONEE 2026 · Impressa EM · Q06",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 6,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Matriz energética brasileira 2024 (gráfico EPE)",
    "text": "Observe a imagem. Matriz energética brasileira 2024. Fonte: EPE. Sobre a matriz energética brasileira de 2024, é CORRETO afirmar:",
    "options": [
      "As usinas hidrelétricas têm menor contribuição do que combustíveis fósseis, mas as fontes renováveis tomadas em conjunto estão em equilíbrio com as fontes não renováveis.",
      "Petróleo e derivados são a fonte de maior contribuição, o que torna não sustentável a matriz energética brasileira e nos coloca no topo do ranking mundial de emissão de gases de efeito estufa.",
      "A pequena participação da energia eólica e da energia solar pode ser explicada pelas condições climáticas da maior parte do território nacional, que constituem limitações para sua expansão.",
      "A significativa participação da energia hidráulica se relaciona à existência no território nacional de rios caudalosos e quedas d'água, o que permite a utilização dessa fonte limpa e renovável.",
      "Uma matriz mais sustentável e que contribua para menor participação do Brasil na emissão global de gases de efeito estufa depende do aumento da geração de energia por fontes não-renováveis."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Nota de curadoria: a alternativa D também é verdadeira como afirmação geral; o gabarito oficial é A, que é a leitura que decorre diretamente dos percentuais do gráfico (renováveis 51,0% × não renováveis 50,4%). Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Some as fatias do gráfico: renováveis = derivados da cana $17{,}7\\%$ + hidráulica $11{,}6\\%$ + lenha e carvão vegetal $8{,}5\\%$ + outras renováveis $8{,}1\\%$ + eólica e solar $5{,}1\\% = 51{,}0\\%$.",
      "Não renováveis = petróleo e derivados $34{,}4\\%$ + gás natural $9{,}6\\%$ + carvão mineral $4{,}5\\%$ + nuclear $1{,}3\\%$ + outras $0{,}6\\% = 50{,}4\\%$: há equilíbrio entre os dois conjuntos.",
      "E a hidráulica ($11{,}6\\%$) contribui menos que os fósseis somados ($34{,}4+9{,}6+4{,}5=48{,}5\\%$). Logo: **alternativa A**"
    ],
    "figureImages": [
      "/sources/onee-2026/impressa-q06-matriz-energetica-2024.png"
    ]
  },
  {
    "id": 98020007,
    "code": "ONEE 2026 · Impressa EM · Q07",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 7,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Selo de eficiência de geladeiras (infográfico)",
    "text": "O infográfico abaixo apresenta uma estimativa de consumo de energia elétrica de geladeiras de 310 litros em diferentes classificações de eficiência energética do selo do Inmetro e mudanças previstas para os próximos anos, indicando que aparelhos classificados como mais eficientes deverão consumir cada vez menos energia elétrica. Com base nas informações apresentadas no gráfico, assinale a alternativa CORRETA.",
    "options": [
      "As alterações nos critérios de classificação se limitarão às maiores faixas de consumo de energia.",
      "Geladeiras classificadas com selo A apresentam os maiores consumos de energia elétrica.",
      "O gráfico mostra que as geladeiras europeias consomem mais energia elétrica que as brasileiras em todas as classificações.",
      "As mudanças previstas no selo de eficiência energética tendem a incentivar a fabricação de geladeiras com menor consumo de energia.",
      "As mudanças no selo de eficiência energética possuem impacto ínfimo sobre a sustentabilidade e a economia de energia."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "No infográfico, a mesma letra passa a exigir consumo cada vez menor: o selo A, que hoje fica em torno de $40$ kWh, a partir de 2026 fica abaixo de $40$ kWh e, em 2030, em torno de $20$–$25$ kWh.",
      "Se o critério aperta, o fabricante precisa fazer geladeiras que consomem menos para manter a boa classificação — é um incentivo direto à eficiência.",
      "Logo, as mudanças tendem a incentivar geladeiras de menor consumo: **alternativa D**"
    ],
    "figureImages": [
      "/sources/onee-2026/impressa-q07-selo-geladeiras.png"
    ]
  },
  {
    "id": 98020008,
    "code": "ONEE 2026 · Impressa EM · Q08",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 8,
    "topic": "Eletricidade",
    "level": "Médio",
    "title": "Corrente máxima de placa solar de 550 W",
    "text": "A escola de Vinícius possui uma piscina utilizada nas aulas de Educação Física e instalou um sistema fotovoltaico para reduzir os gastos com energia elétrica. Durante uma visita técnica, os estudantes analisaram os dados de uma das placas solares e do sistema de aquecimento da piscina. A placa solar apresenta as seguintes informações: • Potência máxima da placa: 550 W • Tensão elétrica de funcionamento: 55 V. O sistema de aquecimento da piscina necessita de uma corrente elétrica de aproximadamente 12 A para funcionar adequadamente. Para verificar se uma placa solar seria capaz de alimentar sozinha o sistema de aquecimento da piscina, os estudantes calcularam a corrente elétrica máxima produzida pela placa. Com base nos dados apresentados, uma única placa solar seria suficiente para alimentar o sistema de aquecimento da piscina?",
    "options": [
      "Sim, pois a placa produz corrente elétrica de aproximadamente 5 A, valor menor que o necessário.",
      "Sim, pois a placa produz corrente elétrica de aproximadamente 10 A, valor que corresponde ao necessário.",
      "Não, pois a placa produz corrente elétrica de aproximadamente 55 A, valor maior que o necessário.",
      "Sim, pois a tensão elétrica da placa é maior que a corrente necessária para aquecer a piscina.",
      "Não, pois a placa comporta corrente elétrica de aproximadamente 10 A, valor menor que os 12 A necessários."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "A potência elétrica é $P = U \\cdot i$, logo a corrente máxima da placa é $i = \\dfrac{P}{U}$.",
      "Substituindo: $i = \\dfrac{550\\ \\mathrm{W}}{55\\ \\mathrm{V}} = 10\\ \\mathrm{A}$.",
      "Como $10\\ \\mathrm{A} < 12\\ \\mathrm{A}$, uma placa só não alimenta o aquecimento: **alternativa E**"
    ]
  },
  {
    "id": 98020009,
    "code": "ONEE 2026 · Impressa EM · Q09",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 9,
    "topic": "Eletricidade",
    "level": "Fácil",
    "title": "Corrente em resistor de 6 Ω sob 24 V",
    "text": "Durante uma aula prática de Física, um grupo de estudantes montou um circuito elétrico utilizando uma fonte de tensão de 24 V e um resistor de 6 Ω para testar o funcionamento de um sistema de iluminação em miniatura. Antes de ligar o circuito, a professora pediu que os estudantes calculassem a corrente elétrica que passaria pelo resistor para verificar se os componentes suportariam o funcionamento do sistema. Qual será a corrente elétrica que atravessa o resistor do circuito montado pelos estudantes?",
    "options": [
      "0,25 A.",
      "6 A.",
      "18 A.",
      "4 A.",
      "144 A."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Pela primeira lei de Ohm, $U = R \\cdot i$, ou seja, $i = \\dfrac{U}{R}$.",
      "Substituindo os dados: $i = \\dfrac{24\\ \\mathrm{V}}{6\\ \\Omega} = 4\\ \\mathrm{A}$.",
      "Logo, a corrente no resistor é de 4 A: **alternativa D**"
    ]
  },
  {
    "id": 98020010,
    "code": "ONEE 2026 · Impressa EM · Q10",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 10,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Novas tecnologias e eficiência energética",
    "text": "Tecnologias Emergentes Estão Redefinindo a Energia: O Futuro da Eficiência Está Mais Perto do que nunca. Se a energia é o coração pulsante da economia moderna, a forma como a gerenciamos pode ser a diferença entre o progresso e o colapso. A eficiência energética deixou de ser apenas uma preocupação ambiental e passou a ser uma estratégia fundamental para a sobrevivência das empresas, especialmente no Brasil, onde os custos energéticos e os desafios de infraestrutura impõem limites reais ao crescimento. A boa notícia é que um novo capítulo está sendo escrito, liderado por tecnologias emergentes que estão redesenhando os modelos de consumo e gestão energética. TECNOLOGIAS emergentes estão redefinindo a energia: o futuro da eficiência está mais perto do que nunca. Accerth, s.d. Disponível em: https://accerth.com.br/2025/09/15/tecnologias-emergentes-estao-redefinindo-a-energia-o-futuro-da-eficiencia-esta-mais-perto-do-que-nunca/. Acesso em: 05 jun. 2026. [Fragmento] Identifique a alternativa que descreve a relação entre novas tecnologias e eficiência energética.",
    "options": [
      "As tecnologias emergentes de gestão energética modernizam os processos industriais, possibilitando o foco dos gestores para aspectos mais importantes, como ganhos especulativos.",
      "Inovações tecnológicas permitem a utilização mais eficiente de fontes energéticas não renováveis, que passam a ser alternativas viáveis de desenvolvimento sustentável.",
      "Existe uma relação entre novas tecnologias e eficiência energética, uma vez que os avanços tecnológicos permitem monitorar, controlar e otimizar a geração e o uso da energia.",
      "A eficiência energética não tem sido favorecida pela inovação tecnológica industrial, mas sim pela eliminação do uso de fontes não renováveis da matriz energética.",
      "As inovações tecnológicas levam ao crescimento do consumo energético ao favorecerem a eficiência energética e permitirem a utilização dos equipamentos por mais tempo."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "O texto liga tecnologia e gestão da energia: sensores, automação e análise de dados permitem acompanhar o consumo em tempo real e corrigir desperdícios.",
      "É esse monitoramento, controle e otimização da geração e do uso que caracteriza a relação entre novas tecnologias e eficiência energética — sem transformar fóssil em fonte sustentável nem aumentar o consumo.",
      "Logo: **alternativa C**"
    ]
  },
  {
    "id": 98020011,
    "code": "ONEE 2026 · Impressa EM · Q11",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 11,
    "topic": "Energia",
    "level": "Médio",
    "title": "Geração eólica: como funciona o aerogerador",
    "text": "Em novembro de 2024, o Brasil alcançou um marco significativo na geração de energia eólica. No dia 3 de novembro, às 23h, foi registrado um recorde de “geração média horária”, atingindo 23.699 megawatts médios (MWmed). Já no dia 4 de novembro, um novo recorde foi alcançado, desta vez de “geração média diária”, com 18.976 MWmed. Esses resultados destacam o avanço da energia eólica como fonte essencial para a matriz energética do país, indicador do papel crucial dessa tecnologia no fornecimento sustentável de energia. Atualmente, a capacidade instalada total de usinas eólicas no Brasil é próxima de 33 mil megawatts (MW), cerca de 13,5% da matriz nacional, conforme dados do Sistema de Informações de Geração, da Agência Nacional de Energia Elétrica, também disponibilizados pelo Ministério de Minas e Energia (MME) por meio dos Boletins Mensais de Monitoramento do Sistema Elétrico. BRASIL alcança recordes na geração de energia eólica em novembro. Secretaria de Comunicação Social, 9 dez. 2024. Disponível em: https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2024/12/brasil-alcanca-recordes-na-geracao-de-energia-eolica-em-novembro. Acesso em: 31 mai. 2026. [Fragmento] Com relação à geração da energia eólica, é CORRETO afirmar:",
    "options": [
      "As turbinas eólicas ou aerogeradores possuem um rotor com pás que, girando, transformam a energia cinética do vento em energia mecânica de rotação e depois em energia elétrica.",
      "Rotores de turbinas eólicas possuem duas ou três pás, feitas de materiais como fibra de vidro, plásticos ou carbono, e formato que aumenta a resistência ao ar.",
      "Para o funcionamento das turbinas eólicas, quanto mais intenso o vento, maior a energia gerada, inexistindo risco de danos estruturais com ventos fortes.",
      "Parques eólicos podem ser instalados em terra firme (on-shore) ou, como ocorre na maior parte deles, construídos em lagoas e mares (off-shore).",
      "Considerando-se as perdas mecânicas e elétricas, um aerogerador pode fornecer potência elétrica similar à potência disponível no vento."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "A cadeia de conversão do aerogerador é: energia cinética do vento $\\rightarrow$ energia mecânica de rotação do rotor $\\rightarrow$ energia elétrica no gerador.",
      "As demais erram nos detalhes: as pás têm formato aerodinâmico que reduz o arrasto, ventos fortes demais exigem desligamento por segurança, a maioria dos parques brasileiros é on-shore e há perdas — a potência elétrica é bem menor que a do vento.",
      "Logo: **alternativa A**"
    ]
  },
  {
    "id": 98020012,
    "code": "ONEE 2026 · Impressa EM · Q12",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 12,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Tarifa Social: conta de 180 kWh com desconto",
    "text": "Fernanda mora com a mãe e os dois irmãos em uma residência cadastrada no CadÚnico e, por isso, a família recebe o benefício da Tarifa Social de Energia Elétrica. A família acompanha mensalmente o consumo registrado na conta de luz para controlar os gastos domésticos. A Tarifa Social funciona conforme as seguintes faixas de consumo: Até 30 kWh — 65% de desconto; de 31 kWh até 100 kWh — 40%; de 101 kWh até 220 kWh — 10%; acima de 220 kWh — 0%. No mês de novembro, a conta da residência registrou consumo de 180 kWh. O valor do kWh cobrado pela concessionária, sem o desconto da Tarifa Social, era de R$ 0,85. Considerando apenas o consumo mensal da residência e a faixa de desconto correspondente, qual será o valor aproximado pago pela energia elétrica da família de Fernanda após a aplicação da Tarifa Social?",
    "options": [
      "R$ 91,80.",
      "R$ 137,70.",
      "R$ 122,40.",
      "R$ 153,00.",
      "R$ 168,30."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Nota de curadoria: o enunciado manda aplicar o desconto da faixa correspondente ao consumo total (10% sobre toda a conta), e não o desconto progressivo por blocos da regra real da Tarifa Social. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Sem desconto, a conta seria $180\\ \\mathrm{kWh} \\times \\text{R\\textdollar}\\ 0{,}85/\\mathrm{kWh} = \\text{R\\textdollar}\\ 153{,}00$.",
      "O consumo de $180$ kWh cai na faixa de $101$ a $220$ kWh, com desconto de $10\\%$: paga-se $90\\%$ do valor.",
      "$0{,}90 \\times 153{,}00 = \\text{R\\textdollar}\\ 137{,}70$: **alternativa B**"
    ]
  },
  {
    "id": 98020013,
    "code": "ONEE 2026 · Impressa EM · Q13",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 13,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Indicadores de continuidade FIC, DMIC e DIC",
    "text": "Uma concessionária de energia elétrica implementou um sistema digital de monitoramento para avaliar a qualidade do fornecimento de energia em diferentes regiões da cidade. O aplicativo analisa indicadores regulatórios utilizados pela ANEEL para medir frequência e duração das interrupções no fornecimento de energia elétrica. Os indicadores monitorados são: • FIC = frequência de interrupções na unidade consumidora; • DMIC = duração máxima de uma interrupção contínua; • DIC = duração total das interrupções no período analisado. Em determinado bairro, o aplicativo registrou as seguintes interrupções ao longo de um mês: 1ª: 32 min; 2ª: 78 min; 3ª: 165 min; 4ª: 312 min; 5ª: 54 min. Os limites mensais estabelecidos para a região eram: FIC: 4 interrupções; DMIC: 300 min; DIC: 550 min. Com base nos dados apresentados pelo aplicativo de monitoramento, assinale a alternativa CORRETA.",
    "options": [
      "Os limites dos indicadores FIC e DIC foram ultrapassados, mas o DMIC permaneceu dentro do permitido.",
      "O aplicativo não marcou nenhum limite ultrapassado.",
      "Todos os indicadores ultrapassaram os limites estabelecidos.",
      "Os indicadores DMIC e DIC ultrapassaram os limites, mas o FIC permaneceu adequado.",
      "Apenas o indicador FIC foi ultrapassado porque ocorreram cinco interrupções no mesmo mês."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "FIC: foram $5$ interrupções, acima do limite de $4$. DMIC: a maior interrupção durou $312$ min, acima do limite de $300$ min.",
      "DIC: some todas as durações: $32+78+165+312+54 = 641$ min, acima do limite de $550$ min.",
      "Os três indicadores estouraram o limite: **alternativa C**"
    ]
  },
  {
    "id": 98020014,
    "code": "ONEE 2026 · Impressa EM · Q14",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 14,
    "topic": "Energia e sustentabilidade",
    "level": "Difícil",
    "title": "Geração hidráulica no Brasil e capacidade mundial",
    "text": "Observe o gráfico. Capacidade instalada de hidreletricidade no mundo em 2023. Fonte: 2024 World Hydropower Outlook / IHA (2024). EPE. Um olhar para as usinas hidrelétricas: Desafios e oportunidades para o aproveitamento hidrelétrico brasileiro. EPE, jan. 2025. Disponível em: https://www.epe.gov.br/sites-pt/publicacoes-dados-abertos/publicacoes/PublicacoesArquivos/publicacao-869/Caderno%20de%20Estudos_Um%20olhar%20para%20as%20usinas%20hidrel%C3%A9tricas%20jan2025.pdf. Acesso em: 21 jun. 2026. Apesar das condições favoráveis, o Brasil ocupava apenas a 19ª posição entre os países na capacidade instalada de hidreletricidade em 2023. Sobre a geração hidráulica de energia no Brasil, é CORRETO afirmar:",
    "options": [
      "As hidrelétricas vêm reduzindo sua participação na matriz elétrica ao longo dos últimos anos, embora ainda tenha um considerável potencial.",
      "A incapacidade de regular a vazão dos reservatórios é uma das limitações da expansão da hidreletricidade no território nacional.",
      "A expansão da hidreletricidade é favorecida pelo grande potencial hidrelétrico fora de áreas protegidas, como Terras Indígenas.",
      "A construção das usinas hidrelétricas exige pequeno investimento financeiro, pois são necessárias obras simples de engenharia civil.",
      "A ausência de resistência das populações locais e do risco de judicialização da implantação das hidrelétricas favorece a expansão da hidreletricidade."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": true,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Nota de curadoria: o enunciado afirma que o Brasil ocupava a 19ª posição em capacidade instalada de hidreletricidade em 2023, mas o próprio gráfico da questão mostra o Brasil em 2º lugar (110 GW, atrás só da China, com 421 GW) — provável troca com outro indicador. O gabarito oficial (A) não depende desse dado. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "Com o crescimento de eólica e solar, a fatia das hidrelétricas na matriz elétrica brasileira vem caindo ano a ano, mesmo o país ainda tendo grande potencial hidráulico por aproveitar.",
      "As demais invertem os fatos: reservatórios justamente regulam a vazão, boa parte do potencial restante está em áreas protegidas, as obras são caras e há resistência e judicialização frequentes.",
      "Logo: **alternativa A**"
    ],
    "figureImages": [
      "/sources/onee-2026/impressa-q14-capacidade-hidreletrica.png"
    ]
  },
  {
    "id": 98020015,
    "code": "ONEE 2026 · Impressa EM · Q15",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "2026",
    "phase": "1ª fase · Prova impressa · 1º e 2º anos EM",
    "year": 2026,
    "number": 15,
    "topic": "Energia e sustentabilidade",
    "level": "Difícil",
    "title": "Inteligência artificial e eficiência energética",
    "text": "Entre as novas tecnologias que podem favorecer a eficiência energética, a inteligência artificial tem grande potencial. (...) cabe ainda mencionar a possibilidade de emprego da inteligência artificial para tornar a geração e distribuição da energia elétrica mais eficiente. Isso já vem ocorrendo por meio da manutenção preditiva, uma das aplicações mais comuns da IA na indústria. A prática consiste em prever com mais exatidão a necessidade de conserto de equipamentos a partir de alertas gerados por algoritmos. Estes, por sua vez, são treinados com base em dados oriundos de sensores instalados nos próprios equipamentos. Tanto a alemã E.ON quanto a italiana Enel, que adotam a prática, teriam reduzido o número de interrupções em suas cadeias de distribuição de energia em algo como 30% e 15%, respectivamente. PENTEADO, João Ricardo. Bits por Megawatts: como a IA está impactando a demanda energética no mundo. UAI, s.d. Disponível em: https://understandingai.iea.usp.br/nota-critica/bits-por-megawatts-como-a-ia-esta-impactando-a-demanda-energetica-no-mundo/. Acesso em: 04 jun. 2026. [Fragmento] Analise as afirmações e marque a CORRETA.",
    "options": [
      "O volume de recursos computacionais exigidos pela IA é compatível com baixo consumo energético, já que, por definição, esses são sistemas inteligentes.",
      "O potencial da IA para aumentar a eficiência energética independe dos setores econômicos e dos contextos de seu uso, pois os fundamentos tecnológicos são constantes.",
      "A análise da sustentabilidade da inteligência artificial nos processos produtivos deve ser limitada aos seus custos energéticos diretos.",
      "O hardware e os algoritmos utilizados têm pouca influência sobre a energia necessária para executar sistemas de IA, pois o gasto energético é semelhante entre eles.",
      "O impacto da IA sobre o consumo de energia depende de um equilíbrio entre a energia que ela utiliza e a energia que ajuda a economizar ao contribuir para a eficiência energética."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "ONEE2026_PROVA_IMPRESSA_EM.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Importada em 17/12/2026 da prova impressa oficial ONEE 2026 (1º e 2º anos EM, estreia do EM), gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/provas-e-gabaritos/",
    "resolution": [
      "A IA tem dois lados energéticos: consome bastante para treinar e rodar modelos, mas pode economizar energia ao otimizar redes, prever falhas e reduzir interrupções, como nos exemplos do texto.",
      "O saldo depende de qual lado pesa mais em cada aplicação — por isso é uma questão de equilíbrio entre o gasto da própria IA e a economia que ela gera.",
      "Logo: **alternativa E**"
    ]
  },
  {
    "id": 98030002,
    "code": "ONEE EF · Exames Anteriores · Item 02",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 2,
    "topic": "Eletricidade",
    "level": "Médio",
    "title": "Valor total de uma conta de energia (tributos e bandeira)",
    "text": "Um dos objetivos da ONEE é estimular os futuros responsáveis por unidades consumidoras a compreenderem como se calcula o valor total a pagar de uma conta de energia. Os itens que entram nesse cálculo encontram-se na própria conta de energia. Segue abaixo itens de uma conta de energia fictícia e simplificada: • Consumo = 250 kWh • Valor bruto do kWh (sem tributos) = R$ 0,80 • Valor total dos Tributos (PIS, COFINS e ICMS) em relação ao valor bruto do consumo = 32% • Bandeira tarifária vermelha Patamar 2: R$ 7,8 a cada 100 kWh • Contribuição de Iluminação Pública = R$ 5,02. Com base nos dados apresentados, determine o valor total a pagar por essa conta de energia.",
    "options": [
      "R$ 294,64",
      "R$ 245,92",
      "R$ 288,52",
      "R$ 277,14",
      "R$ 216,02"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Valor do consumo: $250 \\times 0{,}80 = \\text{R\\textdollar}\\ 200{,}00$. Tributos: $32\\%$ de $200 = \\text{R\\textdollar}\\ 64{,}00$.",
      "Bandeira vermelha patamar 2: são $250/100 = 2{,}5$ centenas de kWh, logo $2{,}5 \\times 7{,}80 = \\text{R\\textdollar}\\ 19{,}50$. Some ainda a iluminação pública, $\\text{R\\textdollar}\\ 5{,}02$.",
      "Total: $200 + 64 + 19{,}50 + 5{,}02 = \\text{R\\textdollar}\\ 288{,}52$: **alternativa C**"
    ]
  },
  {
    "id": 98030004,
    "code": "ONEE EF · Exames Anteriores · Item 04",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 4,
    "topic": "Energia e sustentabilidade",
    "level": "Difícil",
    "title": "Padrão sazonal de consumo e reforma da casa (Bagé)",
    "text": "Em dezembro de 2022, Marcos notou que a conta de energia continha o histórico de consumo mensal dos 12 meses anteriores. Após encontrar a conta de energia de dezembro de 2021, montou a tabela abaixo com os consumos, em kWh, de cada mês dos anos de 2021 a 2022. Marcos percebeu que existe um padrão. Meses (jan a dez) — 2021: 305, 288, 254, 197, 255, 287, 306, 286, 253, 197, 251, 286. 2022: 308, 282, 252, 198, 253, 284, 307, 287, 256, 199, 257, 285. A casa de Marcos fica em Bagé, uma cidade no extremo sul do Brasil, onde o clima é temperado, caracterizado pelas significativas diferenças entre as estações do ano. Ele tinha um condicionador de ar quente e frio ou ciclo reverso. Tal aparelho pode funcionar como aquecedor ou resfriador. Dos aparelhos usados na rotina da família de Marcos, o tempo de uso diário do condicionador de ar é o que varia significativamente durante o ano. No final de 2022, Marcos realizou uma rápida reforma em casa para conter o excessivo consumo manifestado em alguns meses do ano. Os itens dessa reforma foram escolhidos confrontando as características do clima de Bagé e o padrão de consumo anual identificado por Marcos. O resultado dessa reforma pode ser visto na tabela abaixo, a qual mostra o consumo durante o ano de 2023, em kWh. Meses (jan a dez) — 2023: 251, 232, 212, 196, 214, 236, 252, 231, 211, 198, 214, 233. Baseado nas informações contidas no enunciado e no seu conhecimento geral, identifique a alternativa INCORRETA sobre essa situação.",
    "options": [
      "É provável que um item da reforma tenha sido a melhoria do isolamento térmico nas paredes da residência.",
      "Em janeiro, o condicionador de ar funciona no modo resfriador e, em julho, no modo aquecedor.",
      "O condicionador de ar funciona por menos tempo em abril, no outono, e em outubro, na primavera.",
      "A reforma não atingiu seu objetivo já que o consumo, nos meses de abril e de outubro de 2023, não reduziu significativamente.",
      "O aumento da quantidade de janelas em toda a casa pode ter sido um item realizado na reforma."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "O consumo dispara em janeiro (verão, resfriador) e em julho (inverno, aquecedor) e cai em abril e outubro, meses amenos em que o condicionador quase não trabalha: $197$–$199$ kWh antes da reforma.",
      "Depois da reforma, os picos de verão e inverno caem bastante (janeiro: $305 \\rightarrow 251$ kWh), mas abril e outubro ficam praticamente iguais ($197 \\rightarrow 196$ e $197 \\rightarrow 198$ kWh) — justamente porque neles já não havia gasto com climatização para economizar.",
      "Portanto é incorreto concluir que a reforma falhou olhando abril e outubro: **alternativa D**"
    ]
  },
  {
    "id": 98030008,
    "code": "ONEE EF · Exames Anteriores · Item 08",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 8,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Conceito de eficiência energética",
    "text": "A eficiência energética não é um conceito trivial. Para apresentá-lo adequadamente, o material didático disponibilizado pela ONEE o lapidou por vários exemplos. Determine a alternativa que utiliza corretamente o conceito de eficiência energética.",
    "options": [
      "Uma maneira de aumentar a eficiência energética de sua casa é sempre tomar banho com o chuveiro elétrico desligado, mesmo que a água esteja muito fria ao ponto de ser desconfortável.",
      "Caso deseje aumentar a eficiência energética de sua casa, deve comprar uma televisão que não tenha acesso à internet (smart tv), visto que tal função gera um consumo maior de energia.",
      "A redução do número de interrupções no fornecimento de energia do sistema elétrico brasileiro não representa um aumento da eficiência energética desse sistema.",
      "Uma lâmpada de LED de 560 lumens possui a mesma eficiência energética que uma lâmpada fluorescente que também produz 560 lumens já que o fluxo luminoso é o mesmo.",
      "Ao preferir uma geladeira Frost Free de mesma potência que uma geladeira convencional (degelo manual), uma pessoa está optando por um aparelho de maior eficiência energética."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Eficiência energética é entregar o mesmo serviço — ou um serviço maior — gastando a mesma energia, ou o mesmo serviço gastando menos.",
      "A geladeira Frost Free de mesma potência faz uma tarefa a mais (o degelo automático) com o mesmo consumo: aproveita melhor a energia, logo é mais eficiente. Deixar de tomar banho quente ou abrir mão de funções não é eficiência, é abrir mão do serviço; e o LED entrega os mesmos $560$ lumens consumindo menos que a fluorescente.",
      "Logo, o uso correto do conceito está na geladeira Frost Free: **alternativa E**"
    ]
  },
  {
    "id": 98030016,
    "code": "ONEE EF · Exames Anteriores · Item 16",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 16,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "ODS 7: metas de energia e o Brasil",
    "text": "Em 2015, a ONU apresentou a agenda 2030: um documento contendo 17 Objetivos de Desenvolvimento Sustentável (ODS) para servir como referência para toda a humanidade. A imagem abaixo é o símbolo da ODS 7, a qual trata do uso da energia, tema principal de nossa Olimpíada. Para cada ODS, foram estabelecidas algumas metas que deveriam ser cumpridas até 2030 - origem do nome desse documento. As metas abaixo pertencem à ODS 7. • meta 1: Assegurar o acesso confiável, sustentável, moderno e a preço acessível à energia para todas e todos. • meta 2: Aumentar substancialmente a participação de energias renováveis na matriz energética global. • meta 3: Dobrar a taxa global de melhoria da eficiência energética. Sobre o cumprimento das três metas citadas, foram apresentadas as seguintes afirmações: I. A Tarifa Social de Energia é uma ação do governo brasileiro que colabora com o cumprimento da meta 1. II. A redução de 8,0% para 4,7% da biomassa na matriz elétrica brasileira, de 2015 até 2024, não colabora com a meta 2, mas o aumento de 3,5% para 11,8% da energia eólica, na mesma matriz e no mesmo período, colabora com a mesma meta. III. Um indício de que o Brasil está seguindo um caminho favorável ao cumprimento da meta 3 é a permanência da bandeira tarifária verde por grande parte de 2022, por todo o ano de 2023 e por grande parte de 2024. Está correto o que se afirma em",
    "options": [
      "I e III.",
      "todas.",
      "I e II.",
      "II e III.",
      "nenhuma."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "I: a Tarifa Social barateia a conta de famílias de baixa renda — colabora com o acesso a preço acessível (meta 1).",
      "II: biomassa e eólica são renováveis; a queda da biomassa não ajuda a meta 2, mas o crescimento da eólica de $3{,}5\\%$ para $11{,}8\\%$ ajuda.",
      "III: bandeira verde prolongada indica que o sistema precisou pouco das termelétricas caras, sinal de melhor aproveitamento da energia (meta 3). As três afirmações estão corretas: **alternativa B**"
    ]
  },
  {
    "id": 98030018,
    "code": "ONEE EF · Exames Anteriores · Item 18",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 18,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Termelétricas fósseis × hidrelétricas",
    "text": "No Brasil, as usinas hidrelétricas são responsáveis pela maior fatia de produção de energia elétrica. Apesar de ocupar o segundo lugar, as termelétricas são essenciais para a manutenção do sistema elétrico de nosso país, principalmente aquelas que usam combustíveis fósseis. Elas conseguem suprir as necessidades energéticas quando as hidrelétricas não conseguem manter a produção esperada. É INCORRETO afirmar que, em relação às usinas hidrelétricas, as usinas termelétricas movidas a combustíveis fósseis",
    "options": [
      "poluem mais quando estão em funcionamento.",
      "possuem um custo de implementação menor.",
      "produzem energia elétrica mais cara.",
      "requisitam uma rede de transmissão mais extensa.",
      "são geralmente implementadas em um intervalo de tempo menor."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "A hidrelétrica precisa ficar onde há rio e queda d'água, muitas vezes longe das cidades, exigindo linhas de transmissão longas.",
      "A termelétrica pode ser construída perto dos centros consumidores, pois só depende do combustível — logo, requisita rede de transmissão menor, não maior. Poluir mais, custar menos para implantar, gerar energia mais cara e ficar pronta mais rápido são características verdadeiras dela.",
      "A afirmação incorreta é a da rede mais extensa: **alternativa D**"
    ]
  },
  {
    "id": 98030019,
    "code": "ONEE EF · Exames Anteriores · Item 19",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 19,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Segunda fonte limpa e renovável da matriz elétrica",
    "text": "O modelo de desenvolvimento adotado no século passado teve como característica uma dependência exacerbada com recursos naturais que se esgotarão a médio e longo prazo caso não tomemos outro rumo. Visando garantir a sustentabilidade, em 2015, a ONU orientou seus países membros a aumentar consideravelmente a produção de energia elétrica por fontes renováveis. Entretanto, se, além de renováveis, dermos preferência às fontes limpas, estaremos colaborando com a sustentabilidade de outra forma: favorecendo a saúde ambiental de todo o planeta. O Brasil se destaca nesse quesito, visto que a fonte da maior fatia da energia elétrica produzida, além de ser renovável, é limpa. No ranking brasileiro de fontes de energia limpa e renovável para a produção de energia elétrica, qual ficaria em segundo lugar?",
    "options": [
      "Solar.",
      "Hidráulica.",
      "Eólica.",
      "Maremotriz.",
      "Ondomotriz."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "A maior fatia da eletricidade brasileira vem da fonte hidráulica, renovável e limpa — ela é a primeira do ranking.",
      "Em segundo lugar entre as limpas e renováveis vem a energia eólica, à frente da solar; maremotriz e ondomotriz ainda são insignificantes no Brasil.",
      "Logo, o segundo lugar é da eólica: **alternativa C**"
    ]
  },
  {
    "id": 98030020,
    "code": "ONEE EF · Exames Anteriores · Item 20",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 20,
    "topic": "Energia e sustentabilidade",
    "level": "Médio",
    "title": "Energia nuclear: limpa ou suja?",
    "text": "Sobre a produção de energia elétrica por meio de usinas termonucleares, podemos apresentar as seguintes características: I. Para produzir o combustível nuclear que é usado nos reatores dessas usinas, diversos processos químico-físicos geram produtos tóxicos abundantemente. II. Uma explosão nuclear, além de possuir a capacidade de destruir cidades inteiras, é responsável por um relevante impacto ambiental. III. Graves acidentes em usinas nucleares geram desastres ambientais de grandes proporções. IV. Após ser utilizado nos reatores, o combustível nuclear transforma-se em resíduo de altíssima toxicidade pelo alto nível de radiação emitida por ele. V. Durante o funcionamento de uma usina nuclear, nenhum resíduo tóxico é liberado para o meio ambiente. As agências especializadas em produção de energia elétrica não chegam a um consenso quanto a classificar a energia nuclear como uma fonte de energia limpa ou suja. Das características apresentadas acima, quantas corroboram para classificar a energia nuclear como uma forma de energia suja?",
    "options": [
      "Apenas uma.",
      "Três.",
      "Quatro.",
      "Duas.",
      "Todas."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Nota de curadoria: a contagem segue o critério da justificativa oficial — contam os resíduos tóxicos gerados no ciclo do combustível (I e IV); explosões e acidentes (II e III) são eventos excepcionais, não o funcionamento normal, e V é o argumento de quem defende a nuclear como limpa. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Pelo critério da questão, o que pesa para chamar a fonte de “suja” é gerar resíduo tóxico no seu ciclo normal de produção.",
      "Isso acontece em I (produção do combustível gera produtos tóxicos) e em IV (o combustível usado vira resíduo radioativo de alta toxicidade). Explosão e acidente (II e III) são eventos excepcionais, e V aponta justamente o lado “limpo”: em operação normal, não há emissão para o ambiente.",
      "Logo, duas características corroboram a classificação como suja: **alternativa D**"
    ]
  },
  {
    "id": 98030021,
    "code": "ONEE EF · Exames Anteriores · Item 21",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 21,
    "topic": "Energia e sustentabilidade",
    "level": "Fácil",
    "title": "Falso aspecto negativo das hidrelétricas",
    "text": "O sistema elétrico brasileiro não teria condições de produzir a quantidade de energia elétrica para suprir a demanda do país se não fossem as hidrelétricas. Essas usinas usam a energia hidráulica, uma fonte renovável e limpa. Apesar das hidrelétricas colaborarem muito com o modelo de desenvolvimento sustentável, elas também apresentam aspectos negativos. Uma das alternativas abaixo é um FALSO aspecto negativo das usinas hidrelétricas. Identifique-a.",
    "options": [
      "Deixam de produzir a mesma quantidade de energia se existir escassez de chuvas.",
      "Alteram ou destroem ecossistemas locais quando são implementadas.",
      "Mudam o clima local na medida que aumentam a umidade do ar.",
      "Plantações e centros populacionais são destruídos ao serem implementadas.",
      "Quando estão em funcionamento, reduzem a vazão do rio nas regiões abaixo delas."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Os impactos reais da hidrelétrica estão na implantação (lago que inunda ecossistemas, plantações e povoados e muda o clima local) e na dependência das chuvas para gerar.",
      "Já em funcionamento, a usina não “consome” a água: o que entra no reservatório sai pelas turbinas ou pelo vertedouro, sem reduzir necessariamente a vazão rio abaixo.",
      "O falso aspecto negativo é a redução da vazão: **alternativa E**"
    ]
  },
  {
    "id": 98030023,
    "code": "ONEE EF · Exames Anteriores · Item 23",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 23,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Indicadores FIC, DMIC e DIC violados",
    "text": "O responsável por uma unidade consumidora (UC) assina um contrato de fornecimento de energia elétrica com a distribuidora. Esse contrato obriga à distribuidora a cumprir algumas metas de qualidade baseadas em dois tipos de indicadores: os de tensão e os de continuidade. Os indicadores de continuidade são: • FIC = Frequência de interrupção da UC • DMIC = Duração máxima de interrupção da UC • DIC = Duração de interrupção da UC. Como exemplo, uma unidade consumidora que, no período faturado de uma conta de energia, sofreu três interrupções no fornecimento de energia que duraram 42 minutos, 312 minutos e 1,2 minuto. Na região dessa unidade consumidora, os limites mensais para o FIC, o DMIC e o DIC são 4,93; 5,16 e 9,91, respectivamente. Qual(quais) indicador(es) de continuidade foi(foram) violado(s) no período faturado pela conta de energia de nosso exemplo?",
    "options": [
      "Apenas o FIC.",
      "Apenas o DMIC.",
      "Apenas o DIC.",
      "Nenhum.",
      "Todos."
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Convertendo para horas: $42$ min $= 0{,}7$ h, $312$ min $= 5{,}2$ h e $1{,}2$ min $= 0{,}02$ h. Interrupções de pelo menos $3$ min contam $1$ no FIC; a de $1{,}2$ min conta $1{,}2/3 = 0{,}4$.",
      "FIC $= 1 + 1 + 0{,}4 = 2{,}4 < 4{,}93$ (ok). DIC $= 0{,}7 + 5{,}2 + 0{,}02 = 5{,}92$ h $< 9{,}91$ (ok). DMIC $= 5{,}2$ h $> 5{,}16$ (violado).",
      "Logo, apenas o DMIC foi violado: **alternativa B**"
    ]
  },
  {
    "id": 98030025,
    "code": "ONEE EF · Exames Anteriores · Item 25",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 25,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Circuitos residenciais protegidos (fios e disjuntores)",
    "text": "Em uma casa existem 5 circuitos, cada um conectado a um disjuntor do quadro de energia. As correntes elétricas máximas dos aparelhos, o tipo de fio usado e o tipo de disjuntor para cada circuito estão descritos a seguir. Cozinha: fio de 2,5 mm², disjuntor de 30 A; aparelhos: lâmpada (0,1 A), compressor da geladeira (4,0 A), micro-ondas (16 A) e cafeteira (5,0 A). Sala: fio de 1,5 mm², disjuntor de 15 A; aparelhos: lâmpada (0,1 A), ventilador (1,0 A), carregador de celular (0,5 A) e televisão (1,2 A). Quarto: fio de 1,5 mm², disjuntor de 15 A; aparelhos: lâmpada (0,1 A), condicionador de ar (11,0 A) e fonte do computador (1,0 A). Banheiro: fio de 4,0 mm², disjuntor de 20 A; aparelhos: lâmpada (0,1 A) e secador de cabelo (9,0 A). Chuveiro: fio de 10 mm², disjuntor de 40 A; aparelho: chuveiro (43 A). A tabela a seguir relaciona o tipo de fio à corrente máxima que eles suportam sem sofrer danos: 1,0 mm² — 12 A; 1,5 mm² — 15 A; 2,5 mm² — 21 A; 4,0 mm² — 28 A; 6,0 mm² — 36 A; 10,0 mm² — 50 A. Identifique quantos circuitos desta residência estão protegidos e suprem as necessidades dos seus aparelhos, considerando que todos os aparelhos podem funcionar simultaneamente e nenhum outro será utilizado, além dos listados.",
    "options": [
      "apenas um.",
      "dois.",
      "quatro.",
      "todos.",
      "três."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Some as correntes de cada circuito: cozinha $0{,}1+4{,}0+16+5{,}0 = 25{,}1$ A; sala $2{,}6$ A; quarto $12{,}1$ A; banheiro $9{,}1$ A; chuveiro $43$ A.",
      "Cozinha: o fio de $2{,}5$ mm² suporta $21$ A $< 25{,}1$ A e o disjuntor de $30$ A não desarma antes de o fio sofrer dano — circuito desprotegido. Chuveiro: o fio aguenta ($50$ A), mas o disjuntor de $40$ A desarma com os $43$ A do chuveiro — não supre a necessidade.",
      "Sala, quarto e banheiro têm corrente abaixo do limite do fio e disjuntor compatível: são três circuitos bons: **alternativa E**"
    ]
  },
  {
    "id": 98030028,
    "code": "ONEE EF · Exames Anteriores · Item 28",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 28,
    "topic": "Eletricidade",
    "level": "Fácil",
    "title": "Normas de segurança no uso da eletricidade",
    "text": "Estamos tão acostumados ao uso da eletricidade que é comum esquecermos o quanto ela pode representar um perigo para o corpo humano e para os próprios equipamentos elétricos. Caso as normas de segurança no uso da eletricidade sejam seguidas, esses riscos desaparecem. Sobre as normas de segurança no uso da eletricidade, escolha a alternativa INCORRETA.",
    "options": [
      "Caso existam bebês, deve-se colocar protetor de tomada, não apenas no quarto da criança, mas em toda a casa.",
      "Não deixar fios expostos acessíveis. É preciso protegê-los bem com fita isolante e/ou conectá-los ao que estavam destinados no projeto elétrico da casa.",
      "Trocar lâmpada com o interruptor na posição “ligado” para ela acender quando estiver bem encaixada.",
      "Ao trocar a resistência de um chuveiro, deve-se desligar o disjuntor da rede secundária ao qual o chuveiro está conectado.",
      "Quando for dormir, não deixe o celular carregando na cama. Prefira carregá-lo de dia ou colocá-lo sobre uma superfície não inflamável."
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Protetor de tomada, fios isolados, disjuntor desligado para mexer no chuveiro e celular carregando fora da cama são cuidados corretos de segurança.",
      "Trocar lâmpada com o interruptor ligado expõe os contatos energizados do soquete ao toque: o correto é desligar o interruptor — e, por segurança, o disjuntor do circuito.",
      "A alternativa incorreta é a da troca de lâmpada com interruptor ligado: **alternativa C**"
    ]
  },
  {
    "id": 98030029,
    "code": "ONEE EF · Exames Anteriores · Item 29",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 29,
    "topic": "Eletricidade",
    "level": "Fácil",
    "title": "Fio terra e o pino do meio do plugue",
    "text": "Essa foto foi tirada em uma casa aterrada, ou seja, uma casa que possui o fio terra. A partir de seus conhecimentos sobre o fio terra e os perigos que ele tenta combater, identifique a alternativa INCORRETA.",
    "options": [
      "As tomadas atuais possuem três orifícios: os da extremidade são conectados à rede elétrica e o do meio deve ser conectado ao fio terra.",
      "Quando os fios da casa não estão isolados adequadamente podem se conectar à estrutura da casa e gerar correntes de fuga.",
      "As correntes de fuga podem gerar choques elétricos e danos a equipamentos elétricos caso a residência não seja aterrada.",
      "O fio terra evita que as correntes de fuga passem por pessoas ou aparelhos na medida que faz com que elas passem por ele.",
      "O pino do meio de um plugue com três pinos serve para fixar bem o plugue à tomada, podendo ser retirado sem prejuízo ao aparelho."
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "O pino do meio é o pino de aterramento: ele liga a carcaça do aparelho ao fio terra, oferecendo um caminho de baixa resistência para as correntes de fuga.",
      "É esse caminho que evita que a fuga passe pelo corpo de quem toca o aparelho. Retirar o pino elimina a proteção — não é um simples fixador mecânico.",
      "A alternativa incorreta é a do pino como fixador: **alternativa E**"
    ]
  },
  {
    "id": 98030030,
    "code": "ONEE EF · Exames Anteriores · Item 30",
    "institution": "ONEE",
    "institutionName": "Olimpíada Nacional de Eficiência Energética",
    "edition": "Exames Anteriores (EF)",
    "phase": "Ensino Fundamental · 8º e 9º anos · item comentado",
    "year": 2025,
    "number": 30,
    "topic": "Eletricidade",
    "level": "Difícil",
    "title": "Benjamim: configuração segura nas tomadas T1 e T2",
    "text": "O adaptador benjamim é um dispositivo que conecta mais de um aparelho em uma mesma tomada, o que pode ser perigoso, principalmente se usado de forma inconsciente. Digamos que, em uma cozinha, existem duas tomadas, uma que suporta até 10 A (tomada T1) e outra que suporta até 20 A (tomada T2). A fiação das tomadas e a da lâmpada da cozinha formam um circuito secundário constituído por fios de 2,5 mm², os quais suportam até 21 A. No quadro de energia, esse circuito secundário foi conectado a um disjuntor de 40 A. Os aparelhos dessa cozinha foram listados a seguir juntamente com as correntes elétricas que passam por eles quando estão em funcionamento: micro-ondas (16 A), geladeira (4 A), liquidificador (2 A), espremedor (2 A), forno (9 A) e cafeteira (5 A). Usando adaptadores, tipo benjamim, o morador pensou em colocar todos os aparelhos plugados nas duas tomadas. Com isso em mente, ele imaginou as três configurações abaixo com aparelhos funcionando simultaneamente. Configuração I — na tomada T1: cafeteira, liquidificador e espremedor; na tomada T2: (micro-ondas e geladeira) ou (forno e geladeira). Configuração II — na tomada T1: geladeira; na tomada T2: micro-ondas ou liquidificador ou espremedor ou cafeteira ou forno. Configuração III — na tomada T1: geladeira, liquidificador, espremedor e forno; na tomada T2: micro-ondas e cafeteira. Considerando que a lâmpada está ligada e por ela passa 0,1 A, qual configuração é segura?",
    "options": [
      "Nenhuma.",
      "Todas.",
      "Apenas a I.",
      "Apenas a II.",
      "Apenas a III."
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 0,
    "sourceFile": "2025_IC_ONEE_ExamesAnteriores.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Item da era EF (8º/9º anos) do PDF oficial 'Exames Anteriores' (2025), importado em 17/12/2026 marcado como nível EF separado; ano/edição do item não informados na ficha. A ficha lista gabarito + distratores, sem a ordem original das alternativas: elas foram reordenadas na importação e a letra é da ordem importada. Gabarito oficial conferido resolvendo. Fonte: https://onee.org.br/wp-content/uploads/2025/07/2025_IC_ONEE_ExamesAnteriores.pdf",
    "resolution": [
      "Configuração I: T1 soma $5+2+2 = 9$ A e T2 pode somar $16+4 = 20$ A; com a lâmpada, o fio carrega $9+20+0{,}1 = 29{,}1$ A, acima dos $21$ A que ele suporta — e o disjuntor de $40$ A não protege. Perigosa.",
      "Configuração III: T1 soma $4+2+2+9 = 17$ A (acima dos $10$ A da tomada) e T2 soma $16+5 = 21$ A (acima dos $20$ A) — perigosa.",
      "Configuração II: T1 com $4$ A, T2 com no máximo $16$ A e total de $4+16+0{,}1 = 20{,}1$ A no fio, dentro de todos os limites: apenas a II é segura: **alternativa D**"
    ]
  }
];
