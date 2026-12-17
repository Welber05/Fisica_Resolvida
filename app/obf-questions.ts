import type { Question } from './questions';

// OBF importada em 17/12/2026 a partir dos JSONs estruturados do diretório Canal
// (Fisica_Resolvida_PHP_MySQL_Limpo), recorte íntegro sem figura essencial e com
// gabarito conferido pela derivação da resolução. 346 questões. Não edite manualmente;
// regenere com o importador em workspace/olimpiadas-import-2026-12-17.
export const obfQuestions: Question[] = [
  {
    "id": 96100311,
    "code": "OBF 2010 · 2ª e 3ª séries · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um homem de 55 anos de idade tem um ponto próximo de aproximadamente 1",
    "text": "Um homem de 55 anos de idade tem um ponto próximo de aproximadamente 100 cm. Qual a lente que ele necessita utilizar para que ele consiga enxergar um objeto com nitidez a 25 cm? (determine o foco desta lente)",
    "options": [
      "+20 cm",
      "-33,3 cm",
      "+33,3 cm",
      "-25 cm",
      "+100 cm"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ele quer ver a $25$ cm um objeto cuja imagem virtual deve se formar no ponto próximo, a $100$ cm.",
      "Pela equação da lente, $1/f=1/25-1/100=3/100$, logo $f\\approx33{,}3$ cm, lente convergente.",
      "Logo, o foco é +33,3 cm: **alternativa C**"
    ]
  },
  {
    "id": 96100316,
    "code": "OBF 2010 · 2ª e 3ª séries · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 16,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "No laboratório, duas quantidades do mesmo líquido são misturadas",
    "text": "No laboratório, duas quantidades do mesmo líquido são misturadas. A massa do líquido mais quente m é o dobro da massa do líquido mais frio m . Da mesma forma, a temperatura do líquido mais quente T 1 2 1 e o dobro da temperatura do líquido mais frio T =30º C. Determine a temperatura de equilíbrio da mistura",
    "options": [
      "40º C",
      "45º C",
      "50º C",
      "55º C",
      "35º C"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O líquido quente tem o dobro da massa e temperatura $60^{\\circ}$C, o dobro de $30^{\\circ}$C.",
      "A média ponderada pelas massas é $(2m\\cdot60+m\\cdot30)/(3m)=50^{\\circ}$C.",
      "Logo, a temperatura de equilíbrio é 50 °C: **alternativa C**"
    ]
  },
  {
    "id": 96100318,
    "code": "OBF 2010 · 2ª e 3ª séries · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 18,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Um termômetro com escala linear, porém arbitrária (indicada como X), m",
    "text": "Um termômetro com escala linear, porém arbitrária (indicada como X), marca 10º X no ponto de fusão do gelo e 200º X no ponto de ebulição da água.Qual é a leitura deste termômetro no ponto de ebulição do álcool etílico T =78º C. e",
    "options": [
      "100º X",
      "158º X",
      "165º X",
      "175º X",
      "190º X"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A escala X vai de $10$ a $200$ entre $0^{\\circ}$C e $100^{\\circ}$C: são $190$ graus X para $100$ graus Celsius.",
      "Para $78^{\\circ}$C: $10+190\\cdot78/100\\approx158^{\\circ}$X.",
      "Logo, a leitura é 158 °X: **alternativa B**"
    ]
  },
  {
    "id": 96100302,
    "code": "OBF 2010 · 2ª e 3ª séries · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 2,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Porque uma bola futebol pode alcançar uma velocidade maior num estádio",
    "text": "Porque uma bola futebol pode alcançar uma velocidade maior num estádio de futebol a 3.000 metros de altitude em comparação com um estádio situado ao nível do mar, considerando como parâmetro o chute do mesmo jogador",
    "options": [
      "A massa da bola é menor",
      "O peso da bola varia",
      "A pressão interna da bola é menor",
      "A pressão interna da bola é maior",
      "O ar é mais rarefeito"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A 3.000 m de altitude o ar é mais rarefeito, com menos moléculas por volume.",
      "Com menos ar para frear, a bola perde menos velocidade por resistência do ar.",
      "Logo, o motivo é o ar mais rarefeito: **alternativa E**"
    ]
  },
  {
    "id": 96100320,
    "code": "OBF 2010 · 2ª e 3ª séries · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 20,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Uma esfera condutora oca esta dentro de uma região de campo elétrico u",
    "text": "Uma esfera condutora oca esta dentro de uma região de campo elétrico uniforme de módulo 100 V/m. Determine o valor do campo elétrico na superfície da esfera e no seu interior (respectivamente em V/m)",
    "options": [
      "100 e 0",
      "100 e 100",
      "0 e 100",
      "100 e 50",
      "50 e 50"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Dentro de um condutor em equilíbrio eletrostático, o campo elétrico é nulo: é a blindagem eletrostática.",
      "Na superfície, o campo externo de $100$ V/m se mantém na ordem de grandeza do campo aplicado.",
      "Logo, os valores são 100 e 0 V/m: **alternativa A**"
    ]
  },
  {
    "id": 96100322,
    "code": "OBF 2010 · 2ª e 3ª séries · Q22",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 22,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Imagine que você consiga carregar um bastão, muito longo (comprimento",
    "text": "Imagine que você consiga carregar um bastão, muito longo (comprimento L), de material não condutor com uma certa quantidade de carga elétrica Q. Vamos representar r a distância radial entre o bastão e um ponto qualquer do espaço ao seu redor. Considere a seguintes afirmações sobre o campo gerado pelo bastão carregado e indique qual a incorreta",
    "options": [
      "A intensidade do campo diminui com 1/r nas proximidades do bastão",
      "A intensidade do campo depende da quantidade de carga",
      "O campo elétrico tem simetria radial",
      "Na condição em que r >> L, a intensidade do campo diminui com 1/r2",
      "O campo é nulo em todo espaço para esta particular distribuição de cargas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Perto do bastão, o campo cai com $1/r$ e tem simetria radial; longe, $r\\gg L$, ele se comporta como carga pontual e cai com $1/r^{2}$.",
      "O campo não é nulo: há carga $Q$ no bastão gerando campo ao redor.",
      "Logo, a afirmação incorreta é a do campo nulo: **alternativa E**"
    ]
  },
  {
    "id": 96100329,
    "code": "OBF 2010 · 2ª e 3ª séries · Q29",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 29,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Qual a potência elétrica necessária para iluminar as ruas de uma cidad",
    "text": "Qual a potência elétrica necessária para iluminar as ruas de uma cidade de 100.000 habitantes?",
    "options": [
      "1 W",
      "10 W",
      "1 kW",
      "10 kW",
      "1.000 kW"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Estime cerca de $10$ W de iluminação pública por habitante, somando ruas e praças.",
      "Para $100.000$ habitantes: $100.000\\times10$ W $=1.000.000$ W $=1.000$ kW.",
      "Logo, a potência necessária é da ordem de 1.000 kW: **alternativa E**"
    ]
  },
  {
    "id": 96100303,
    "code": "OBF 2010 · 2ª e 3ª séries · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Você gostaria de medir a profundidade h de um poço deixando cair uma m",
    "text": "Você gostaria de medir a profundidade h de um poço deixando cair uma moeda e medindo o tempo entre o inicio da queda e o retorno do som devido a colisão com o fundo. Para um tempo medido de 2 s qual a profundidade h? (desconsidere o efeito da velocidade finita do som)",
    "options": [
      "10 m",
      "20 m",
      "30 m",
      "40 m",
      "50 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Desprezando o tempo do som, a moeda cai por $2$ s em queda livre.",
      "A profundidade é $h=\\frac{1}{2}gt^{2}=\\frac{1}{2}\\cdot10\\cdot2^{2}=20$ m.",
      "Logo, a profundidade é 20 m: **alternativa B**"
    ]
  },
  {
    "id": 96100330,
    "code": "OBF 2010 · 2ª e 3ª séries · Q30",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 30,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "O planeta tem hoje aproximadamente 6 bilhões de habitantes",
    "text": "O planeta tem hoje aproximadamente 6 bilhões de habitantes. Qual o total de litros de água armazenados nos corpos da população humana?",
    "options": [
      "6 x 109",
      "6 x 108",
      "2,5 x 1011",
      "2,5 x 109",
      "5 x 109 FOLHA DE RESPOSTAS DOS 2º e 3º ANOS"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Uma pessoa tem cerca de $42$ litros de água no corpo, uns $60\\%$ de $70$ kg.",
      "Para $6$ bilhões de pessoas: $6\\times10^{9}\\times42\\approx2{,}5\\times10^{11}$ litros.",
      "Logo, são cerca de $2{,}5\\times10^{11}$ litros: **alternativa C**"
    ]
  },
  {
    "id": 96100304,
    "code": "OBF 2010 · 2ª e 3ª séries · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Considere novamente o problema 2) só que neste caso leve em consideraç",
    "text": "Considere novamente o problema 2) só que neste caso leve em consideração a velocidade do som e adote-a como sendo 300 m/s. Calcule novamente a altura corrigida do poço",
    "options": [
      "16 m",
      "25 m",
      "19 m",
      "29 m",
      "39 m"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Agora os $2$ s incluem a queda da moeda e a subida do som a $300$ m/s.",
      "Tentando $h=19$ m: queda $\\sqrt{2h/g}\\approx1{,}95$ s mais som $19/300\\approx0{,}06$ s, total cerca de $2{,}0$ s.",
      "Logo, a altura corrigida é aproximadamente 19 m: **alternativa C**"
    ]
  },
  {
    "id": 96100307,
    "code": "OBF 2010 · 2ª e 3ª séries · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 7,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Qual a velocidade orbital da Terra considerando que seu raio médio é d",
    "text": "Qual a velocidade orbital da Terra considerando que seu raio médio é de 150.000.000 km",
    "options": [
      "10 km/s",
      "10 km/h",
      "30 km/s",
      "30 km/h",
      "50 m/s"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A Terra percorre uma circunferência de $2\\pi\\cdot150$ milhões de km em um ano.",
      "A velocidade é $2\\pi\\cdot1{,}5\\times10^{8}/(365\\cdot24\\cdot3600)\\approx30$ km/s.",
      "Logo, a velocidade orbital é cerca de 30 km/s: **alternativa C**"
    ]
  },
  {
    "id": 96100308,
    "code": "OBF 2010 · 2ª e 3ª séries · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 2ª e 3ª séries",
    "year": 2010,
    "number": 8,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Retome o problema 7)",
    "text": "Retome o problema 7). Fazendo uma composição da velocidade orbital com a velocidade devido a rotação da Terra, na sua superfície, faça uma estimativa da máxima velocidade que um observador posicionado no referencial do Sol observaria de um objeto na superfície da Terra. (adote como diâmetro médio da Terra 12.000 km)",
    "options": [
      "9,6 km/s",
      "10 km/s",
      "1000 m/s",
      "30,4 km/s",
      "410 m/s"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF-2010-F1-2e3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A rotação no equador dá $2\\pi\\cdot6.000$ km em $24$ h, cerca de $0{,}44$ km/s.",
      "Somando com os $30$ km/s da órbita, no mesmo sentido, chega-se a cerca de $30{,}4$ km/s.",
      "Logo, a máxima velocidade estimada é 30,4 km/s: **alternativa D**"
    ]
  },
  {
    "id": 96100120,
    "code": "OBF 2010 · 9º ano e 1ª série · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 20,
    "topic": "Termologia",
    "level": "Médio",
    "title": "No laboratório, duas quantidades do mesmo líquido são misturadas",
    "text": "No laboratório, duas quantidades do mesmo líquido são misturadas. A massa do líquido mais quente m é o dobro da massa do líquido mais frio m . Da mesma forma, a temperatura do líquido mais quente T 1 2 1 e o dobro da temperatura do líquido mais frio T =30º C. Determine a temperatura de equilíbrio da mistura",
    "options": [
      "40º C",
      "45º C",
      "50º C",
      "55º C",
      "35º C"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O líquido quente tem o dobro da massa e temperatura $60^{\\circ}$C, o dobro de $30^{\\circ}$C.",
      "A média ponderada pelas massas é $(2m\\cdot60+m\\cdot30)/(3m)=50^{\\circ}$C.",
      "Logo, a temperatura de equilíbrio é 50 °C: **alternativa C**"
    ]
  },
  {
    "id": 96100122,
    "code": "OBF 2010 · 9º ano e 1ª série · Q22",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 22,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um termômetro com escala linear, porém arbitrária (indicada como X), m",
    "text": "Um termômetro com escala linear, porém arbitrária (indicada como X), marca 10º X no ponto de fusão do gelo e 200º X no ponto de ebulição da água.Qual é a leitura deste termômetro no ponto de ebulição do álcool etílico T =78º C. e",
    "options": [
      "100º X",
      "158º X",
      "165º X",
      "175º X",
      "190º X"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A escala X vai de $10$ a $200$ entre $0^{\\circ}$C e $100^{\\circ}$C: são $190$ graus X para $100$ graus Celsius.",
      "Para $78^{\\circ}$C: $10+190\\cdot78/100\\approx158^{\\circ}$X.",
      "Logo, a leitura é 158 °X: **alternativa B**"
    ]
  },
  {
    "id": 96100125,
    "code": "OBF 2010 · 9º ano e 1ª série · Q25",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 25,
    "topic": "Termologia",
    "level": "Médio",
    "title": "As linhas de transmissão de eletricidade utilizam fios de material con",
    "text": "As linhas de transmissão de eletricidade utilizam fios de material condutor (metais como cobre e alumínio). O que acontece no verão quando temperatura média aumenta?",
    "options": [
      "O comprimento efetivo entre duas torres (ou postes) diminui",
      "O comprimento efetivo entre duas torres (ou postes) aumenta",
      "O peso do material entre duas torres (ou postes) aumenta",
      "O peso do material entre duas torres (ou postes) diminui",
      "Nada acontece. Enrico Fermi (1901 – 1954) Destacou-se pelo seu trabalho sobre o desenvolvimento do primeiro reator nuclear, e por sua contribuição ao desenvolvimento da teoria quântica, física nuclear e de partículas, e mecânica estatística. Doutorou-se na Universidade de Pisa e recebeu o Prêmio Nobel de Física em 1938. Foi um dos poucos físicos da era moderna a combinar a teoria com a experiência. Foi um dos idealizadores do projeto Manhattan que resultou no desenvolvimento dos dois artefatos nucleares lançados no Japão durante a II guerra mundial. As chamadas de “questões de Fermi”, do inglês “Fermi questions”, são questões de rápida resolução e que têm como objetivo estimar ordem de grandezas de quantidades que geralmente são difíceis de serem qualificadas experimentalmente. (adaptado de http://pt.wikipedia.org/wiki/Enrico_Fermi) As cinco questões que seguem pedem para que você faça estimativas condizentes com a realidade"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No verão, o metal dos fios se dilata com o aumento da temperatura.",
      "Com o fio mais longo entre as torres, ele fica mais frouxo, aumentando o comprimento efetivo.",
      "Logo, o comprimento efetivo aumenta: **alternativa B**"
    ]
  },
  {
    "id": 96100130,
    "code": "OBF 2010 · 9º ano e 1ª série · Q30",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 30,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "O mundo tem hoje aproximadamente 6 bilhões de habitantes",
    "text": "O mundo tem hoje aproximadamente 6 bilhões de habitantes. Quantos litros de água estão armazenados na população humana?",
    "options": [
      "6 x 109",
      "6 x 108",
      "2,5 x 1011",
      "2,5 x 109",
      "5 x 109 FOLHA DE RESPOSTAS DOS 9º e 1º ANOS"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Uma pessoa tem cerca de $42$ litros de água no corpo, uns $60\\%$ de $70$ kg.",
      "Para $6$ bilhões de pessoas: $6\\times10^{9}\\times42\\approx2{,}5\\times10^{11}$ litros.",
      "Logo, são cerca de $2{,}5\\times10^{11}$ litros: **alternativa C**"
    ]
  },
  {
    "id": 96100107,
    "code": "OBF 2010 · 9º ano e 1ª série · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 7,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Porque uma bola futebol pode alcançar uma velocidade maior num estádio",
    "text": "Porque uma bola futebol pode alcançar uma velocidade maior num estádio de futebol a 3.000 metros de altitude em comparação com um estádio situado ao nível do mar, considerando como parâmetro o chute do mesmo jogador",
    "options": [
      "A massa da bola é menor",
      "O peso da bola varia",
      "A pressão interna da bola é menor",
      "A pressão interna da bola é maior",
      "O ar é mais rarefeito"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A 3.000 m de altitude o ar é mais rarefeito, com menos moléculas por volume.",
      "Com menos ar para frear, a bola perde menos velocidade por resistência do ar.",
      "Logo, o motivo é o ar mais rarefeito: **alternativa E**"
    ]
  },
  {
    "id": 96100108,
    "code": "OBF 2010 · 9º ano e 1ª série · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Você gostaria de medir a profundidade h de um poço deixando cair uma m",
    "text": "Você gostaria de medir a profundidade h de um poço deixando cair uma moeda e medindo o tempo entre o inicio da queda e o retorno do som devido a colisão com o fundo. Para um tempo medido de 2 s qual a profundidade h? (desconsidere o efeito da velocidade finita do som)",
    "options": [
      "10 m",
      "20 m",
      "30 m",
      "40 m",
      "50 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Desprezando o tempo do som, a moeda cai por $2$ s em queda livre.",
      "A profundidade é $h=\\frac{1}{2}gt^{2}=\\frac{1}{2}\\cdot10\\cdot2^{2}=20$ m.",
      "Logo, a profundidade é 20 m: **alternativa B**"
    ]
  },
  {
    "id": 96100109,
    "code": "OBF 2010 · 9º ano e 1ª série · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2010",
    "phase": "1ª fase · 9º ano e 1ª série",
    "year": 2010,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere novamente o problema 2) só que neste caso leve em consideraç",
    "text": "Considere novamente o problema 2) só que neste caso leve em consideração a velocidade do som e adote-a como sendo 300 m/s. Calcule novamente a altura corrigida do poço",
    "options": [
      "16 m",
      "25 m",
      "19 m",
      "29 m",
      "39 m"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2010-F1-9e1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Agora os $2$ s incluem a queda da moeda e a subida do som a $300$ m/s.",
      "Tentando $h=19$ m: queda $\\sqrt{2h/g}\\approx1{,}95$ s mais som $19/300\\approx0{,}06$ s, total cerca de $2{,}0$ s.",
      "Logo, a altura corrigida é aproximadamente 19 m: **alternativa C**"
    ]
  },
  {
    "id": 96140116,
    "code": "OBF 2014 · I · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · I",
    "year": 2014,
    "number": 16,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Como é conhecido o efeito que converte energia solar em energia elétri",
    "text": "Como é conhecido o efeito que converte energia solar em energia elétrica em materiais semicondutores?",
    "options": [
      "joule",
      "térmico",
      "fotossíntese",
      "fotovoltaico",
      "acústico Reservatório térmico Reservatório de água A B C D"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NI_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em materiais semicondutores, a luz solar gera corrente elétrica pelo efeito fotovoltaico.",
      "É o princípio dos painéis solares fotovoltaicos.",
      "Logo, o efeito é o fotovoltaico: **alternativa D**"
    ]
  },
  {
    "id": 96140118,
    "code": "OBF 2014 · I · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · I",
    "year": 2014,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Que potência média é requerida para acelerar um carro de 1800 kg do re",
    "text": "Que potência média é requerida para acelerar um carro de 1800 kg do repouso até 36 km/h em 10 s?",
    "options": [
      "100 kW",
      "900 kW",
      "18 kW",
      "90 kW",
      "9 kW O texto a seguir se refere às questões 19 e 20. Em um processo de conversão de energia, o diagrama de Sankey mostra de maneira clara a quantidade total de energia inicial comparada com perdas e produção final de energia útil. A largura de cada seta mostrada no diagrama é proporcional à quantidade de energia na etapa correspondente do processo. A figura ao lado mostra o diagrama de Sankey para um aerogerador, onde u representa unidades de energia"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF2014_F1_NI_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$36$ km/h são $10$ m/s. A energia cinética final é $\\frac{1}{2}\\cdot1800\\cdot10^{2}=90.000$ J.",
      "Essa energia é fornecida em $10$ s: potência média $90.000/10=9.000$ W $=9$ kW.",
      "Logo, a potência média requerida é 9 kW: **alternativa E**"
    ]
  },
  {
    "id": 96140102,
    "code": "OBF 2014 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · I",
    "year": 2014,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Qual das alternativas apresenta apenas fontes de energias consideradas",
    "text": "Qual das alternativas apresenta apenas fontes de energias consideradas renováveis?",
    "options": [
      "sol, gás natural, biomassa",
      "ondas do mar, carvão mineral, vento",
      "sol, urânio, rios e lagos",
      "marés, biocombustíveis, calor da Terra",
      "biomassa, maré, urânio"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NI_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Fontes renováveis se repõem naturalmente: marés, biocombustíveis e calor da Terra (geotérmica).",
      "Gás natural, carvão mineral e urânio são fontes não renováveis e contaminam as outras alternativas.",
      "Logo, só renováveis: **alternativa D**"
    ]
  },
  {
    "id": 96140107,
    "code": "OBF 2014 · I · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · I",
    "year": 2014,
    "number": 7,
    "topic": "Eletricidade e Magnetismo",
    "level": "Médio",
    "title": "Pilhas ou baterias que compramos no supermercado convertem energia ___",
    "text": "Pilhas ou baterias que compramos no supermercado convertem energia ____________em eletricidade",
    "options": [
      "eólica",
      "térmica",
      "química",
      "magnética",
      "hidráulica"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NI_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Dentro da pilha, reações químicas entre seus materiais liberam energia.",
      "Essa energia química é convertida em energia elétrica para o circuito.",
      "Logo, pilhas convertem energia química em eletricidade: **alternativa C**"
    ]
  },
  {
    "id": 96140108,
    "code": "OBF 2014 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · I",
    "year": 2014,
    "number": 8,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "_____________ é combustível alternativo e renovável produzido a partir",
    "text": "_____________ é combustível alternativo e renovável produzido a partir de gordura animal ou vegetal",
    "options": [
      "Etanol",
      "GNV",
      "Gasolina",
      "Hidrogênio",
      "Biodiesel"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NI_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Combustível renovável feito de gordura animal ou óleo vegetal é o biodiesel.",
      "Etanol vem da fermentação de açúcares, e GNV e gasolina são fósseis.",
      "Logo, é o biodiesel: **alternativa E**"
    ]
  },
  {
    "id": 96140210,
    "code": "OBF 2014 · II · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 10,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Coletores solares residenciais elevam a temperatura da água até 80°C",
    "text": "Coletores solares residenciais elevam a temperatura da água até 80°C. Se desejarmos que a água para um banho tenha a temperatura de 30°C devemos misturar água à temperatura ambiente, a qual provém do reservatório frio. Se a temperatura do reservatório frio está a 25°C, qual é a razão entre água quente e água fria na mistura?",
    "options": [
      "0,1",
      "0,2",
      "0,5",
      "0,6",
      "0,7"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Misturando água quente a $80^{\\circ}$C com fria a $25^{\\circ}$C para obter $30^{\\circ}$C, o balanço é $m_q(80-30)=m_f(30-25)$.",
      "Logo $m_q/m_f=5/50=0{,}1$: precisa de bem pouca água quente.",
      "Portanto, a razão entre água quente e fria é 0,1: **alternativa A**"
    ]
  },
  {
    "id": 96140211,
    "code": "OBF 2014 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Para aquecer 500 ml de água a 25ºC, um estudante construiu um forno so",
    "text": "Para aquecer 500 ml de água a 25ºC, um estudante construiu um forno solar simples utilizando uma caixa de isopor de 30 cm x 40 cm fechada com uma tampa de vidro e forrada internamente com papel alumínio. Supondo que os raios solares incidam perpendicularmente à tampa de vidro e que toda a energia incidente na tampa do forno a atravesse e seja absorvida pela água, quanto tempo aproximadamente será necessário para aquecer a água até 100ºC? Use a potência solar incidente na superfície da Terra: 1 kW/m2",
    "options": [
      "5 min",
      "10 min",
      "18 min",
      "22 min",
      "40 min"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Aquecer $0{,}5$ kg de água de $25$ a $100^{\\circ}$C pede $Q=0{,}5\\cdot4200\\cdot75\\approx157.500$ J.",
      "A tampa tem $0{,}30\\cdot0{,}40=0{,}12$ m² e recebe $1.000\\cdot0{,}12=120$ W. O tempo é $157.500/120\\approx1.312$ s, cerca de $22$ min.",
      "Logo, o tempo aproximado é 22 min: **alternativa D**"
    ]
  },
  {
    "id": 96140214,
    "code": "OBF 2014 · II · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 14,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Qual é, aproximadamente, a eficiência máxima que pode ser alcançada qu",
    "text": "Qual é, aproximadamente, a eficiência máxima que pode ser alcançada quando a fonte fria está a 27°C e o reservatório quente está a 327°C?",
    "options": [
      "5%",
      "30%",
      "40%",
      "50%",
      "90%"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A eficiência máxima é a de Carnot, com temperaturas em kelvin: quente $600$ K e fria $300$ K.",
      "$\\eta=1-T_f/T_q=1-300/600=0{,}50$, ou seja, $50\\%$.",
      "Logo, a eficiência máxima é 50%: **alternativa D**"
    ]
  },
  {
    "id": 96140215,
    "code": "OBF 2014 · II · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A calha parabólica é um sistema eficiente de concentração da luz solar",
    "text": "A calha parabólica é um sistema eficiente de concentração da luz solar dotado de um refletor parabólico que concentra a radiação solar em um coletor localizado no________ da parábola. Ela se move de modo que os raios solares incidam, aproximadamente, sempre na direção do seu eixo de simetria e seu princípio de funcionamento nos remete ao espelho ________. Assinale a alternativa que completa as lacunas no texto",
    "options": [
      "centro de curvatura; plano",
      "centro de curvatura; esférico convexo",
      "centro de Curvatura; esférico côncavo",
      "foco; espelho convexo",
      "foco; espelho côncavo T V V1 V2 T1 T2 P V V1 V2 P1 P2 T"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A calha parabólica concentra os raios solares no foco da parábola.",
      "Isso é o mesmo princípio do espelho côncavo, que concentra raios paralelos no foco.",
      "Logo, as lacunas são foco e espelho côncavo: **alternativa E**"
    ]
  },
  {
    "id": 96140218,
    "code": "OBF 2014 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 18,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Suponha que a engrenagem A tem uma aceleração angular constante de 4 r",
    "text": "Suponha que a engrenagem A tem uma aceleração angular constante de 4 rad/s2 e o triplo do raio da engrenagem B. Se a engrenagem B está inicialmente girando a 20 rad/s, determine a velocidade angular da engrenagem B após 2 s",
    "options": [
      "44,0 rad/s",
      "48,3 rad/s",
      "32,0 rad/s",
      "24,0 rad/s",
      "5,7 rad/s"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As engrenagens têm a mesma velocidade tangencial no contato: como A tem o triplo do raio, B gira com o triplo da aceleração angular, $12$ rad/s².",
      "Em $2$ s, B ganha $12\\cdot2=24$ rad/s sobre os $20$ rad/s iniciais: $44$ rad/s.",
      "Logo, a velocidade angular de B será 44,0 rad/s: **alternativa A**"
    ]
  },
  {
    "id": 96140202,
    "code": "OBF 2014 · II · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) Qual das alternativas apresenta apenas fontes",
    "text": "(exclusiva da 1ª série) Qual das alternativas apresenta apenas fontes de energias consideradas renováveis?",
    "options": [
      "sol, gás natural, biomassa",
      "ondas do mar, carvão mineral, vento",
      "sol, urânio, rios e lagos",
      "marés, biocombustíveis, calor da Terra",
      "biomassa, maré, urânio"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Fontes renováveis se repõem naturalmente: marés, biocombustíveis e calor da Terra (geotérmica).",
      "Gás natural, carvão mineral e urânio são fontes não renováveis e contaminam as outras alternativas.",
      "Logo, só renováveis: **alternativa D**"
    ]
  },
  {
    "id": 96140221,
    "code": "OBF 2014 · II · Q21",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 21,
    "topic": "Eletricidade e Magnetismo",
    "level": "Médio",
    "title": "Uma reclamação constante de moradores próximos a usinas eólicas tem si",
    "text": "Uma reclamação constante de moradores próximos a usinas eólicas tem sido o nível de ruídos de baixa frequência causados pelas turbinas principalmente em áreas onde outros tipos de ruídos estão ausentes. Um fabricante de turbinas eólicas garante que a uma distância de 300 m uma de suas grandes turbinas gera menos de 50 dB, comparando esse nível de ruído com o ruído produzido por um ar condicionado ou por um refrigerador. Qual é o nível de ruído quando uma segunda turbina dessas for instalada? Suponha que as residências estejam aproximadamente equidistantes às duas turbinas",
    "options": [
      "100 dB",
      "87 dB",
      "65 dB",
      "56 dB",
      "53 dB O texto a seguir se refere às questões 22 e 23. Algumas fontes de energia renováveis como o vento e o sol possuem um potencial energético muito grande, mas pelo fato de estarem sujeitas a fatores não controláveis o fornecimento de energia pode não ser estável estando sujeito a variabilidade. Tão importante quanto o aumento da eficiência de máquinas conversoras de energia são os sistemas de armazenamento dessas energias. Como o vento não sopra continuamente e o sol não brilha todos os dias da mesma maneira, alguns mecanismos devem ser desenvolvidos para armazenar energia e suprir essa variabilidade. Uma forma de armazenar energia mecânica, a qual pode ser convertida em energia elétrica, é através das flywheels. Basicamente uma flywheel consiste de um rotor que gira a uma velocidade alta. Uma flywheel moderna utiliza matérias de fibra de carbono e os rotores giram no vácuo em torno de um eixo que é suportado através de levitação magnética para evitar perdas através do atrito. Se a geração de energia for elevada, pode-se usar parte dessa energia para fazer o rotor girar. À medida que se necessite de energia para suprir certas variações na geração pode-se converter a energia cinética de rotação do rotor em energia elétrica"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Duas turbinas iguais dobram a intensidade sonora no mesmo ponto.",
      "Dobrar a intensidade soma $10\\log_{10}2\\approx3$ dB aos $50$ dB: cerca de $53$ dB.",
      "Logo, o nível de ruído será de aproximadamente 53 dB: **alternativa E**"
    ]
  },
  {
    "id": 96140204,
    "code": "OBF 2014 · II · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 4,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) A usina de Itaipu é atualmente a segunda maior",
    "text": "(exclusiva da 1ª série) A usina de Itaipu é atualmente a segunda maior usina hidrelétrica do mundo em geração de energia elétrica. Com 20 unidades geradoras ela fornece cerca de 17,3% da energia consumida no Brasil e 72,5% do consumo paraguaio. Cada unidade tem uma vazão de aproximadamente 600 m³/s e altura 120 m. Com base nessas informações, qual seria a potência total da usina de Itaipu se a eficiência no processo fosse 100%?",
    "options": [
      "700 MW",
      "1000 MW",
      "14400 MW",
      "18500 MW",
      "20000 MW"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada unidade: vazão $600$ m³/s é $600.000$ kg/s caindo $120$ m, potência $mgh$ por segundo $=600.000\\cdot10\\cdot120=720$ MW.",
      "Com $20$ unidades: $20\\cdot720=14.400$ MW.",
      "Logo, a potência total a 100% seria 14.400 MW: **alternativa C**"
    ]
  },
  {
    "id": 96140205,
    "code": "OBF 2014 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · II",
    "year": 2014,
    "number": 5,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) Num processo de conversão de energia a eficiên",
    "text": "(exclusiva da 1ª série) Num processo de conversão de energia a eficiência nunca é 100%. Em 2012 a Central Hidroelétrica de Itaipu gerou 100000 GWh de energia elétrica. Qual é a eficiência da usina de Itaipu supondo que durante o ano todas as 20 turbinas funcionaram ininterruptamente?",
    "options": [
      "98%",
      "80%",
      "67%",
      "50%",
      "30% O texto a seguir se refere às questões de 6 a 10. A energia solar média por unidade de tempo por unidade de área que atinge a superfície atmosférica da Terra é aproximadamente 1367 J/sm2. Parte dessa energia é refletida na atmosfera e parte é absorvida. Em média apenas 40% dessa energia de fato atinge a superfície da Terra. A figura mostra um coletor residencial usado para aquecer água. A energia solar é coletada por placas pintadas de preto. Embaixo das placas é instalada uma serpentina de tubos de cobre onde circula água. A água aquecida na serpentina tem densidade menor que a água fria e, portanto, Reservatório térmico Reservatório de água fria A B C D represa turbina duto H barragem Reservatório de água A B"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A potência máxima teórica é $14.400$ MW; em um ano ($8.760$ h) isso daria cerca de $126.000$ GWh.",
      "A geração real foi $100.000$ GWh: eficiência $100.000/126.000\\approx80\\%$.",
      "Logo, a eficiência é de aproximadamente 80%: **alternativa B**"
    ]
  },
  {
    "id": 96140310,
    "code": "OBF 2014 · III · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 10,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "O rotor do aerogerador gira a engrenagem A com uma aceleração angular",
    "text": "O rotor do aerogerador gira a engrenagem A com uma aceleração angular constante de 4 rad/s2. O raio da engrenagem A é o triplo do raio da engrenagem B. Se a engrenagem B está inicialmente girando a 20 rad/s, determine a velocidade angular da engrenagem B após 2 s",
    "options": [
      "44,0 rad/s",
      "48,3 rad/s",
      "32,0 rad/s",
      "24,0 rad/s",
      "5,7 rad/s"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As engrenagens têm a mesma velocidade tangencial no contato: como A tem o triplo do raio, B gira com o triplo da aceleração angular, $12$ rad/s².",
      "Em $2$ s, B ganha $12\\cdot2=24$ rad/s sobre os $20$ rad/s iniciais: $44$ rad/s.",
      "Logo, a velocidade angular de B será 44,0 rad/s: **alternativa A**"
    ]
  },
  {
    "id": 96140312,
    "code": "OBF 2014 · III · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Uma reclamação constante de moradores próximos a usinas eólicas tem si",
    "text": "Uma reclamação constante de moradores próximos a usinas eólicas tem sido o nível de ruídos de baixa frequência causados pelas turbinas principalmente em áreas onde outros tipos de ruídos estão ausentes. Um fabricante de turbinas eólicas garante que a uma distância de 300 m uma de suas grandes turbinas gera menos de 50 dB, comparando esse nível de ruído com o ruído produzido por um ar condicionado ou por um refrigerador. Qual é o nível de ruído quando uma segunda turbina dessas for instalada? Suponha que as residências estejam aproximadamente equidistantes às duas turbinas",
    "options": [
      "100 dB",
      "87 dB",
      "65 dB",
      "56 dB",
      "53 dB"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Duas turbinas iguais dobram a intensidade sonora no mesmo ponto.",
      "Dobrar a intensidade soma $10\\log_{10}2\\approx3$ dB aos $50$ dB: cerca de $53$ dB.",
      "Logo, o nível de ruído será de aproximadamente 53 dB: **alternativa E**"
    ]
  },
  {
    "id": 96140313,
    "code": "OBF 2014 · III · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 13,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "A maior parte da energia produzida pelo sol é devido a",
    "text": "A maior parte da energia produzida pelo sol é devido a:",
    "options": [
      "fissão nuclear",
      "fusão nuclear",
      "reação química",
      "atração gravitacional",
      "força eletromotriz associada à variação do fluxo do campo magnético A B R"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No núcleo do Sol, núcleos de hidrogênio se fundem formando hélio e liberando energia.",
      "É a fusão nuclear, não a fissão usada em usinas.",
      "Logo, a energia do Sol vem da fusão nuclear: **alternativa B**"
    ]
  },
  {
    "id": 96140316,
    "code": "OBF 2014 · III · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 16,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Como é conhecida a lei física que garante que a condição necessária e",
    "text": "Como é conhecida a lei física que garante que a condição necessária e suficiente para que uma força eletromotriz seja induzida num circuito é a existência de fluxo magnético variável no tempo?",
    "options": [
      "Lei de Ampère",
      "Lei de Faraday",
      "Lei de Maxwell",
      "Lei de Fourier",
      "Lei de Biot-Savart"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Força eletromotriz induzida por fluxo magnético variável no tempo é a lei de Faraday.",
      "Ampère, Fourier e Biot-Savart tratam de outros fenômenos.",
      "Logo, é a Lei de Faraday: **alternativa B**"
    ]
  },
  {
    "id": 96140305,
    "code": "OBF 2014 · III · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Coletores solares residenciais elevam a temperatura da água até 80°C",
    "text": "Coletores solares residenciais elevam a temperatura da água até 80°C. Se desejarmos que a água para um banho tenha a temperatura de 30°C devemos misturar água à temperatura ambiente, a qual provém do reservatório frio. Se a temperatura do reservatório frio está a 25°C, qual é a razão entre água quente e água fria na mistura?",
    "options": [
      "0,1",
      "0,2",
      "0,5",
      "0,6",
      "0,7 O texto a seguir se refere às questões de 6 a 8. Uma utilização dos coletores solares é a produção de eletricidade. De acordo com a segunda lei da termodinâmica, a eficiência de conversão de calor em trabalho está limitada pelas temperaturas do reservatório quente e da fonte fria. Para aumentarmos a eficiência na conversão devemos diminuir a temperatura da fonte fria, a qual está limitada pela temperatura do meio ambiente, ou aumentar a temperatura do reservatório de calor. Temperaturas muito acima de 100°C são difíceis de serem alcançadas apenas com as placas dos coletores solares. Uma maneira de se aumentar a temperatura do reservatório quente usando somente a radiação solar é concentrando-a numa pequena região do espaço. Deseja-se usar o coletor solar para produzir vapor para girar uma turbina e, com isso, produzir energia elétrica. Para isso, é necessário concentrar os raios solares numa pequena região e aquecer um fluido até seu ponto de ebulição. Isso tem Reservatório térmico Reservatório de água fria A B C D"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Misturando água quente a $80^{\\circ}$C com fria a $25^{\\circ}$C para obter $30^{\\circ}$C, o balanço é $m_q(80-30)=m_f(30-25)$.",
      "Logo $m_q/m_f=5/50=0{,}1$: precisa de bem pouca água quente.",
      "Portanto, a razão entre água quente e fria é 0,1: **alternativa A**"
    ]
  },
  {
    "id": 96140307,
    "code": "OBF 2014 · III · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2014",
    "phase": "1ª fase · III",
    "year": 2014,
    "number": 7,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Qual é, aproximadamente, a eficiência máxima que pode ser alcançada qu",
    "text": "Qual é, aproximadamente, a eficiência máxima que pode ser alcançada quando a fonte fria está a 27°C e o reservatório quente está a 327°C?",
    "options": [
      "5%",
      "30%",
      "40%",
      "50%",
      "90%"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF2014_F1_NIII_V1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A eficiência máxima é a de Carnot, com temperaturas em kelvin: quente $600$ K e fria $300$ K.",
      "$\\eta=1-T_f/T_q=1-300/600=0{,}50$, ou seja, $50\\%$.",
      "Logo, a eficiência máxima é 50%: **alternativa D**"
    ]
  },
  {
    "id": 96150110,
    "code": "OBF 2015 · I · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 10,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Imagine que um compartimento vazio de 60,0 m 3, no qual a água penetra",
    "text": "Imagine que um compartimento vazio de 60,0 m 3, no qual a água penetra numa vazão de 50,0 litros por segundo. Em quanto tempo, em minutos, o compartimento será inundado completamente?",
    "options": [
      "1,2",
      "12,0",
      "16,0",
      "20,0",
      "30,0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O compartimento tem $60{,}0$ m³, ou seja, $60.000$ litros.",
      "Com vazão de $50$ litros por segundo, o tempo é $60.000/50=1.200$ s $=20$ minutos.",
      "Logo, serão 20,0 minutos: **alternativa D**"
    ]
  },
  {
    "id": 96150111,
    "code": "OBF 2015 · I · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As pessoas ao caírem nas águas geladas do Atlân tico, sofreram hipoter",
    "text": "As pessoas ao caírem nas águas geladas do Atlân tico, sofreram hipotermia, com isso a perda excessiva de calor levou rapidamente a temperatura corporal baixar levando muitos passageiros ao óbito. Com relação aos conceitos de calor e temperatura qual alternativa melhor representa tais conceitos?",
    "options": [
      "Temperatura e calor representam o grau de agitação das moléculas que constituem um corpo",
      "Temperatura é uma grandeza que mede o estado de agitação térmico das moléculas que constituem um corpo; calor é energia térmica em trânsito",
      "Temperatura é energia térmica em trânsito; calo r é uma grandeza que mede o estado de agitação térmico de um corpo",
      "Calor é uma forma de energia que se dissipa; te mperatura é uma forma de energia que se conserva",
      "Calor é uma forma de energia que se conserva; t emperatura é uma forma de energia que se dissipa"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Temperatura mede o estado de agitação térmica das moléculas do corpo.",
      "Calor é energia térmica em trânsito, que passa do corpo mais quente para o mais frio.",
      "Logo, a melhor definição é essa: **alternativa B**"
    ]
  },
  {
    "id": 96150112,
    "code": "OBF 2015 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 12,
    "topic": "Termologia",
    "level": "Médio",
    "title": "O Titanic possuía uma turbina de baixa pressão com potência de 34 MW,",
    "text": "O Titanic possuía uma turbina de baixa pressão com potência de 34 MW, aproximadamente. Considere que a queima de 1 kg de carvão produz 30 MJ, e que no Titanic 20% dessa energia era efetivamente aproveitada para realizar trabalho mec ânico. Qual era a quantidade de carvão utilizada, em kg/s, quando a turbina operava em máxima potência?",
    "options": [
      "0,88",
      "1,1",
      "2,1",
      "4,5",
      "5,7"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada kg de carvão rende $20\\%$ de $30$ MJ, ou seja, $6$ MJ de trabalho.",
      "Para $34$ MW, são $34/6\\approx5{,}7$ kg por segundo.",
      "Logo, o consumo é de aproximadamente 5,7 kg/s: **alternativa E**"
    ]
  },
  {
    "id": 96150113,
    "code": "OBF 2015 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere uma das hélices do Titanic, completan do um ciclo",
    "text": "Considere uma das hélices do Titanic, completan do um ciclo. Considere por hipótese, que a frequência de rotação da hélice seja de 360 rotaçõe s por minutos, quanto tempo aproximadamente, em segundos, é registrado para uma volta completa?",
    "options": [
      "17,00",
      "1,70",
      "0,17",
      "150,0",
      "15,00 O sistema Internacional de Unidades Em 1971, a 14ª Conferência Geral de Pesos e Medidas escolheu sete grandezas como fundamentais, formando assim a base do Sistema Inte rnacional de Unidades, abreviado como SI. Algumas Unidades Fundamentais do SI"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$360$ rotações por minuto são $360/60=6$ rotações por segundo.",
      "O tempo de uma volta é o inverso: $1/6\\approx0{,}17$ s.",
      "Logo, uma volta leva aproximadamente 0,17 s: **alternativa C**"
    ]
  },
  {
    "id": 96150118,
    "code": "OBF 2015 · I · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em uma recreação na piscina, alguns jovens obs ervaram que durante a b",
    "text": "Em uma recreação na piscina, alguns jovens obs ervaram que durante a brincadeira seus corpos aparentavam estar mais leves. Este fenômeno é explicado pela presença de qual força exercida pela água sobre os corpos dos jovens?",
    "options": [
      "elétrica",
      "empuxo",
      "gravitacional",
      "arrasto",
      "normal"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água exerce sobre o corpo uma força para cima, o empuxo.",
      "Ele compensa parte do peso, e por isso o corpo parece mais leve na piscina.",
      "Logo, a força é o empuxo: **alternativa B**"
    ]
  },
  {
    "id": 96150106,
    "code": "OBF 2015 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Considerando que o bloco parte do repouso do ponto A e h = 5,0 m, qual",
    "text": "Considerando que o bloco parte do repouso do ponto A e h = 5,0 m, qual a velocidade do bloco no ponto B?",
    "options": [
      "5,0 m/s",
      "10 m/s",
      "20 m/s",
      "40 m/s",
      "100 m/s"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Descendo $5{,}0$ m, a energia potencial vira cinética: $mgh=\\frac{1}{2}mv^{2}$.",
      "Então $v=\\sqrt{2gh}=\\sqrt{2\\cdot10\\cdot5}=10$ m/s.",
      "Logo, a velocidade no ponto B é 10 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96150109,
    "code": "OBF 2015 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · I",
    "year": 2015,
    "number": 9,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um trabalho recente publicado na Revista Brasileira de Ensino da Físic",
    "text": "Um trabalho recente publicado na Revista Brasileira de Ensino da Física destaca um “Refrigerador termoelétrico de Peltier usado para es tabilizar um feixe laser em experimentos didáticos” (Revista Brasileira de Ensino de Física, v. 36, n. 1, 1308 (2014)). O trabalho destaca um experimento onde é montado um sistema de estabiliza ção de um laser de diodo mantido à temperatura controlada e estabilizada com materiais de baixo custo. Destacando o controle da temperatura, imaginemos que o experimento registra uma temperatura de 68 oF, e você tivesse que obter esta informação na escala Celsius, qual alternativa fornece essa temperatura",
    "options": [
      "10 oC",
      "20 oC",
      "32 oC",
      "34 oC",
      "38 oC"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_Ia.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para converter Fahrenheit em Celsius: $T_C=(T_F-32)\\cdot5/9$.",
      "Assim, $(68-32)\\cdot5/9=36\\cdot5/9=20^{\\circ}$C.",
      "Logo, a temperatura é 20 °C: **alternativa B**"
    ]
  },
  {
    "id": 96150211,
    "code": "OBF 2015 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Dois planetas orbitam uma estrela (considere o movimento sendo uniform",
    "text": "Dois planetas orbitam uma estrela (considere o movimento sendo uniforme). O planeta 1 tem raio orbital de R 1 e período T 1. Qual o período do planeta 2 sabendo que o mesmo p ossui um raio R 2 = 4R 1?",
    "options": [
      "8 T 1",
      "4 T 1",
      "2 T 1",
      "1 T",
      "1 T"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela terceira lei de Kepler, $T^{2}$ é proporcional a $R^{3}$.",
      "Com raio $4$ vezes maior, o período fica $4^{3/2}=8$ vezes maior.",
      "Logo, o período do planeta 2 é $8T_1$: **alternativa A**"
    ]
  },
  {
    "id": 96150216,
    "code": "OBF 2015 · II · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 16,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Considerando o processo de condução, tome uma b arra de Liga 1 que est",
    "text": "Considerando o processo de condução, tome uma b arra de Liga 1 que esta em contato térmico com uma barra de Liga 2 com o mesmo comprimento e área. Para fins experimentais a extremidade livre da barra de Liga1 é mantida à tem peratura de 80 o C e a extremidade livre da barra de Liga 2 é mantida a 30 oC. Qual a temperatura aproximada na junção, conside rando o regime estacionário e que o meio externo não interf ira no processo? Considere k 1 = 320 J/m.s. oC e k 2= 440 J/m.s. oC, onde k 1 e k 2 são os coeficientes de condutibilidade térmica das Ligas 1 e 2 respectivamente. (Parte do texto adaptado: wikipedia.org/wiki/Condução térmica)",
    "options": [
      "20,4 oC",
      "32,8 oC",
      "42,2 oC",
      "51,1 oC",
      "58,8 oC"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em regime estacionário, o fluxo de calor nas duas barras é o mesmo: $k_1(80-T)=k_2(T-30)$.",
      "Com $k_1=320$ e $k_2=440$: $320\\cdot80+440\\cdot30=760T$, logo $T\\approx51{,}1^{\\circ}$C.",
      "Portanto, a temperatura na junção é aproximadamente 51,1 °C: **alternativa D**"
    ]
  },
  {
    "id": 96150217,
    "code": "OBF 2015 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 17,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Uma máquina térmica opera conforme o ciclo de C arnot entre um reserva",
    "text": "Uma máquina térmica opera conforme o ciclo de C arnot entre um reservatório de baixa temperatura de 27 oC e um reservatório de alta temperatura. Sabendo que esta máquina possui eficiencia de 20%. Qual deve ser o aumento de tempe ratura do reservatório quente para que a eficiencia seja de 30%?",
    "options": [
      "2,7 oC",
      "4,8 oC",
      "13,5 oC",
      "54 oC",
      "150 oC"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Carnot: $\\eta=1-T_f/T_q$, com $T_f=300$ K. Para $\\eta=20\\%$, $T_q=300/0{,}8=375$ K.",
      "Para $\\eta=30\\%$, $T_q=300/0{,}7\\approx429$ K. O aumento é $429-375\\approx54$ K.",
      "Logo, o aumento necessário é de 54 °C: **alternativa D**"
    ]
  },
  {
    "id": 96150219,
    "code": "OBF 2015 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Usando uma lupa (considere uma lente convergent e), um colecionador ob",
    "text": "Usando uma lupa (considere uma lente convergent e), um colecionador observa um selo comemorativo do Brasil posicionando a lupa a 2,0 cm acima do selo. Para tal evento observouse que o aumento obtido é igual a 4,0. Qual é aproximadamente a distância focal da lente?",
    "options": [
      "2,1 cm",
      "2,7 cm",
      "4,2 cm",
      "4,8 cm",
      "5,3 cm"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com aumento $4$ e objeto a $2{,}0$ cm, a imagem virtual fica a $8{,}0$ cm do mesmo lado.",
      "Pela equação da lente, $1/f=1/2-1/8=3/8$, logo $f\\approx2{,}7$ cm.",
      "Portanto, a distância focal é aproximadamente 2,7 cm: **alternativa B**"
    ]
  },
  {
    "id": 96150220,
    "code": "OBF 2015 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um barra metálica com comprimento de 100 cm é a quecida e observa-se q",
    "text": "Um barra metálica com comprimento de 100 cm é a quecida e observa-se que durante o aquecimento ocorreu um aumento de 20% em seu compr imento. A variação de temperatura registrada foi de 300 oC. Qual das alternativas representa o valor do coef iciente de dilatação do material que costitui a barra, em oC-1?",
    "options": [
      "0,7 x 10 -4",
      "7,0 x 10 -4",
      "7,5 x 10 -5",
      "8,2 x 10 -4",
      "9,0 x 10 -4"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O aumento relativo é $20\\%$ para $\\Delta T=300^{\\circ}$C: $\\alpha=0{,}20/300\\approx6{,}7\\times10^{-4}$ °C$^{-1}$.",
      "O valor mais próximo nas alternativas é $7{,}0\\times10^{-4}$.",
      "Logo, o coeficiente é aproximadamente $7{,}0\\times10^{-4}$ °C$^{-1}$: **alternativa B**"
    ]
  },
  {
    "id": 96150205,
    "code": "OBF 2015 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · II",
    "year": 2015,
    "number": 5,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "( exclusiva da 1ª série ) Considerando que o bloco parte do repouso do",
    "text": "( exclusiva da 1ª série ) Considerando que o bloco parte do repouso do pont o A e h = 5,0 m, qual a velocidade do bloco no ponto B?",
    "options": [
      "5,0 m/s",
      "10 m/s",
      "20 m/s",
      "40 m/s",
      "100 m/s"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Descendo $5{,}0$ m, a energia potencial vira cinética: $mgh=\\frac{1}{2}mv^{2}$.",
      "Então $v=\\sqrt{2gh}=\\sqrt{2\\cdot10\\cdot5}=10$ m/s.",
      "Logo, a velocidade no ponto B é 10 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96150311,
    "code": "OBF 2015 · III · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 11,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Considere duas cargas puntiformes 1q e 2q separadas por 30 cm",
    "text": "Considere duas cargas puntiformes 1q e 2q separadas por 30 cm. Qual o módulo do campo elétrico resultante que essas cargas produzem no ponto A? Considere que a carga 2q encontra-se a 5 cm do ponto A e que os valores de 1q e 2q sejam respectivamente 6,25 nC e 12,5 nC, e a constante eletrostática no vácuo 229 0 /.10 . 0 , 9 CmNk =",
    "options": [
      "0,25. 10 4 N/C",
      "4,41. 10 4 N/C",
      "4,50. 10 4 N/C",
      "4,59. 10 4 N/C",
      "9,41. 10 4 N/C"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O ponto A está a $5$ cm da carga $2q$ e a $25$ cm da carga $1q$, em lados opostos do campo resultante.",
      "$E_2=9\\times10^{9}\\cdot12{,}5\\times10^{-9}/0{,}05^{2}=45.000$ N/C e $E_1=9\\times10^{9}\\cdot6{,}25\\times10^{-9}/0{,}25^{2}=900$ N/C. A diferença é $44.100$ N/C.",
      "Logo, o campo resultante é $4{,}41\\times10^{4}$ N/C: **alternativa B**"
    ]
  },
  {
    "id": 96150315,
    "code": "OBF 2015 · III · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 15,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Uma bobina foi construída no laboratório de Fís ica com 200 voltas de",
    "text": "Uma bobina foi construída no laboratório de Fís ica com 200 voltas de fio com uma resistência total de 2,0 Ω. Cada volta da bobina representa um quadrado de 18 cm de lado. Um campo magnético uniforme é dirigido perpendicularme nte ao plano da bobina, e o campo muda linearmente de 0 a 0,50 T em 0,80 s. Qual a fem induzida enquanto o campo está mudando?",
    "options": [
      "4,1 V",
      "5,4 V",
      "6,2 V",
      "8,2 V",
      "9,3 V"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada volta tem área $(0{,}18)^{2}=0{,}0324$ m² e o campo varia $0{,}50$ T em $0{,}80$ s.",
      "A fem é $N\\cdot A\\cdot\\Delta B/\\Delta t=200\\cdot0{,}0324\\cdot0{,}50/0{,}80\\approx4{,}1$ V.",
      "Logo, a fem induzida é aproximadamente 4,1 V: **alternativa A**"
    ]
  },
  {
    "id": 96150316,
    "code": "OBF 2015 · III · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um avião Airbus 320 voa a uma velocidade de 720 km/h em relação o solo",
    "text": "Um avião Airbus 320 voa a uma velocidade de 720 km/h em relação o solo. Considere uma onda sonora 1 se aproximando pela frente do avião e outra onda sonora 2, pela traseira, ambas propagando-se a 340 m/s em relação ao solo. Qual a velocidade de cada onda em relação ao avião?",
    "options": [
      "120 m/s e 80 m/s",
      "300 m/s e 100 m/s",
      "24 0 m/s e 120 m/s",
      "100 m/s e 50 m/s",
      "-540 m/s e 140 m/s"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O avião voa a $720$ km/h $=200$ m/s. A onda que vem pela frente se aproxima a $340+200=540$ m/s, com sinal negativo pela convenção.",
      "A onda que vem por trás alcança o avião a $340-200=140$ m/s.",
      "Logo, as velocidades relativas são -540 m/s e 140 m/s: **alternativa E**"
    ]
  },
  {
    "id": 96150318,
    "code": "OBF 2015 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 18,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Os 100 anos do átomo de Bohr “Há cem anos o físico dinamarquês Niels B",
    "text": "Os 100 anos do átomo de Bohr “Há cem anos o físico dinamarquês Niels Bohr public ava um dos mais importantes trabalhos da física do século vinte. Nesse trabalho Bohr apresen tava um modelo do átomo construído a partir de fatos experimentais e da hipótese de quantização de energia de Max Planck. Embora o modelo de Bohr e a sua extensão devida a Sommerfeld tenham sido suplantados pelas mecânicas quânticas de Heisenberg e Schroedinger, o modelo de Bohr, para muitos estudantes, ainda é a porta de entrada para o mundo fascinante da estrutura interna da matéria. Neste trabalho, revisamos alguns aspectos do modelo de Bo hr e sua relevância pedagógica ” Texto Extraído de um artigo: Revista Brasileira de Ensino de Física, v. 35, n. 4, 4301 (2013) Considere o modelo de Bohr para o átomo de hidrogên io, onde o elétron orbita em torno do núcleo sem perda de energia em uma trajetória circu lar de 5,1 x 10 -11 m de raio, com uma frequência de 6,8 x 10 15 Hz, qual o valor aproximadamente do campo magnétic o produzido no centro da esfera? (Considere AmT / .10 . 47 −= πµ e e = 1,6 x 10 -19 C)",
    "options": [
      "13 T",
      "23 T",
      "30 T",
      "42 T",
      "50 T O texto a seguir se refere às questões 19 e 20 “O ano de 1905 é considerado o \"annus mirabili\" da vida científica de Albert Einstein. Ao longo deste ano ele publicou cinco artigos, três dos quai s revolucionaram a física. Entre estes se encontra sua abordagem ao problema do efeito fotoel étrico. Einstein tem contribuições importantes em quase todas as áreas da física, mas, sem qualquer dúvida, suas contribuições mais impactantes foram àquelas relacionadas com a teoria da relatividade restrita e com a teoria da relatividade geral. No entanto, ao escolher o Pr êmio Nobel de 1921, o Comitê Nobel para Física da Academia Real de Ciências da Suécia deu m ais importância ao trabalho sobre o efeito fotoelétrico. O prêmio foi concedido a Albert Einstein com a seguinte justificativa: \"for his services to Theoretical Physics, and especially for his disc overy of the law of the photoelectric effect\". Isto é, pelas suas contribuições à Física Teórica, mas e specialmente pela sua descoberta da lei do efeito fotoelétrico ” Considere 1eV = 1,60 x 10 -19 J e m eletron = 9,11 x 10 -31 kg Texto extraído: http://www.if.ufrgs.br/einstein/efeitofotoeletricopremionobel.html"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O elétron em órbita é uma corrente: $I=e\\cdot f=1{,}6\\times10^{-19}\\cdot6{,}8\\times10^{15}\\approx1{,}1\\times10^{-3}$ A.",
      "No centro da espira, $B=\\mu_0 I/(2r)\\approx4\\pi\\times10^{-7}\\cdot1{,}1\\times10^{-3}/(2\\cdot5{,}1\\times10^{-11})\\approx13$ T.",
      "Logo, o campo magnético é aproximadamente 13 T: **alternativa A**"
    ]
  },
  {
    "id": 96150319,
    "code": "OBF 2015 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Qual é a energia de um quantum de luz com comp rimento de onda de 500",
    "text": "Qual é a energia de um quantum de luz com comp rimento de onda de 500 nm, aproximadamente?",
    "options": [
      "1,47 eV",
      "2,47 eV",
      "4,56 eV",
      "5,14 eV",
      "5,98 eV"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A energia do fóton é $E=hc/\\lambda$; usando o atalho $1240$ eV·nm, $E=1240/500\\approx2{,}48$ eV.",
      "Logo, a energia do quantum é aproximadamente 2,47 eV: **alternativa B**"
    ]
  },
  {
    "id": 96150305,
    "code": "OBF 2015 · III · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 5,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Qual a perda de energia cinética após a colisão",
    "text": "Qual a perda de energia cinética após a colisão?",
    "options": [
      "0 J",
      "130 J",
      "255 J",
      "258 J",
      "261 J"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O projétil tem momento $0{,}050\\cdot102=5{,}1$ kg·m/s; após a colisão, o conjunto de $2{,}55$ kg se move a $2{,}0$ m/s.",
      "A energia cinética cai de $\\frac{1}{2}\\cdot0{,}050\\cdot102^{2}\\approx260$ J para $\\frac{1}{2}\\cdot2{,}55\\cdot2^{2}\\approx5$ J: perda de $255$ J.",
      "Logo, a perda de energia cinética é 255 J: **alternativa C**"
    ]
  },
  {
    "id": 96150306,
    "code": "OBF 2015 · III · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 6,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Qual a altura máxima que o conjunto (projétil + Bloco), atinge",
    "text": "Qual a altura máxima que o conjunto (projétil + Bloco), atinge?",
    "options": [
      "5,0 cm",
      "10,5 cm",
      "15,2 cm",
      "20,0 cm",
      "25,1 cm"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Após a colisão, o conjunto sobe com velocidade inicial de $2{,}0$ m/s, convertendo cinética em potencial.",
      "A altura máxima é $h=v^{2}/(2g)=4/20=0{,}20$ m $=20$ cm.",
      "Logo, a altura máxima é 20,0 cm: **alternativa D**"
    ]
  },
  {
    "id": 96150307,
    "code": "OBF 2015 · III · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 7,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Uma máquina térmica que opera conforme o ciclo d e Carnot entre um res",
    "text": "Uma máquina térmica que opera conforme o ciclo d e Carnot entre um reservatório de baixa temperatura de 27 oC e um reservatorio de alta temperatura. Sabendo qu e esta máquina possui eficiencia de 20%. Qual deve ser o aumento de tempe ratura do reservatório quente para que a eficiencia seja de 30%?",
    "options": [
      "2,7 oC",
      "4,8 oC",
      "13,5 oC",
      "54 oC",
      "150 oC"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Carnot: $\\eta=1-T_f/T_q$, com $T_f=300$ K. Para $\\eta=20\\%$, $T_q=300/0{,}8=375$ K.",
      "Para $\\eta=30\\%$, $T_q=300/0{,}7\\approx429$ K. O aumento é $429-375\\approx54$ K.",
      "Logo, o aumento necessário é de 54 °C: **alternativa D**"
    ]
  },
  {
    "id": 96150308,
    "code": "OBF 2015 · III · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 8,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Um Trabalho recente publicado na Revista Brasile ira de Ensino da Físi",
    "text": "Um Trabalho recente publicado na Revista Brasile ira de Ensino da Física Destaca um “Refrigerador termoelétrico de Peltier usado para es tabilizar um feixe laser em experimentos didáticos” (Revista Brasileira de Ensino de Física, v. 36, n. 1, 1308 (2014). O trabalho destaca um experimento onde é montado um sistema de estabil ização de um laser de diodo mantido a temperatura controlada e estabilizada com matérias de baixo custo. Destacando o controle da temperatura, imaginemos que o experimento registra-se uma variação de temperatura de 90 oF, e você tivesse que obter esta informação na escala Ce lsius, qual alternativa fornece esse temperatura",
    "options": [
      "oC",
      "32,22 oC",
      "40 oC",
      "45 oC",
      "50 oC"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Variação de temperatura não tem o $32$ da conversão de valores: só multiplica por $5/9$.",
      "Assim, $90^{\\circ}$F de variação correspondem a $90\\cdot5/9=50^{\\circ}$C de variação.",
      "Logo, a variação é 50 °C: **alternativa E**"
    ]
  },
  {
    "id": 96150309,
    "code": "OBF 2015 · III · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2015",
    "phase": "1ª fase · III",
    "year": 2015,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um barra metálica com comprimento de 100 cm é aq uecida e observa-se q",
    "text": "Um barra metálica com comprimento de 100 cm é aq uecida e observa-se que durante o aquecimento ocorreu um aumento de 20% em seu compr imento. A variação de temperatura registrada foi de 300 oC. Qual das alternativas representa o valor do coef iciente de dilatação do material que costitui a barra, em oC-1?",
    "options": [
      "0,7 x 10 -4",
      "6,5 x 10 -4",
      "7,5 x 10 -5",
      "7,0 x 10 -4",
      "9,0 x 10 -4"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova_OBF2015_F1_Nivel_IIIa.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O aumento relativo é $20\\%$ para $\\Delta T=300^{\\circ}$C: $\\alpha=0{,}20/300\\approx6{,}7\\times10^{-4}$ °C$^{-1}$.",
      "O valor mais próximo nas alternativas é $6{,}5\\times10^{-4}$.",
      "Logo, o coeficiente é aproximadamente $6{,}5\\times10^{-4}$ °C$^{-1}$: **alternativa B**"
    ]
  },
  {
    "id": 96160101,
    "code": "OBF 2016 · I · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "De acordo com o rótulo de um frasco de remédio, o volume do conteúdo l",
    "text": "De acordo com o rótulo de um frasco de remédio, o volume do conteúdo líquido é de 0,573litros. Usando a conversão 1 litro = 1000 cm3, expresse este volume em milímetros cúbicos (mm3)",
    "options": [
      "0,573x106",
      "5,73x103",
      "5,73x102",
      "5,73x106",
      "0,573x105"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$0{,}573$ litro são $573$ cm³.",
      "Como $1$ cm³ $=1.000$ mm³, o volume é $573.000$ mm³ $=0{,}573\\times10^{6}$ mm³.",
      "Logo, o volume é $0{,}573\\times10^{6}$ mm³: **alternativa A**"
    ]
  },
  {
    "id": 96160113,
    "code": "OBF 2016 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 13,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um bloco com massa de 0,1kg é lançado sobre um plano com 300 de inclin",
    "text": "Um bloco com massa de 0,1kg é lançado sobre um plano com 300 de inclinação e sem atrito, com uma velocidade inicial de 2,0m/s, parando no ponto mais alto do mesmo. Considerando que todo o sistema seja conservativo, determine a altura máxima atingida",
    "options": [
      "40 cm",
      "20 cm",
      "5 cm",
      "10 cm",
      "15 cm"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Sem atrito, a energia cinética inicial vira potencial: $\\frac{1}{2}mv^{2}=mgh$.",
      "Então $h=v^{2}/(2g)=4/20=0{,}20$ m $=20$ cm, independente do ângulo do plano.",
      "Logo, a altura máxima é 20 cm: **alternativa B**"
    ]
  },
  {
    "id": 96160115,
    "code": "OBF 2016 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante as aulas sobre gravitação universal, a maioria dos professores",
    "text": "Durante as aulas sobre gravitação universal, a maioria dos professores do ensino básico relata através de uma pseudo-história que Isaac Newton teria pensado sobre essa lei no momento em que uma maçã caiu -lhe sobre a cabeça. É claro que, devido à genialidad e de Newton, não foi preciso que isso acontecesse. Considerando a possibilidade de tal situação, identifique a(s) proposição(ões) correta(s): I. Como o peso da maçã é pequeno, essa situação não traria risco algum, independente da altura de onde ela caia; II. A força que a maçã exercerá na cabeça do Newton, leva em consideração a velocidade com que ela colide e o intervalo de tempo da colisão, além do seu próprio peso; III. Para esse caso, a força exercida sobre a cabeça pela maçã, depende apenas da velocidade com que ela chega",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força do impacto depende da variação de momento e do tempo da colisão, além do peso da maçã.",
      "De altura grande, a maçã chega rápida e pode machucar; não depende só da velocidade.",
      "Logo, só a proposição II está correta: **alternativa B**"
    ]
  },
  {
    "id": 96160117,
    "code": "OBF 2016 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Julgue os itens que se seguem em verdadeiro (V) ou Falso (F)",
    "text": "Julgue os itens que se seguem em verdadeiro (V) ou Falso (F): I. O empuxo que um líquido exerce sobre um corpo nele imerso depende apenas da densidade desse líquido; II. Se um corpo é solto dentro de um líquido de densidade menor, seguramente ele afunda; III. Um submarino totalmente imerso, sem tocar o fundo do oceano, sofre pressões hidrostáticas diferentes sobre suas superfícies. Seguramente, a máxima pressão ocorre em sua superfície superior",
    "options": [
      "FVF",
      "FFV",
      "VVF",
      "VFV",
      "FFF"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "I é falsa: o empuxo depende também do volume deslocado. II é verdadeira: corpo mais denso que o líquido afunda.",
      "III é falsa: a pressão é maior embaixo, na superfície inferior, não na superior. Sequência F-V-F.",
      "Logo, a sequência é FVF: **alternativa A**"
    ]
  },
  {
    "id": 96160118,
    "code": "OBF 2016 · I · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Quando utilizamos um ferro elétrico para passar nossas roupas, vários",
    "text": "Quando utilizamos um ferro elétrico para passar nossas roupas, vários fenômenos físicos ocorrem naquele momento. O principal ocorre por um efeito chamado de “efeito Joule”, no qual se verifica que a energia elétrica se transforma em energia térmica, esquentando o ferro e consequentemente a roupa. O processo de transferência de calor que ocorre entre o ferro elétrico e a roupa é chamado de:",
    "options": [
      "Irradiação",
      "Convecção",
      "Condução",
      "Evaporação",
      "Sublimação"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O ferro quente encosta na roupa e o calor passa por contato direto entre os materiais.",
      "Transferência de calor por contato é condução.",
      "Logo, o processo é condução: **alternativa C**"
    ]
  },
  {
    "id": 96160119,
    "code": "OBF 2016 · I · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 19,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Minha vó, cansada das panelas de barro, quer comprar uma panela que es",
    "text": "Minha vó, cansada das panelas de barro, quer comprar uma panela que esquente rápido e uniformemente a comida. Para isso, ela procurou o seu neto, um físico que entende de Termodinâmica, que lhe aconselhou a procurar no comércio uma panela feita de um material que tenha:",
    "options": [
      "alto calor específico e alta condutividade térmica",
      "alto calor específico e baixa condutividade térmica",
      "baixo calor específico e alta condutividade térmica",
      "baixo calor específico e baixa condutividade térmica",
      "a característica desejada à panela não depende desses parâmetros"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para esquentar rápido, a panela deve precisar de pouco calor para subir de temperatura: baixo calor específico.",
      "Para esquentar por igual, o calor deve se espalhar bem: alta condutividade térmica.",
      "Logo, baixo calor específico e alta condutividade: **alternativa C**"
    ]
  },
  {
    "id": 96160102,
    "code": "OBF 2016 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 2,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um fato bastante comum no cotidiano das pessoas que possuem carros qua",
    "text": "Um fato bastante comum no cotidiano das pessoas que possuem carros quando vão a um posto de combustíveis, é calibrar os pneus do seu carro sem se dar conta da unidade utilizada nos medidores de pressão. Na maioria das vezes, utiliza -se 30p si (libras -força/polegada quadrada), referente a uma unidade técnica inglesa. Sabendo-se que 1 polegada vale 2,5 cm e 1 libra-força vale 5,0N, quanto vale essa pressão em N/m2?",
    "options": [
      "3,0x105",
      "2,4x105",
      "4,8x105",
      "2,4x104",
      "3,4x105"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$30$ psi são $30\\cdot5{,}0=150$ N sobre uma polegada quadrada de $(0{,}025\\text{ m})^{2}=6{,}25\\times10^{-4}$ m².",
      "A pressão é $150/6{,}25\\times10^{-4}=2{,}4\\times10^{5}$ N/m².",
      "Logo, a pressão vale $2{,}4\\times10^{5}$ N/m²: **alternativa B**"
    ]
  },
  {
    "id": 96160120,
    "code": "OBF 2016 · I · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 20,
    "topic": "Eletricidade e Magnetismo",
    "level": "Médio",
    "title": "Recentemente, todos os fãs do visionário diretor J",
    "text": "Recentemente, todos os fãs do visionário diretor J. J. Abrams vibraram e juntaram forças para voltar à galáxia muito, muito distante, no retorno à série de ficção científica “Star Wars – O despertar da Força”. O contexto das diversas cenas, ricas em montagens computacionais, é favorável a exploração de conceitos científicos. A exemplo dessa premissa, podemos destacar a cena da explosão de uma nave espacial sendo ouvida por outras naves no vácuo do espaço sideral. Em relação a este fato é correto afirmar que:",
    "options": [
      "isso não corresponde à realidade, pois não é possível a propagação do som no vácuo",
      "isso ocorre na realidade, pois o som pode se propagar no vácuo",
      "isto ocorre na realidade, uma vez que o som se propagará junto com a imagem da explosão",
      "é verdade, pois as ondas sonoras são ondas do tip o eletromagnéticas e não precisam de um meio para a sua propagação",
      "é verdade, pois quanto menos denso for o meio, maior será a velocidade de propagação das ondas sonoras."
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O som é uma onda mecânica e precisa de um meio material para se propagar.",
      "No vácuo do espaço não há meio, então a explosão não seria ouvida por outra nave.",
      "Logo, isso não corresponde à realidade: **alternativa A**"
    ]
  },
  {
    "id": 96160103,
    "code": "OBF 2016 · I · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A distância entre a terra e o sol é de aproximadamente 150",
    "text": "A distância entre a terra e o sol é de aproximadamente 150.000.000km. Sabendo -se que a velocidade da luz no espaço é da ordem de 300.000km/s, podemos predizer que a luz do sol leva ......................minutos e ..................segundos, aproximadamente, para chegar à terra",
    "options": [
      "8 e 30",
      "8 e 40",
      "5 e 20",
      "5 e 40",
      "8 e 20"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O tempo da luz é distância sobre velocidade: $150.000.000/300.000=500$ s.",
      "$500$ s são $8$ minutos e $20$ segundos.",
      "Logo, a luz leva aproximadamente 8 minutos e 20 segundos: **alternativa E**"
    ]
  },
  {
    "id": 96160104,
    "code": "OBF 2016 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Diariamente centenas de pessoas viajam de João Pessoa para Recife, per",
    "text": "Diariamente centenas de pessoas viajam de João Pessoa para Recife, percorrendo aquele trecho no intervalo de tempo médio de 2h. Sabendo -se que a distância entre as duas cidades é de aproximadamente 120km, um ônibus partiu de João Pessoa às 18h com destino a Recife, chegando às 20h do me smo dia. No entanto, esse ônibus fez três paradas de 10minutos cada, durante a viagem. Pode-se dizer que o módulo da sua velocidade média, em km/h, durante todo o trajeto foi de:",
    "options": [
      "60,0",
      "80,0",
      "48,0",
      "40,0",
      "50,0"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade média conta o trajeto inteiro, incluindo as paradas: $120$ km em $2$ h.",
      "Isso dá $120/2=60$ km/h.",
      "Logo, a velocidade média foi 60,0 km/h: **alternativa A**"
    ]
  },
  {
    "id": 96160105,
    "code": "OBF 2016 · I · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Dois carros A e B, considerados pontos materiais, partem simultaneamen",
    "text": "Dois carros A e B, considerados pontos materiais, partem simultaneamente do repouso separados por uma distância de 300m, indo um de encontro ao outro. O carro A, que se desloca para direita, tem aceleração de módulo constante e igual a 2,0m/s2 e o carro B, que se desloca para a esquerda, também possui uma aceleração de módulo constante e igual a 4,0m/s2. A partir desses valores determine o menor tempo, em segundos, que os carros levam para cruzar um com o outro, considerando que os mesmos deslocam-se em linha reta",
    "options": [
      "5,0",
      "10,0",
      "20,0",
      "1,0",
      "3,0 LEIA ATENTAMENTE AS INSTRUÇÕES ABAIXO: 01) Esta prova destina -se exclusivamente a alunos dos 8º e 9º anos do ensino fundamental. Ela contém vinte questões. 02) Cada questão contém cinco alternativas, das quais apenas uma é correta. 03) A alternativa julgada correta deve ser assinalada na Folha de Respostas. 04) A Folha de Respostas com a identificação do aluno encontra -se na última página deste caderno e deverá ser entregue no final da prova. 05) A duração desta prova é de no máximo quatro horas, devendo o aluno permanecer na sala por, no mínimo, noventa minutos. 06) É vedado o uso de quaisquer tipos de calculadoras e telefones celulares. Dados: velocidade da luz no vácuo = 3,0 x 108 m/s; aceleração da gravidade na superfície da Terra g = 10 m/s2; sen300 = 0,5; cos300 = 0,86; √2 = 1,4; π = 3"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Os carros se aproximam com aceleração relativa $2+4=6$ m/s² para fechar $300$ m.",
      "De $300=\\frac{1}{2}\\cdot6\\cdot t^{2}$, vem $t^{2}=100$, ou seja, $t=10$ s.",
      "Logo, eles se cruzam em 10,0 s: **alternativa B**"
    ]
  },
  {
    "id": 96160106,
    "code": "OBF 2016 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 6,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Na intenção de analisar os vetores velocidade e aceleração, atuantes s",
    "text": "Na intenção de analisar os vetores velocidade e aceleração, atuantes sobre um corpo em movimento, um professor de Física durante suas aulas indaga seus alunos a respeito do movimento vertical de uma bola para cima, lançada a partir de sua mão. Segundo ele, ao chegar ao ponto mais alto de sua trajetória, podemos afirmar acertadamente que:",
    "options": [
      "A velocidade da bola é nula e a aceleração da bola é nula",
      "A velocidade da bola é máxima, e a aceleração da bola é vertical e para baixo",
      "A velocidade da bola é máxima, e a aceleração da bola é vertical e para cima",
      "A velocidade da bola é nula, e a aceleração da bola é vertical e para baixo",
      "A velocidade da bola é máxima, e a aceleração da bola é nula"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No ponto mais alto, a bola para de subir por um instante: velocidade nula.",
      "Mas a gravidade continua agindo, com aceleração vertical para baixo.",
      "Logo, velocidade nula e aceleração para baixo: **alternativa D**"
    ]
  },
  {
    "id": 96160109,
    "code": "OBF 2016 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · I",
    "year": 2016,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um dos maiores riscos à segurança da aeronave e de seus tripulantes e",
    "text": "Um dos maiores riscos à segurança da aeronave e de seus tripulantes e passageiros, refere-se a colisão entre aviões e aves. A maior parte das colisões ocorre na decolagem, um dos momentos mais sensíveis do voo, em que a aeronave necessita de muita potência e velocidade. Considere uma colisão entre um urubu e o para-brisa de um Boeing 747, com ambos em movimentos de sentidos opostos. Baseando-se nas leis de Newton, é correto afirmar que:",
    "options": [
      "o módulo da força aplicada pelo avião sobre o urubu é maior do que o módulo da força aplicada pelo urubu sobre o avião",
      "as forças de ação e reação são iguais apenas em direção, porém diferentes em módulos",
      "as forças de ação e reação apresentam iguais intensidades; no entanto, a desaceleração sofrida pelo urubu é maior após o choque devido a sua pequena massa em relação ao avião",
      "esse exemplo é típico da primeira lei de Newton, mostrando que as forças de ação e reação não se anulam, mas se equilibram",
      "após a colisão o urubu sofrerá uma aceleração menor, comparad a com a aceleração do avião, pois a sua massa é menor"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova1aFaseNivel1a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ação e reação têm sempre a mesma intensidade, mesmo entre avião e urubu.",
      "O efeito é muito maior no urubu porque sua massa é pequena: a mesma força gera desaceleração enorme nele.",
      "Logo, as forças são iguais e a desaceleração do urubu é maior: **alternativa C**"
    ]
  },
  {
    "id": 96160201,
    "code": "OBF 2016 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 1,
    "topic": "Termologia",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) Um fato bastante comum no cotidiano das pessoa",
    "text": "(exclusiva da 1ª série) Um fato bastante comum no cotidiano das pessoas que possuem carros quando vão a um posto de combustível, é calibrar os pneus do seu carro, sem se dar conta da unidade utilizada nos medidores de pressão. Na maioria das vezes, utiliza -se 30psi (libras-força/polegada quadrada), referente a uma unidade técnica inglesa. Sabendo-se que 1 polegada vale 2,5cm e 1 libra-força vale 5,0N, quanto vale essa pressão em N/m2?",
    "options": [
      "3,0x105",
      "2,4x105",
      "4,8x105",
      "2,0x105",
      "2,4x106"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Gabarito do JSON do Canal (A) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$30$ psi são $30\\cdot5{,}0=150$ N sobre uma polegada quadrada de $(0{,}025\\text{ m})^{2}=6{,}25\\times10^{-4}$ m².",
      "A pressão é $150/6{,}25\\times10^{-4}=2{,}4\\times10^{5}$ N/m².",
      "Logo, a pressão vale $2{,}4\\times10^{5}$ N/m²: **alternativa B**"
    ]
  },
  {
    "id": 96160216,
    "code": "OBF 2016 · II · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante as aulas sobre gravitação universal, a maioria dos professores",
    "text": "Durante as aulas sobre gravitação universal, a maioria dos professores do ensino médio relata através de uma pseudo-história que Isaac Newton teria pensado sobre essa lei no momento em que uma maçã caiu -lhe sobre a cabeça. É claro que, devido à genialidade de Newton, não foi preciso que isso acontecesse. Considerando a possibilidade de tal situação, identifique a(s) proposição(ões) correta(s): I. Como o peso da maçã é pequeno, essa situação não traria risco algum, independente da altura de onde ela caia; II. A força que a maçã exercerá na cabeça do Newton, leva em consideração a velocidade com que ela colide e o intervalo de tempo da colisão, além do seu próprio peso; III. Para esse caso, a força exercida sobre a cabeça pela maçã, depende apenas da velocidade com que ela chega",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (A) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força do impacto depende da variação de momento e do tempo da colisão, além do peso da maçã.",
      "De altura grande, a maçã chega rápida e pode machucar; não depende só da velocidade.",
      "Logo, só a proposição II está correta: **alternativa B**"
    ]
  },
  {
    "id": 96160219,
    "code": "OBF 2016 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante uma aula sobre os fenômenos ondulatórios, o professor tecia co",
    "text": "Durante uma aula sobre os fenômenos ondulatórios, o professor tecia considerações acerca de alguns deles, quando uma de suas alunas que ouvia atentamente sua explanação, fez a seguinte pergunta: “Um dos fenômenos mais elegantes que eu acho na natureza é o do arco-íris. Como se dá a sua formação, professor?”. O professor, aproveitando o ensejo, estendeu a pergunta para a classe, obtendo algumas respostas. Vejamos: I.O arco-íris com suas cores surge devido ao fenômeno da reflexão da luz nas gotícu las de água suspensas na atmosfera; II.As cores são próprias das gotículas, independentes da reflexão da luz; III.O fenômeno responsável pela formação das cores chama-se dispersão da luz do sol sobre as gotículas de água. Com relação às afirmações, podemos afirmar que:",
    "options": [
      "Apenas I é correta",
      "Apenas III é correta",
      "I e II são corretas",
      "Todas são corretas",
      "II e III são corretas"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (A) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As cores do arco-íris surgem da dispersão da luz do Sol nas gotículas de água: cada cor é desviada de um ângulo diferente.",
      "As cores não são próprias das gotículas; vêm da luz solar decomposta.",
      "Logo, apenas a afirmação III é correta: **alternativa B**"
    ]
  },
  {
    "id": 96160220,
    "code": "OBF 2016 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Isaac Newton, no ano de 1672, publicou em seu livro “Óptica” uma exper",
    "text": "Isaac Newton, no ano de 1672, publicou em seu livro “Óptica” uma experiência que realizou sobre a decomposição da luz. Mesmo sem considerar o modelo ondulatório, Newton mostrou que incidindo luz branca sobre dois prismas, adequadamente combinados, era possível decompor e recompor a luz branca do Sol. Considerando hoje o caráter ondulatório da luz, podemos seguramente afirmar que ondas de luz correspondentes às diferentes cores terão sempre, no vácuo,",
    "options": [
      "o mesmo comprimento de onda",
      "a mesma frequência",
      "o mesmo período",
      "a mesma amplitude",
      "a mesma velocidade"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (D) divergia da derivação; corrigido para E seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No vácuo, todas as cores da luz viajam com a mesma velocidade, a velocidade da luz $c$.",
      "O que muda de cor para cor é a frequência e o comprimento de onda.",
      "Logo, terão sempre a mesma velocidade: **alternativa E**"
    ]
  },
  {
    "id": 96160223,
    "code": "OBF 2016 · II · Q23",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 23,
    "topic": "Eletricidade e Magnetismo",
    "level": "Médio",
    "title": "Uma emissora radiofônica local opera em duas modalidades, sendo que a",
    "text": "Uma emissora radiofônica local opera em duas modalidades, sendo que a de Amplitude Modulada (AM) cobre o intervalo de 600 a 1500 kHz e outra, a de Frequência Modulada (FM), de 88 a 100 MHz. Assim, tomando a velocidade com que as ondas eletromagnéticas se propagam no espaço, podemos afirmar que o menor e o maior comprimento dessas ondas captadas por um radinho a pilha valem, respectivamente:",
    "options": [
      "3,0m e 200m",
      "0,5m e 100m",
      "2,0m e 545m",
      "3,0m e 500m",
      "2,0m e 100m"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Gabarito do JSON do Canal (C) divergia da derivação; corrigido para D seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda é $\\lambda=c/f$: maior frequência, menor comprimento.",
      "Para $100$ MHz, $\\lambda=3\\times10^{8}/10^{8}=3{,}0$ m; para $600$ kHz, $\\lambda=3\\times10^{8}/6\\times10^{5}=500$ m.",
      "Logo, o menor e o maior valem 3,0 m e 500 m: **alternativa D**"
    ]
  },
  {
    "id": 96160224,
    "code": "OBF 2016 · II · Q24",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 24,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Minha vó, cansada das panelas de barro, quer comprar uma panela que es",
    "text": "Minha vó, cansada das panelas de barro, quer comprar uma panela que esquente rápido e uniformemente a comida. Para isso, ela procurou o seu neto, um físico que entende de Termodinâmica, que lhe aconselhou a procurar no comércio uma panela feita de um material que tenha:",
    "options": [
      "alto calor específico e alta condutividade térmica",
      "alto calor específico e baixa condutividade térmica",
      "baixo calor específico e alta condutividade térmica",
      "baixo calor específico e baixa condutividade térmica",
      "baixa condutividade térmica"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Gabarito do JSON do Canal (B) divergia da derivação; corrigido para C seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para esquentar rápido, a panela deve precisar de pouco calor para subir de temperatura: baixo calor específico.",
      "Para esquentar por igual, o calor deve se espalhar bem: alta condutividade térmica.",
      "Logo, baixo calor específico e alta condutividade: **alternativa C**"
    ]
  },
  {
    "id": 96160203,
    "code": "OBF 2016 · II · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 3,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) Dois carros A e B, considerados pontos materia",
    "text": "(exclusiva da 1ª série) Dois carros A e B, considerados pontos materiais, partem simultaneamente do repouso separados por uma distância de 300m, indo um de encontro ao outro. O carro A, que se desloca para direita, tem aceleração de módulo constante e igual a 2,0m/s2 e o carro B, que se desloca para a esquerda, também possui uma aceleração de módulo constante e igual a 4,0m/s2. A partir desses valores determine o menor tempo, em segundos, que os carros levam para cruzar um com o outro, considerando que os mesmos deslocam-se em linha reta",
    "options": [
      "5,0",
      "10,0",
      "20,0",
      "1,0",
      "3,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Gabarito do JSON do Canal (A) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Os carros se aproximam com aceleração relativa $2+4=6$ m/s² para fechar $300$ m.",
      "De $300=\\frac{1}{2}\\cdot6\\cdot t^{2}$, vem $t^{2}=100$, ou seja, $t=10$ s.",
      "Logo, eles se cruzam em 10,0 s: **alternativa B**"
    ]
  },
  {
    "id": 96160207,
    "code": "OBF 2016 · II · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 7,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Durante o campeonato brasileiro de futebol, um jogador de um determina",
    "text": "Durante o campeonato brasileiro de futebol, um jogador de um determinado time ao cobrar uma falta com barreira, chutou a bola que se encontrava em repouso no solo com velocidade inicial de módulo 15,0m/s, fazendo um ângulo θ com a horizontal. A bola descreveu uma parábola, ven cendo a barreira, mas foi interceptada pelo goleiro, situado a 18,0m da posição inicial da bola. A partir desse contexto, determine a altura em que estava a bola quando foi interceptada. Para isso, despreze a resistência do ar e considere senθ = 0,6 e cosθ = 0,8",
    "options": [
      "4,05m",
      "2,25m",
      "3,0m",
      "1,25m",
      "3,25m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Gabarito do JSON do Canal (A) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A componente horizontal é $15\\cdot0{,}8=12$ m/s, então a bola leva $18/12=1{,}5$ s até o goleiro.",
      "Na vertical, $v_{0y}=15\\cdot0{,}6=9$ m/s e $y=9\\cdot1{,}5-5\\cdot1{,}5^{2}=2{,}25$ m.",
      "Logo, a bola estava a 2,25 m de altura: **alternativa B**"
    ]
  },
  {
    "id": 96160209,
    "code": "OBF 2016 · II · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · II",
    "year": 2016,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um dos maiores riscos à segurança da aeronave e de seus tripulantes e",
    "text": "Um dos maiores riscos à segurança da aeronave e de seus tripulantes e passageiros, refere -se a colisão entre aviões e aves. A maior parte das colisões ocorre na decolagem, um dos momentos mais sensíveis do voo, em que a aeronave necessita de muita potência e velocidade. Considere uma colisão entre um urubu e o para -brisa de um Boeing 747, com ambos em movimentos de sentidos opostos. Baseando -se nas leis de Newton, é correto afirmar que:",
    "options": [
      "o módulo da força aplicada pelo avião sobre o urubu é maior do que o módulo da força aplicada pelo urubu sobre o avião",
      "as forças de ação e reação são iguais apenas em direção, porem diferentes em módulos",
      "as forças de ação e reação apresentam iguais intensidades; no entanto, a desaceleração sofrida pelo urubu é maior após o choque devido a sua pequena massa em relação ao avião",
      "esse exemplo é típico da primeira lei de Newton, mostrando que as forças de ação e reação não se anulam, mas se equilibram",
      "após a colisão o urubu sofrerá uma aceleração menor, comparada com a aceleração do avião, pois a sua massa é menor"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova1aFaseNivel2a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (B) divergia da derivação; corrigido para C seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ação e reação têm sempre a mesma intensidade, mesmo entre avião e urubu.",
      "O efeito é muito maior no urubu porque sua massa é pequena: a mesma força gera desaceleração enorme nele.",
      "Logo, as forças são iguais e a desaceleração do urubu é maior: **alternativa C**"
    ]
  },
  {
    "id": 96160301,
    "code": "OBF 2016 · III · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "A citação a seguir foi retirada de um livro de Biofísica",
    "text": "A citação a seguir foi retirada de um livro de Biofísica: “O coração é um órgão oco e musculoso, especializado em bombear sangue para os pulmões, órgãos e tecidos”. Fisicamente, podemos pensar no coração como uma bomba de sucção/ejeção, que trabalha normalmente com uma pressão máxima (sistólica) da ordem de 120,0mmHg e uma pressão mínima (diastólica) com valor de 80,0mmHg. Vamos supor que durante um intenso esforço fí sico, com uma frequência de 120 batimentos/min, o coração consegue bombear a cada contração do seu ventrículo esquerdo cerca de 80cm 3 de sangue. Isso significa que durante cin co minutos de exercícios esse ventrículo terá bombeado:",
    "options": [
      "48 litros",
      "480 litros",
      "40 litros",
      "96 litros",
      "50 litros"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em $5$ minutos a $120$ batimentos por minuto são $600$ contrações.",
      "Cada uma bombeia $80$ cm³: total $600\\cdot80=48.000$ cm³ $=48$ litros.",
      "Logo, o ventrículo bombeou 48 litros: **alternativa A**"
    ]
  },
  {
    "id": 96160310,
    "code": "OBF 2016 · III · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Durante uma aula sobre os fenômenos ondulatórios, o professor tecia co",
    "text": "Durante uma aula sobre os fenômenos ondulatórios, o professor tecia considerações acerca de alguns deles, quando uma de suas alunas que ouvia atentamente sua explanação, fez a seguinte pergunta: “Um dos fenômenos mais elegantes que eu acho na natureza é o do arco-íris. Como se dá a sua formação, professor?”. O professor, aproveitando o ensejo, estendeu a pergunta para a classe, obtendo algumas respostas. Vejamos: I. O arco-íris com suas cores surge devido ao fenômeno da reflexão da luz nas gotículas de água suspensas na atmosfera; II. As cores são próprias das gotículas, independentes da reflexão da luz; III. O fenômeno responsável pela formação das cores chama -se dispersão da luz do sol sobre as gotículas de água. Com relação às afirmações, podemos afirmar que:",
    "options": [
      "Apenas I é correta",
      "Apenas III é correta",
      "I e II são corretas",
      "Todas são corretas",
      "II e III são corretas"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As cores do arco-íris surgem da dispersão da luz do Sol nas gotículas de água: cada cor é desviada de um ângulo diferente.",
      "As cores não são próprias das gotículas; vêm da luz solar decomposta.",
      "Logo, apenas a afirmação III é correta: **alternativa B**"
    ]
  },
  {
    "id": 96160311,
    "code": "OBF 2016 · III · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "O ultrassom ou ecografia é um exame não-invasivo que usa alguns dos fe",
    "text": "O ultrassom ou ecografia é um exame não-invasivo que usa alguns dos fenômenos ondulatórios - a exemplo da reflexão e transmissão, com baixa intensidade - na diagnose de órgãos do corpo humano. Uma boa diagnose decorre da relação entre um baixo comprimento de onda e uma boa resolução visual. Notadamente, a maioria desses aparelhos tem um comprimento de onda λ que obedece a desigualdade λ/d ≤ 10 -1, onde (d) representa o diâmetro do corpo a ser analisado. Se a velocidade do som em meio gorduroso vale aproximadamente 1450,0m/s, a frequência mínima da onda que deve ser utilizada no aparelho para diagno sticar um corpúsculo com diâmetro de 2 mm é de:",
    "options": [
      "1,45 MHz",
      "10,0 MHz",
      "7,25 MHz",
      "14,5 MHz",
      "3,25 MHz"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A condição $\\lambda/d\\leq0{,}1$ com $d=2$ mm pede $\\lambda\\leq0{,}2$ mm.",
      "A frequência mínima é $f=v/\\lambda=1450/0{,}0002=7{,}25\\times10^{6}$ Hz $=7{,}25$ MHz.",
      "Logo, a frequência mínima é 7,25 MHz: **alternativa C**"
    ]
  },
  {
    "id": 96160314,
    "code": "OBF 2016 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 14,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Após uma aula sobre os três processos de eletrizações (atrito, contato",
    "text": "Após uma aula sobre os três processos de eletrizações (atrito, contato e indução) um dos alunos presentes nesta aula questionou o seu professor, perguntando o que aconteceria se, durante uma forte tempestade, um raio atingisse o ônibus que os leva para casa. Corretamente o professor afirmou que os passageiros dentro do ônibus:",
    "options": [
      "Nada sofreriam, pois os pneus de borracha do ônibus asseguram o seu isolamento elétrico",
      "Seriam eletrocutados, pois a carroceria metálica do ônibus é uma boa condutora de eletricidade",
      "Alguns passageiros seriam parcialmente atingidos, devido a descarga ser igualitariamente distribuída entre a superfície externa e interna do ônibus",
      "Nada sofreriam, pois a carroceria metálica do ônibus atua como uma blindagem eletrostática, tornando o campo elétrico interno nulo",
      "Nada sofreriam, pois o acúmulo de cargas elétricas dar -se-ia nas partes pontiagudas do ônibus, a exemplo dos retrovisores e antena, que funcionam como um para-raios em sua carroceria"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A carroceria metálica funciona como blindagem eletrostática, uma gaiola de Faraday.",
      "A carga do raio se distribui pela superfície externa e o campo elétrico interno é nulo.",
      "Logo, os passageiros nada sofreriam pela blindagem eletrostática: **alternativa D**"
    ]
  },
  {
    "id": 96160315,
    "code": "OBF 2016 · III · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 15,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Usando um multímetro, o professor Physicson mediu a diferença de poten",
    "text": "Usando um multímetro, o professor Physicson mediu a diferença de potencial elétrico entre duas placas planas e paralelas de uma bateria, separadas de 10cm uma da outra, encontrando um valor de 10volts. Notadamente, não havendo instrumento para medir o campo elétrico entre as placas, ele verificou que o mesmo é equivalente a:",
    "options": [
      "10 V/m",
      "100 V/m",
      "5,0 V/m",
      "20 V/m",
      "0,01 V/m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Entre placas paralelas, o campo é uniforme: $E=V/d$.",
      "Com $V=10$ V e $d=0{,}10$ m, $E=10/0{,}10=100$ V/m.",
      "Logo, o campo elétrico é 100 V/m: **alternativa B**"
    ]
  },
  {
    "id": 96160316,
    "code": "OBF 2016 · III · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 16,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Um estudante de Física resolve fazer as contas sobre o consumo de ener",
    "text": "Um estudante de Física resolve fazer as contas sobre o consumo de energia elétrica de alguns aparelhos elétricos mais dissipativos que possui em casa. Para isso, ele consulta as plaquinhas indicativas de cada aparelho que dispõe, anotando os seguintes valores:  01 ferro elétrico (400 W–220 V);  01 chuveiro elétrico (3000 W–220 V);  01 torradeira (500 W–220 V). Usando cada um desses aparelhos em média 10 minutos por dia, quanto custará (aproximadamente em reais) o consumo durante 30 dias, se a companhia de energia elétrica local cobra R$ 0,25 por 1 kWh?",
    "options": [
      "R$ 2,87",
      "R$ 10,00",
      "R$ 3,00",
      "R$ 4,87",
      "R$ 8,00"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Somando os aparelhos: $400+3000+500=3900$ W $=3{,}9$ kW.",
      "Cada um funciona $10$ min por dia por $30$ dias, ou seja, $5$ h no mês: energia $3{,}9\\cdot5=19{,}5$ kWh, custo $19{,}5\\cdot0{,}25\\approx$ R$ 4,87.",
      "Logo, o custo aproximado é R$ 4,87: **alternativa D**"
    ]
  },
  {
    "id": 96160318,
    "code": "OBF 2016 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 18,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Dentre os vários aparelhos eletromagnéticos usados em benefício da Med",
    "text": "Dentre os vários aparelhos eletromagnéticos usados em benefício da Medicina, o mais comum é o aparelho de raios X e o mais sofisticado é o aparelho de ressonância magnética. A técnica usada nesse último, para se obter imagens dos núcleos de tecidos do corp o humano, consiste em submeter o paciente a um intenso campo magnético, com ondas de frequência igual a 1 MHz. Sabendo -se que toda radiação eletromagnética gerada naquele momento propaga-se a velocidade da luz, podemos determinar que o comprimento de onda gerado nesse aparelho vale:",
    "options": [
      "30 m",
      "3 m",
      "300 m",
      "0,03 m",
      "0,3 m"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda é $\\lambda=c/f$.",
      "Com $f=1$ MHz, $\\lambda=3\\times10^{8}/10^{6}=300$ m.",
      "Logo, o comprimento de onda é 300 m: **alternativa C**"
    ]
  },
  {
    "id": 96160302,
    "code": "OBF 2016 · III · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 2,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Dois carros A e B, considerados pontos materiais, partem simultaneamen",
    "text": "Dois carros A e B, considerados pontos materiais, partem simultaneamente do repouso separados por uma distância de 300m, indo um de encontro ao outro. O carro A, que se desloca para direita, tem aceleração de módulo constante e igual a 2,0m/s2 e o carro B, que se desloca para a esquerda, também possui uma aceleração de módulo constante e igual a 4,0m/s2. A partir desses valores determine o menor tempo, em segundos, que os carros levam para cruzar um com o outro, considerando que os mesmos deslocam-se em linha reta",
    "options": [
      "5,0",
      "10,0",
      "20,0",
      "1,0",
      "3,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Os carros se aproximam com aceleração relativa $2+4=6$ m/s² para fechar $300$ m.",
      "De $300=\\frac{1}{2}\\cdot6\\cdot t^{2}$, vem $t^{2}=100$, ou seja, $t=10$ s.",
      "Logo, eles se cruzam em 10,0 s: **alternativa B**"
    ]
  },
  {
    "id": 96160320,
    "code": "OBF 2016 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 20,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "No laboratório de Física de uma universidade local, o professor solici",
    "text": "No laboratório de Física de uma universidade local, o professor solicitou dos seus alunos que medissem o rendimento de um forno de micro-ondas usando apenas um amperímetro. Para isso, um dos alunos fez a seguinte experiência: Com o forno ligado à rede de 220V, colocou no seu interior um copo com água (400ml) a temperatura local, ou seja, 20 0C. Em seguida, ligou -se o forno à potência elétrica máxima, identificando uma corrente no amperímetro de 12A e, em 100s, a água entra em ebulição a 1000C. A partir do exposto, desprezandose a capacidade térmica do copo, assumindo que o calor específico da água vale 1cal/g 0C e 1cal = 4J, o rendimento calculado foi aproximadamente de:",
    "options": [
      "44,5%",
      "24%",
      "24,25%",
      "28,5%",
      "48,5% OLIMPÍADA BRASILEIRA DE FÍSICA – 2016 NÍVEL III - Ensino Médio - 3ª Série Ensino Técnico – 4ª série"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Aquecer $400$ g de água de $20$ a $100^{\\circ}$C pede $400\\cdot80=32.000$ cal $=128.000$ J.",
      "A energia elétrica consumida é $220\\cdot12\\cdot100=264.000$ J. O rendimento é $128/264\\approx48{,}5\\%$.",
      "Logo, o rendimento é aproximadamente 48,5%: **alternativa E**"
    ]
  },
  {
    "id": 96160303,
    "code": "OBF 2016 · III · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 3,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Durante o campeonato brasileiro de futebol, um jogador de um determina",
    "text": "Durante o campeonato brasileiro de futebol, um jogador de um determinado time ao cobrar uma falta com barreira, chutou a bola que se encontrava em repouso no solo com velocidade inicial de módulo 15,0m/s, fazendo um ângulo θ com a horizontal. A bola descreveu uma parábola, vencendo a barreira, mas foi interceptada pelo goleiro, situado a 18,0m da posição inicial da bola. A partir desse contexto, determine a altura em que estava a bola quando foi interceptada. Para isso, despreze a resistência do ar e considere senθ = 0,6 e cosθ = 0,8",
    "options": [
      "4,05 m",
      "2,25 m",
      "3,0 m",
      "1,25 m",
      "3,25 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A componente horizontal é $15\\cdot0{,}8=12$ m/s, então a bola leva $18/12=1{,}5$ s até o goleiro.",
      "Na vertical, $v_{0y}=15\\cdot0{,}6=9$ m/s e $y=9\\cdot1{,}5-5\\cdot1{,}5^{2}=2{,}25$ m.",
      "Logo, a bola estava a 2,25 m de altura: **alternativa B**"
    ]
  },
  {
    "id": 96160305,
    "code": "OBF 2016 · III · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2016",
    "phase": "1ª fase · III",
    "year": 2016,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "“Começa a valer a obrigatoriedade de airbag para carros novos, ou seja",
    "text": "“Começa a valer a obrigatoriedade de airbag para carros novos, ou seja, a partir de agora, todos os veículos devem sair de fábrica com esses itens, garante o governo” ( http://g1.globo.com/carros/noticia/). Ao ouvir esta notícia, o professor Physicson deu a seguinte explicação em sala de aula para os seus alunos: “O airbag é constituído por um saco de material plástico que ao se inflar rapidamente, no momento em que ocorre uma forte desaceleração do veículo , interpõe-se entre o motorista/passageiro e a estrutura rígida do veículo, amenizando assim o mútuo impacto”. De posse dessas informações, julgue os itens a seguir, verificando aquele que apresenta informação correta:",
    "options": [
      "Uma das vantagens do \"air-bag\" durante a colisão é aumentar o tempo de contato entre o rosto do motorista e a estrutura rígida do automóvel, diminuindo assim, o impacto",
      "A colisão de um motorista contra o \"air-bag\" tem uma duração menor do que a colisão de outro motorista diretamente contra a estrutura do veículo",
      "O impulso exercido pela estrutura do veículo sobre o motorista não é igual à variação da quantidade de movimento do motorista",
      "A variação da quantidade de movimento do motorista do veículo é diferente, em uma colisão, com ou sem a proteção do \"air-bag\"",
      "A variação da quantidade de movimento do motorista é igual à variação da quantidade de movimento do veículo"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "Prova1aFaseNivel3a.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O airbag aumenta o tempo de contato do motorista até parar.",
      "Com a mesma variação de momento em mais tempo, a força média do impacto diminui.",
      "Logo, a vantagem é aumentar o tempo de contato e diminuir o impacto: **alternativa A**"
    ]
  },
  {
    "id": 96170101,
    "code": "OBF 2017 · I · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 1,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Suponha que uma molécula possua a forma de um cubo com aresta de 1 ,0",
    "text": "Suponha que uma molécula possua a forma de um cubo com aresta de 1 ,0 x 10 -6 mm. Quantas dessas moléculas cabem num volume de 1,0 mm3 ?",
    "options": [
      "1,0 x 106",
      "1,0 x 1012",
      "1,0 x 1024",
      "1,0 x 1018",
      "1,0 x 1036"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada molécula cúbica tem volume $(10^{-6}\\text{ mm})^{3}=10^{-18}$ mm³.",
      "Em $1{,}0$ mm³ cabem $1/10^{-18}=10^{18}$ moléculas.",
      "Logo, cabem $1{,}0\\times10^{18}$ moléculas: **alternativa D**"
    ]
  },
  {
    "id": 96170110,
    "code": "OBF 2017 · I · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um ponto material executa um movimento circular uniforme num dado refe",
    "text": "Um ponto material executa um movimento circular uniforme num dado referencial plano. Do ponto de vista de um observador que percebe este movimento, é correto afirmar que:",
    "options": [
      "A aceleração vetorial da partícula possui módulo constante",
      "A aceleração vetorial da partícula é nula",
      "A componente normal da aceleração é nula",
      "A força que age sobre a partícula é nula",
      "O módulo da velocidade da partícula é variável"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No movimento circular uniforme, a aceleração é centrípeta, sempre apontando para o centro.",
      "Seu módulo, $v^{2}/R$, é constante, embora a direção mude.",
      "Logo, a aceleração vetorial possui módulo constante: **alternativa A**"
    ]
  },
  {
    "id": 96170111,
    "code": "OBF 2017 · I · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Você empurra com velocidade constante um bloco retangular de madeira s",
    "text": "Você empurra com velocidade constante um bloco retangular de madeira sobre um determinado piso, aplicando-lhe uma força F1. Você decide virar o bloco de tal forma que ele fique agora com a face de menor área (duas vezes menor) sobre o piso. Nessa nova posição, para manter a mesma velocidade anterior, você deve aplicar uma força F2 que é aproximadamente:",
    "options": [
      "Quatro vezes maior que F1",
      "Quatro vezes menor que F1",
      "Igual a F1",
      "A metade de F1",
      "O dobro de F1"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O atrito cinético é $\\mu N$: depende do peso e das superfícies, não da área de contato.",
      "Virando o bloco, o peso é o mesmo, então a força para manter a velocidade é a mesma.",
      "Logo, $F_2$ é igual a $F_1$: **alternativa C**"
    ]
  },
  {
    "id": 96170112,
    "code": "OBF 2017 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 12,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Durante as décadas de oitenta e noventa, várias pesquisas a nível acad",
    "text": "Durante as décadas de oitenta e noventa, várias pesquisas a nível acadêmico, nos conduziram a levar em consideração os erros conceituais alternativos ou intuitivos que as pessoas cometiam a respeito de determinados conceitos científicos. Dentre estes, é comum termos ideias intuitivas ou aristotélicas de que o movimento está relacionado com os atos de empurrar, levantar ou puxar. Assim sendo, podemos entender que uma carroça puxada por quatro cavalos andará mais rápido do que a mesma carroça sendo puxada por apenas dois caval os. Portanto, nossa intuição nos diz que a força aplicada é função da (do):",
    "options": [
      "tempo",
      "velocidade",
      "aceleração",
      "variação do tempo",
      "massa"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na ideia intuitiva, mais cavalos puxando significaria carroça mais rápida.",
      "Ou seja, a intuição relaciona a força aplicada diretamente com a velocidade, e não com a aceleração.",
      "Logo, a força aplicada é função da velocidade: **alternativa B**"
    ]
  },
  {
    "id": 96170113,
    "code": "OBF 2017 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 13,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Considere dois blocos de metal de mesmo volume, sendo que o peso de um",
    "text": "Considere dois blocos de metal de mesmo volume, sendo que o peso de um é o dobro do outro, deslizando sobre uma mesa lisa e horizontal com a mesma velocidade. Desprezando-se a resistência do ar, após abandonarem a mesa:",
    "options": [
      "O bloco mais pesado atinge o solo ap roximadamente na metade da distâ ncia horizontal que vai da base da mesa até o ponto onde o bloco mais leve bateu no solo",
      "O bloco mais leve atinge o solo aproximadamente na metade da distância horizontal que vai da base da mesa até o ponto onde o bloco mais pesado bateu no solo",
      "O bloco mais pesado atinge o solo bem mais próximo da base da mesa do que o bloco mais leve, mas não necessariamente na metade da distância horizontal",
      "Os blocos atingem o solo a aproximadamente uma mesma distância horizontal da base da mesa",
      "O bloco mais leve atinge o solo bem mais próximo da base da mesa do que o bloco mais pesado, mas não necessariamente na metade da distância horizontal"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao sair da mesa, os dois blocos têm a mesma velocidade horizontal e caem da mesma altura.",
      "O tempo de queda não depende da massa, então o alcance horizontal é o mesmo.",
      "Logo, atingem o solo à mesma distância da base: **alternativa D**"
    ]
  },
  {
    "id": 96170115,
    "code": "OBF 2017 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "O Professor Physicson durante suas aulas sobre colisões propôs aos seu",
    "text": "O Professor Physicson durante suas aulas sobre colisões propôs aos seus alunos o seguinte problema: • Considere um grande caminhão colidindo de frente com um pequeno fusquinha. Com relação às forças trocadas entre os dois, durante a colisão, podemos afirmar corretamente que:",
    "options": [
      "A força exercida pelo caminhão sobre o fusquinha é maior do que a força exercida pelo fusquinha sobre o caminhão",
      "A força exercida pelo fusquinha sobre o caminhão é maior do que a força exercida pelo caminhão sobr e o fusquinha",
      "Nenhum dos dois exerce força sobre o outro. O fusquinha é esmagado simplesmente por que estava no caminho do caminhão",
      "O caminhão é quem exerce força sobre o fusquinha, mas o fusquinha não exerce força sobre o caminhão, pois sua massa é muito pequena em relação ao caminhão",
      "A força exercida pelo caminhão sobre o fusquinha tem a mesma intensidade da força que o fusquinha exerce sobre o caminhão"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela terceira lei de Newton, ação e reação têm sempre a mesma intensidade.",
      "Isso vale mesmo entre um caminhão e um fusquinha; o efeito é maior no carro leve.",
      "Logo, as forças têm a mesma intensidade: **alternativa E**"
    ]
  },
  {
    "id": 96170117,
    "code": "OBF 2017 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 17,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Suponha que dois carrinhos de laboratório, um com o dobro da massa do",
    "text": "Suponha que dois carrinhos de laboratório, um com o dobro da massa do outro, estejam parados sobre trilhos horizontais e paralelos. Um garoto empurra cada carro durante 5,0 segundos. Desprezando-se o atrito e supondo que o garoto tenha exercido forças iguais em ambos os carrinhos, podemos afirmar acertadamente que:",
    "options": [
      "O momento linear do carrinho mais leve é menor do que o carrinho mais pesado",
      "O momento linear de ambos os carrinhos são iguais",
      "O momento linear do carrinho mais leve é maior do que o carrinho mais pesado",
      "A energia cinética do carrinho mais leve é menor do que o carrinho mais pesado",
      "A energia cinética de ambos os carrinhos são iguais"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Impulso é força vezes tempo: os dois carrinhos recebem o mesmo impulso.",
      "Impulso é a variação do momento linear, então os momentos finais são iguais, apesar das massas diferentes.",
      "Logo, o momento linear de ambos é igual: **alternativa B**"
    ]
  },
  {
    "id": 96170102,
    "code": "OBF 2017 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 2,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Apesar das questões ambientais serem fortemente denunciadas na mídia,",
    "text": "Apesar das questões ambientais serem fortemente denunciadas na mídia, o homem continua utilizando a madeira para a produção de energia. Tomemos por exemplo a pequena padaria do pai do Professor Physicson. Desejando-se obter uma energia de 8 ,0 x 109 J para a produção de pães, será necessária, no mínimo, a queima de um volume de lenha igual a.............m 3. Esse tipo de lenha possui massa específica igual a 0,5 g/cm 3 e seu calor de combustão é da ordem de 1,6 x 104 J/g",
    "options": [
      "0,02",
      "0,1",
      "1,0",
      "0,2",
      "2,0"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A massa de lenha necessária é $8{,}0\\times10^{9}/1{,}6\\times10^{4}=5{,}0\\times10^{5}$ g $=500$ kg.",
      "Com massa específica $0{,}5$ g/cm³ $=500$ kg/m³, o volume é $500/500=1{,}0$ m³.",
      "Logo, o volume mínimo é 1,0 m³: **alternativa C**"
    ]
  },
  {
    "id": 96170120,
    "code": "OBF 2017 · I · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 20,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Dois copos idênticos estão com água até o mesmo nível (na metade de se",
    "text": "Dois copos idênticos estão com água até o mesmo nível (na metade de seus volumes), porém um deles possui cubos de gelo flutuando. Quando os cubos de gelo derreter, em qual copo o nível de água ficará maior?",
    "options": [
      "O nível será o mesmo em ambos os copos",
      "Ficará maior no copo com cubos de gelo",
      "Ficará maior no copo sem cubos de gelo",
      "Ficará maior no copo sem cubos de gelo, pois a densidade da água é maior do que a do gelo",
      "Ficará maior no copo com cubos de gelo, pois os pesos dos copos são iguais"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O gelo flutuando desloca um volume de água com peso igual ao peso do gelo.",
      "Ao derreter, ele vira exatamente esse volume de água, preenchendo o espaço deslocado.",
      "Logo, o nível será o mesmo em ambos os copos: **alternativa A**"
    ]
  },
  {
    "id": 96170103,
    "code": "OBF 2017 · I · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A coordenada de um ponto material que se move em linha reta na direção",
    "text": "A coordenada de um ponto material que se move em linha reta na direção do eixo x, varia com o tempo segundo a expressão x = 11 + 35t + 41t 2 (x é dado em cm e t, em segundos). Para essa situação, podemos concluir que sua velocidade ao fim de 10,0 s, vale:",
    "options": [
      "8,55 m/s",
      "85,5 m/s",
      "4,45 m/s",
      "44,5 m/s",
      "0,445 m/s LEIA ATENTAMENTE AS INSTRUÇÕES ABAIXO: 01) Esta prova destina-se exclusivamente a alunos dos 8º e 9º anos do ensino fundamental. Ela contém vinte questões. 02) Cada questão contém cinco alternativas, das quais apenas uma é correta. 03) A alternativa julgada correta deve ser assinalada na Folha de Respostas. 04) A Folha de Respostas com a identificação do aluno encontra -se na última página deste caderno e deverá ser entregue no final da prova. 05) A duração desta prova é de no máximo quatro horas, devendo o aluno permanecer na sala por, no mínimo, noventa minutos. 06) É vedado o uso de quaisquer tipos de calculadoras e telefones celulares. 1. Dados: aceleração da gravidade na superfície da terra 10 m/s 2, densidade da água 10 3 kg/m3; π = 3; velocidade da luz no vácuo 3x108 m/s, cos 600 = 0,5 ; sen 600 = 0,8"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "De $x=11+35t+41t^{2}$, a velocidade é $v=35+82t$ cm/s.",
      "Em $t=10$ s, $v=35+820=855$ cm/s $=8{,}55$ m/s.",
      "Logo, a velocidade vale 8,55 m/s: **alternativa A**"
    ]
  },
  {
    "id": 96170104,
    "code": "OBF 2017 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 4,
    "topic": "Termologia",
    "level": "Médio",
    "title": "No laboratório de química, uma aluna fez uma experiência em que coloca",
    "text": "No laboratório de química, uma aluna fez uma experiência em que colocava um bloco de gelo ( -5,0 0C) dentro de um Becker. Em seguida ela forneceu calor ao sistema (Becker + gelo), utilizando-se da chama de um bico de Bunsen com potência térmica constante. Ao longo da experiência, ela notou que o gelo começou a derreter. Tomando o termômetro ela aferiu novamente a temperatura do gelo, constatando que o gelo enquanto funde:",
    "options": [
      "Recebe calor, mas sua temperatura aumenta",
      "Recebe calor, mas sua temperatura permanece constante",
      "Cede calor e sua temperatura aumenta",
      "Cede calor e sua temperatura diminui",
      "Cede calor e sua temperatura permanece constante"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Durante a fusão, o calor recebido é usado para derreter o gelo, não para aquecê-lo.",
      "Por isso a temperatura permanece constante enquanto o gelo funde.",
      "Logo, recebe calor e a temperatura permanece constante: **alternativa B**"
    ]
  },
  {
    "id": 96170106,
    "code": "OBF 2017 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Na bancada do laboratório de Física, o Professor Physicson desenvolveu",
    "text": "Na bancada do laboratório de Física, o Professor Physicson desenvolveu juntos aos alunos uma experiência que consistia em medir a posição e o tempo de um móvel que se movia ao longo de uma régua com aceleração constante. No momento em que o cronômetro mostrava t 1 = 7,0 s, o móvel encontrava-se na posição x1 = 70,0 cm; no momento t2 = 9,0 s na posição x2 = 80,0 cm e no momento t 3 = 15,0 s, na posição x3 = 230,0 cm. Para esta situação os alunos concluíram que a intensidade da aceleração do móvel vale:",
    "options": [
      "5,0 cm/s2",
      "2,5 cm/s2",
      "7,5 cm/s2",
      "10,0 cm/s2",
      "8,5 cm/s2"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Entre $7$ e $9$ s, a velocidade média é $10/2=5$ cm/s, válida no instante médio $8$ s. Entre $9$ e $15$ s, é $150/6=25$ cm/s, válida em $12$ s.",
      "A aceleração é $(25-5)/(12-8)=5{,}0$ cm/s².",
      "Logo, a aceleração vale 5,0 cm/s²: **alternativa A**"
    ]
  },
  {
    "id": 96170107,
    "code": "OBF 2017 · I · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em épocas de inverno rigoroso é comum nos depararmos com fortes trovõe",
    "text": "Em épocas de inverno rigoroso é comum nos depararmos com fortes trovões e relâmpa gos, que terminam por assustar as pessoas. O fato de enxergarmos o relâmpago antes de ouvirmos o trovão por ele produzido pode ser explicado:",
    "options": [
      "Pela produção do trovão alguns segundos após a ocorrência do relâmpago",
      "Pela difração das ondas sonoras nas nuvens",
      "Pelo fenômeno da polarização, que ocorre com as ondas sonoras",
      "Pelo fenômeno da dispersão da luz",
      "Pela diferença entre as velocidades de propagação da luz e do som no ar"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O relâmpago e o trovão ocorrem juntos, mas a luz viaja muito mais rápido que o som.",
      "Por isso vemos o clarão antes de ouvir o estrondo.",
      "Logo, é a diferença entre as velocidades da luz e do som: **alternativa E**"
    ]
  },
  {
    "id": 96170108,
    "code": "OBF 2017 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · I",
    "year": 2017,
    "number": 8,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Duas experiências foram realizadas em sala de aula pelo Professor Phys",
    "text": "Duas experiências foram realizadas em sala de aula pelo Professor Physicson. Na primeira, ele colocou um pedaço de madeira em um recipiente transparente contendo água, na posição vertical, alertando seus alunos para o equilíbrio e, em especial, o nível da água no recipiente. Antes de realizar a segunda tarefa, o Professor pergunta a turma: • Como deverá variar o nível de água no recipiente se colocarmos o mesmo pedaço de madeira na posição horizontal? Considere as dimensões do pedaço de madeira menores que as do recipiente, no sentido de que se possa coloca-lo livremente na posição horizontal ou vertical. Além disso, o nível da água antes dos experimentos ocupa metade do recipiente. Acertadamente os alunos responderam:",
    "options": [
      "O nível da água no recipiente aumentará, pois na nova posição o peso do pedaço de madeira deverá aumentar",
      "O nível da água no recipiente será o mesmo, uma vez que o peso do pedaço de madeira não mudou",
      "O nível da água no recipiente diminuirá, pois na nova posição o peso do pedaço de madeira deverá diminuir",
      "O nível da água no recipiente aumentará, pois nesta nova posição a pressão exercida pelo pedaço de madeira sobre a água deverá aumentar",
      "O nível da água no recipiente aumentará, uma vez que a densidade do pedaço de madeira, nesta nova posição, aumentou"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ProvaNivel1Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Flutuando, a madeira desloca um volume de água cujo peso iguala o peso dela, em qualquer posição.",
      "Como o peso não muda ao virar a madeira, o volume deslocado e o nível da água são os mesmos.",
      "Logo, o nível da água será o mesmo: **alternativa B**"
    ]
  },
  {
    "id": 96170201,
    "code": "OBF 2017 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 1,
    "topic": "Termologia",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) - A coordenada de um ponto material que se mov",
    "text": "(exclusiva da 1ª série) - A coordenada de um ponto material que se move em linha reta na direção do eixo x, varia com o tempo segundo a expressão x = 11 + 35t + 41t 2 (x é dado em cm e t, em segundos). Para essa situação, podemos concluir que sua velocidade ao fim de 10 s, vale:",
    "options": [
      "85,5 m/s",
      "8,55 m/s",
      "4,45 m/s",
      "44,5 m/s",
      "0,445 m/s"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "De $x=11+35t+41t^{2}$, a velocidade é $v=35+82t$ cm/s.",
      "Em $t=10$ s, $v=35+820=855$ cm/s $=8{,}55$ m/s.",
      "Logo, a velocidade vale 8,55 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96170210,
    "code": "OBF 2017 · II · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 10,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Durante as décadas de oitenta e noventa, várias pesquisas a nível acad",
    "text": "Durante as décadas de oitenta e noventa, várias pesquisas a nível acadêmico, nos conduziram a levar em consideração os erros conceituais alternativos ou intuitivos que as pessoas cometiam a respeito de determinados conceitos científicos. Dentre estes, é comum termos ideias intuitivas ou aristotélicas de que o movimento está relacionado com os atos de empurrar, levantar ou puxar. Assim sendo, podemos entender que uma carroça puxada por quatro cavalos andará mais rápido do que a mesma carroça sendo puxada por apenas dois cavalos. Portanto, nossa intuição nos diz que a força aplicada é função da (do):",
    "options": [
      "massa",
      "tempo",
      "aceleração",
      "velocidade",
      "variação do tempo"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na ideia intuitiva, mais cavalos puxando significaria carroça mais rápida.",
      "Ou seja, a intuição relaciona a força aplicada diretamente com a velocidade, e não com a aceleração.",
      "Logo, a força aplicada é função da velocidade: **alternativa D**"
    ]
  },
  {
    "id": 96170211,
    "code": "OBF 2017 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Considere dois blocos de metal de mesmo volume, sendo que o peso de um",
    "text": "Considere dois blocos de metal de mesmo volume, sendo que o peso de um é o dobro do outro, deslizando sobre uma mesa lisa e horizontal com a mesma velocidade. Desprezando-se a resistência do ar, após abandonarem a mesa:",
    "options": [
      "O bloco mais pesado atinge o solo ap roximadamente na metade da distâ ncia horizontal que vai da base da mesa até o ponto onde o bloco mais leve bateu no solo",
      "O bloco mais leve atinge o solo aproximadamente na metade da distância horizontal que vai da base da mesa até o ponto onde o bloco mais pesado bateu no solo",
      "O bloco mais pesado atinge o solo bem mais próximo da base da mesa do que o bloco mais leve, mas não necessariamente na metade da distância horizontal",
      "Os blocos atingem o solo a aproximadamente uma mesma distância horizontal da base da mesa",
      "O bloco mais leve atinge o solo bem mais próximo da base da mesa do que o bloco mais pesado, mas não necessariamente na metade da distância horizontal"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao sair da mesa, os dois blocos têm a mesma velocidade horizontal e caem da mesma altura.",
      "O tempo de queda não depende da massa, então o alcance horizontal é o mesmo.",
      "Logo, atingem o solo à mesma distância da base: **alternativa D**"
    ]
  },
  {
    "id": 96170213,
    "code": "OBF 2017 · II · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "O Professor Physicson durante suas aulas sobre colisões propôs aos seu",
    "text": "O Professor Physicson durante suas aulas sobre colisões propôs aos seus alunos o seguinte problema. Considere um grande caminhão colidindo de frente com um pequeno fusquinha. Com relação às forças trocadas entre os dois, durante a colisão, podemos afirmar corretamente que:",
    "options": [
      "A força exercida pelo caminhão sobre o fusquinha tem a mesma intensidade da força que o fusquinha exerce sobre o caminhão",
      "A força exercida pelo caminhão sobre o fusquinha é maior do que a força exercida pelo fusquinha sobre o caminhão",
      "A força exercida pelo fusquinha sobre o caminhão é maior do que a força exercida pelo caminhão sobre o fusquinha",
      "Nenhum dos dois exerce força sobre o outro. O fusquinha é esmagado simplesmente por que estava no caminho do caminhão",
      "O caminhão é quem exerce força sobre o fusquinha, mas o fusquinha não exerce força sobre o caminhão, pois sua massa é muito pequena em relação ao caminhão"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela terceira lei de Newton, ação e reação têm sempre a mesma intensidade.",
      "Isso vale mesmo entre um caminhão e um fusquinha; o efeito é maior no carro leve.",
      "Logo, as forças têm a mesma intensidade: **alternativa A**"
    ]
  },
  {
    "id": 96170215,
    "code": "OBF 2017 · II · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Dois homens A e B carregam uma carga de 198 ,0 kg, por meio de uma bar",
    "text": "Dois homens A e B carregam uma carga de 198 ,0 kg, por meio de uma barra de madeira cuja massa vale 2,0 kg. Sabe-se que a barra possui 4,0 m de comprimento e que a carga encontra -se entre os dois homens e a 1,5 m do ombro do homem A, posicionado na extremidade esquerda da barra. Sabendo -se que o homem B se encontra na extremidade direita da barra, podemos verificar que o homem A suporta uma carga maior do que B, cuja diferença em Newtons é equivalente a:",
    "options": [
      "752,5",
      "1247,5",
      "495,0",
      "552,5",
      "1237,5"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pelo equilíbrio de torques em relação a A: $R_B\\cdot4=198\\cdot1{,}5+2\\cdot2$, logo $R_B=75{,}25$ kg de carga.",
      "A suporta o restante: $200-75{,}25=124{,}75$ kg. A diferença é $49{,}5$ kg, ou seja, $495$ N.",
      "Logo, a diferença é 495,0 N: **alternativa C**"
    ]
  },
  {
    "id": 96170217,
    "code": "OBF 2017 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em épocas de inverno rigoroso é comum nos depararmos com fortes trovõe",
    "text": "Em épocas de inverno rigoroso é comum nos depararmos com fortes trovões e relâmpagos. O fato de enxergarmos o relâmpago antes de ouvirmos o trovão por ele produzido pode ser explicado:",
    "options": [
      "Pela diferença entre as velocidades de propagação da luz e do som no ar",
      "Pela produção do trovão alguns segundos após a ocorrência do relâmpago",
      "Pela difração das ondas sonoras nas nuvens",
      "Pelo fenômeno da polarização, que ocorre com as ondas sonoras",
      "Pelo fenômeno da dispersão da luz"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O relâmpago e o trovão ocorrem juntos, mas a luz viaja muito mais rápido que o som.",
      "Por isso vemos o clarão antes de ouvir o estrondo.",
      "Logo, é a diferença entre as velocidades da luz e do som: **alternativa A**"
    ]
  },
  {
    "id": 96170218,
    "code": "OBF 2017 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 18,
    "topic": "Termologia",
    "level": "Médio",
    "title": "A um marceneiro foi solicitado que fizesse uma roda de madeira com 100",
    "text": "A um marceneiro foi solicitado que fizesse uma roda de madeira com 100,0 cm de diâmetro para que fosse adaptada em um anel de ferro com 5,0 mm menor que o diâmetro da roda. Para essa adaptação, foi-se necessário aquecer em um forno o anel de ferro, cujo coeficiente de dilatação linear vale 12 x 10 -6 0C-1. Assim, considerando que a temperatura no ambiente da marcenaria fosse de 30 ,0 0C, de quanto deveria ser, aproximadamente, a temperatura final do anel, para que a adaptação fosse bem sucedida?",
    "options": [
      "430,0 0C",
      "450,0 0C",
      "530,0 0C",
      "390,0 0C",
      "405,0 0C"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O anel precisa dilatar $5{,}0$ mm em um diâmetro de cerca de $1.000$ mm: $\\Delta T=\\Delta D/(D\\alpha)=5/(1000\\cdot12\\times10^{-6})\\approx417^{\\circ}$C.",
      "Somando aos $30^{\\circ}$C do ambiente, a temperatura final é cerca de $450^{\\circ}$C.",
      "Logo, aproximadamente 450,0 °C: **alternativa B**"
    ]
  },
  {
    "id": 96170202,
    "code": "OBF 2017 · II · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) - Na bancada do laboratório de Física, o Profe",
    "text": "(exclusiva da 1ª série) - Na bancada do laboratório de Física, o Professor Physicson desenvolveu juntos aos alunos uma experiência que consistia em medir a posição e o tempo de um móvel que se movia ao longo de uma régua com aceleração constante. No momento em que o cronômetro most rava t 1 = 7 ,0s, o móvel encontrava-se na posição x1 = 70,0cm; no momento t2 = 9,0s na posição x2 = 80,0cm e no momento t3 = 15,0s na posição x 3 = 230,0cm. Para esta situação os alunos concluíram que a intensidade da aceleração do móvel vale:",
    "options": [
      "10,0 cm/s2",
      "2,5 cm/s2",
      "5,0 cm/s2",
      "7,5 cm/s2",
      "8,5 cm/s2 LEIA ATENTAMENTE AS INSTRUÇÕES ABAIXO: 01) Esta prova destina-se exclusivamente a alunos dos 1ª e 2ª séries do ensino médio. Ela contém vinte e cinco questões. 02) Os alunos da 1ª série devem escolher livremente vinte questões para resolver. 03) Os alunos da 2ª série devem responder vinte questões, excetuando as questões 01, 02, 03, 04 e 05. 04) Cada questão contém cinco alternativas, das quais apenas uma é correta. 05) A alternativa julgada correta deve ser assinalada na Folha de Respostas. 06) A Folha de Respostas com a identificação do aluno encontra-se na última página deste caderno. 07) A duração desta prova é de quatro horas, devendo o aluno permanecer na sala por, no mínimo, noventa minutos. 08) É vedado o uso de quaisquer tipos de calculadoras e telefones celulares. Dados: aceleração da gravidade na superfície da terra 10 m/s 2, densidade da água 10 3 kg/m3; π = 3; velocidade da luz no vácuo 3x108 m/s; sen600 = √3/2 = 0,8 ; cos600 = 0,5"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Entre $7$ e $9$ s, a velocidade média é $10/2=5$ cm/s, válida no instante médio $8$ s. Entre $9$ e $15$ s, é $150/6=25$ cm/s, válida em $12$ s.",
      "A aceleração é $(25-5)/(12-8)=5{,}0$ cm/s².",
      "Logo, a aceleração vale 5,0 cm/s²: **alternativa C**"
    ]
  },
  {
    "id": 96170220,
    "code": "OBF 2017 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 20,
    "topic": "Termologia",
    "level": "Médio",
    "title": "No laboratório de química, uma aluna fez uma experiência em que coloca",
    "text": "No laboratório de química, uma aluna fez uma experiência em que colocava um bloco de gelo ( -5,0 0C) dentro de um Becker. Em seguida ela fornece calor ao sistema (Becker + gelo), utilizando-se da chama de um bico de Bunsen de potência constante. Ao longo da experiência, ela notou que o gelo começou a derreter. Tomando o termômetro ela aferiu novamente a temperatura do gelo, constatando que o gelo enquanto funde:",
    "options": [
      "Recebe calor, mas sua temperatura aumenta",
      "Cede calor e sua temperatura aumenta",
      "Cede calor e sua temperatura diminui",
      "Recebe calor, mas sua temperatura permanece constante",
      "Cede calor e sua temperatura permanece constante"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Durante a fusão, o calor recebido é usado para derreter o gelo, não para aquecê-lo.",
      "Por isso a temperatura permanece constante enquanto o gelo funde.",
      "Logo, recebe calor e a temperatura permanece constante: **alternativa D**"
    ]
  },
  {
    "id": 96170221,
    "code": "OBF 2017 · II · Q21",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 21,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Apesar das questões ambientais serem fortemente denunciadas na mídia,",
    "text": "Apesar das questões ambientais serem fortemente denunciadas na mídia, o homem continua utilizando a madeira para a produção de energia. Tomemos por exemplo a pequena padaria do pai do Professor Physicson. Desejando-se obter uma energia de 8,0 x 10 9 J para a produção de pães, será necessária, no mínimo, a queima de um volume de lenha igual a.............m 3. Esse tipo de lenha possui massa específica igual a 0,5 g/cm 3 e seu calor de combustão é da ordem de 1,6 x 104 J/g",
    "options": [
      "1,0",
      "0,02",
      "0,1",
      "0,2",
      "2,0"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A massa de lenha necessária é $8{,}0\\times10^{9}/1{,}6\\times10^{4}=5{,}0\\times10^{5}$ g $=500$ kg.",
      "Com massa específica $0{,}5$ g/cm³ $=500$ kg/m³, o volume é $500/500=1{,}0$ m³.",
      "Logo, o volume mínimo é 1,0 m³: **alternativa A**"
    ]
  },
  {
    "id": 96170203,
    "code": "OBF 2017 · II · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) - Qual deve ser a aceleração adquirida por um",
    "text": "(exclusiva da 1ª série) - Qual deve ser a aceleração adquirida por um corpo de massa (m), descendo um plano inclinado sem atrito, com uma velocidade inicial de 1,0 m/s, sabendo-se que ao fim do terceiro segundo de movimento, o corpo passou a ter o dobro da velocidade que possuía ao fim do primeiro segundo de movimento",
    "options": [
      "2,0 m/s2",
      "0,1 m/s2",
      "1,5 m/s2",
      "0,5 m/s2",
      "1,0 m/s2"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com velocidade inicial $1{,}0$ m/s, após $1$ s a velocidade é $1+a$ e após $3$ s é $1+3a$.",
      "A condição $1+3a=2(1+a)$ dá $a=1{,}0$ m/s².",
      "Logo, a aceleração é 1,0 m/s²: **alternativa E**"
    ]
  },
  {
    "id": 96170205,
    "code": "OBF 2017 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(exclusiva da 1ª série) - No livro “princípios matemáticos da filosofi",
    "text": "(exclusiva da 1ª série) - No livro “princípios matemáticos da filosofia natural”, escrito por Isaac Newton e publicado em 1726 (versão em Latim), relata entre suas três famosas leis do movimento, as várias medidas realizadas por astrônomos, utilizando -se de relógios de pêndulo na determinação da aceleração da gravidade, observando que os mesmos movem-se mais lentamente quando próximos à linha do equador, comparando com as medidas realizadas em Paris. Em uma dessas medidas realizadas pela expedição do astrônomo francês Pierre Couplet, que chegou à Paraíba em 1698, verificou -se que comparado a Paris (g = 9,81 m/s 2), as oscilações realizadas foram reduzidas em 125 segundos ao dia, tornando g = 9,78 m/s 2. A partir dessas informações, podemos acertadamente afirmar que:",
    "options": [
      "O período dos pêndulos testados é inversamente proporcional à raiz quadrada da aceleração da gravidade local",
      "O período dos pêndulos testados é proporcional à raiz quadrada da aceleração da gravidade local",
      "A temperatura local não influencia na determinação do período de oscilação",
      "Duplicando o comprimento de um pêndulo simples, seu período quadruplica",
      "A frequência de oscilação é inversamente proporcional à aceleração da gravidade local"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O período do pêndulo é $T=2\\pi\\sqrt{L/g}$: quanto menor o $g$, maior o período.",
      "Perto do equador o $g$ é menor e o pêndulo oscila mais devagar, como observado.",
      "Logo, o período é inversamente proporcional à raiz quadrada de $g$: **alternativa A**"
    ]
  },
  {
    "id": 96170208,
    "code": "OBF 2017 · II · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um ponto material executa um movimento circular uniforme num dado refe",
    "text": "Um ponto material executa um movimento circular uniforme num dado referencial plano. Do ponto de vista de um observador que percebe este movimento, é correto afirmar que:",
    "options": [
      "A aceleração vetorial da partícula é nula",
      "A componente normal da aceleração é nula",
      "A aceleração vetorial da partícula possui módulo constante",
      "A força que age sobre a partícula é nula",
      "O módulo da velocidade da partícula é variável"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No movimento circular uniforme, a aceleração é centrípeta, sempre apontando para o centro.",
      "Seu módulo, $v^{2}/R$, é constante, embora a direção mude.",
      "Logo, a aceleração vetorial possui módulo constante: **alternativa C**"
    ]
  },
  {
    "id": 96170209,
    "code": "OBF 2017 · II · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · II",
    "year": 2017,
    "number": 9,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Você empurra com velocidade constante um bloco retangular de madeira s",
    "text": "Você empurra com velocidade constante um bloco retangular de madeira sobre um determinado piso, aplicando-lhe uma força F1. Você decide virar o bloco de tal forma que ele fique agora com a face de menor área (duas vezes menor) sobre o piso. Nessa nova posição, para manter a mesma velocidade anterior, você deve aplicar uma força F2 que é aproximadamente:",
    "options": [
      "Quatro vezes maior que F1",
      "Quatro vezes menor que F1",
      "Igual a F1",
      "A metade de F1",
      "O dobro de F1"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ProvaNiel2Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O atrito cinético é $\\mu N$: depende do peso e das superfícies, não da área de contato.",
      "Virando o bloco, o peso é o mesmo, então a força para manter a velocidade é a mesma.",
      "Logo, $F_2$ é igual a $F_1$: **alternativa C**"
    ]
  },
  {
    "id": 96170311,
    "code": "OBF 2017 · III · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "No livro “princípios matemáticos da filosofia natural”, escrito por Is",
    "text": "No livro “princípios matemáticos da filosofia natural”, escrito por Isaac Newton e publicado em 1726 (versão em Latim), relata entre suas três famosas leis do movimento, as várias medidas realizadas por astrônomos, utilizando-se de relógios de pêndulo na determinação da aceleração da gravidade, observando que os mesmos movem -se mais lentamente quando próximos à linh a do equador, comparando com as medidas realizadas em Paris. Em uma dessas medidas realizadas pela expedição do astrônomo francês Pierre Couplet, que chegou à Paraíba em 1698, verificou -se que comparado a Paris (g = 9,81 m/s 2) as oscilações foram reduzidas em 125 ao dia, tornando g = 9,78 m/s2. A partir dessas informações, podemos acertadamente afirmar que:",
    "options": [
      "O período dos pêndulos testados é inversamente proporcional à raiz quadrada da aceleração da gravidade local",
      "O período dos pêndulos testados é proporcional à raiz quadrada da aceleração da gravidade local",
      "A temperatura local não influencia na determinação do período de oscilação",
      "Duplicando o comprimento de um pêndulo simples, seu período quadruplica",
      "A frequência de oscilação é inversamente proporcional a aceleração da gravidade local"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O período do pêndulo é $T=2\\pi\\sqrt{L/g}$: quanto menor o $g$, maior o período.",
      "Perto do equador o $g$ é menor e o pêndulo oscila mais devagar, como observado.",
      "Logo, o período é inversamente proporcional à raiz quadrada de $g$: **alternativa A**"
    ]
  },
  {
    "id": 96170312,
    "code": "OBF 2017 · III · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Dois homens A e B carregam uma carga de 198,0 kg, por meio de uma barr",
    "text": "Dois homens A e B carregam uma carga de 198,0 kg, por meio de uma barra de madeira cuja massa vale 2,0 kg. Sabe-se que a barra possui 4,0 m de comprimento e que a carga encontra-se entre os dois homens e a 1,5 m do ombro do homem A, posicionado na extremidade esquerda da barra. Sabendo -se que o homem B se encontra na extremidade direita da barra, podemos verificar que o homem A suporta uma carga maior do que B, cuja diferença em Newtons é equivalente a:",
    "options": [
      "752,5",
      "1247,5",
      "552,5",
      "495,0",
      "1237,5"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pelo equilíbrio de torques em relação a A: $R_B\\cdot4=198\\cdot1{,}5+2\\cdot2$, logo $R_B=75{,}25$ kg de carga.",
      "A suporta o restante: $200-75{,}25=124{,}75$ kg. A diferença é $49{,}5$ kg, ou seja, $495$ N.",
      "Logo, a diferença é 495,0 N: **alternativa D**"
    ]
  },
  {
    "id": 96170315,
    "code": "OBF 2017 · III · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um eletroscópio, do tipo pêndulo eletrostático, foi usado nas aulas ex",
    "text": "Um eletroscópio, do tipo pêndulo eletrostático, foi usado nas aulas experimentais de Física pelo Professor Physicson, com o objetivo de identificar se um corpo está ou não eletrizado. Nesse sentido, ao incidir um feixe de luz ultravioleta sobre a bola metálica do eletroscópio percebe-se que:",
    "options": [
      "Ela será descarregada, se possuía cargas elétricas positivas",
      "Ela será descarregada, se possuía cargas elétricas negativas",
      "Ela será carregada com cargas elétricas negativas, se estava neutro",
      "Ela será totalmente descarregada independente se estava ou não eletrizada",
      "Ela será descarregada, se estava neutro"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A luz ultravioleta arranca elétrons da bola metálica pelo efeito fotoelétrico.",
      "Se ela tinha cargas negativas, perde elétrons e se descarrega.",
      "Logo, ela será descarregada se possuía cargas negativas: **alternativa B**"
    ]
  },
  {
    "id": 96170317,
    "code": "OBF 2017 · III · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 17,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Durante uma seção de Fisioterapia, a fisioterapeuta usa um aparelho ch",
    "text": "Durante uma seção de Fisioterapia, a fisioterapeuta usa um aparelho chamado de Tens, que se utiliza de uma corrente galvânica de baixa intensidade, com o objetivo de produzir entre dois pontos fixos do braço do paciente, fibrilações musculares de contração e distensão, capaz de vascularizar a área, amenizando a dor muscular. Considerando que a corrente elétrica produzida no local seja da ordem de 0,3 A e que o tratamento dure 10,0 min, identifique o número de elétrons que atravessam o músculo deste paciente , no intervalo de tempo considerado",
    "options": [
      "1,25 x 10-19 elétrons",
      "4,12 x 1018 elétrons",
      "11,25 x 1020 elétrons",
      "2,45 x 1018 elétrons",
      "5,35 x 1020 elétrons"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A carga que atravessa é $Q=it=0{,}3\\cdot600=180$ C.",
      "O número de elétrons é $n=Q/e=180/1{,}6\\times10^{-19}\\approx11{,}25\\times10^{20}$.",
      "Logo, atravessam cerca de $11{,}25\\times10^{20}$ elétrons: **alternativa C**"
    ]
  },
  {
    "id": 96170318,
    "code": "OBF 2017 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 18,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Os Físicos Biot e Savart publicaram um trabalho que explicavam que qua",
    "text": "Os Físicos Biot e Savart publicaram um trabalho que explicavam que quando dois fios longos, retilíneos e paralelos entre si, eram percorridos por correntes elétricas, haveri a uma força de interação entre eles, produzidas por ação mútua dos campos magnéticos ali produzidos. Assim: I. Haverá uma força de atração entre os fios, quando em cada um deles circular uma corrente elétrica com mesmo sentido; II. Haverá uma força de repulsã o entre os fios, quando em cada um deles circular uma corrente elétrica com mesmo sentido; F III. A intensidade do campo magnético resultante no ponto A, equidistante entre os fios, é igual a zero se a corrente elétrica circulante em cada condutor possui mesmo sentido e mesma intensidade; IV. A intensidade do campo magnético resultante no ponto A, equidistante entre os fios, é diferente de zero, pois as correntes elétricas circulantes em cada condutor têm mesmo sentidos. As justificativas apresentadas nas proposições sugerem acertadamente que:",
    "options": [
      "Apenas I está correta",
      "I e IV estão corretas",
      "Todas estão corretas",
      "Todas estão falsas",
      "I e III estão corretas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Correntes no mesmo sentido em fios paralelos se atraem: a proposição I é verdadeira.",
      "No ponto médio entre eles, os campos magnéticos têm sentidos opostos e se cancelam: a III também é verdadeira.",
      "Logo, I e III estão corretas: **alternativa E**"
    ]
  },
  {
    "id": 96170319,
    "code": "OBF 2017 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 19,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Identifique, entre as proposições a seguir, aquela que apresenta equív",
    "text": "Identifique, entre as proposições a seguir, aquela que apresenta equívoco ou inadequação conceitual:",
    "options": [
      "Se dobrarmos ao mesmo tempo o número de espiras e o comprimento de uma bobina do tipo solenoide, manteremos inalterado o valor do campo magnético no centro da mesma",
      "Dois fios longos e paralelos se atraem quando estão passando por eles corrent es elétricas no mesmo sentido",
      "A intensidade do campo magnético no centro de uma espira circular só depende do número de espiras que a envolve, independente do seu raio,",
      "Ao se dividir um imã em três pedaços formam-se três novos imãs",
      "O polo norte de um imã tende a alinhar -se com o sul magnético da Terra, que corresponde ao norte geográfico da Terra"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O campo no centro de uma espira é $B=\\mu_0 Ni/(2R)$: depende também do raio $R$.",
      "Dizer que ele independe do raio é o equívoco conceitual.",
      "Logo, a proposição com equívoco é a C: **alternativa C**"
    ]
  },
  {
    "id": 96170320,
    "code": "OBF 2017 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 20,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "A um marceneiro foi solicitado que fizesse uma roda de madeira com 100",
    "text": "A um marceneiro foi solicitado que fizesse uma roda de madeira com 100,0 cm de diâmetro para que fosse adaptada em um anel de ferro com 5,0 mm menor que o diâmetro da roda. Para essa adaptação, foi-se necessário aquecer em um forno o anel de ferro, cujo coeficiente de dilatação linear vale 12 x 10 -6 0C-1. Assim, considerando que a temperatura no ambiente da marcenaria fosse de 30 ,0 0C, de quanto deveria ser, aproximadamente, a temperatura final do anel, para que a adaptação fosse bem sucedida?",
    "options": [
      "430,0 0C",
      "450,0 0C",
      "530,0 0C",
      "390,0 0C",
      "405,0 0C OLIMPÍADA BRASILEIRA DE FÍSICA – 2017 NÍVEL III Ensino Médio - 3ª Série Ensino Técnico – 4ª série"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O anel precisa dilatar $5{,}0$ mm em um diâmetro de cerca de $1.000$ mm: $\\Delta T=\\Delta D/(D\\alpha)=5/(1000\\cdot12\\times10^{-6})\\approx417^{\\circ}$C.",
      "Somando aos $30^{\\circ}$C do ambiente, a temperatura final é cerca de $450^{\\circ}$C.",
      "Logo, aproximadamente 450,0 °C: **alternativa B**"
    ]
  },
  {
    "id": 96170303,
    "code": "OBF 2017 · III · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Uma lâmpada de aquecimento, com uma potência nominal de 54,0 W foi sub",
    "text": "Uma lâmpada de aquecimento, com uma potência nominal de 54,0 W foi subm ersa em um calorímetro transparente que contém 650,0 cm 3 de água. Verificou-se que em 3,0 minutos a temperatura da água no calorímetro aumentou de 3,4 0C. Diante dessa situação, marque a alternativa que expressa corretamente que apenas........... calorias foi aproveitada para aquecimento da água e que o restante.............calorias foi emitida ao exterior em forma de energia luminosa",
    "options": [
      "2430,0 e 220,0",
      "2210,0 e 110,0",
      "2430,0 e 110,0",
      "2210,0 e 220,0",
      "4230,0 e 440,0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água absorveu $Q=650\\cdot1\\cdot3{,}4=2.210$ cal.",
      "A lâmpada forneceu $54\\cdot180=9.720$ J $=2.430$ cal. A diferença, $220$ cal, saiu como luz.",
      "Logo, foram aproveitadas 2.210,0 cal e emitidas 220,0 cal: **alternativa D**"
    ]
  },
  {
    "id": 96170305,
    "code": "OBF 2017 · III · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 5,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "O Professor Physicson propôs aos seus alunos um experimento em que um",
    "text": "O Professor Physicson propôs aos seus alunos um experimento em que um aparelho elétrico, a exemplo de um chuveiro elétrico, com te nsão nominal ou d.d.p de 220,0 V , necessita de um reparo, a fim de ser utilizado em uma d.d.p equivalente a 110,0 V , sem que sua potência seja alterada. Nesse caso, podemos acertadamente sugerir ao Professor que:",
    "options": [
      "Troque a resistência por outra quatro vezes maior",
      "Não precisa se preocupar, pois neste caso a corrente não deverá ser alterada",
      "Troque a resistência por outra quatro vezes menor",
      "O reparo deve ser em termo da corrente elétrica que deverá ser duas vezes menor",
      "Não precisa se preocupar, pois as potências não foram alteradas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A potência é $P=V^{2}/R$: se a tensão cai pela metade, $V^{2}$ cai a um quarto.",
      "Para manter a mesma potência, a resistência também deve cair a um quarto, ou seja, ser quatro vezes menor.",
      "Logo, troque por uma resistência quatro vezes menor: **alternativa C**"
    ]
  },
  {
    "id": 96170307,
    "code": "OBF 2017 · III · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 7,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Um elétron penetra em um condensador plano, paralelamente as suas lâmi",
    "text": "Um elétron penetra em um condensador plano, paralelamente as suas lâminas de 15,0 cm de comprimento e a uma distância de 4,0 cm da lâmina carregada positivamente. Sabendo -se que a intensidade do campo elétrico no condensador é constante e igual a 500 v/m, determine o tempo gasto e m valores aproximados, para que o elétron caia sobre a extremidade final da lâmina. Despreze a ação do campo gravitacional",
    "options": [
      "9,0 x 10-8 s",
      "8,0 x 10-8 s",
      "30,0 x 10-8 s",
      "90 x 10-8 s",
      "3,0 x 10-8 s"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O campo acelera o elétron transversalmente com $a=eE/m\\approx8{,}8\\times10^{13}$ m/s².",
      "Para percorrer $4{,}0$ cm até a lâmina: $t=\\sqrt{2\\cdot0{,}04/a}\\approx3{,}0\\times10^{-8}$ s.",
      "Logo, o tempo gasto é aproximadamente $3{,}0\\times10^{-8}$ s: **alternativa E**"
    ]
  },
  {
    "id": 96170308,
    "code": "OBF 2017 · III · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2017",
    "phase": "1ª fase · III",
    "year": 2017,
    "number": 8,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Quatro cargas elétricas de iguais intensidades, de valor (q) cada uma,",
    "text": "Quatro cargas elétricas de iguais intensidades, de valor (q) cada uma, encontram-se situadas nos vértices de um quadrado de lado (L). Qual a intensidade da carga (Q), de sinal contrário, que será necessário colocar no centro do quadrado, para que todo o sistema de cargas se encontre em equilíbrio?",
    "options": [
      "( 𝑞 2) (2√2 + 1)",
      "( 𝑞 4) (2√2 + 1)",
      "( 𝑞 4) (√2 + 1)",
      "( 𝑞 2) (√2 + 1)",
      "( 𝑞 4) (√2 − 1)"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "ProvaNivel3Fase1final2017b.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para uma carga do vértice ficar em equilíbrio, a atração da carga central deve compensar as repulsões das outras três.",
      "Somando as componentes ao longo da diagonal, obtém-se $Q=(q/4)(2\\sqrt{2}+1)$, com sinal contrário ao de $q$.",
      "Logo, a carga central deve ser $(q/4)(2\\sqrt{2}+1)$: **alternativa B**"
    ]
  },
  {
    "id": 96180101,
    "code": "OBF 2018 · I · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Conhecer as ciências a partir dos seus contextos históricos enriquece",
    "text": "Conhecer as ciências a partir dos seus contextos históricos enriquece a compreensão conceitual, motivando e despertando estudantes e professores para uma aprendizagem mais significativa, ao mesmo tempo em que mostra que a evolução dos fatos que hoje sabemos não foi pensada do dia para noite, mas que passaram por refutações, discórdias, até ser cientificamente aceita. Você já deve ter se perguntado a respeito de como foi possível medir o diâmetro da terra, a velocidade do som, a distância entre as estrelas, a existência do átomo, a equivalência entre energia e matéria e que a terra gira em torno de si mesma? Quem foram os responsáveis por esses experimentos que permitiram A partir desse contexto, indicamos alguns cientistas importantes que talvez você já ouviu falar sobre eles. Identifique, nas proposições seguintes, nomes de pessoas que contribuíram significativamente para o desenvolvimento da física",
    "options": [
      "Einstein, Galileu, Newton, Joule, Faraday",
      "Einstein, Galileu, Darwin, Goethe, Joule",
      "Joule, Newton, Planck, Pasteur, Einstein",
      "Planck, Newton, Lineu, Bohr, Fermi",
      "Henry, Lenz, Sabin, Heisenberg, Bohr"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Einstein, Galileu, Newton, Joule e Faraday são todos nomes centrais da Física.",
      "As outras listas misturam nomes de outras áreas, como Darwin, Goethe, Pasteur, Lineu e Sabin.",
      "Logo, a lista só de físicos é essa: **alternativa A**"
    ]
  },
  {
    "id": 96180112,
    "code": "OBF 2018 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante a exibição de um vídeo em sala de aula sobre paraquedismo, o p",
    "text": "Durante a exibição de um vídeo em sala de aula sobre paraquedismo, o professor Physicson explicou aos seus alunos sobre os diversos parâmetros que devem ser levados em consideração no efeito que a resistência do ar produz sobre corpos em movimento, em especial sobre o conjunto Paraquedas e o paraquedista. A expressão que define esses parâmetros é dada por F = k v2, onde (F) representa a força de resistência oferecida pelo ar sobre o corpo em movimento, (v) é a velocidade do corpo imerso nesse fluido e (k) representa uma constante que depende de outros fatores como Área de contato do corpo com o ar, coeficiente de arrasto, etc. A partir de uma análise dimensional, pode-se garantir que essa constante (k) possui a seguinte unidade de medida:",
    "options": [
      "Kg.m",
      "m/s",
      "J/s",
      "N.s",
      "Kg/m"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "De $F=kv^{2}$, $k=F/v^{2}$: unidade de força dividida por velocidade ao quadrado.",
      "Isso dá $(kg\\cdot m/s^{2})/(m^{2}/s^{2})=kg/m$.",
      "Logo, a unidade de $k$ é kg/m: **alternativa E**"
    ]
  },
  {
    "id": 96180116,
    "code": "OBF 2018 · I · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Ainda durante as aulas sobre as leis de Newton, o professor formou doi",
    "text": "Ainda durante as aulas sobre as leis de Newton, o professor formou dois grupos com quatro alunos extremidades da corda, com massa desprezível, o professor colocou o grupo A e, na outra extremidade, o grupo B. O grupo A conseguiu arrastar o grupo B, vencendo a batalha. Dos vários comentários realizados e tomando as leis de Newton como referência, identifique a(s) proposição(ões) que explica(m), adequadamente, a brincadeira realizada. I. O grupo A exerceu mais força na corda do que o grupo B II. O grupo A exerceu mais força sobre o solo do que o grupo B III. A força resultante sobre a corda é nula",
    "options": [
      "II e III estão corretas",
      "Apenas a II está correta",
      "I e III estão corretas",
      "Apenas III está correta",
      "Todas estão corretas"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na corda, as forças dos dois grupos são iguais e opostas: a resultante sobre a corda é nula.",
      "Quem vence é quem empurra o solo com mais força e recebe maior atrito de volta.",
      "Logo, II e III estão corretas: **alternativa A**"
    ]
  },
  {
    "id": 96180117,
    "code": "OBF 2018 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 17,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um carro com massa (m) desloca-se em linha reta com uma aceleração máx",
    "text": "Um carro com massa (m) desloca-se em linha reta com uma aceleração máxima de 3,0 m/s2. Para que esse carro reboque um segundo carro com o dobro de sua massa e em linha reta, realizando o mesmo trabalho, deverá ter uma aceleração máxima de:",
    "options": [
      "3,0 m/s2",
      "1,5 m/s2",
      "2,5 m/s2",
      "1,0 m/s2",
      "6,0 m/s2"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com a mesma força máxima, a aceleração é inversamente proporcional à massa total.",
      "Rebocando o dobro da massa, a massa total triplica e a aceleração cai a um terço: $1{,}0$ m/s².",
      "Logo, a aceleração máxima será 1,0 m/s²: **alternativa D**"
    ]
  },
  {
    "id": 96180104,
    "code": "OBF 2018 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A altura do primeiro satélite artificial, o Sputnick, lançado pela Uni",
    "text": "A altura do primeiro satélite artificial, o Sputnick, lançado pela União Soviética em 1957, alcançava uma altura máxima de 950,0 km. Hoje, a altura de um satélite estacionário, tipo Intelsat, é de, aproximadamente, 36000,0 km. Sabendo-se que as velocidades da luz e do som no ar, são respectivamente, iguais a 3,0 x 108 m/s e 340,0 m/s, podemos afirmar acertadamente que o tempo em segundos, aproximadamente, que decorre entre o instante que você fala por celular, via satélite, com seu amigo e o instante em que ele ouve sua voz, vale:",
    "options": [
      "0,60",
      "0,24",
      "0,48",
      "0,12",
      "0,36"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O sinal sobe até o satélite estacionário e desce: percorre $2\\cdot36.000=72.000$ km à velocidade da luz.",
      "O tempo é $72.000/300.000=0{,}24$ s.",
      "Logo, o atraso é de aproximadamente 0,24 s: **alternativa B**"
    ]
  },
  {
    "id": 96180105,
    "code": "OBF 2018 · I · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "O Professor Physicson dirige seu carro numa estrada plana e reta, mant",
    "text": "O Professor Physicson dirige seu carro numa estrada plana e reta, mantendo-se a 72,0 km/h. Uma cerca longa, com postes espaçados em 4,0 m margeia esta estrada. Tomando o automóvel como referencial, pode-se afirmar corretamente que o número de postes que passam pelo carro, por segundo, é de:",
    "options": [
      "3 a 4",
      "7 a 8",
      "20 a 21",
      "5 a 6",
      "72 a 73"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$72$ km/h são $20$ m/s. Com postes a cada $4{,}0$ m, passam $20/4=5$ postes por segundo.",
      "Contando o poste inicial, são de 5 a 6 postes por segundo.",
      "Logo, passam de 5 a 6 postes por segundo: **alternativa D**"
    ]
  },
  {
    "id": 96180106,
    "code": "OBF 2018 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um observador A, em cima da carroceria de um caminhão que se desloca e",
    "text": "Um observador A, em cima da carroceria de um caminhão que se desloca em linha reta com uma velocidade constante de 10,0 m/s, lança verticalmente para cima uma pedra. Nesse instante, outro observador B, sentado à margem da estrada, vê o caminhão passar, observando o lançamento da pedra. Desprezando-se todas as resistências que atuam sobre a pedra lançada, é possível afirmar-se que os valores das velocidades da pedra quando ela atinge o ponto mais alto de sua trajetória, em relação a cada observador, vale respectivamente:",
    "options": [
      "VA = 0 e VB = 10,0 m/s",
      "VA = 10,0 m/s e VB = 10,0 m/s",
      "VA = 0 e VB = 0",
      "VA = 10,0 m/s e VB = 0",
      "VA = 0 e VB = 5,0 m/s"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para quem está no caminhão, a pedra só sobe e desce: no topo, sua velocidade é nula.",
      "Para quem está na estrada, a pedra mantém os $10{,}0$ m/s horizontais do caminhão.",
      "Logo, $V_A=0$ e $V_B=10{,}0$ m/s: **alternativa A**"
    ]
  },
  {
    "id": 96180108,
    "code": "OBF 2018 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um dos grandes problemas descritos pela legislação brasileira para a r",
    "text": "Um dos grandes problemas descritos pela legislação brasileira para a renovação da Carteira Nacional de Habilitação (CNH) para idosos, acima de 65 anos, refere-se ao tempo de reação dos mesmos. Como sabemos, o tempo médio de reação de um motorista é da ordem de 0,7 s (tempo de reação é o intervalo entre a percepção do sinal vermelho, por exemplo, e o momento de apertar os freios). Se um automóvel pode ser desacelerado a razão de 5,0 m/s2, de quanto seria a distância percorrida entre a percepção do sinal vermelho e a parada do carro que trafega com uma velocidade de 36,0 km/h?",
    "options": [
      "10,0 m",
      "7,0 m",
      "6,5 m",
      "13,0 m",
      "17,0 m"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$36$ km/h são $10$ m/s. No tempo de reação, o carro anda $10\\cdot0{,}7=7$ m.",
      "Freando a $5{,}0$ m/s², ele para em $v^{2}/(2a)=100/10=10$ m. Total: $17$ m.",
      "Logo, a distância total é 17,0 m: **alternativa E**"
    ]
  },
  {
    "id": 96180109,
    "code": "OBF 2018 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · I",
    "year": 2018,
    "number": 9,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um curioso estudante de engenharia aferiu as três dimensões de uma res",
    "text": "Um curioso estudante de engenharia aferiu as três dimensões de uma resma (500 folhas) de papel ofício, do tipo A4, encontrando os seguintes valores: 210 mm para a largura, 29,7 cm para o comprimento e 5,2 cm de espessura. Desejando medir o volume de uma folha, um estudante encontrou, aproximadamente, em cm3:",
    "options": [
      "64,9",
      "8,68",
      "86,6",
      "6,49",
      "88,6"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF-2018-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O volume da resma é $21\\cdot29{,}7\\cdot5{,}2\\approx3.243$ cm³.",
      "Dividindo por $500$ folhas, cada folha tem cerca de $6{,}49$ cm³.",
      "Logo, o volume de uma folha é aproximadamente 6,49 cm³: **alternativa D**"
    ]
  },
  {
    "id": 96180201,
    "code": "OBF 2018 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1a série) Um dos grandes problemas descritos pela legisl",
    "text": "(Exclusiva da 1a série) Um dos grandes problemas descritos pela legislação brasileira para a renovação da Carteira Nacional de Habilitação (CNH) para idosos, acima de 65 anos, refere-se ao tempo de reação dos mesmos. Como sabemos, o tempo médio de reação de um motorista é da ordem de 0,7 s (tempo de reação é o intervalo entre a percepção do sinal vermelho, por exemplo, e o momento de apertar os freios). Se um automóvel pode ser desacelerado a razão de 5,0 m/s2, de quanto seria a distância percorrida entre a percepção do sinal vermelho e a parada do carro que vinha com uma velocidade de 36,0 km/h?",
    "options": [
      "10,0 m",
      "17,0 m",
      "7,0 m",
      "6,5 m",
      "13,0 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$36$ km/h são $10$ m/s. No tempo de reação, o carro anda $10\\cdot0{,}7=7$ m.",
      "Freando a $5{,}0$ m/s², ele para em $v^{2}/(2a)=100/10=10$ m. Total: $17$ m.",
      "Logo, a distância total é 17,0 m: **alternativa B**"
    ]
  },
  {
    "id": 96180210,
    "code": "OBF 2018 · II · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As situações que se seguem descrevem processos diferentes de aquecimen",
    "text": "As situações que se seguem descrevem processos diferentes de aquecimento e que sugerem explicações cientificas a partir do que aprendemos nas aulas de física, Vejamos: Situação I Esfregar uma mão na outra aquece as duas; Situação II Uma batata colocada dentro de uma panela de água fervente se aquece; Situação III Uma resistência elétrica aquece a água que passa pelo chuveiro elétrico; Situação IV A temperatura da água colocada dentro de uma garrafa térmica é aumentada quando a garrafa é agitada vigorosamente. As situações em que ocorre passagem de calor de um corpo para o outro são:",
    "options": [
      "I, II, III e IV",
      "I, II e IV",
      "II e III",
      "I e IV",
      "II, III e IV"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na situação II, o calor passa da água fervente para a batata. Na III, a resistência aquece a água do chuveiro.",
      "Esfregar as mãos e agitar a garrafa aquecem por trabalho, não por passagem de calor.",
      "Logo, há passagem de calor em II e III: **alternativa C**"
    ]
  },
  {
    "id": 96180211,
    "code": "OBF 2018 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante a exibição de um vídeo em sala de aula sobre paraquedismo, o p",
    "text": "Durante a exibição de um vídeo em sala de aula sobre paraquedismo, o professor Physicson explicou aos seus alunos sobre os diversos parâmetros que devem ser levados em consideração no efeito que a resistência do ar produz sobre corpos em movimento, em especial sobre o conjunto Paraquedas e o paraquedista. A expressão que define esses parâmetros é dada por F = k v2, onde (F) representa a força de resistência oferecida pelo ar sobre o corpo em movimento, (v) é a velocidade do corpo imerso nesse fluido e (k) representa uma constante que depende de outros fatores como Área de contato do corpo com o ar, coeficiente de arrasto, etc. A partir de uma análise dimensional, pode-se garantir que essa constante (k) possui a seguinte unidade de medida:",
    "options": [
      "Kg.m",
      "m/s",
      "J/s",
      "N.s",
      "Kg/m"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "De $F=kv^{2}$, $k=F/v^{2}$: unidade de força dividida por velocidade ao quadrado.",
      "Isso dá $(kg\\cdot m/s^{2})/(m^{2}/s^{2})=kg/m$.",
      "Logo, a unidade de $k$ é kg/m: **alternativa E**"
    ]
  },
  {
    "id": 96180213,
    "code": "OBF 2018 · II · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante uma consulta com seu oftalmologista, o estudante foi informado",
    "text": "Durante uma consulta com seu oftalmologista, o estudante foi informado que tinha miopia e que deveria usar óculos. Ao explicar sobre a miopia, o médico acrescentou que o globo ocular é muito alongado em relação ao poder de refração do sistema ótico e os raios de luz que são refletidos por um objeto convergem a um plano anterior à retina. Ele ressalta ainda que essa anomalia é hereditária e que para a sua correção podem ser empregadas técnicas cirúrgicas ou correção através de lentes (óculos ou lentes de contato). Dando preferência ao uso das lentes, podemos acertadamente afirmar que",
    "options": [
      "São lentes do tipo convergentes",
      "Elas têm a parte central mais espessa do que os bordos",
      "Colocadas em frente a um feixe de luz solar elas fazem convergir à luz para um papel, esquentando-o",
      "Elas formam imagens virtuais na retina e que são menores do que o objeto",
      "Elas podem ser usadas para ampliar um objeto, substituindo uma lupa"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A miopia é corrigida com lentes divergentes, mais finas no centro.",
      "Elas formam uma imagem virtual e menor do objeto, que o olho míope consegue focar na retina.",
      "Logo, elas formam imagens virtuais menores que o objeto: **alternativa D**"
    ]
  },
  {
    "id": 96180214,
    "code": "OBF 2018 · II · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As proposições a seguir apresentam situações relativas aos conceitos c",
    "text": "As proposições a seguir apresentam situações relativas aos conceitos científicos da óptica clássica, apenas uma apresenta inadequação conceitual. Identifique-a:",
    "options": [
      "A parte côncava de uma colher pode formar imagem tanto direta quanto invertida de um objeto",
      "Um menino nas margens de um lago observa sua própria imagem. Esta imagem é formada pela refração dos raios luminosos ao penetrarem na água",
      "Olhando na parte convexa de uma colher um menino verá sua imagem diminuída",
      "É possível a um menino enxergar todo o seu corpo em um espelho plano, preso a uma parede, mesmo que o tamanho do espelho seja menor do que o corpo do menino",
      "Um espelho cilíndrico (objeto metálico polido de forma cilíndrica) forma imagem deformada de um objeto"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A imagem no lago é formada por reflexão da luz na superfície da água, como num espelho.",
      "Dizer que ela se forma por refração é a inadequação conceitual.",
      "Logo, a proposição inadequada é a B: **alternativa B**"
    ]
  },
  {
    "id": 96180217,
    "code": "OBF 2018 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A altura do primeiro satélite artificial, o Sputnick, lançado pela Uni",
    "text": "A altura do primeiro satélite artificial, o Sputnick, lançado pela União Soviética em 1957, alcançava uma altura máxima de 950,0km. Hoje, a altura de um satélite estacionário, tipo Intelsat, é de, aproximadamente, 36000,0km. Sabendo-se que as velocidades da luz e do som no ar, são respectivamente, iguais a 3,0 x 108m/s e 340,0m/s, podemos afirmar acertadamente que o tempo em segundos, aproximadamente, que decorre entre o instante que você fala por celular, via satélite, com seu amigo e o instante em que ele ouve sua voz, vale:",
    "options": [
      "0,24",
      "0,48",
      "0,12",
      "0,60",
      "0,36"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O sinal sobe até o satélite estacionário e desce: percorre $2\\cdot36.000=72.000$ km à velocidade da luz.",
      "O tempo é $72.000/300.000=0{,}24$ s.",
      "Logo, o atraso é de aproximadamente 0,24 s: **alternativa A**"
    ]
  },
  {
    "id": 96180219,
    "code": "OBF 2018 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 19,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um observador A, em cima da carroceria de um caminhão que se desloca e",
    "text": "Um observador A, em cima da carroceria de um caminhão que se desloca em linha reta com uma velocidade constante de 10,0 m/s, lança verticalmente para cima uma pedra. Nesse instante, outro observador B, sentado à margem da estrada, vê o caminhão passar, observando o lançamento da pedra. Desprezando-se todas as resistências que atuam sobre a pedra lançada, é possível afirmar-se que os valores das velocidades da pedra quando ela atinge o ponto mais alto de sua trajetória, em relação a cada observador, vale, respectivamente:",
    "options": [
      "VA = 10,0m/s e VB = 10,0 m/s",
      "VA = 0 e VB = 0",
      "VA = 10,0m/s e VB = 0",
      "VA = 0 e VB = 10,0m/s",
      "VA = 0 e VB = 5,0m/s"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para quem está no caminhão, a pedra só sobe e desce: no topo, sua velocidade é nula.",
      "Para quem está na estrada, a pedra mantém os $10{,}0$ m/s horizontais do caminhão.",
      "Logo, $V_A=0$ e $V_B=10{,}0$ m/s: **alternativa D**"
    ]
  },
  {
    "id": 96180220,
    "code": "OBF 2018 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "O Professor Physicson, durante suas aulas sobre hidrostática, utilizou",
    "text": "O Professor Physicson, durante suas aulas sobre hidrostática, utilizou-se de uma pequena bola de isopor, colocando-a no fundo de um pequeno aquário de vidro transparente, contento água. Após explicar sobre a força (empuxo) que os líquidos exercem sobre corpos mergulhados, ele solta a bola de isopor e pergunta aos seus ávidos alunos: Porque a bola de isopor sobe até a superfície? Dentre os vários questionamentos que este experimento proporciona, escolha a opção correta que explica tal situação:",
    "options": [
      "A pressão, no fundo do aquário, é menor do que na superfície",
      "O empuxo sobre a bola é menor do que o peso dela",
      "O isopor é mais leve",
      "O empuxo sobre a bola aumenta à medida que ela sobe",
      "O empuxo sobre a bola é maior do que o peso dela"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A bola de isopor é muito leve: o empuxo da água sobre ela é maior que o seu peso.",
      "A resultante para cima faz a bola subir até flutuar na superfície.",
      "Logo, o empuxo é maior que o peso dela: **alternativa E**"
    ]
  },
  {
    "id": 96180221,
    "code": "OBF 2018 · II · Q21",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 21,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Uma panela de pressão, daquelas que sua mãe usa para cozinhar mais rap",
    "text": "Uma panela de pressão, daquelas que sua mãe usa para cozinhar mais rapidamente o feijão nosso de cada dia, apresenta essa enorme vantagem sobre uma panela comum aberta, devido ao fato",
    "options": [
      "do ponto de ebulição da agua que envolve o feijão, na panela de pressão, ser superior a 100 0C",
      "das paredes da panela de pressão ser espessa, conservando, por muito tempo, o calor em seu interior",
      "da temperatura de ebulição dos líquidos no interior da panela de pressão ser reduzida",
      "do aumento da temperatura reduzir a pressão no interior da panela de pressão, facilitando a expansão dos alimentos",
      "da pressão comprimir os alimentos, facilitando o cozimento"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na panela de pressão, a pressão interna maior eleva o ponto de ebulição da água para acima de $100^{\\circ}$C.",
      "Com água e vapor mais quentes, o feijão cozinha mais rápido.",
      "Logo, a vantagem é o ponto de ebulição superior a 100 °C: **alternativa A**"
    ]
  },
  {
    "id": 96180223,
    "code": "OBF 2018 · II · Q23",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 23,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Para brincar de pula-pula, duas meninas A e B utilizaram duas cordas c",
    "text": "Para brincar de pula-pula, duas meninas A e B utilizaram duas cordas com mesmo comprimento e espessuras diferentes, conectando-as e formando uma única corda comprida. A partir de uma das extremidades, a menina A produziu uma onda, que se deslocou até a menina B, passando pelo ponto onde as cordas estão conectadas. A partir dessas informações, podemos concluir acertadamente que a onda que chega a menina B possui a(o) mesma(o)",
    "options": [
      "velocidade de propagação",
      "frequência e período de vibração",
      "comprimento de onda",
      "velocidade de propagação e comprimento de onda",
      "frequência e velocidade de propagação"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao passar de uma corda para outra, a onda mantém a frequência e o período impostos pela fonte.",
      "O que muda é a velocidade de propagação e, com ela, o comprimento de onda.",
      "Logo, a onda chega com a mesma frequência e período: **alternativa B**"
    ]
  },
  {
    "id": 96180224,
    "code": "OBF 2018 · II · Q24",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 24,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Para explicar sobre o processo de conservação e transferência de energ",
    "text": "Para explicar sobre o processo de conservação e transferência de energia entre corpos, uma pessoa realiza três atividades sobre um corpo de massa (m), transferindo-lhe as energias E1, E2 e E3, respectivamente: I. Elevar o corpo a uma altura de 1,0 m acima do solo; II. Lançar o corpo, a partir do repouso, sobre um plano horizontal sem atrito, variando sua velocidade para 1,0 m/s; III. Aplicar-lhe uma força constante, produzindo um deslocamento de 1,0 m ao longo de um plano horizontal, sem atrito, com aceleração constante de 1,0 m/s2 . Identifique a alternativa que melhor expressa à relação entre as energias transferidas ao corpo durante estas atividades é:",
    "options": [
      "E3 > E2 > E1",
      "E1 > E3 > E2",
      "E3 > E1 > E2",
      "E1 > E2 > E3",
      "E2 > E3 > E1"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Elevar $1{,}0$ m transfere $E_1=mg\\cdot1=10m$. Lançar a $1{,}0$ m/s transfere $E_2=\\frac{1}{2}m$.",
      "Acelerar a $1{,}0$ m/s² por $1{,}0$ m transfere $E_3=m\\cdot1\\cdot1=m$. Assim, $E_1>E_3>E_2$.",
      "Logo, a relação é $E_1>E_3>E_2$: **alternativa B**"
    ]
  },
  {
    "id": 96180203,
    "code": "OBF 2018 · II · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1a série) Dois alunos do Professor Physicson, após a sua",
    "text": "(Exclusiva da 1a série) Dois alunos do Professor Physicson, após a sua aula sobre lançamento vertical de corpos, discutem sobre a seguinte situação: Se você lança para cima, verticalmente, a bola 1 com uma velocidade de 2,0 m/s e eu lanço para baixo, também verticalmente, a bola 2, com a mesma velocidade, qual das bolas, com mesmo diâmetro e sem resistência do ar, terá a maior componente vertical de velocidade ao chegar ao solo?",
    "options": [
      "As duas bolas chegarão ao solo com módulos diferentes de velocidade vertical, se suas massas forem diferentes",
      "A bola 1",
      "As duas bolas chegarão ao solo com o mesmo módulo de velocidade vertical, independente de suas massas",
      "A bola 2",
      "Impossível saber se não for definida a massa das bolas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Sem resistência do ar, a bola lançada para cima volta ao ponto de lançamento com a mesma velocidade de $2{,}0$ m/s para baixo.",
      "A partir daí, as duas caem do mesmo jeito e chegam ao solo com a mesma velocidade, independente da massa.",
      "Logo, as duas chegam com o mesmo módulo de velocidade vertical: **alternativa C**"
    ]
  },
  {
    "id": 96180205,
    "code": "OBF 2018 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · II",
    "year": 2018,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1a série) Em 1687, Isaac Newton publicou sua grande obra",
    "text": "(Exclusiva da 1a série) Em 1687, Isaac Newton publicou sua grande obra da mecânica clássica, Os Princípios Matemáticos da Filosofia Natural. Dividida em três volumes, é provavelmente o livro de ciências naturais de maior influencia já publicado. Em um dos volumes, ele descreve sobre o movimento dos corpos (De motu corporum), estabelecendo assim sua primeira lei ou Princípio da Inércia. Esta lei fundamenta que",
    "options": [
      "todo ponto material mecanicamente isolado tem velocidade vetorial constante",
      "todo ponto material mecanicamente isolado ou está em repouso ou em movimento retilíneo",
      "todo ponto material mecanicamente isolado ou está em repouso ou em movimento circular e uniforme",
      "livre da ação de forças externas todo ponto material isolado tem velocidade vetorial nula",
      "livre da ação de forças externas todo ponto material isolado tem velocidade escalar nula"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2018-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A primeira lei de Newton diz que, sem força resultante, a velocidade vetorial não muda.",
      "Isso inclui o repouso como caso particular de velocidade constante.",
      "Logo, todo ponto material isolado tem velocidade vetorial constante: **alternativa A**"
    ]
  },
  {
    "id": 96180310,
    "code": "OBF 2018 · III · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 10,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "A força eletromotriz induzida em uma espira circular será",
    "text": "A força eletromotriz induzida em uma espira circular será:",
    "options": [
      "Nula, quando o fluxo magnético que a travessa espira for constante",
      "Inversamente proporcional à variação do fluxo magnético com o tempo",
      "Tanto menor quanto maior for a resistência da espira",
      "No mesmo sentido da variação do fluxo magnético",
      "Tanto maior quanto menor for a resistência da espira"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela lei de Faraday, a fem induzida é proporcional à variação do fluxo magnético no tempo.",
      "Se o fluxo é constante, não há variação e a fem é nula.",
      "Logo, a fem será nula com fluxo constante: **alternativa A**"
    ]
  },
  {
    "id": 96180314,
    "code": "OBF 2018 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Durante uma animada aula de física, os alunos perceberam que em um det",
    "text": "Durante uma animada aula de física, os alunos perceberam que em um determinado instante uma das lâmpadas se apagou, enquanto as outras, ligadas ao mesmo interruptor, permaneceram acessas. Esse fato foi o suficiente para que o Professor promovesse uma série de discussões, formulando três hipóteses: I. Se apenas uma das lâmpadas se apagou elas estão ligadas em paralelo; II. Se o defeito fosse no interruptor todas as lâmpadas se apagariam; III. Se as lâmpadas estivessem s outras não acenderiam. A alternativa que apresenta as hipóteses corretas é:",
    "options": [
      "I, II e III",
      "Somente I e II",
      "Somente II e III",
      "Somente I",
      "Somente II"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Se só uma lâmpada apagou, elas estão em paralelo: cada uma tem seu caminho independente.",
      "Se o defeito fosse no interruptor, todas apagariam; em série, uma queimada apagaria as demais.",
      "Logo, I, II e III estão corretas: **alternativa A**"
    ]
  },
  {
    "id": 96180318,
    "code": "OBF 2018 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um dos grandes problemas descritos pela legislação brasileira para a r",
    "text": "Um dos grandes problemas descritos pela legislação brasileira para a renovação da Carteira Nacional de Habilitação (CNH) para idosos, acima de 65 anos, refere-se ao tempo de reação dos mesmos. Como sabemos, o tempo médio de reação de um motorista é da ordem de 0,7 s (tempo de reação é o intervalo entre a percepção do sinal vermelho, por exemplo, e o momento de apertar os freios). Se um automóvel pode ser desacelerado a razão de 5,0 m/s2, de quanto seria a distância percorrida entre a percepção do sinal vermelho e a parada do carro que vinha com uma velocidade de 36,0 km/h?",
    "options": [
      "10,0 m",
      "7,0 m",
      "17,0 m",
      "6,5 m",
      "13,0 m"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$36$ km/h são $10$ m/s. No tempo de reação, o carro anda $10\\cdot0{,}7=7$ m.",
      "Freando a $5{,}0$ m/s², ele para em $v^{2}/(2a)=100/10=10$ m. Total: $17$ m.",
      "Logo, a distância total é 17,0 m: **alternativa C**"
    ]
  },
  {
    "id": 96180319,
    "code": "OBF 2018 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Dois alunos do Professor Physicson, após a sua aula sobre lançamento v",
    "text": "Dois alunos do Professor Physicson, após a sua aula sobre lançamento vertical de corpos, discutem sobre a seguinte situação: Se você lança para cima, verticalmente, a bola A com uma velocidade de 2 m/s e eu lanço para baixo, também verticalmente, a bola B, com a mesma velocidade, qual das bolas, com mesmo diâmetro e sem resistência do ar, terá a maior componente vertical de velocidade ao chegar ao solo?",
    "options": [
      "As duas bolas chegarão ao solo com o mesmo modulo de velocidade vertical, independente de suas massas",
      "As duas bolas chegarão ao solo com módulos diferentes de velocidade vertical, se suas massas forem diferentes",
      "A bola A",
      "A bola B",
      "Impossível saber se não for definido a massa das bolas"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Sem resistência do ar, a bola lançada para cima volta ao ponto de lançamento com a mesma velocidade para baixo.",
      "A partir daí, as duas caem do mesmo jeito e chegam ao solo com a mesma velocidade, independente da massa.",
      "Logo, as duas chegam com o mesmo módulo de velocidade vertical: **alternativa A**"
    ]
  },
  {
    "id": 96180302,
    "code": "OBF 2018 · III · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Durante a realização de uma experiência no laboratório de física, sobr",
    "text": "Durante a realização de uma experiência no laboratório de física, sobre a segunda lei de Newton, um estudante percebeu que um corpo desliza para baixo num plano inclinado de 450 com o dobro do tempo que ele levaria se não houvesse atrito, mantendo as condições iniciais. A partir dessas informações, ele calculou o coeficiente de atrito de escorregamento entre o corpo e a superfície do plano inclinado, encontrando o seguinte resultado:",
    "options": [
      "0,55",
      "0,25",
      "0,45",
      "0,75",
      "0,35"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Tempo dobrado no mesmo percurso significa aceleração quatro vezes menor: $a=g\\sin45^{\\circ}/4$.",
      "Com atrito, $a=g(\\sin45^{\\circ}-\\mu\\cos45^{\\circ})$. Igualando, $1-\\mu=1/4$, logo $\\mu=0{,}75$.",
      "Portanto, o coeficiente de atrito é 0,75: **alternativa D**"
    ]
  },
  {
    "id": 96180320,
    "code": "OBF 2018 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 20,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Durante uma aula de anatomia, um estudante perguntou a sua professora",
    "text": "Durante uma aula de anatomia, um estudante perguntou a sua professora o que significava a Arteriosclerose. Prontamente ela respondeu que se tratava de um processo de endurecimento, perda de elasticidade e espessamento progressivo das paredes das artérias (endotélio), induzido pela hipertensão arterial e que acompanha o processo natural de envelhecimento. Em outras palavras ela estava dizendo que arteriosclerose refere-se ao estreitamento (esclerose) das arteríolas, dificultando o fluxo sanguíneo. Como uma alternativa a aprendizagem desse conteúdo, o professor de física desta escola elaborou uma questão interdisciplinar, que consistia em se determinar a velocidade do sangue em uma artéria, com 20% de seu diâmetro bloqueado (com arteriosclerose). Sabendo-se que o fluxo normal nessa artéria é de 0,4 m/s, concluímos que a velocidade nesta área seria de:",
    "options": [
      "0,325 m/s",
      "0,625 m/s",
      "1,0 m/s",
      "1,625 m/s",
      "0,40 m/s OLIMPÍADA BRASILEIRA DE FÍSICA 2018 1ª FASE 10 DE MAIO DE 2018 NÍVEL III Ensino Médio - 3ª Série Ensino Técnico 4ª série"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Bloquear $20\\%$ do diâmetro deixa $80\\%$ dele, e a área cai para $0{,}8^{2}=0{,}64$ da original.",
      "Pela continuidade, a velocidade sobe na razão inversa: $0{,}4/0{,}64=0{,}625$ m/s.",
      "Logo, a velocidade na área estreitada é 0,625 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96180304,
    "code": "OBF 2018 · III · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2018",
    "phase": "1ª fase · III",
    "year": 2018,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Em 1687, Isaac Newton publicou sua grande obra da mecânica clássica, O",
    "text": "Em 1687, Isaac Newton publicou sua grande obra da mecânica clássica, Os Princípios Matemáticos da Filosofia Natural. Dividida em três volumes, é provavelmente o livro de ciências naturais de maior influencia já publicado. Em um dos volumes, ele descreve sobre o movimento dos corpos (De motu corporum), estabelecendo assim sua primeira lei ou Princípio da Inércia. Esta lei fundamenta que",
    "options": [
      "todo ponto material mecanicamente isolado ou está em repouso ou em movimento retilíneo",
      "todo ponto material mecanicamente isolado ou está em repouso ou em movimento circular e uniforme",
      "livre da ação de forças externas todo ponto material isolado tem velocidade vetorial nula",
      "todo ponto material mecanicamente isolado tem velocidade vetorial constante",
      "livre da ação de forças externas todo ponto material isolado tem velocidade escalar nula"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF-2018-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A primeira lei de Newton diz que, sem força resultante, a velocidade vetorial não muda.",
      "Isso inclui o repouso como caso particular de velocidade constante.",
      "Logo, todo ponto material isolado tem velocidade vetorial constante: **alternativa D**"
    ]
  },
  {
    "id": 96190101,
    "code": "OBF 2019 · I · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Preocupado com a falta de água na cidade, o dono de um hotel com 500 a",
    "text": "Preocupado com a falta de água na cidade, o dono de um hotel com 500 apartamentos, tem um consumo médio por apartamento de aproximadamente 170 litros por dia. Para não faltar água nos apartamentos, ele deverá ter um acúmulo mínimo diário, em metros cúbicos de:",
    "options": [
      "85,0",
      "850,0",
      "29,0",
      "170,0",
      "100,0 LEIA ATENTAMENTE AS INSTRUÇÕES ABAIXO: 01) Esta prova destina -se exclusivamente a alunos dos 8º e 9º anos do ensino fundamental. Elacontém vinte questões. 02) Cada questão contém cinco alternativas, das quais apenas uma é correta. 03) A alternativa julgada correta deve ser assinalada na Folha de Respostas. 04) A Folha de Respostas com a identificação do aluno encontra -se na última página destecaderno e deverá ser entregue no final da prova. 05) A duração desta prova é de no má ximo quatro horas, devendo o aluno permanecer na sala por, no mínimo, sessenta minutos. 06) É vedado o uso de quaisquer tipos de calculadoras e telefones celulares. Dados: aceleração da gravidade na superfície da terra 10 m/s 2, densidade da água 103 kg/m3 ou 103 litros/m3; π = 3; velocidade da luz no vácuo 3x108m/s. sen 450 = cos 450 = 0,71"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O consumo diário é $500\\cdot170=85.000$ litros.",
      "Como $1$ m³ $=1.000$ litros, são $85{,}0$ m³ por dia.",
      "Logo, o acúmulo mínimo diário é 85,0 m³: **alternativa A**"
    ]
  },
  {
    "id": 96190110,
    "code": "OBF 2019 · I · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um estudante de certo colégio relatou em sala de aula ter realizado um",
    "text": "Um estudante de certo colégio relatou em sala de aula ter realizado uma experiência em casa, que consistiu em colocar um copo de plástico com água sobre a chama de uma vela e, a o final, constatou que o copo só queimou, depois de toda a água ter fervido e evaporado. Intrigados com o fenômeno descrito ,seus colegas desejaram saber do professor se o estudante falava a verdade. O professor disse acertadamente que:",
    "options": [
      "Isso é impossível de ocorrer, pois o plástico é inflamável",
      "Isso é possível, pois a água dissipa o calor que o copo de plástico recebe da vela acesa",
      "Isso é impossível, pois o plásti co tem uma maior capacidade de absorver calor maior que a água",
      "Isso é impossível de ocorrer, pois o plástico se queima antes da água ferver",
      "Isso é possível até certo ponto, pois se a chama fosse mais intensa, o copo de plástico derreteria primeiro"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água absorve o calor da chama e mantém o plástico perto de $100^{\\circ}$C enquanto ferve e evapora.",
      "Só depois que a água acaba o copo esquenta e queima; com chama muito intensa, derreteria antes.",
      "Logo, é possível até certo ponto: **alternativa E**"
    ]
  },
  {
    "id": 96190111,
    "code": "OBF 2019 · I · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Os famosos “potes de barr o”, são reservatórios feitos de barro cozido",
    "text": "Os famosos “potes de barr o”, são reservatórios feitos de barro cozido e porosos a água, muito usado s no interior do nordeste, aonde a energia elétrica ainda não chegou, servindo para manter a água sempre fresca, apesar da alta temperatura ambiente. Esse fato pode ser mais bem explicado devido:",
    "options": [
      "Ao processo de evaporação da água residual, via poros, que se acumula na superfície externa do pote, diminuindo a temperatura da água dentro do pote",
      "Ao fato do barro ser isolante e não deixar que o calor penetre para dentro do pote, mantendo sua temperatura",
      "À condensação que a água sofre no interior do pote",
      "Ao processo de liquefação do vapor de água em sua superfície externa, mantendo a água sempre fresca",
      "Ao fato de ocorrer uma evaporação da água em sua superfície, por um processo exotérmico"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água que atravessa os poros evapora na superfície externa do pote.",
      "A evaporação retira calor, resfriando a água de dentro.",
      "Logo, o resfriamento vem da evaporação pelos poros: **alternativa A**"
    ]
  },
  {
    "id": 96190114,
    "code": "OBF 2019 · I · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 14,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Para manter um carrinho de madeira em movimento retilíneo e uniforme s",
    "text": "Para manter um carrinho de madeira em movimento retilíneo e uniforme so bre uma mesa horizontal, verifica-se que é preciso puxá-lo com uma força (F) constante, paralela à superfície da mesa. Sem levar em consideração a resistência do ar, durante o movimento do carrinho, podemos seguramente afirmar que:",
    "options": [
      "A força de atrito, que está sendo exercida sobre o carrinho, é menor, em módulo, à força aplicada sobre ele",
      "Apenas a força (F) e peso do carrinho estão sendo aplicadas sobre o carrinho",
      "A força de atrito, que está sendo exercida sobre o carrinho, é igual, em módulo, à força aplicada sobre ele",
      "A força de atrito, que está sendo exercida sobre o carrinho, é maior, em módulo, à força aplicada sobre ele",
      "Apenas a força (F) está sendo aplicada sobre o carrinho"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em movimento retilíneo e uniforme, a força resultante é nula.",
      "Então a força aplicada equilibra exatamente o atrito: módulos iguais.",
      "Logo, o atrito é igual, em módulo, à força aplicada: **alternativa C**"
    ]
  },
  {
    "id": 96190115,
    "code": "OBF 2019 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A colisão de pássaros com os para-brisas das aeronaves, no momento de",
    "text": "A colisão de pássaros com os para-brisas das aeronaves, no momento de decolagem ou pouso, tem provocado sérios acidentes, em virtude da alta velocidade com que uma aeronave se afasta ou se aproxima do aeroporto , respectivamente. A partir desse fato, analise as afirmações a seguir: I. No instante da colisão, aforça aplicada no pássaro, pela aeronave, é maior do que a força aplicada na aeronave, pelo pássaro; II. No instante da colisão, a força aplicada no pássaro, pela aeronave, tem a mesma intensidade da força aplicada na aeronave, pelo pássaro; III. No instante da colisão, a aceleração no pássaro é muito maior do que a aceleração na aeronave. Pode-se afirmar que:",
    "options": [
      "Todas estão corretas",
      "Apenas I e III estão corretas",
      "Apenas III está correta",
      "Apenas I e II estão corretas",
      "Apenas II e III estão corretas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ação e reação têm a mesma intensidade: a II está correta e a I, errada.",
      "Como a massa do pássaro é muito menor, sua aceleração na colisão é muito maior: a III está correta.",
      "Logo, apenas II e III estão corretas: **alternativa E**"
    ]
  },
  {
    "id": 96190116,
    "code": "OBF 2019 · I · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Sobre um plano inclinado, um bloq uinho de madeira é mantido em repous",
    "text": "Sobre um plano inclinado, um bloq uinho de madeira é mantido em repouso devido ao atrito existente entre eles. O ângulo da inclinação é aumentado até que o bloquinho comece a se mover. Se essa inclinação no plano inclinado for mantida, certamente o bloquinho: I. Aumentará de velocidade; II. Diminuirá de velocidade; III. Poderá aumentar ou diminuir sua velocidade, dependendo de sua massa. Pode-se afirmar que:",
    "options": [
      "Apenas III está correta",
      "Apenas I e III estão corretas",
      "Apenas I está correta",
      "Apenas I e II estão corretas",
      "Todas estão corretas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao começar a deslizar, o atrito passa de estático para cinético, que é menor.",
      "Com a inclinação mantida, sobra força resultante morro abaixo e o bloquinho acelera, independente da massa.",
      "Logo, apenas a afirmação I está correta: **alternativa C**"
    ]
  },
  {
    "id": 96190117,
    "code": "OBF 2019 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 17,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "O tempo gasto por um ônibus no trecho entre duas cidades A e B (720,0",
    "text": "O tempo gasto por um ônibus no trecho entre duas cidades A e B (720,0 km) é de 12 horas. Dois ônibus partem das respectivas cidades em tempo diferentes, ou s eja, às 7 horas sai um ônibus da cidade A com destino a cidade B e, às 12 horas, sai outro ônibus da cidade B para a cidade A . A partir dessas informações, podemos acertadamente afirmar que os ônibus irão se encontrar a:",
    "options": [
      "510,0 km da cidade A",
      "210,0 km da cidade A",
      "300,0 km da cidade B",
      "510,0 da cidade B",
      "420,0 da cidade B"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada ônibus faz $720$ km em $12$ h: velocidade de $60$ km/h. O de A anda sozinho por $5$ h, percorrendo $300$ km.",
      "Restam $420$ km fechados a $120$ km/h: encontram-se $3{,}5$ h depois, com o de A a $60\\cdot8{,}5=510$ km de A.",
      "Logo, o encontro é a 510,0 km da cidade A: **alternativa A**"
    ]
  },
  {
    "id": 96190118,
    "code": "OBF 2019 · I · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 18,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Ainda com relação à questão anterior, po demos acertadamente afirmar q",
    "text": "Ainda com relação à questão anterior, po demos acertadamente afirmar q ue os ônibus irão se encontrar às:",
    "options": [
      "14 horas e 30 minutos",
      "15 horas",
      "13 horas e 30 minutos",
      "15 horas e 30 minutos",
      "14 horas"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O ônibus de B sai às $12$ h e o encontro ocorre $3{,}5$ h depois.",
      "Portanto, eles se encontram às $15$ h $30$ min.",
      "Logo, o encontro é às 15 horas e 30 minutos: **alternativa D**"
    ]
  },
  {
    "id": 96190119,
    "code": "OBF 2019 · I · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 19,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Os alunos do Professor Physicson realizaram uma experiência em sala de",
    "text": "Os alunos do Professor Physicson realizaram uma experiência em sala de aula que consistia em soltar, de uma altura de 2,0 m, uma bolinha de aço sobre uma superfície quadrada, com espessura de 5,0 cm, feita com massa de modelar. Cada vez que a bolinha em queda livre atingia essa superfície, ela penetrava 2,0 cm, exercendo uma força de intensidade média igu al a 20,0 N. Dessa forma, os alunos concluíram acertadamente que:",
    "options": [
      "Durante a penetração o trabalho total envolvido foi de 0,4 J",
      "Durante a penetração o trabalho total envolvido foi de 4,0 J",
      "Durante a penetração o trabalho total envolvido foi de 40,0 J",
      "Durante a penetração o trabalho total envolvido foi de 0,04 J",
      "Durante a penetração o trabalho total envolvido foi de 400,0 J"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O trabalho da força média na penetração é força vezes distância: $20{,}0\\cdot0{,}020=0{,}4$ J.",
      "Logo, o trabalho total envolvido na penetração foi de 0,4 J: **alternativa A**"
    ]
  },
  {
    "id": 96190102,
    "code": "OBF 2019 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Seu João é um escultor antigo e funcion ário de uma prefeitura",
    "text": "Seu João é um escultor antigo e funcion ário de uma prefeitura. Em um dos trabalhos artísticos que ele costuma fazer, utilizou -se de um material homogêneo de massa 1,0 kg e construiu um cubo maciço de lado L. Ao ver aquela pequena obra de arte e pensando em sua exposição na praça, o Prefeito o e stimulou a construir outro cubo com mesmo material em uma escala maior, no qual o lado desse novo cubo fosse dez vezes maior. Nesse caso, a alternativa correta que apresenta a massa desse novo cubo, em kg, vale:",
    "options": [
      "10000,0",
      "100,0",
      "1000,0",
      "10,0",
      "1,0 O Professor Physicson e seus alunos do nono ano fizeram uma excursão viajando pela BR 230, saindo de Campina Grande (km 140) até Sousa (km 450), no alto sertão paraibano, com o objetivo de visitar o sí tio arqueológico dos Dinossauros. O ônibus parte às 10 h, passa por Patos (km 320) às 12 h e 30 min, onde tem uma rápida parada e prossegue viagem até o objetivo final. A partir desses dados, re sponda as seguintes questões (03 e 04) elaboradas pelo Professor:"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Lado dez vezes maior significa volume $10^{3}=1.000$ vezes maior.",
      "Com o mesmo material, a massa também fica $1.000$ vezes maior: $1.000$ kg.",
      "Logo, a massa do novo cubo é 1000,0 kg: **alternativa C**"
    ]
  },
  {
    "id": 96190103,
    "code": "OBF 2019 · I · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 3,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Qual a velocidade média, em km/h, do ônibus no trecho Campina Grande e",
    "text": "Qual a velocidade média, em km/h, do ônibus no trecho Campina Grande e Patos?",
    "options": [
      "120,0",
      "72,0",
      "90,0",
      "100,0",
      "88,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "De Campina Grande (km $140$) a Patos (km $320$) são $180$ km em $2{,}5$ h.",
      "A velocidade média é $180/2{,}5=72$ km/h.",
      "Logo, a velocidade média foi 72,0 km/h: **alternativa B**"
    ]
  },
  {
    "id": 96190104,
    "code": "OBF 2019 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 4,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Em patos, houve uma parada de 30 min, para lanches",
    "text": "Em patos, houve uma parada de 30 min, para lanches. Considerando que o ônibus mantenha a mesma velocidade média do problema anterior no trecho restante e não mais parar durante o trajeto, ele deverá chegar a Sousa, aproximadamente às:",
    "options": [
      "14h e 28 min",
      "14h e 30 min",
      "14h e 48 min",
      "15h e 51 min",
      "15h e 48 min"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Restam $450-320=130$ km a $72$ km/h: cerca de $1$ h $48$ min de viagem.",
      "Saindo de Patos às $13$ h, após a parada, chega a Sousa às $14$ h $48$ min.",
      "Logo, a chegada será aproximadamente às 14h e 48 min: **alternativa C**"
    ]
  },
  {
    "id": 96190106,
    "code": "OBF 2019 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "O Professor Physicson, durante as aulas sobre as leis de Newton, levou",
    "text": "O Professor Physicson, durante as aulas sobre as leis de Newton, levou para a sala de aula um dinamômetro, aparelho usado para determinar o valor de uma força aplicada em uma de suas extremidades. Para exemplificar uma das leis ele sugeriu a seguinte situação: Se duas pessoas pu xam em suas extremidades, com forças de intensidades iguais a 100,0 N e em sentidos opostos e na mesma direção, quanto deverá marcar o dinamômetro?Acertadamente eles responderam:",
    "options": [
      "400,0 N",
      "0,0",
      "200,0 N",
      "50,0 N",
      "100,0 N"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O dinamômetro mede a força aplicada em uma extremidade; a outra pessoa só segura a outra ponta.",
      "Puxando com $100{,}0$ N de cada lado, a leitura é $100{,}0$ N, não o dobro.",
      "Logo, o dinamômetro marcará 100,0 N: **alternativa E**"
    ]
  },
  {
    "id": 96190107,
    "code": "OBF 2019 · I · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Na edição do livro PhilosophiaeNaturalis Principia Mathematica , em 16",
    "text": "Na edição do livro PhilosophiaeNaturalis Principia Mathematica , em 1687 , Isaac Newton lança as leis do movimento, criando uma ciência quantitativa para a dinâmica. Dentre elas, destacamos a terceira lei que diz: “Para cada ação existe sempre uma reação igual e contrá ria: ou as ações recíprocas de dois corpos um sobre o outro são sempre iguais e dirigidas para partes contrárias”. Para exemplificar essa lei, o Professor Physicson lançou o seguinte desafio imaginário aos seus alunos:  O homem diz ao seu cavalo atrelado a uma carroça com rodas: “vai, anda...”  O cavalo responde: “ Não posso. A terceira lei de Newton diz que a carroça exercerá uma força sobre mim igual e oposta à força que eu exerço sobre ela, portanto não consigo movimentá-la”. Como v ocê responderia, considerando q ue o cavalo e a carroça formam um único sistema?",
    "options": [
      "Você está errado, pois a força que o solo exerce sobre as patas do cavalo são maiores que a força que o solo exerce sobre as rodas da carroça",
      "Você está errado, pois quem gera seu movimento é a força gravi tacional que atua sobre você, favorável ao movimento",
      "Você está errado, pois apesar das forças de ação e reação serem aplicadas em corpos diferentes, elas se anulam",
      "Você está certo, pois apesar das forças de ação e reação serem aplicadas em corpos diferentes, elas se anulam",
      "Você está errado, pois a terceira lei de Newton não se aplica a este caso"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O que move o sistema cavalo-carroça são forças externas: o atrito do solo nas patas do cavalo para frente.",
      "Ele é maior que a resistência do solo nas rodas da carroça, por isso o conjunto anda.",
      "Logo, o cavalo está errado pelo papel da força do solo: **alternativa A**"
    ]
  },
  {
    "id": 96190108,
    "code": "OBF 2019 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 8,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Sobre uma mesa horizontal o Professor Physicson espalhou cinco blocos",
    "text": "Sobre uma mesa horizontal o Professor Physicson espalhou cinco blocos idênticos de madeira com massa de 500,0 g e espessura de 10,0 cm cada. A partir daí, e le solicitou de uma aluna que empilhasse sobre a mesa todos os blocos, um após o outro. Ao término dessa tarefa, desprezando -se os atritos existentes e que inicialmente não havia nenhuma superposição entre os blocos, perguntou à turma qual foi o trabalho, em Joules, realizado pela aluna. Acertadamente, eles responderam: (adote g = 10 m/s2)",
    "options": [
      "3,0",
      "2,0",
      "5,0",
      "4,0",
      "1,5"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O primeiro bloco fica no chão; os outros são levantados $0{,}10$, $0{,}20$, $0{,}30$ e $0{,}40$ m.",
      "O trabalho é $mg(0{,}10+0{,}20+0{,}30+0{,}40)=0{,}5\\cdot10\\cdot1{,}0=5{,}0$ J.",
      "Logo, o trabalho realizado foi 5,0 J: **alternativa C**"
    ]
  },
  {
    "id": 96190109,
    "code": "OBF 2019 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · I",
    "year": 2019,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Analise as proposições a seguir relativas à termodinâmica, veri ficand",
    "text": "Analise as proposições a seguir relativas à termodinâmica, veri ficando se há ou não inadequações em seus enunciados, colocando V (adequado) e F (inadequado): I. Calor é sinônimo de temperatura; II.Calor é energia térmica em transito entre dois ou mais corpos; III.Sempre que um corpo quente aquece um corpo frio, suas temperaturas variam igualmente; IV.Calor específico é uma grandeza que indica o nível de ene rgia das moléculas de um corpo. A sequência correta das letras V e F, de cima para baixo é:",
    "options": [
      "F, V, F, F",
      "F, V, V, F",
      "V,V, F, F",
      "F, F, F, F",
      "V, V, V, F"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "OBF_2019_F1_prova_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Calor não é sinônimo de temperatura: calor é energia térmica em trânsito. Só a II está adequada.",
      "As temperaturas não variam igualmente, e calor específico não indica nível de energia das moléculas. Sequência F-V-F-F.",
      "Logo, a sequência correta é F, V, F, F: **alternativa A**"
    ]
  },
  {
    "id": 96190201,
    "code": "OBF 2019 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 1,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "(Exclusiva da 1 a série) - Considerando que o conjunto formado pelo sa",
    "text": "(Exclusiva da 1 a série) - Considerando que o conjunto formado pelo satélite e pelo foguete lançador possua massa de 1,0 x 103 kg e seja impulsionado por uma força de 5,0 x 107 N, sendo o sentido de lançamento desse foguete perpendicular ao solo, podemos afirmar acertadamente que a aceleração transmitida ao conjunto pela força resultante , nesse momento inicial de decolagem, vale aproximadamente: (desconsidere a resistência do ar e adote g = 10 m/s2)",
    "options": [
      "50,0 km/s2",
      "29,0 km/s2",
      "5,0 km/s2",
      "40,0 km/s2",
      "4,0 km/s2"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força de $5{,}0\\times10^{7}$ N sobre $1{,}0\\times10^{3}$ kg dá aceleração de $5{,}0\\times10^{4}$ m/s², descontando o peso, desprezível aqui.",
      "Isso equivale a $50{,}0$ km/s².",
      "Logo, a aceleração inicial vale aproximadamente 50,0 km/s²: **alternativa A**"
    ]
  },
  {
    "id": 96190212,
    "code": "OBF 2019 · II · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere as seguintes situações do cotidiano",
    "text": "Considere as seguintes situações do cotidiano: I. Um carro, subindo uma rua de forte declive, em movimento retilíneo e uniforme; II. Um carro, percorrendo uma pista circular, com movimento uniforme; III. Um menino, lançando uma bola vertical para cima e atingindo o ponto mais alto de sua trajetória. Analise essas informações e identifique em qual(is) dela(s) a força resultante é nula:",
    "options": [
      "Somente em III",
      "Somente em II",
      "Em I e II",
      "Em I, II e III",
      "Somente em I"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Subindo em movimento retilíneo e uniforme, a velocidade não muda: resultante nula.",
      "Na pista circular há aceleração centrípeta, e no topo do lançamento a gravidade continua agindo.",
      "Logo, a resultante é nula somente em I: **alternativa E**"
    ]
  },
  {
    "id": 96190217,
    "code": "OBF 2019 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em 1860, J",
    "text": "Em 1860, J. Maxwell (1831 – 1879), físico e matemático escocês, publicou na The Philosophical Magazine 19, um trabalho no qual demonstra a formulação do modelo cinético do calor, partindo da hipótese de que as moléculas não estão em repouso, mas possuem energia cinética, e de que a temperat ura absoluta de um corpo é determinada pela energia cinética média de suas moléculas. Assim, de acordo com o texto, julgue as proposições a seguir com (V) verdadeira ou (F) falsa: I. Para uma mesma temperatura absoluta, independentemente das massas molares de cada gás, as moléculas têm energias cinéticas médias iguais; II. A energia cinética média das moléculas de um gás depende, apenas e exclusivamente, das massas moleculares desse gás; III. As moléculas de um gás perfeito possuem movimentos desordenados e, por isso, colidem inelasticamente entre si ou com as paredes do recipiente que as contém. Assinale a alternativa correta:",
    "options": [
      "V, F, V",
      "V, F, F",
      "F, F. V",
      "V, V, F",
      "F, V, F"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na mesma temperatura absoluta, as energias cinéticas médias das moléculas são iguais, independente da massa molar: I verdadeira.",
      "A energia cinética média depende da temperatura, não só da massa, e as colisões do gás perfeito são elásticas: II e III falsas.",
      "Logo, a sequência é V, F, F: **alternativa B**"
    ]
  },
  {
    "id": 96190218,
    "code": "OBF 2019 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Analise as proposições a seguir relativas à termodinâmica, verificando",
    "text": "Analise as proposições a seguir relativas à termodinâmica, verificando se há ou não inadequações em seus enunciados, colocando V (adequado) e F (inadequado): I. Calor é sinônimo de temperatura; II. Calor é energia térmica em transito entre dois ou mais corpos; III. Sempre que um corpo quente aquece um corpo frio, suas temperaturas variam igualmente; IV. Calor específico é uma grandeza que indica o nível de energia das moléculas de um corpo. A sequência correta das letras V e F, de cima para baixo é:",
    "options": [
      "F, F, F, F",
      "F, V, V, F",
      "V,V, F, F",
      "F, V, F, F",
      "V, V, V, F"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Calor não é sinônimo de temperatura: calor é energia térmica em trânsito. Só a II está adequada.",
      "As temperaturas não variam igualmente, e calor específico não indica nível de energia das moléculas. Sequência F-V-F-F.",
      "Logo, a sequência correta é F, V, F, F: **alternativa D**"
    ]
  },
  {
    "id": 96190219,
    "code": "OBF 2019 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um estudante de certo colégio relatou em sala de aula ter realizado um",
    "text": "Um estudante de certo colégio relatou em sala de aula ter realizado uma experiência em casa, que consistiu em colocar um copo de plástico com água sobre a chama de uma vela e, ao final, constatou que o copo só queimou, depois de toda a água ter fervido e evaporado. Intrigados com o fenômeno descrito, seus colegas des ejaram saber do professor se o estudante falava a verdade. O professor disse acertadamente que:",
    "options": [
      "Isso é possível, pois a capacidade calorifica da água é maior do que a do plástico",
      "Isso é impossível de ocorrer, pois o plástico é comburente",
      "Isso é impossível, pois o plástico tem uma capacidade calorifica maior que a água",
      "Isso é impossível de ocorrer, pois o plástico se queima antes da água ferver",
      "Isso é possível até certo ponto, pois se a chama fosse mais intensa, o copo derreteria primeiro"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água absorve o calor da chama e mantém o copo perto de $100^{\\circ}$C enquanto ferve e evapora.",
      "Só depois que a água acaba o copo esquenta e queima; com chama muito intensa, derreteria antes.",
      "Logo, é possível até certo ponto: **alternativa E**"
    ]
  },
  {
    "id": 96190202,
    "code": "OBF 2019 · II · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 2,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "(Exclusiva da 1 a série) - Ainda sobre a questão anterior podemos afir",
    "text": "(Exclusiva da 1 a série) - Ainda sobre a questão anterior podemos afirmar acertadamente que o trabalho realizado, em Joules, pela força resultante nos primeiros 2,0 km de sua decolagem, vale aproximadamente: (considere g = 10 m/s 2 e despreze todas as resistências existentes e a perda de massa devido à queima de combustível)",
    "options": [
      "2,0 x 1010",
      "4,0 x 1010",
      "10,0 x 1010",
      "8,0 x 107",
      "4,0 x 107"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força resultante é praticamente os $5{,}0\\times10^{7}$ N do empuxo, pois o peso é muito menor.",
      "Nos primeiros $2{,}0$ km, o trabalho é $5{,}0\\times10^{7}\\cdot2.000=1{,}0\\times10^{11}$ J $=10{,}0\\times10^{10}$ J.",
      "Logo, o trabalho vale aproximadamente $10{,}0\\times10^{10}$ J: **alternativa C**"
    ]
  },
  {
    "id": 96190220,
    "code": "OBF 2019 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Os famosos “potes de barro”, são reservatórios feitos de barro cozido",
    "text": "Os famosos “potes de barro”, são reservatórios feitos de barro cozido e porosos a água, muito usado s no interior do nordeste, aonde a energia elétrica ainda não chegou, servindo para manter a água sempre fresca, apesar da alta temperatura ambiente. Esse fato pode ser mais bem explicado devido:",
    "options": [
      "Ao processo de evaporação da água residual, via poros, que se acumula na superfície externa do pote, diminuindo a temperatura da água dentro do pote",
      "Ao fato do barro ser isolante e não deixar que o calor penetre para dentro do pote, mantendo sua temperatura",
      "À condensação que a água sofre no interior do pote",
      "Ao processo de liquefação do vapor de água em sua superfície externa, mantendo a água sempre fresca",
      "Ao fato de ocorrer uma evaporação da água em sua superfície, por um processo exotérmico"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água que atravessa os poros evapora na superfície externa do pote.",
      "A evaporação retira calor, resfriando a água de dentro.",
      "Logo, o resfriamento vem da evaporação pelos poros: **alternativa A**"
    ]
  },
  {
    "id": 96190221,
    "code": "OBF 2019 · II · Q21",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 21,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Imagine que um estudante disponha de dois pêndulos idênticos (P 1 e P2",
    "text": "Imagine que um estudante disponha de dois pêndulos idênticos (P 1 e P2), dentro de um sistema de referência inercial, oscilando com a mesma amplitude. P 1 está acoplado a um sistema rígido, em repouso, oscilando com um período igual a 1 ,0 s e P 2 está acoplado a um carrinho que se move, em trajetória retilínea, com uma velocidade escalar constante e igual a 2,0 m/s. Qual é, em segundos, o período de oscilação de P2?",
    "options": [
      "2,0",
      "Zero",
      "1,0",
      "0,5",
      "4,0"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O período do pêndulo depende do comprimento e da gravidade, não da velocidade constante do carrinho.",
      "Num referencial inercial em movimento uniforme, a Física é a mesma: período de $1{,}0$ s.",
      "Logo, o período de P2 é 1,0 s: **alternativa C**"
    ]
  },
  {
    "id": 96190222,
    "code": "OBF 2019 · II · Q22",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 22,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Considerando que um anel de cobre a 25 °C, cujo coe ficiente de dilata",
    "text": "Considerando que um anel de cobre a 25 °C, cujo coe ficiente de dilatação térmica linear é constante e igual a 1,6 x 10 -5°C-1, possui um diâmetro interno igual a 10,0 cm e externo igual a 12,0 cm , determine a variação entre esses diâmetros quando o anel atingir uma temperatura de 275 °C",
    "options": [
      "0,208 cm",
      "0,098 cm",
      "0,108 cm",
      "0,008 cm",
      "1,098 cm"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Os dois diâmetros dilatam na mesma proporção; a diferença entre eles, $2{,}0$ cm, dilata junto.",
      "Com $\\Delta T=250^{\\circ}$C: $\\Delta=2{,}0\\cdot1{,}6\\times10^{-5}\\cdot250=0{,}008$ cm.",
      "Logo, a variação da diferença é 0,008 cm: **alternativa D**"
    ]
  },
  {
    "id": 96190224,
    "code": "OBF 2019 · II · Q24",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 24,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere as seguintes informações sobre a segunda lei da Termodinâmic",
    "text": "Considere as seguintes informações sobre a segunda lei da Termodinâmica: I. A eficiência de uma máquina térmica de Carnot depende somente das duas temperaturas com que ela trabalha; II. Numa máquina térmica reversível, a absorção e a liberação de calor devem ser realizadas isotermicamente; III. Numa máquina térmica, o calor cedido a um gás pode apenas em parte ser usado para realizar trabalho mecânico. De acordo com as informações, podemos acertadamente afirmar que:",
    "options": [
      "Todas estão falsas",
      "Somente I e II estão corretas",
      "Somente I e III estão corretas",
      "Somente a I está correta",
      "Todas estão corretas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A eficiência de Carnot depende só das temperaturas das fontes, e as trocas de calor no ciclo reversível são isotérmicas.",
      "Além disso, nenhum motor converte todo o calor em trabalho: sempre cede parte à fonte fria.",
      "Logo, todas as informações estão corretas: **alternativa E**"
    ]
  },
  {
    "id": 96190203,
    "code": "OBF 2019 · II · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1 a série) - Um corpo com 30,0 N de peso repousa sobre u",
    "text": "(Exclusiva da 1 a série) - Um corpo com 30,0 N de peso repousa sobre uma superfície lisa e horizontal. Em dado instante, age sobre ele uma única força constante, com direção paralela à superfície. Após 1,5 s de ação da força, o corpo apresenta uma velocidade de 18,0 m/s. Adotando g = 10 m/s 2, qual a intensidade dessa força, em Newtons:",
    "options": [
      "27,0",
      "18,0",
      "9,0",
      "72,0",
      "36,0"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O corpo tem massa $30/10=3{,}0$ kg e acelera a $18/1{,}5=12$ m/s².",
      "A força é $F=ma=3{,}0\\cdot12=36$ N.",
      "Logo, a intensidade da força é 36,0 N: **alternativa E**"
    ]
  },
  {
    "id": 96190204,
    "code": "OBF 2019 · II · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1 a série) - Para o exemplo anterior, considere que a su",
    "text": "(Exclusiva da 1 a série) - Para o exemplo anterior, considere que a superfície seja rugosa com um coeficiente de atrito cinético igual a 0,2. Para as mesmas condições de velocidade e tempo, qual a intensidade da força aplicada no corpo, em Newtons?",
    "options": [
      "27,0",
      "36,0",
      "72,0",
      "42,0",
      "18,0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força resultante continua sendo $36$ N para a mesma aceleração.",
      "O atrito vale $0{,}2\\cdot30=6$ N contra o movimento, então a força aplicada deve ser $36+6=42$ N.",
      "Logo, a força aplicada é 42,0 N: **alternativa D**"
    ]
  },
  {
    "id": 96190205,
    "code": "OBF 2019 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "(Exclusiva da 1 a série) - Na edição do livro PhilosophiaeNaturalis Pr",
    "text": "(Exclusiva da 1 a série) - Na edição do livro PhilosophiaeNaturalis Principia Mathematica, em 1687, Isaac Newton lança as leis do movimento, criando uma ciência quantitativa para a dinâmica. Dentre elas, destacamos a terceira lei que diz: “Para cada ação existe sempre uma reação igual e contrá ria: ou as ações recíprocas de dois corpos um sobre o outro são sempre iguais e dirigidas para partes contrárias”. Para exemplificar essa lei, o Professor Physicson lançou o seguinte desafio imaginário aos seus alunos:  O homem diz ao seu cavalo atrelado a uma carroça com rodas: “vai, anda...”  O cavalo responde: “ Não posso. A terceira lei de Newton diz que a carroça exercerá uma força sobre mim igual e oposta à força que eu exerço sobre ela, portanto não consigo movimentá-la”. Como v ocê responderia, considerando que o cavalo e a carroça formam um único sistema?",
    "options": [
      "Você está errado, pois a força que o solo exerce sobre as patas do cavalo são maiores que a força que o solo exerce sobre as rodas da carroça",
      "Você está errado, pois quem gera seu movimento é a força gravitacional que atua sobre você, favorável ao movimento",
      "Você está errado, pois apesar das forças de ação e reação serem aplicadas em corpos diferentes, elas se anulam",
      "Você está certo, pois apesar das forças de ação e reação serem aplicadas em corpos diferentes, elas se anulam",
      "Você está errado, pois a terceira lei de Newton não se aplica a este caso"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O que move o sistema cavalo-carroça são forças externas: o atrito do solo nas patas do cavalo para frente.",
      "Ele é maior que a resistência do solo nas rodas da carroça, por isso o conjunto anda.",
      "Logo, o cavalo está errado pelo papel da força do solo: **alternativa A**"
    ]
  },
  {
    "id": 96190206,
    "code": "OBF 2019 · II · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um bloco de madeira com massa de 1,0 kg, deslizando sobre uma mesa de",
    "text": "Um bloco de madeira com massa de 1,0 kg, deslizando sobre uma mesa de madeira plana e horizontal, variou sua quantidade de mo vimento de 0,40 N.s, durante 0,20 s, devido unicamente a força de atrito entre ele e a superfície. Para essa situação, podemos acertadamente dizer que o valor do coeficiente de atrito cinético existente entre as superfícies de contato, vale? (adote g = 10 m/s2)",
    "options": [
      "0,4",
      "0,2",
      "0,1",
      "0,5",
      "0,8"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força de atrito é a variação de momento sobre o tempo: $0{,}40/0{,}20=2{,}0$ N.",
      "Como o atrito é $\\mu mg=\\mu\\cdot10$, vem $\\mu=0{,}2$.",
      "Logo, o coeficiente de atrito cinético vale 0,2: **alternativa B**"
    ]
  },
  {
    "id": 96190207,
    "code": "OBF 2019 · II · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · II",
    "year": 2019,
    "number": 7,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Sobre uma mesa horizontal o Professor Physicson espalhou cinco blocos",
    "text": "Sobre uma mesa horizontal o Professor Physicson espalhou cinco blocos idênticos de madeira com massa de 500,0 g e espessura de 10,0 cm cada. A partir daí, ele solicitou de uma aluna que empilhasse sobre a mesa todos os blocos, um após o outro. Ao término dessa tarefa, desprezando -se os atritos existentes e que inicialmente não havia nenhuma superposição entre os blocos, perguntou à turma qual foi o trabalho, em Joules, realizado pela aluna. Acertadamente, eles responderam: (adote g = 10 m/s2)",
    "options": [
      "4,0",
      "2,0",
      "3,0",
      "5,0",
      "1,5"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF_2019_F1_prova_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O primeiro bloco fica no chão; os outros são levantados $0{,}10$, $0{,}20$, $0{,}30$ e $0{,}40$ m.",
      "O trabalho é $mg(0{,}10+0{,}20+0{,}30+0{,}40)=0{,}5\\cdot10\\cdot1{,}0=5{,}0$ J.",
      "Logo, o trabalho realizado foi 5,0 J: **alternativa D**"
    ]
  },
  {
    "id": 96190310,
    "code": "OBF 2019 · III · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 10,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Em 1873, J",
    "text": "Em 1873, J. Maxwell (1831 – 1879), físico e matemático escocês, publicou o “ A Treatise on Electricity and Magnetism”, no qual apresentou a formulação matemática das leis empíricas do eletromagnetismo, conhecidas como as equações de Maxwell, terminando por conjecturar com uma afirmação que tinha feito entre 1861 e 1862, em que dizia que a “a luz é uma onda eletromagnética que se propaga no meio luminífero”. Dessa forma, podemos entender que a natureza de uma onda eletromagnética se caracteriza:",
    "options": [
      "Pela existência de um campo magnético e que se propaga a velocidade da luz",
      "Pela interdependência entre dois campos, elétrico e magnético, perpendiculares entre si e que se propaga com a velocidade da luz",
      "Pela existência de um campo elétrico e que se propaga a velocidade da luz",
      "Pelo fluxo de elétrons que se desloca com a velocidade da luz",
      "Pelo fluxo de elétrons que se desloca com a velocidade bem menor que a velocidade da luz"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Uma onda eletromagnética é formada por campos elétrico e magnético oscilando perpendiculares entre si.",
      "Ela se propaga no vácuo com a velocidade da luz, sem precisar de meio material.",
      "Logo, é a interdependência dos dois campos perpendiculares: **alternativa B**"
    ]
  },
  {
    "id": 96190314,
    "code": "OBF 2019 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Após uma aula de eletrização de corpos, num dia com baixa umidade do a",
    "text": "Após uma aula de eletrização de corpos, num dia com baixa umidade do ar, o professor realizou algumas experiências eletrostáticas, para em seguida fazer as seguintes afirmações: I. Atritando-se no cabelo seco de uma aluna dois pentes de plásticos iguais e pendurando-os por um fio isolante, quando um pente for aproximado do outro, eles se atraem; II. Atritando-se um pente de plástico no cabelo seco de uma aluna e aproximando-o de um filete de água, este filete será atraído pelo pente; III. Atritando-se um pente de plástico no cabelo seco de uma aluna e aproximando-o, sem tocar, de pedaços de papel, eles serão repelidos. Qual a alternativa apresenta uma resposta coerente?",
    "options": [
      "Somente I está correta",
      "II e III estão corretas",
      "Somente II está correta",
      "Todas estão corretas",
      "Todas estão falsas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Dois pentes eletrizados do mesmo jeito se repelem, não se atraem: I está errada.",
      "O pente eletrizado atrai o filete de água por indução: II está correta. Pedaços de papel neutros também são atraídos, não repelidos.",
      "Logo, somente II está correta: **alternativa C**"
    ]
  },
  {
    "id": 96190316,
    "code": "OBF 2019 · III · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Considere dois capacitores de capacitância A e B",
    "text": "Considere dois capacitores de capacitância A e B. Quando ligados em paralelo a capacitância equivalente é igual 20,0 µF e quando ligados em série, a capacitância equivalente é igual a 1/5 da capacitância A. Assim, podemos afirmar corretamente que os valores de A e B em µF, são respectivamente iguais a:",
    "options": [
      "2,0 e 8,0",
      "4,0 e 16,0",
      "16,0 e 4,0",
      "16,0 e 8,0",
      "8,0 e 4,0"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em paralelo, $A+B=20$. Em série, $AB/(A+B)=A/5$, o que dá $B=4$ µF.",
      "Então $A=20-4=16$ µF.",
      "Logo, A e B valem 16,0 e 4,0 µF: **alternativa C**"
    ]
  },
  {
    "id": 96190319,
    "code": "OBF 2019 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 19,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Em um experimento realizado com bolas de massas diferentes (m A = 2 m",
    "text": "Em um experimento realizado com bolas de massas diferentes (m A = 2 m B), a bola A desloca-se sobre uma mesa com uma velocidade de 4,0 m/s, colidindo com a bola B, que se encontrava em repouso sobre a mesma mesa. Co nsiderando que essa colisão é do tipo perfeitamente elástico, identifique os valores aproximados das velocidades das bolas A e B, após a colisão, em m/s:",
    "options": [
      "1,33 e 5,33",
      "2,33 e 4,33",
      "0,0 e 4,0",
      "1,33 e 1,33",
      "5,33 e 0,0"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na colisão elástica com $m_A=2m_B$ e B em repouso, A mantém $(2-1)/(2+1)=1/3$ da velocidade: $1{,}33$ m/s.",
      "B sai com $2\\cdot2/(2+1)=4/3$ da velocidade inicial de A: $5{,}33$ m/s.",
      "Logo, as velocidades são 1,33 e 5,33 m/s: **alternativa A**"
    ]
  },
  {
    "id": 96190302,
    "code": "OBF 2019 · III · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 2,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Uma bola homogênea de peso (p) e densidade (d B) é presa ao fundo de u",
    "text": "Uma bola homogênea de peso (p) e densidade (d B) é presa ao fundo de um recipiente vazio por um fio, capaz de suportar uma tração máxima de 4p. Ao colocarmos um líquido de densidade constante (d L=4dB) dentro do recipiente aberto, percebe -se que a bola passa a ser impulsionada para cima, tracionando o fio que a prende ao fun do do recipiente. Nesse sentido, ao deixar a bola completamente imersa:",
    "options": [
      "O fio não se arrebenta e o equilíbrio se estabelece",
      "O fio se arrebenta e a bola sobe ficando com metade do seu volume imerso",
      "A bola descerá até o fundo do recipiente",
      "Nenhuma conclusão poderá ser obtida porque não se sabe a massa da bola",
      "O fio se arrebenta e a bola sobe ficando com 25% do seu volume emerso"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Completamente imersa, o empuxo é $4$ vezes o peso, pois o líquido é $4$ vezes mais denso que a bola.",
      "A tração no fio é empuxo menos peso: $4p-p=3p$, abaixo do máximo de $4p$.",
      "Logo, o fio não se arrebenta e o equilíbrio se estabelece: **alternativa A**"
    ]
  },
  {
    "id": 96190320,
    "code": "OBF 2019 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 20,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Utilizando um acelerador de partículas, o professor de Física Moderna",
    "text": "Utilizando um acelerador de partículas, o professor de Física Moderna e Contemporânea mostrou aos seus alunos, c omo uma partícula alfa descreve uma trajetória curva de raio R, ao ser acelerada a partir do repouso por uma diferença de potencial igual a 1,0 kV ao adentrar em uma região cujo campo de indução magnética uniforme é igual a 0,2 T com direção perpendicular ao movimento da partícula. Indicando que a massa da partícula é igual a 6,68 x 10 -27 kg e a carga 3,2 x 10 -19 C, o valor do raio encontrado pelo professor foi, aproximadamente igual a:",
    "options": [
      "0,32 cm",
      "3,2 m",
      "32,0 cm",
      "3,2 cm",
      "32,0 m OLIMPÍADA BRASILEIRA DE FÍSICA – PROVA 1ª FASE - 2019 ENSINO MÉDIO - Alunos da 3ª Série do Ensino Médio e 4ª série do Ensino Técnico"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Acelerada por $1{,}0$ kV, a partícula ganha energia $qV$ e momento $p=\\sqrt{2mqV}\\approx2{,}1\\times10^{-21}$ kg·m/s.",
      "O raio magnético é $R=p/(qB)\\approx2{,}1\\times10^{-21}/(3{,}2\\times10^{-19}\\cdot0{,}2)\\approx0{,}032$ m.",
      "Logo, o raio é aproximadamente 3,2 cm: **alternativa D**"
    ]
  },
  {
    "id": 96190306,
    "code": "OBF 2019 · III · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2019",
    "phase": "1ª fase · III",
    "year": 2019,
    "number": 6,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Muitos anos antes do nascimento de Isaac Newton (1643 - 1727) o grande",
    "text": "Muitos anos antes do nascimento de Isaac Newton (1643 - 1727) o grande p intor e cientista italiano Leonardo da Vinci (1452 - 1519) afirmou: “Se uma força desloca certo corpo durante um determinado intervalo de tempo a certa distância, esta mesma força deslocará a metade deste corpo nesta mesma distância em duas vezes menos tem po”. Você concorda com essa afirmação?",
    "options": [
      "Não, mas em √2 vezes menos tempo",
      "Sim, mas em 0,5 vezes menos tempo",
      "Sim, mas em 4 vezes menos tempo",
      "Não, mas em √2 vezes mais tempo",
      "Não, mas em 0,5 vezes mais tempo"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "OBF_2019_F1_prova_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com metade da massa, a mesma força dá o dobro da aceleração.",
      "Para a mesma distância, $d=\\frac{1}{2}at^{2}$: dobrar $a$ reduz o tempo por $\\sqrt{2}$, não pela metade.",
      "Logo, não: o tempo é $\\sqrt{2}$ vezes menor: **alternativa A**"
    ]
  },
  {
    "id": 96200113,
    "code": "OBF 2020 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · I",
    "year": 2020,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "De acordo com as Leis de Kepler, os planetas, inclusive a Terra, descr",
    "text": "De acordo com as Leis de Kepler, os planetas, inclusive a Terra, descrevem órbitas elípticas em torno do Sol, que ocupa uma posição em um dos focos da elipse. Se a Terra descrevesse uma órbita circular em cujo centro estivesse o Sol, qual seria a principal mudança observável?",
    "options": [
      "Os eclipses seriam mais frequentes",
      "As estações do ano deixariam de existir",
      "A duração do dia seria maior que 24 horas",
      "A temperatura média da Terra seria muito maior",
      "O valor da velocidade de translação da Terra seria constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2020-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Numa órbita elíptica, a Terra acelera perto do Sol e desacelera longe dele.",
      "Numa órbita circular, a distância ao Sol seria constante e a velocidade de translação também.",
      "Logo, a principal mudança seria a velocidade de translação constante: **alternativa E**"
    ]
  },
  {
    "id": 96200115,
    "code": "OBF 2020 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · I",
    "year": 2020,
    "number": 15,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Duas esferas de aço, partindo de alturas diferentes, uma a 20,0 m e a",
    "text": "Duas esferas de aço, partindo de alturas diferentes, uma a 20,0 m e a outra a 16,0 m do solo, devem atingi-lo ao mesmo tempo. A que está a 20,0 m é solta a partir do repouso. Considerando desprezível a resistência do ar, esta situação será possível se a outra for arremessada com uma velocidade de",
    "options": [
      "2,0 m/s vertical para baixo",
      "2,0 m/s vertical para cima",
      "1,0 m/s vertical para baixo",
      "1,0 m/s vertical para cima",
      "a situação proposta não é possível"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2020-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A esfera de $20{,}0$ m leva $t=\\sqrt{2\\cdot20/10}=2{,}0$ s para cair.",
      "Para a de $16{,}0$ m levar o mesmo tempo, ela deve ser lançada para cima a $2{,}0$ m/s: sobe um pouco e compensa os $4$ m a menos.",
      "Logo, deve ser arremessada a 2,0 m/s vertical para cima: **alternativa B**"
    ]
  },
  {
    "id": 96200116,
    "code": "OBF 2020 · I · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · I",
    "year": 2020,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um dos focos da astronomia é o estudo dos sistemas binários, sistemas",
    "text": "Um dos focos da astronomia é o estudo dos sistemas binários, sistemas onde uma estrela orbita em torno de outra. Um destes sistemas é o HD 142527. Para compreender melhor como tais sistemas se formam e evoluem, os astrônomos se valeram do Atacama Large Millimeter/submillimeter Array (ALMA) para fazer uma nova e detalhada observação do disco protoplanetário em torno do sistema HD 142527, um sistema binário a cerca de 450 anos-luz da Terra em um aglomerado estelar jovem, conhecido como Associação EscorpiãoCentauro. O sistema HD 142527 consiste de uma estrela principal com um pouco mais que o dobro da massa do Sol e uma pequena companheira com apenas cerca de um terço da massa do Sol. Elas estão separadas mais ou menos pela distância entre o Sol e Saturno. (Disponível em https://www.blogs.unicamp.br/chivononpo/2016/02/13/formacao-de-planetasem-sistemas-estelares-binarios/, adaptado) Durante um debate sobre o texto são feitas três a rmações: I. Qualquer sonda lançada da Terra irá levar 450 anos para alcançar o HD 142527. II. Um evento, ocorrido no HD 142527 e observado aqui da Terra hoje, aconteceu há 450 anos atrás. III. As trajetórias de eventuais planetas desse sistema são elipses na qual cada estrela do binário ocupa um dos focos. É (são) correta(s) a(s) a rmativa(s):",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2020-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Estar a $450$ anos-luz significa que a luz de lá leva $450$ anos para chegar aqui.",
      "Então um evento observado hoje aconteceu há $450$ anos. Sondas são muito mais lentas que a luz.",
      "Logo, só a afirmativa II é correta: **alternativa B**"
    ]
  },
  {
    "id": 96200117,
    "code": "OBF 2020 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · I",
    "year": 2020,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As pessoas em algumas regiões do Brasil têm, no mês de outubro de 2020",
    "text": "As pessoas em algumas regiões do Brasil têm, no mês de outubro de 2020, enfrentado dias muito quentes. Em função disto, é frequente, nos meios de comunicação, ouvirmos as palavras calor, temperatura e sensação térmica em diferentes contextos. A sensação térmica, ou temperatura aparente, é a forma como os nossos corpos percebem a temperatura do ar. Esta temperatura é afetada por características ambientais que modi cam a taxa com a qual nossos corpos transferem calor para o ambiente. Em uma discussão de sala de aula sobre esse assunto, três a rmativas foram feitas: I. As três grandezas calor, temperatura e sensação térmica são medidas na mesma unidade. II. A transpiração, através da evaporação do suor, é uma das formas pelas quais o corpo humano cede calor para o ambiente. III. Locais onde a umidade relativa do ar é maior podem produzir uma sensação térmica de temperatura mais elevada mesmo em temperaturas ambientes mais amenas. É (são) correta(s) a(s) a rmativa(s):",
    "options": [
      "apenas I",
      "apenas II",
      "apenas III",
      "II e III",
      "I e III"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2020-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Calor é medido em joules, temperatura e sensação térmica em graus: I está errada.",
      "O suor evapora retirando calor do corpo, e ar úmido dificulta essa evaporação, aumentando a sensação de calor: II e III corretas.",
      "Logo, II e III são corretas: **alternativa D**"
    ]
  },
  {
    "id": 96200119,
    "code": "OBF 2020 · I · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · I",
    "year": 2020,
    "number": 19,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Durante um curso de tiro, um policial recebe a informação de que uma d",
    "text": "Durante um curso de tiro, um policial recebe a informação de que uma determinada arma de fogo dispara projéteis, de massa 50 g, a 1200 m/s. Buscando avaliar a energia de saída dos projéteis, ele determinou que, para ter a mesma energia, um tijolo de massa 2 kg deveria ser elevado a uma altura, em m, igual a",
    "options": [
      "1,8× 103",
      "7,2× 103",
      "3,6× 104",
      "1,8× 104",
      "7,2× 104"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2020-F1-N1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A energia do projétil é $\\frac{1}{2}\\cdot0{,}050\\cdot1200^{2}=36.000$ J.",
      "Para um tijolo de $2$ kg, $mgh=36.000$ dá $h=36.000/20=1.800$ m $=1{,}8\\times10^{3}$ m.",
      "Logo, a altura é $1{,}8\\times10^{3}$ m: **alternativa A**"
    ]
  },
  {
    "id": 96200211,
    "code": "OBF 2020 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 11,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma caixa de massa 5,0 kg em repouso no ponto A de um plano inclinado",
    "text": "Uma caixa de massa 5,0 kg em repouso no ponto A de um plano inclinado sofre um impulso \u0010instantâneo\u0011 de um menino. Após percorrer 4,5 m, a caixa para no ponto B. Considerando desprezível a resistência do ar e sabendo que o coe ciente de atrito cinético entre as superfícies em contato é µ = 0,20, determine aproximadamente a velocidade, em m/s, imprimida no caixote no ponto A. Dados: sen 12◦ = 0,20 e cos 12◦ = 0,98",
    "options": [
      "9,4",
      "8,4",
      "6,0",
      "4,6",
      "5,2"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Subindo o plano, a caixa desacelera por gravidade e atrito: $a=g(\\sin12^{\\circ}+\\mu\\cos12^{\\circ})\\approx10(0{,}20+0{,}20)=4{,}0$ m/s².",
      "Para parar em $4{,}5$ m, $v=\\sqrt{2\\cdot4{,}0\\cdot4{,}5}=6{,}0$ m/s.",
      "Logo, a velocidade imprimida foi aproximadamente 6,0 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96200212,
    "code": "OBF 2020 · II · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 12,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Em um laboratório didático de física, um professor realiza algumas tra",
    "text": "Em um laboratório didático de física, um professor realiza algumas transformações gasosas e pede para que os estudantes as identi quem como isotérmica, adiabática, isovolumétrica ou isobárica. As transformações foram: I. O gás contido em um recipiente é liberado através da súbita abertura da válvula de contenção do recipiente. II. Um botijão rígido e lacrado, contendo gás carbônico, é resfriado. III. Uma seringa metálica, dotada de um êmbolo móvel e cheia de O 2, é lentamente levada até o fundo de uma vasilha contendo grande quantidade de água. IV. Uma seringa de plástico, cheia de ar e provida de um êmbolo móvel, é rapidamente retirada do fundo de uma vasilha contendo água. As transformações I, II, III e IV podem ser classi cadas, respectivamente, como",
    "options": [
      "isotérmica, isobárica, adiabática, isotérmica",
      "isotérmica, isobárica, isotérmica, adiabática",
      "adiabática, isovolumétrica, isotérmica, isobárica",
      "isobárica, isovolumétrica, isobárica, adiabática",
      "adiabática, isovolumétrica, isotérmica, adiabática"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Abrir a válvula de repente e retirar a seringa rapidamente são processos rápidos, sem troca de calor: adiabáticos.",
      "Botijão rígido resfriado é isovolumétrico; seringa levada lentamente à água mantém a temperatura: isotérmica.",
      "Logo, a sequência é adiabática, isovolumétrica, isotérmica e adiabática: **alternativa E**"
    ]
  },
  {
    "id": 96200213,
    "code": "OBF 2020 · II · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Nas condições atmosféricas típicas (com uma temperatura a 20 ◦C), um b",
    "text": "Nas condições atmosféricas típicas (com uma temperatura a 20 ◦C), um balão de ar quente aquecido a 99 ◦C precisa de 3,91 m 3 de volume de envelope para levantar 1 kg. A quantidade de impulsão necessária não depende apenas da temperatura do ar no interior do envelope, mas também da temperatura externa, da altitude acima da linha do mar e da umidade do ar no exterior. Experimentalmente, para a faixa de altitude típica de voo, veri case uma variação linear na qual, para cada 1000 metros de altitude, o balão perde 3% do seu poder de impulsão. De acordo com o texto, para que um balão mantenha seu impulso a 1500 m de altura igual ao que tinha no solo, seu volume de envelope por kg de massa suspensa deve ter um acréscimo, em m 3, de",
    "options": [
      "0,018",
      "0,184",
      "3,18",
      "13,1",
      "18,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A $1.500$ m, o balão perde $3\\%\\cdot1{,}5=4{,}5\\%$ do impulso, restando $95{,}5\\%$.",
      "Para compensar, o volume deve ir a $3{,}91/0{,}955\\approx4{,}09$ m³: acréscimo de cerca de $0{,}184$ m³.",
      "Logo, o acréscimo deve ser de 0,184 m³: **alternativa B**"
    ]
  },
  {
    "id": 96200214,
    "code": "OBF 2020 · II · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 14,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Uma massa gasosa, considerada ideal, numa pressão P0 e numa temperatur",
    "text": "Uma massa gasosa, considerada ideal, numa pressão P0 e numa temperatura T0 expande de forma isobárica até ocupar o dobro do volume. Em seguida, esta massa sofre a realização de um trabalho de forma isotérmica, passando a ocupar o volume inicial. Ao nal da transformação isotérmica, o gás está a uma pressão P e a uma temperatura T , tais que:",
    "options": [
      "P =P0 ; T >T0",
      "P >P0 ; T <T0",
      "P <P0 ; T >T0",
      "P >P0 ; T >T0",
      "P <P0 ; T =T0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na expansão isobárica até o dobro do volume, a temperatura absoluta dobra: $T=2T_0$.",
      "Comprimindo isotermicamente de volta ao volume inicial, a pressão dobra: $P=2P_0$.",
      "Logo, $P>P_0$ e $T>T_0$: **alternativa D**"
    ]
  },
  {
    "id": 96200217,
    "code": "OBF 2020 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma pessoa está parada entre dois espelhos planos paralelos um voltado",
    "text": "Uma pessoa está parada entre dois espelhos planos paralelos um voltado para o outro, como representado na gura. Se essa pessoa se mover no sentido do espelho da esquerda com uma velocidade de 1,0 m/s, suas duas primeiras imagens no espelho da direita",
    "options": [
      "se afastam uma da outra com uma velocidade de 2,0 m/s",
      "se aproximam uma da outra com uma velocidade de 2,0 m/s",
      "se afastam uma da outra com uma velocidade de 1,0 m/s",
      "se aproximam uma da outra com uma velocidade de 1,0 m/s",
      "se deslocam juntas com a mesma velocidade"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A primeira imagem no espelho da direita se afasta dele conforme a pessoa se aproxima do da esquerda.",
      "A segunda imagem, formada por reflexões múltiplas, se move em sentido contrário, e as duas se aproximam a $2{,}0$ m/s uma da outra.",
      "Logo, elas se aproximam com velocidade de 2,0 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96200218,
    "code": "OBF 2020 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "O instantâneo da interferência de duas ondas que se propagam em sentid",
    "text": "O instantâneo da interferência de duas ondas que se propagam em sentidos opostos em uma corda é mostrado a seguir. Nele estão representadas as duas ondas e a onda resultante. Sabe-se que a frequência da fonte produtora das ondas é 5,0 Hz. Considere como o instante inicial um estado no qual a corda apresenta máxima deformação (por exemplo, pouco antes do estado representado na gura). O primeiro instante no qual a corda estará na horizontal, em s, é",
    "options": [
      "2× 10−2",
      "5× 10−2",
      "1× 10−1",
      "2× 10−1",
      "3× 10−1"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A onda estacionária oscila com frequência $5{,}0$ Hz, período $0{,}20$ s.",
      "Da deformação máxima até a corda ficar horizontal passa um quarto de período: $0{,}05$ s $=5\\times10^{-2}$ s.",
      "Logo, o primeiro instante é $5\\times10^{-2}$ s: **alternativa B**"
    ]
  },
  {
    "id": 96200219,
    "code": "OBF 2020 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "De acordo com as Leis de Kepler, os planetas, inclusive a Terra, descr",
    "text": "De acordo com as Leis de Kepler, os planetas, inclusive a Terra, descrevem órbitas elípticas em torno do Sol, que ocupa uma posição em um dos focos da elipse. Se a Terra descrevesse uma órbita circular em cujo centro estivesse o Sol, qual seria a principal mudança observável?",
    "options": [
      "Os eclipses seriam mais frequentes",
      "As estações do ano deixariam de existir",
      "A duração do dia seria maior que 24 horas",
      "A temperatura média da Terra seria muito maior",
      "O valor da velocidade de translação da Terra seria constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Numa órbita elíptica, a Terra acelera perto do Sol e desacelera longe dele.",
      "Numa órbita circular, a distância ao Sol seria constante e a velocidade de translação também.",
      "Logo, a principal mudança seria a velocidade de translação constante: **alternativa E**"
    ]
  },
  {
    "id": 96200220,
    "code": "OBF 2020 · II · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 20,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Tem-se duas peças de mesma massa M , uma de ouro e outra de alumínio,",
    "text": "Tem-se duas peças de mesma massa M , uma de ouro e outra de alumínio, ambas a 20 ◦C. O ouro possui calor especí co igual a 0,03 cal /g ◦C, calor latente de fusão igual a 15 cal/g e ponto de fusão igual a 1060 ◦C. O alumínio possui calor especí co igual a 0,2 cal /g ◦C , calor latente de fusão igual a 95 cal/g e ponto de fusão igual a 660 ◦C. O calor necessário para fundir totalmente a peça de ouro é o su ciente para",
    "options": [
      "fundir completamente a peça de alumínio e elevar a temperatura do liquido a 1064 ◦C",
      "fundir completamente a peça de alumínio sem ultrapassar a temperatura de 660 ◦C",
      "elevar a temperatura da peça de alumínio a 251 ◦C",
      "elevar a temperatura da peça de alumínio a 231 ◦C",
      "fundir apenas 1/4 da peça de alumínio"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Fundir o ouro pede, por grama, $0{,}03\\cdot1040+15\\approx46$ cal.",
      "No alumínio, isso eleva a temperatura de $46/0{,}2=231^{\\circ}$C, chegando a $20+231=251^{\\circ}$C, sem fundir.",
      "Logo, o calor eleva o alumínio a 251 °C: **alternativa C**"
    ]
  },
  {
    "id": 96200221,
    "code": "OBF 2020 · II · Q21",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 21,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A gura representa dois corpos A e B movendo-se um no sentido do outro,",
    "text": "A gura representa dois corpos A e B movendo-se um no sentido do outro, em pistas paralelas, com velocidades iguais de módulo 4,0 m/s. Quando um está a 12 m do outro, A adquire uma aceleração constante de 4,0 m/s 2 para a esquerda e B adquire uma aceleração de 2,0 m/s 2 também para a esquerda. (Todas as grandezas medidas em relação à pista.) Considerando como zero o instante no qual se iniciaram as acelerações, os corpos irão se encontrar",
    "options": [
      "no instante t = 1,5 s",
      "no instante t = 2,0 s",
      "no instante t = 3,0 s",
      "nos instantes t = 2,0 s e t = 3,0 s",
      "nos instantes t = 2,0 s e t = 6,0 s"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Igualando as posições de A e B, com as acelerações dadas, obtém-se $t^{2}-8t+12=0$.",
      "As raízes são $t=2{,}0$ s e $t=6{,}0$ s: eles se encontram, se separam e se encontram de novo.",
      "Logo, os encontros são em t = 2,0 s e t = 6,0 s: **alternativa E**"
    ]
  },
  {
    "id": 96200222,
    "code": "OBF 2020 · II · Q22",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 22,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma esfera, de massa m = 100 g, descreve um movimento circular uniform",
    "text": "Uma esfera, de massa m = 100 g, descreve um movimento circular uniforme de raio de 2,0 m com velocidade v = 10 m/s. Os módulos do trabalho e do impulso aplicado pela força resultante centrípeta, em um intervalo de tempo igual a meio período desse movimento, são, respectivamente,",
    "options": [
      "Zero e zero",
      "Zero e 2,0 kg .m .s −1",
      "5 J e 2,0 kg .m .s −1",
      "10 J e 2,0 kg .m .s −1",
      "10 J e zero"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A força centrípeta é sempre perpendicular ao deslocamento, então seu trabalho é zero.",
      "Em meio período, a velocidade inverte o sentido: o impulso é $2mv=2\\cdot0{,}1\\cdot10=2{,}0$ kg·m/s.",
      "Logo, trabalho zero e impulso de 2,0 kg·m·s$^{-1}$: **alternativa B**"
    ]
  },
  {
    "id": 96200223,
    "code": "OBF 2020 · II · Q23",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 23,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Bate estaca é um equipamento utilizado para a execução de fundações pr",
    "text": "Bate estaca é um equipamento utilizado para a execução de fundações profundas nas construções. Os bate estacas são usados para a cravação dos diversos tipos de estacas, como estaca pré-moldada de concreto, metálica e de madeira. É, em geral, composto de uma torre e um martelo que irá realizar o movimento que gerará a força necessária para a cravação da estaca no solo. O bate-estacas por gravidade é um dos tipos mais utilizados em obras. É composto por guias verticais e por um motor que tem a nalidade de erguer um peso (o martelo) até certa altura e soltá-lo. Quem faz o esforço da cravação é a gravidade. A média de golpes conseguidos é de 10 por minuto. A gura mostra um destes equipamentos Uma determinada obra usa um bate-estacas por gravidade cujo martelo tem massa de 200 kg. Considere que (1) inicialmente o martelo é solto de uma altura de 8,0 metros em relação à parte superior da estaca, (2) a cada batida a estaca afunda 10 cm no solo e (3) depois da batida o martelo é elevado à mesma altura em relação ao solo. Considerando que, a cada batida, 90% da energia mecânica do martelo é convertida em trabalho de perfuração do solo, o trabalho mecânico que ele realiza sobre a estaca no primeiro minuto é, em J, igual a",
    "options": [
      "1,60× 104",
      "1,44× 105",
      "1,54× 105",
      "1,60× 105",
      "1,71× 105 Texto para as questões 24 e 25 Um dos focos da astronomia é o estudo dos sistemas binários, sistemas onde uma estrela orbita em torno de outra. Um destes sistemas é o HD 142527. Para compreender melhor como tais sistemas se formam e evoluem, os astrônomos se valeram do Atacama Large Millimeter/submillimeter Array (ALMA) para fazer uma nova e detalhada observação do disco protoplanetário em torno do sistema HD 142527, um sistema binário a cerca de 450 anos-luz da Terra em um aglomerado estelar jovem, conhecido como Associação Escorpião-Centauro. O sistema HD 142527 consiste de uma estrela principal com um pouco mais que o dobro da massa do Sol e uma pequena companheira com apenas cerca de um terço da massa do Sol. Elas estão separadas mais ou menos pela distância entre o Sol e Saturno. (Disponível em https://www.blogs.unicamp.br/chivononpo/2016/02/13/formacao-de-planetas-em-sistemas-estelaresbinarios/, adaptado)"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em cada batida, o martelo cai cerca de $8$ m e $90\\%$ da energia $mgh$ vira trabalho de perfuração.",
      "Somando as $10$ batidas do primeiro minuto, com a estaca afundando $10$ cm por vez, o trabalho total é cerca de $1{,}54\\times10^{5}$ J.",
      "Logo, o trabalho no primeiro minuto é $1{,}54\\times10^{5}$ J: **alternativa C**"
    ]
  },
  {
    "id": 96200225,
    "code": "OBF 2020 · II · Q25",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · II",
    "year": 2020,
    "number": 25,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Durante um debate sobre o texto são feitas três a rmações",
    "text": "Durante um debate sobre o texto são feitas três a rmações: I. Qualquer sonda lançada da Terra irá levar 450 anos para alcançar o HD 142527. II. Um evento, ocorrido no HD 142527 e observado aqui da Terra hoje, aconteceu há 450 anos atrás. III. As trajetórias de eventuais planetas desse sistema são elipses na qual cada estrela do binário ocupa um dos focos. É (são) correta(s) a(s) a rmativa(s):",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "II e III Olimpíada Brasileira de Física - 2020 Primeira Fase - Nível II Folha de Respostas Nome: Série: E-mail: Assinatura: Para cada questão, de 1 a 25 ( Q.1 a Q.25 ), preencha completamente, desse modo , com tinta esferográ ca azul ou preta, o campo com a alternativa que você selecionou. As questões de 1 a 5 ( Q.1 a Q.5 ) são exclusivas para estudantes da 1 ª série. a b c d e Q.1 a b c d e Q.2 a b c d e Q.3 a b c d e Q.4 a b c d e Q.5 a b c d e Q.6 a b c d e Q.7 a b c d e Q.8 a b c d e Q.9 a b c d e Q.10 a b c d e Q.11 a b c d e Q.12 a b c d e Q.13 a b c d e Q.14 a b c d e Q.15 a b c d e a b c d e Q.16 a b c d e Q.17 a b c d e Q.18 a b c d e Q.19 a b c d e Q.20 a b c d e Q.21 a b c d e Q.22 a b c d e Q.23 a b c d e Q.24 a b c d e Q.25 a b c d e"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 1,
    "sourceFile": "OBF-2020-F1-N2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Estar a $450$ anos-luz significa que a luz de lá leva $450$ anos para chegar aqui.",
      "Então um evento observado hoje aconteceu há $450$ anos. Sondas são muito mais lentas que a luz.",
      "Logo, só a afirmativa II é correta: **alternativa B**"
    ]
  },
  {
    "id": 96200312,
    "code": "OBF 2020 · III · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "O instantâneo da interferência de duas ondas que se propagam em sentid",
    "text": "O instantâneo da interferência de duas ondas que se propagam em sentidos opostos em uma corda é mostrado a seguir. Nele estão representadas as duas ondas e a onda resultante. Sabe-se que a frequência da fonte produtora das ondas é 5,0 Hz. Considere como o instante inicial um estado no qual a corda apresenta máxima deformação (por exemplo, pouco antes do estado representado na gura). O primeiro instante no qual a corda estará na horizontal, em s, é",
    "options": [
      "2× 10−2",
      "5× 10−2",
      "1× 10−1",
      "2× 10−1",
      "3× 10−1"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A onda estacionária oscila com frequência $5{,}0$ Hz, período $0{,}20$ s.",
      "Da deformação máxima até a corda ficar horizontal passa um quarto de período: $0{,}05$ s $=5\\times10^{-2}$ s.",
      "Logo, o primeiro instante é $5\\times10^{-2}$ s: **alternativa B**"
    ]
  },
  {
    "id": 96200313,
    "code": "OBF 2020 · III · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 13,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Bate estaca é um equipamento utilizado para a execução de fundações pr",
    "text": "Bate estaca é um equipamento utilizado para a execução de fundações profundas nas construções. Os bate estacas são usados para a cravação dos diversos tipos de estacas, como estaca pré-moldada de concreto, metálica e de madeira. É, em geral, composto de uma torre e um martelo que irá realizar o movimento que gerará a força necessária para a cravação da estaca no solo. O bate-estacas por gravidade é um dos tipos mais utilizados em obras. É composto por guias verticais e por um motor que tem a nalidade de erguer um peso (o martelo) até certa altura e soltá-lo. Quem faz o esforço da cravação é a gravidade. A média de golpes conseguidos é de 10 por minuto. A gura mostra um destes equipamentos Uma determinada obra usa um bate-estacas por gravidade cujo martelo tem massa de 200 kg. Considere que (1) inicialmente o martelo é solto de uma altura de 8,0 metros em relação à parte superior da estaca, (2) a cada batida a estaca afunda 10 cm no solo e (3) depois da batida o martelo é elevado à mesma altura em relação ao solo. Considerando que, a cada batida, 90% da energia mecânica do martelo é convertida em trabalho de perfuração do solo, o trabalho mecânico que ele realiza sobre a estaca no primeiro minuto é, em J, igual a",
    "options": [
      "1,60× 104",
      "1,44× 105",
      "1,54× 105",
      "1,60× 105",
      "1,71× 105"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em cada batida, o martelo cai cerca de $8$ m e $90\\%$ da energia $mgh$ vira trabalho de perfuração.",
      "Somando as $10$ batidas do primeiro minuto, com a estaca afundando $10$ cm por vez, o trabalho total é cerca de $1{,}54\\times10^{5}$ J.",
      "Logo, o trabalho no primeiro minuto é $1{,}54\\times10^{5}$ J: **alternativa C**"
    ]
  },
  {
    "id": 96200314,
    "code": "OBF 2020 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 14,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Uma bússola naturalmente aponta para o Norte Geográ co da Terra",
    "text": "Uma bússola naturalmente aponta para o Norte Geográ co da Terra. Porém, a proximidade de sistemas especí cos podem levá-la a apontar em outra direção, ou seja, de etir. Considerados isoladamente, isto é sem a ação de outros sistemas, não haverá de exão da bússola se ela estiver muito próxima de",
    "options": [
      "uma placa de ferro",
      "uma esfera de alumínio",
      "um tubo de raios catódicos em funcionamento",
      "um solenoide percorrido por uma alta corrente elétrica",
      "um o de cobre percorrido por uma corrente elétrica reti cada"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Placa de ferro, tubo de raios catódicos, solenoide e fio com corrente geram ou respondem a campo magnético e desviam a bússola.",
      "Uma esfera de alumínio não é magnética nem gera campo: não desvia a bússola.",
      "Logo, não haverá deflexão perto da esfera de alumínio: **alternativa B**"
    ]
  },
  {
    "id": 96200315,
    "code": "OBF 2020 · III · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 15,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Tem-se duas peças de mesma massa M , uma de ouro e outra de alumínio,",
    "text": "Tem-se duas peças de mesma massa M , uma de ouro e outra de alumínio, ambas a 20 ◦C. O ouro possui calor especí co igual a 0,03 cal /g ◦C, calor latente de fusão igual a 15 cal/g e ponto de fusão igual a 1060 ◦C. O alumínio possui calor especí co igual a 0,2 cal /g ◦C , calor latente de fusão igual a 95 cal/g e ponto de fusão igual a 660 ◦C. O calor necessário para fundir totalmente a peça de ouro é o su ciente para",
    "options": [
      "fundir completamente a peça de alumínio e elevar a temperatura do liquido a 1064 ◦C",
      "fundir completamente a peça de alumínio sem ultrapassar a temperatura de 660 ◦C",
      "elevar a temperatura da peça de alumínio a 251 ◦C",
      "elevar a temperatura da peça de alumínio a 231 ◦C",
      "fundir apenas 1/4 da peça de alumínio"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Fundir o ouro pede, por grama, $0{,}03\\cdot1040+15\\approx46$ cal.",
      "No alumínio, isso eleva a temperatura de $46/0{,}2=231^{\\circ}$C, chegando a $20+231=251^{\\circ}$C, sem fundir.",
      "Logo, o calor eleva o alumínio a 251 °C: **alternativa C**"
    ]
  },
  {
    "id": 96200318,
    "code": "OBF 2020 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Durante um debate sobre o texto são feitas três a rmações",
    "text": "Durante um debate sobre o texto são feitas três a rmações: I. Qualquer sonda lançada da Terra irá levar 450 anos para alcançar o HD 142527. II. Um evento, ocorrido no HD 142527 e observado aqui da Terra hoje, aconteceu há 450 anos atrás. III. As trajetórias de eventuais planetas desse sistema são elipses na qual cada estrela do binário ocupa um dos focos. É (são) correta(s) a(s) a rmativa(s):",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Estar a $450$ anos-luz significa que a luz de lá leva $450$ anos para chegar aqui.",
      "Então um evento observado hoje aconteceu há $450$ anos. Sondas são muito mais lentas que a luz.",
      "Logo, só a afirmativa II é correta: **alternativa B**"
    ]
  },
  {
    "id": 96200319,
    "code": "OBF 2020 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 19,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Um foguete de massa igual a 5,0× 102 kg parte do repouso sofrendo impu",
    "text": "Um foguete de massa igual a 5,0× 102 kg parte do repouso sofrendo impulso resultante de 4,0× 106 Ns durante um intervalo de tempo de 2,0× 102 s. Considerando que a massa do foguete é constante, a potência média desenvolvida pelos propulsores do foguete nesse intervalo de tempo, em W, foi de",
    "options": [
      "1,0× 102",
      "2,0× 104",
      "2,0× 106",
      "8,0× 107",
      "1,6× 108"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O impulso de $4{,}0\\times10^{6}$ N·s sobre $5{,}0\\times10^{2}$ kg leva o foguete a $8.000$ m/s.",
      "A energia cinética final é $\\frac{1}{2}\\cdot500\\cdot8000^{2}=1{,}6\\times10^{10}$ J em $200$ s: potência média $8{,}0\\times10^{7}$ W.",
      "Logo, a potência média foi $8{,}0\\times10^{7}$ W: **alternativa D**"
    ]
  },
  {
    "id": 96200320,
    "code": "OBF 2020 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 20,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Para facilitar a exploração espacial, os cientistas buscam desenvolver",
    "text": "Para facilitar a exploração espacial, os cientistas buscam desenvolver motores que possam acelerar as naves durante um período de tempo longo e com baixo consumo de combustível. Uma alternativa é o sistema de propulsão elétrica de íons. Atualmente estão sendo desenvolvidos propulsores deste tipo que podem proporcionar até 100 kW de potência e alcançar velocidades de 15 km/s a 30 km/s. Considere um foguete de massa 6000 kg equipado com um sistema deste. Quanto tempo, em horas, o sistema de propulsão deve funcionar, a plena potência ( 100 kW), para alcançar a velocidade de 20 km/s partindo do repouso? (Admita em suas considerações que o jato de íons tem massa desprezível.)",
    "options": [
      "1,2× 107",
      "6,0× 104",
      "2,0× 104",
      "3,3× 103",
      "6,0× 102 Olimpíada Brasileira de Física - 2020 Primeira Fase - Nível III Folha de Respostas Nome: Série: E-mail: Assinatura: Para cada questão, de 1 a 20 ( Q.1 a Q.20 ), preencha completamente, desse modo , com tinta esferográ ca azul ou preta, o campo com a alternativa que você selecionou. a b c d e Q.1 a b c d e Q.2 a b c d e Q.3 a b c d e Q.4 a b c d e Q.5 a b c d e Q.6 a b c d e Q.7 a b c d e Q.8 a b c d e Q.9 a b c d e Q.10 a b c d e a b c d e Q.11 a b c d e Q.12 a b c d e Q.13 a b c d e Q.14 a b c d e Q.15 a b c d e Q.16 a b c d e Q.17 a b c d e Q.18 a b c d e Q.19 a b c d e Q.20 a b c d e"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A energia cinética para $20$ km/s é $\\frac{1}{2}\\cdot6000\\cdot(20.000)^{2}=1{,}2\\times10^{12}$ J.",
      "A $100$ kW, o tempo é $1{,}2\\times10^{12}/10^{5}=1{,}2\\times10^{7}$ s, cerca de $3{,}3\\times10^{3}$ horas.",
      "Logo, o sistema deve funcionar por $3{,}3\\times10^{3}$ horas: **alternativa D**"
    ]
  },
  {
    "id": 96200309,
    "code": "OBF 2020 · III · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2020",
    "phase": "1ª fase · III",
    "year": 2020,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Uma pessoa está parada entre dois espelhos planos paralelos um voltado",
    "text": "Uma pessoa está parada entre dois espelhos planos paralelos um voltado para o outro, como representado na gura. Se essa pessoa se mover no sentido do espelho da esquerda com uma velocidade de 1,0 m/s, suas duas primeiras imagens no espelho da direita",
    "options": [
      "se afastam uma da outra com uma velocidade de 2,0 m/s",
      "se aproximam uma da outra com uma velocidade de 2,0 m/s",
      "se afastam uma da outra com uma velocidade de 1,0 m/s",
      "se aproximam uma da outra com uma velocidade de 1,0 m/s",
      "se deslocam juntas com a mesma velocidade"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "OBF-2020-F1-N3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A primeira imagem no espelho da direita se afasta dele conforme a pessoa se aproxima do da esquerda.",
      "A segunda imagem, formada por reflexões múltiplas, se move em sentido contrário, e as duas se aproximam a $2{,}0$ m/s uma da outra.",
      "Logo, elas se aproximam com velocidade de 2,0 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96210112,
    "code": "OBF 2021 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · I",
    "year": 2021,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Para medir o comprimento de um campo de futebol, uma pessoa xa a extre",
    "text": "Para medir o comprimento de um campo de futebol, uma pessoa xa a extremidade A da trena mostrada na gura em uma das traves do gol. Ela então caminha em linha reta em direção à outra trave movendo-se com velocidade constante de 0,8 m/s, segurando a trena pela alça e deixando a manivela livre. Durante seu movimento, a trena desenrola e a manivela da trena gira. Durante este movimento, o tempo que a manivela leva para completar cada volta e a velocidade linear de sua extremidade, respectivamente",
    "options": [
      "aumenta e aumenta",
      "diminui e aumenta",
      "diminui e permanece constante",
      "permanece constante e aumenta",
      "aumenta e permanece constante"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "obf2021_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Conforme a trena desenrola, o raio do rolo diminui, então cada volta libera menos fita e leva menos tempo.",
      "Com voltas mais rápidas, a extremidade da manivela gira com maior velocidade linear.",
      "Logo, o tempo por volta diminui e a velocidade da extremidade aumenta: **alternativa B**"
    ]
  },
  {
    "id": 96210114,
    "code": "OBF 2021 · I · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · I",
    "year": 2021,
    "number": 14,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Durante os loops, o piloto é submetido a uma aceleração de aproximadam",
    "text": "Durante os loops, o piloto é submetido a uma aceleração de aproximadamente",
    "options": [
      "0.0",
      "9,8 m/s 2",
      "20 m/s 2",
      "29 m/s 2",
      "58 m/s 2"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "obf2021_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O globo tem $6$ m de diâmetro, raio $3$ m, e o loop leva $2$ s: velocidade $2\\pi\\cdot3/2\\approx9{,}4$ m/s.",
      "A aceleração centrípeta é $v^{2}/R\\approx9{,}4^{2}/3\\approx29$ m/s².",
      "Logo, a aceleração é de aproximadamente 29 m/s²: **alternativa D**"
    ]
  },
  {
    "id": 96210118,
    "code": "OBF 2021 · I · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · I",
    "year": 2021,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "No dia 23/03/2021, o mega navio cargueiro Ever Given encalhou no canal",
    "text": "No dia 23/03/2021, o mega navio cargueiro Ever Given encalhou no canal de Suez. Suas dimensões são colossais: 399,94 metros de comprimento, 58,8 metros de largura e 14,5 metros de altura, com peso bruto de 220 940 toneladas vazio, e DWT Summer de 199 692 toneladas. No âmbito náutico, o porte (DWT ou dwt) é soma de todos os pesos variáveis que um navio é capaz de embarcar em segurança. É constituído pelo somatório dos pesos do combustível, água, mantimentos, consumíveis, tripulantes, passageiros, bagagens e carga embarcados. Frear um navio deste porte também é bastante complexo. Navios deste porte, em alto mar, viajando a velocidade máxima percorrem aproximadamente 3,0 km para atingirem o repouso deste o momento em que o giro do motor é invertido. A força resultante necessária para, em alto mar, levar um navio como este, com carga total, da velocidade máxima de 42,2 km/h ao repouso é, em N, aproximadamente",
    "options": [
      "9,0× 103",
      "5,1× 106",
      "9,6× 106",
      "6,4× 108",
      "1,2× 108"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "obf2021_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com carga total, a massa é cerca de $220.940+199.692\\approx420.000$ toneladas $=4{,}2\\times10^{8}$ kg, a $42{,}2$ km/h $\\approx11{,}7$ m/s.",
      "A energia cinética é $\\frac{1}{2}mv^{2}\\approx2{,}9\\times10^{10}$ J, dissipada em $3.000$ m: força média $\\approx9{,}6\\times10^{6}$ N.",
      "Logo, a força resultante necessária é aproximadamente $9{,}6\\times10^{6}$ N: **alternativa C**"
    ]
  },
  {
    "id": 96210213,
    "code": "OBF 2021 · II · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · II",
    "year": 2021,
    "number": 13,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma pessoa possui duas vasilhas construídas com características idênti",
    "text": "Uma pessoa possui duas vasilhas construídas com características idênticas, exceto pelo fato de uma ter a tampa larga e fundo estreito (vasilha A) e a outra ter tampa estreita e fundo largo (vasilha B). A pessoa enche completamente as duas com água. O diâmetro da parte larga D é o dobro do da parte estreita d. As vasilhas são apoiadas em uma superfície plana e horizontal. Sejam PA e PB as pressões que as vasilhas A e B fazem, respectivamente, na superfície de apoio e sejam P1 e P2 as pressões que os líquidos fazem, respectivamente, no fundo dos recipientes A e B",
    "options": [
      "PA =PB e P1 =P2",
      "PA = 2PB e P1 =P2",
      "PA = 4PB e P1 =P2",
      "PA = 2PB e P1 = 2P2",
      "PA = 4PB e P1 = 4P2"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "obf2021_fase1_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As duas vasilhas têm o mesmo volume de água, logo o mesmo peso. Mas a base de A tem diâmetro $d$ e a de B, $2d$: área $4$ vezes maior em B.",
      "Assim, a pressão de A sobre o apoio é $4$ vezes a de B. Já a pressão do líquido no fundo, $\\rho gh$, depende só da altura, igual nas duas.",
      "Logo, $P_A=4P_B$ e $P_1=P_2$: **alternativa C**"
    ]
  },
  {
    "id": 96210219,
    "code": "OBF 2021 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · II",
    "year": 2021,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A pesquisa feita pelo Instituto de Tecnologia de Massachusetts (MIT) e",
    "text": "A pesquisa feita pelo Instituto de Tecnologia de Massachusetts (MIT) e publicada pelo periódico Science Direct diz que a ressonância é capaz de deformar o coronavírus. Os cientistas estudaram a forma do vírus e concluíram que o formato com pontas e o material elástico com o qual ele é composto podem ser suscetíveis a vibrações. Nos testes usaram então frequências para tentar causar danos no vírus. Para ver os resultados, o processo foi criado em computador. Os cientistas criaram modelos do vírus e viram como ele reage a simulação das vibrações em diversas frequências. Os testes começaram com 100 MHz, mas não causaram grandes danos à estrutura. Os pesquisadores passaram então para frequências mais baixas, entre 25 MHz e 50 MHz, e nessas o vírus sofreu danos por conta da ressonância, que cria drástico aumento na amplitude da vibração. A pesquisa ainda está em fase inicial e, até o momento, foram feitas apenas simulações. Os comprimentos de onda das ondas que causaram danos no vírus estão entre",
    "options": [
      "6,8 µm e 13,6 µm",
      "6,0 m e 12 m",
      "6,8 m e 13,6 m",
      "8,5× 103 m e 17× 103 m",
      "6,0× 106 m e 12× 106 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "obf2021_fase1_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (E) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda é $\\lambda=c/f$. Para $50$ MHz, $\\lambda=3\\times10^{8}/5\\times10^{7}=6{,}0$ m.",
      "Para $25$ MHz, $\\lambda=12$ m. As ondas que danificaram o vírus têm entre $6{,}0$ m e $12$ m.",
      "Logo, os comprimentos de onda estão entre 6,0 m e 12 m: **alternativa B**"
    ]
  },
  {
    "id": 96210318,
    "code": "OBF 2021 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · III",
    "year": 2021,
    "number": 18,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Partículas de massa m e carga q são lançadas em uma região de campo ma",
    "text": "Partículas de massa m e carga q são lançadas em uma região de campo magnético uniforme ⃗B com uma velocidade ⃗V . Seja θ o ângulo entre ⃗V e ⃗B. Quando 0◦ < θ <90◦ as partículas descrevem uma trajetória espiral de diâmetro D0 e passo L0 como mostrada na gura. Se apenas o ângulo de lançamento θ for aumentado, as partículas descreverão uma trajetórica espirada com diâmetro D e passo L, que, comparados aos valores anteriores, são",
    "options": [
      "D >D0 e L>L 0",
      "D >D0 e L =L0",
      "D =D0 e L>L 0",
      "D =D0 e L<L 0",
      "D >D0 e L<L 0"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 11,
    "sourceFile": "obf2021_fase1_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Aumentando o ângulo $\\theta$, cresce a componente da velocidade perpendicular ao campo, que define o diâmetro da espiral: $D>D_0$.",
      "Ao mesmo tempo, diminui a componente paralela ao campo, que define o passo: $L<L_0$.",
      "Logo, $D>D_0$ e $L<L_0$: **alternativa E**"
    ]
  },
  {
    "id": 96210319,
    "code": "OBF 2021 · III · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · III",
    "year": 2021,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "A pesquisa feita pelo Instituto de Tecnologia de Massachusetts (MIT) e",
    "text": "A pesquisa feita pelo Instituto de Tecnologia de Massachusetts (MIT) e publicada pelo periódico Science Direct diz que a ressonância é capaz de deformar o coronavírus. Os cientistas estudaram a forma do vírus e concluíram que o formato com pontas e o material elástico com o qual ele é composto podem ser suscetíveis a vibrações. Nos testes usaram então frequências para tentar causar danos no vírus. Para ver os resultados, o processo foi criado em computador. Os cientistas criaram modelos do vírus e viram como ele reage a simulação das vibrações em diversas frequências. Os testes começaram com 100 MHz, mas não causaram grandes danos à estrutura. Os pesquisadores passaram então para frequências mais baixas, entre 25 MHz e 50 MHz, e nessas o vírus sofreu danos por conta da ressonância, que cria drástico aumento na amplitude da vibração. A pesquisa ainda está em fase inicial e, até o momento, foram feitas apenas simulações. Os comprimentos de onda das ondas que causaram danos no vírus estão entre",
    "options": [
      "6,8 µm e 13,6 µm",
      "6,0 m e 12 m",
      "6,8 m e 13,6 m",
      "8,5× 103 m e 17× 103 m",
      "6,0× 106 m e 12× 106 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "obf2021_fase1_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Gabarito do JSON do Canal (E) divergia da derivação; corrigido para B seguindo a resolução registrada. Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda é $\\lambda=c/f$. Para $50$ MHz, $\\lambda=3\\times10^{8}/5\\times10^{7}=6{,}0$ m.",
      "Para $25$ MHz, $\\lambda=12$ m. As ondas que danificaram o vírus têm entre $6{,}0$ m e $12$ m.",
      "Logo, os comprimentos de onda estão entre 6,0 m e 12 m: **alternativa B**"
    ]
  },
  {
    "id": 96210320,
    "code": "OBF 2021 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2021",
    "phase": "1ª fase · III",
    "year": 2021,
    "number": 20,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Uma pessoa possui duas vasilhas construídas com características idênti",
    "text": "Uma pessoa possui duas vasilhas construídas com características idênticas, exceto pelo fato de uma ter a tampa larga e fundo estreito (vasilha A) e a outra ter tampa estreita e fundo largo (vasilha B). A pessoa enche completamente as duas com água. O diâmetro da parte larga D é o dobro do da parte estreita d. As vasilhas são apoiadas em uma superfície plana e horizontal. Sejam PA e PB as pressões que as vasilhas A e B fazem, respectivamente, na superfície de apoio e sejam P1 e P2 as pressões que os líquidos fazem, respectivamente, no fundo dos recipientes A e B",
    "options": [
      "PA =PB e P1 =P2",
      "PA = 2PB e P1 =P2",
      "PA = 4PB e P1 =P2",
      "PA = 2PB e P1 = 2P2",
      "PA = 4PB e P1 = 4P2"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 12,
    "sourceFile": "obf2021_fase1_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As duas vasilhas têm o mesmo volume de água, logo o mesmo peso. Mas a base de A tem diâmetro $d$ e a de B, $2d$: área $4$ vezes maior em B.",
      "Assim, a pressão de A sobre o apoio é $4$ vezes a de B. Já a pressão do líquido no fundo, $\\rho gh$, depende só da altura, igual nas duas.",
      "Logo, $P_A=4P_B$ e $P_1=P_2$: **alternativa C**"
    ]
  },
  {
    "id": 96220112,
    "code": "OBF 2022 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · I",
    "year": 2022,
    "number": 12,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma ferramenta de 1 kg é levada para a Lua onde a aceleração da gravid",
    "text": "Uma ferramenta de 1 kg é levada para a Lua onde a aceleração da gravidade é 1/6 da aceleração da gravidade na Terra. Aproximadamente, quais são, respectivamente a massa e o peso dessa ferramenta na Lua?",
    "options": [
      "0,17 kg e 0 N",
      "0,17 kg e 1,7 N",
      "1,0 kg e 0 N",
      "1,0 kg e 0,17 N",
      "1,0 kg e 1,7 N"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "obf2022_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A massa não muda ao ir para a Lua: continua $1{,}0$ kg.",
      "O peso fica $1/6$ do peso na Terra: $10/6\\approx1{,}7$ N.",
      "Logo, massa de 1,0 kg e peso de 1,7 N: **alternativa E**"
    ]
  },
  {
    "id": 96220113,
    "code": "OBF 2022 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · I",
    "year": 2022,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Minas Gerais é famosas por suas montanhas",
    "text": "Minas Gerais é famosas por suas montanhas. Em virtude disto várias de suas cidades possuem muitas ladeiras, subidas muito íngremes. Por isso é comum encontrar ruas em zigue-zagues, como essa na cidade de Nova Lima, MG, mostrada na gura. Este arruamento foi construído em 1894 para dar acesso ao bairro recém criado na antiga Villa Nova de Lima. É um exemplo original de utilização de rampas em formato de zigue-zague para reduzir impacto de ladeira com forte inclinação. Sua concepção facilitava o tráfego de moradores e possibilitava a passagem de tropas de burro com carregamentos, meio de transporte utilizado na época. Hoje, o arruamento em zigue-zague é considerado um dos maiores atrativos turísticos urbanos do município, estando entre os símbolos que representam o cartão postal da cidade. Observe na gura há escadas laterais, logo é possível percorrer a ladeira tanto pelas escadas quanto pelas rampas. Considere que um atleta em treinamento consiga subir tanto pela escada quanto pelas rampas com a mesma rapidez (velocidade escalar) e faz seus exercícios carregando um lastro de massa M . Sejam We e Pe, respectivamente, o trabalho que o atleta realiza sobre o lastro e Pe a energia por unidade de tempo (potência) que ele transfere para o lastro quando ele sobe a ladeira pela escada; e Wr e Pr são as grandezas análogas quando sobe pela rampa. Podemos a rmar que:",
    "options": [
      "We = Wr e Pe = Pr",
      "We > W r e Pe > P r",
      "We = Wr e Pe > P r",
      "We < W r e Pe > P r",
      "We < W r e Pe < P r"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "obf2022_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O trabalho sobre o lastro é $Mg$ vezes a altura subida, a mesma pela escada ou pela rampa.",
      "Mas pela escada o caminho é mais curto e, com a mesma rapidez, o tempo é menor: a potência é maior.",
      "Logo, $W_e=W_r$ e $P_e>P_r$: **alternativa C**"
    ]
  },
  {
    "id": 96220117,
    "code": "OBF 2022 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · I",
    "year": 2022,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma estudante física viaja dentro de um táxi que tem um amuleto pendur",
    "text": "Uma estudante física viaja dentro de um táxi que tem um amuleto pendurado no espelho retrovisor, que funciona como um pêndulo. O táxi anda sobre um trecho plano com pavimento liso e perfeitamente conservado. Quando percorre um trecho retilíneo com rapidez constante ela observa que o o que prende o amuleto está perfeitamente na vertical. Considere as seguintes observações feita pela estudante em dois trechos do caminho:  No trecho I, no referencial do carro, o amuleto se deslocou levemente para trás ao longo do comprimento do carro.  No trecho II, no referencial do carro, o amuleto se deslocou na direção transversal do carro no sentido da janela lateral esquerda (do motorista). Sobre o movimento nos trechos podemos a rmar que:",
    "options": [
      "No trecho I a rapidez do táxi aumentou. No trecho II o táxi virou para a direita",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a direita e sua rapidez diminuiu",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a esquerda e sua rapidez diminuiu",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a direita e manteve sua a rapidez constante",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a esquerda e manteve sua a rapidez constante"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "obf2022_fase1_nivel1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Amuleto deslocado para trás indica aceleração para frente: a rapidez do táxi aumentou no trecho I.",
      "Deslocado para a esquerda, o amuleto responde à aceleração centrípeta para a direita: o táxi virou para a direita no trecho II.",
      "Logo, rapidez aumentou em I e virou para a direita em II: **alternativa A**"
    ]
  },
  {
    "id": 96220212,
    "code": "OBF 2022 · II · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · II",
    "year": 2022,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma estudante física viaja dentro de um táxi que tem um amuleto pendur",
    "text": "Uma estudante física viaja dentro de um táxi que tem um amuleto pendurado no espelho retrovisor, que funciona como um pêndulo. O táxi anda sobre um trecho plano com pavimento liso e perfeitamente conservado. Quando percorre um trecho retilíneo com rapidez constante ela observa que o o que prende o amuleto está perfeitamente na vertical. Considere as seguintes observações feita pela estudante em dois trechos do caminho:  No trecho I, no referencial do carro, o amuleto se deslocou levemente para trás ao longo do comprimento do carro.  No trecho II, no referencial do carro, o amuleto se deslocou na direção transversal do carro no sentido da janela lateral esquerda (do motorista). Sobre o movimento nos trechos podemos a rmar que:",
    "options": [
      "No trecho I a rapidez do táxi aumentou. No trecho II o táxi virou para a direita",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a direita e sua rapidez diminuiu",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a esquerda e sua rapidez diminuiu",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a direita e manteve sua a rapidez constante",
      "No trecho I a rapidez do táxi diminuiu. No trecho II o táxi virou para a esquerda e manteve sua a rapidez constante"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "obf2022_fase1_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Amuleto deslocado para trás indica aceleração para frente: a rapidez do táxi aumentou no trecho I.",
      "Deslocado para a esquerda, o amuleto responde à aceleração centrípeta para a direita: o táxi virou para a direita no trecho II.",
      "Logo, rapidez aumentou em I e virou para a direita em II: **alternativa A**"
    ]
  },
  {
    "id": 96220217,
    "code": "OBF 2022 · II · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · II",
    "year": 2022,
    "number": 17,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma pequena pedra é lançada verticalmente para cima",
    "text": "Uma pequena pedra é lançada verticalmente para cima. Quando ela está no ponto mais alto de sua trajetória podemos a rmar que:",
    "options": [
      "suas velocidade e aceleração são nulas",
      "sua velocidade é nula e sua aceleração aponta para baixo",
      "sua velocidade é nula e sua aceleração aponta para cima",
      "sua velocidade aponta para cima e sua aceleração é nula",
      "sua velocidade aponta para baixo e sua aceleração é nula"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "obf2022_fase1_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No ponto mais alto, a pedra para de subir por um instante: velocidade nula.",
      "A gravidade continua agindo, com aceleração apontando para baixo.",
      "Logo, velocidade nula e aceleração para baixo: **alternativa B**"
    ]
  },
  {
    "id": 96220218,
    "code": "OBF 2022 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · II",
    "year": 2022,
    "number": 18,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um fazendeiro instala na entrada de sua propriedade uma porteira cujo",
    "text": "Um fazendeiro instala na entrada de sua propriedade uma porteira cujo peso é 50 kgf. Na instalação ele utiliza duas dobradiças igualmente distantes do centro da porteira e a uma distância H uma da outra, como representado na gura. Sejam Ax e Ay as componentes horizontal e vertical da força aplicada na porteira pela dobradiça de cima e Bx e By as grandezas análogas para dobradiça de baixo. Caso o fazendeiro instalasse a porteira com uma distância H menor, as forças aplicadas pelas dobradiças seriam tais que:",
    "options": [
      "|Ay + By| aumentaria; |Ax| e |Bx| aumentariam",
      "|Ay + By| aumentaria; |Ax| e |Bx| permaneceriam iguais",
      "|Ay + By| permaneceria igual; |Ax| e |Bx| diminuiriam",
      "|Ay + By| permaneceria igual; |Ax| e |Bx| permaneceriam iguais",
      "|Ay + By| permaneceria iguai; |Ax| e |Bx| aumentariam"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "obf2022_fase1_nivel2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A soma das componentes verticais sustenta o peso da porteira, independente da distância entre dobradiças.",
      "As componentes horizontais formam um binário contra o torque do peso: com $H$ menor, elas precisam ser maiores.",
      "Logo, $|A_y+B_y|$ permanece igual e $|A_x|$ e $|B_x|$ aumentam: **alternativa E**"
    ]
  },
  {
    "id": 96220314,
    "code": "OBF 2022 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · III",
    "year": 2022,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Minas Gerais é famosas por suas montanhas",
    "text": "Minas Gerais é famosas por suas montanhas. Em virtude disto várias de suas cidades possuem muitas ladeiras, subidas muito íngremes. Por isso é comum encontrar ruas em zigue-zagues, como essa na cidade de Nova Lima, MG, mostrada na gura. Este arruamento foi construído em 1894 para dar acesso ao bairro recém criado na antiga Villa Nova de Lima. É um exemplo original de utilização de rampas em formato de zigue-zague para reduzir impacto de ladeira com forte inclinação. Sua concepção facilitava o tráfego de moradores e possibilitava a passagem de tropas de burro com carregamentos, meio de transporte utilizado na época. Hoje, o arruamento em zigue-zague é considerado um dos maiores atrativos turísticos urbanos do município, estando entre os símbolos que representam o cartão postal da cidade. Observe na gura há escadas laterais, logo é possível percorrer a ladeira tanto pelas escadas quanto pelas rampas. Considere que um atleta em treinamento consiga subir tanto pela escada quanto pelas rampas com a mesma rapidez (velocidade escalar) e faz seus exercícios carregando um lastro de massa M . Sejam We e Pe, respectivamente, o trabalho que o atleta realiza sobre o lastro e Pe a energia por unidade de tempo (potência) que ele transfere para o lastro quando ele sobe a ladeira pela escada; e Wr e Pr são as grandezas análogas quando sobe pela rampa. Podemos a rmar que:",
    "options": [
      "We = Wr e Pe = Pr",
      "We > W r e Pe > P r",
      "We = Wr e Pe > P r",
      "We < W r e Pe > P r",
      "We < W r e Pe < P r"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "obf2022_fase1_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O trabalho sobre o lastro é $Mg$ vezes a altura subida, a mesma pela escada ou pela rampa.",
      "Mas pela escada o caminho é mais curto e, com a mesma rapidez, o tempo é menor: a potência é maior.",
      "Logo, $W_e=W_r$ e $P_e>P_r$: **alternativa C**"
    ]
  },
  {
    "id": 96220317,
    "code": "OBF 2022 · III · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2022",
    "phase": "1ª fase · III",
    "year": 2022,
    "number": 17,
    "topic": "Termologia",
    "level": "Difícil",
    "title": "Qual a massa de gelo, a 0 ◦C, que pode ser derretida com o calor neces",
    "text": "Qual a massa de gelo, a 0 ◦C, que pode ser derretida com o calor necessário para fundir um pequeno bloco de chumbo de 50 g, inicialmente à temperatura 28 ◦C? Considere as seguintes propriedades (aproximadas) para o chumbo: temperatura de fusão 328 ◦C, calor especí co 0,03 cal/g ◦C e calor latente de fusão 6 cal/g",
    "options": [
      "3,8",
      "4,7",
      "5,6",
      "9,4",
      "9,9"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "obf2022_fase1_nivel3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Aquecer e fundir o chumbo pede $50\\cdot0{,}03\\cdot300+50\\cdot6=450+300=750$ cal.",
      "Derreter gelo a $0^{\\circ}$C consome $80$ cal/g: massa $750/80\\approx9{,}4$ g.",
      "Logo, podem ser derretidos aproximadamente 9,4 g de gelo: **alternativa D**"
    ]
  },
  {
    "id": 96230112,
    "code": "OBF 2023 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um satélite se move em uma órbita circular em torno da Terra",
    "text": "Um satélite se move em uma órbita circular em torno da Terra. Considere as seguintes afirmações feitas por um observador que analisa o movimento a partir de um referencial inercial. I. Na direção radial, a única força que atua no satélite é a força gravitacional centrípeta. II. Na direção radial, além da força gravitacional centrípeta também atua uma força centrífuga. III. É necessário um motor para sustentar o movimento do satélite na direção tangencial. São corretas as alternativas:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "I e III",
      "II e IV"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Num referencial inercial, a única força sobre o satélite é a gravidade, que faz o papel de centrípeta.",
      "Não há força centrífuga nesse referencial, nem motor é necessário para manter o movimento tangencial.",
      "Logo, apenas a afirmação I é correta: **alternativa A**"
    ]
  },
  {
    "id": 96230115,
    "code": "OBF 2023 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um caminhão viaja ao longo de uma estrada reta e horizontal",
    "text": "Um caminhão viaja ao longo de uma estrada reta e horizontal. O compartimento de carga é plano e tem alguns objetos pesados dispersos esparsamente. Os objetos estão apoiados no piso do compartimento, não tocam nas laterais nem se tocam entre si. Se o caminhão está aumentando sua rapidez, quais são as forças que, atuando sobre os objetos, também fazem com que eles aumentem de rapidez? Considere que os objetos não se movem em relação ao caminhão",
    "options": [
      "As forças de reação normais",
      "As forças de atrito cinético",
      "O peso dos corpos",
      "As forças de atrito estático",
      "Nenhuma força é necessária, pois estão em repouso em relação ao caminhão"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Os objetos aceleram junto com o caminhão sem deslizar sobre o piso.",
      "Quem os empurra para frente é o atrito estático com o piso do compartimento.",
      "Logo, são as forças de atrito estático: **alternativa D**"
    ]
  },
  {
    "id": 96230119,
    "code": "OBF 2023 · I · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 19,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Sabendo que o latente de vaporização da água é2,26 × 106 J/kg, quanto",
    "text": "Sabendo que o latente de vaporização da água é2,26 × 106 J/kg, quanto calor é necessário, aproximadamente, para vaporizar 2,0 g de água à temperatura de ebulição e à pressão atmosférica?",
    "options": [
      "8,4 J",
      "500 J",
      "670 J",
      "840 J",
      "4500 J"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O calor de vaporização é $Q=mL=0{,}0020\\cdot2{,}26\\times10^{6}\\approx4.520$ J.",
      "Logo, são necessários aproximadamente 4500 J: **alternativa E**"
    ]
  },
  {
    "id": 96230102,
    "code": "OBF 2023 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 2,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um ovo é colocado em uma solução de água e sal",
    "text": "Um ovo é colocado em uma solução de água e sal. O que pode acontecer?",
    "options": [
      "O ovo afundará no fundo do recipente",
      "O ovo flutuará na superfície da solução",
      "O ovo permanecerá suspenso no meio da solução",
      "A posição do ovo dependerá da densidade da solução",
      "A posição do ovo dependerá da intensidade aceleração da gravidade local"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Se a solução for menos densa que o ovo, ele afunda; se for mais densa, ele flutua; se tiver a mesma densidade, fica suspenso.",
      "Portanto, a posição do ovo depende da densidade da solução.",
      "Logo, depende da densidade da solução: **alternativa D**"
    ]
  },
  {
    "id": 96230120,
    "code": "OBF 2023 · I · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 20,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um recipiente aberto ao ar, em um local ao nível do mar, contém 1 kg d",
    "text": "Um recipiente aberto ao ar, em um local ao nível do mar, contém 1 kg de água a10 ◦C. Neste recipiente é inserida uma amostra de 0,5 kg de chumbo a250 ◦C. Como resultado dessa inserção, como as temperaturas das duas substâncias mudam?",
    "options": [
      "A temperatura da água diminui e a do chumbo não varia",
      "A temperatura da água aumenta e a do chumbo não varia",
      "A temperatura da água não varia e a do chumbo diminui",
      "A temperatura da água aumenta e a do chumbo diminui",
      "A temperatura da água não varia e a do chumbo aumenta"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O chumbo quente cede calor e a água fria recebe, até o equilíbrio térmico.",
      "Assim, a temperatura da água aumenta e a do chumbo diminui.",
      "Logo, a água esquenta e o chumbo esfria: **alternativa D**"
    ]
  },
  {
    "id": 96230103,
    "code": "OBF 2023 · I · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere a situação em que um satélite percorre em 4 horas uma órbita",
    "text": "Considere a situação em que um satélite percorre em 4 horas uma órbita circular de raioR em torno de certo planeta. Qual o período orbital de um segundo satélite com uma órbita de raio 4R em torno do mesmo planeta?",
    "options": [
      "4 h",
      "8 h",
      "16 h",
      "32 h",
      "64 h"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela terceira lei de Kepler, $T^{2}$ é proporcional a $R^{3}$.",
      "Com raio $4$ vezes maior, o período fica $4^{3/2}=8$ vezes maior: $4\\cdot8=32$ h.",
      "Logo, o período orbital é 32 h: **alternativa D**"
    ]
  },
  {
    "id": 96230104,
    "code": "OBF 2023 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 4,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Imagine uma cápsula espacial (a parte da nave onde se encontram os ast",
    "text": "Imagine uma cápsula espacial (a parte da nave onde se encontram os astronautas de certa missão) está descendo para a Lua com velocidade constante de 2 m/s. Quando se encontra a uma altura de 4 m da superfície lunar, os motores são desligados e a cápsula cai livremente. A aceleração da gravidade na superfície da Lua é de1,6 m/s2. A que velocidade (em m/s) a nave tocará o solo lunar? Observação: este é um dado muito importante para a segurança da tripulação",
    "options": [
      "3,6",
      "4,1",
      "12,8",
      "14,8",
      "16,8"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A cápsula já desce a $2$ m/s e cai mais $4$ m com $g=1{,}6$ m/s².",
      "Por Torricelli, $v^{2}=2^{2}+2\\cdot1{,}6\\cdot4=16{,}8$, logo $v\\approx4{,}1$ m/s.",
      "Portanto, ela tocará o solo a aproximadamente 4,1 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96230105,
    "code": "OBF 2023 · I · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 5,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Considere um cubo sólido feito totalmente de plástico, exceto por uma",
    "text": "Considere um cubo sólido feito totalmente de plástico, exceto por uma cavidade esférica em seu centro. Sabe-se que o cubo, que tem arestas de5,0 cm, permenece em equilíbrio sem afundar e nem emergir quando posto em um recipente com água. Considerando que a densidade do plástico é 1,35 g/cm3, o raio da cavidade interna do cubo, em em cm, é",
    "options": [
      "1,7",
      "2,0",
      "2,3",
      "2,6",
      "4,2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Flutuando em equilíbrio totalmente imerso, o cubo de $125$ cm³ tem massa de $125$ g, como a água deslocada.",
      "O plástico ocupa $125/1{,}35\\approx92{,}6$ cm³, deixando cavidade de $32{,}4$ cm³. De $\\frac{4}{3}\\pi r^{3}=32{,}4$, vem $r\\approx2{,}0$ cm.",
      "Logo, o raio da cavidade é aproximadamente 2,0 cm: **alternativa B**"
    ]
  },
  {
    "id": 96230108,
    "code": "OBF 2023 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 8,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma pedra é lançada para cima, atinge sua altura máxima e retorna",
    "text": "Uma pedra é lançada para cima, atinge sua altura máxima e retorna. Qual das afirmações seguintes, em relação à aceleração da pedra, é verdadeira?",
    "options": [
      "Varia continuamente, sendo máxima no início e zero no topo",
      "Muda de sinal quando a pedra chega no topo",
      "Permanece sempre constante",
      "No ponto mais alto, é direcionada horizontalmente para frente",
      "Varia, sendo zero ao início e máxima no topo"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Desprezando o ar, a única força sobre a pedra é o peso, durante todo o voo.",
      "A aceleração é sempre a da gravidade, constante e para baixo, inclusive no topo.",
      "Logo, a aceleração permanece sempre constante: **alternativa C**"
    ]
  },
  {
    "id": 96230109,
    "code": "OBF 2023 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · I",
    "year": 2023,
    "number": 9,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma bola A, de massa 0,1 kg, é lançada paro alto verticalmente com uma",
    "text": "Uma bola A, de massa 0,1 kg, é lançada paro alto verticalmente com uma velocidade de 5 m/s, de um ponto no nível do solo. Simultaneamente, outra pedra B, de massa 0,2 kg é lançada, do mesmo ponto, com velocidade de 10 m/s sob um ângulo de30o com a horizontal. desprezando a resistência do ar podemos afirmar que",
    "options": [
      "A atinge uma altura maior que B",
      "B atinge uma altura maior que A",
      "A e B caem no solo simultâneamente",
      "A permanece em movimento por mais tempo que B",
      "Quando tocam o solo, a energia cinética de B é 4 vezes a de A"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A componente vertical inicial de B é $10\\sin30^{\\circ}=5$ m/s, igual à velocidade de lançamento de A.",
      "Com a mesma componente vertical, os tempos de voo são iguais e as alturas máximas também.",
      "Logo, A e B caem no solo simultaneamente: **alternativa C**"
    ]
  },
  {
    "id": 96230201,
    "code": "OBF 2023 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 1,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Imagine uma cápsula espacial (a parte da nave onde se encontram os ast",
    "text": "Imagine uma cápsula espacial (a parte da nave onde se encontram os astronautas de certa missão) está descendo para a Lua com velocidade constante de 2 m/s. Quando se encontra a uma altura de 4 m da superfície lunar, os motores são desligados e a cápsula cai livremente. A aceleração da gravidade na superfície da Lua é de1,6 m/s2. A que velocidade (em m/s) a nave tocará o solo lunar? Observação: este é um dado muito importante para a segurança da tripulação",
    "options": [
      "3,6",
      "4,1",
      "12,8",
      "14,8",
      "16,8"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A cápsula já desce a $2$ m/s e cai mais $4$ m com $g=1{,}6$ m/s².",
      "Por Torricelli, $v^{2}=2^{2}+2\\cdot1{,}6\\cdot4=16{,}8$, logo $v\\approx4{,}1$ m/s.",
      "Portanto, ela tocará o solo a aproximadamente 4,1 m/s: **alternativa B**"
    ]
  },
  {
    "id": 96230211,
    "code": "OBF 2023 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma bola A, de massa 0,1 kg, é lançada paro alto verticalmente com uma",
    "text": "Uma bola A, de massa 0,1 kg, é lançada paro alto verticalmente com uma velocidade de 5 m/s, de um ponto no nível do solo. Simultaneamente, outra pedra B, de massa 0,2 kg é lançada, do mesmo ponto, com velocidade de 10 m/s sob um ângulo de30o com a horizontal. desprezando a resistência do ar podemos afirmar que",
    "options": [
      "A atinge uma altura maior que B",
      "B atinge uma altura maior que A",
      "A e B caem no solo simultâneamente",
      "A permanece em movimento por mais tempo que B",
      "Quando tocam o solo, a energia cinética de B é 4 vezes a de A"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A componente vertical inicial de B é $10\\sin30^{\\circ}=5$ m/s, igual à velocidade de lançamento de A.",
      "Com a mesma componente vertical, os tempos de voo são iguais e as alturas máximas também.",
      "Logo, A e B caem no solo simultaneamente: **alternativa C**"
    ]
  },
  {
    "id": 96230218,
    "code": "OBF 2023 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 18,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um satélite se move em uma órbita circular em torno da Terra",
    "text": "Um satélite se move em uma órbita circular em torno da Terra. Considere as seguintes afirmações feitas por um observador que analisa o movimento a partir de um referencial inercial. I. Na direção radial, a única força que atua no satélite é a força gravitacional centrípeta. II. Na direção radial, além da força gravitacional centrípeta também atua uma força centrífuga. III. É necessário um motor para sustentar o movimento do satélite na direção tangencial. São corretas as alternativas:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "I e III",
      "II e IV"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Num referencial inercial, a única força sobre o satélite é a gravidade, que faz o papel de centrípeta.",
      "Não há força centrífuga nesse referencial, nem motor é necessário para manter o movimento tangencial.",
      "Logo, apenas a afirmação I é correta: **alternativa A**"
    ]
  },
  {
    "id": 96230202,
    "code": "OBF 2023 · II · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 2,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Considere um cubo sólido feito totalmente de plástico, exceto por uma",
    "text": "Considere um cubo sólido feito totalmente de plástico, exceto por uma cavidade esférica em seu centro. Sabe-se que o cubo, que tem arestas de5,0 cm, permenece em equilíbrio sem afundar e nem emergir quando posto em um recipente com água. Considerando que a densidade do plástico é 1,35 g/cm3, o raio da cavidade interna do cubo, em em cm, é",
    "options": [
      "1,7",
      "2,0",
      "2,3",
      "2,6",
      "4,2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Flutuando em equilíbrio totalmente imerso, o cubo de $125$ cm³ tem massa de $125$ g, como a água deslocada.",
      "O plástico ocupa $125/1{,}35\\approx92{,}6$ cm³, deixando cavidade de $32{,}4$ cm³. De $\\frac{4}{3}\\pi r^{3}=32{,}4$, vem $r\\approx2{,}0$ cm.",
      "Logo, o raio da cavidade é aproximadamente 2,0 cm: **alternativa B**"
    ]
  },
  {
    "id": 96230205,
    "code": "OBF 2023 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A lei de Snell é baseada no principio de Fermat",
    "text": "A lei de Snell é baseada no principio de Fermat. Esta lei mostra a relação, entre os ângulos de incidência e de refração da luz quando atravessa a fronteira entre dois meios com índices de refração diferentes. Sempre que este fenômeno acontece, há uma variação",
    "options": [
      "da frequência e da velocidade",
      "da frequência e do comprimento de onda",
      "do comprimento de onda e da velocidade",
      "da frequência, do comprimento de onda e da velocidade",
      "só da velocidade"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na refração, a frequência da luz não muda: ela é definida pela fonte.",
      "Como a velocidade muda de meio para meio, o comprimento de onda muda junto, pois $v=\\lambda f$.",
      "Logo, variam o comprimento de onda e a velocidade: **alternativa C**"
    ]
  },
  {
    "id": 96230206,
    "code": "OBF 2023 · II · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Uma bola de futebol de massa m se choca com uma parede com velocidade",
    "text": "Uma bola de futebol de massa m se choca com uma parede com velocidade v e quica na mesma direção (sentido contrário), com a mesma velocidade (choque perfeitamente elástico). Em relação à energia e momento linear da bola e da parede antes e depois do choque, podemos afirmar que",
    "options": [
      "a bola apenas recebeu energia da parede",
      "a bola apenas cedeu energia para a parede",
      "a bola e a parede trocaram apenas momento linear",
      "a bola e a parede trocaram energia e momento linear",
      "a parede e a bola não trocaram nem energia nem momento linear"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A bola volta com a mesma velocidade, então sua energia cinética é a mesma: não houve troca de energia.",
      "Mas o momento linear inverte o sentido, e essa variação é transferida à parede.",
      "Logo, bola e parede trocaram apenas momento linear: **alternativa C**"
    ]
  },
  {
    "id": 96230208,
    "code": "OBF 2023 · II · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · II",
    "year": 2023,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um mol de gás ideal à temperaturaT é resfriado através de uma transfor",
    "text": "Um mol de gás ideal à temperaturaT é resfriado através de uma transformação isocórica de volume V1 até a pressãoP cair paraP/2 e cede uma quantidade de calorQ1. Depois, através de um processo isobárico, o gás o gás é levado a um estado final de volumeV2 que de temperatura T2 = T, ou seja, o estado final tem a mesma temperatura que o estado inicial. SejaQ2 o calor trocado pela gás no processo 2, podemos afirmar que:",
    "options": [
      "V2 < V 1 e |Q2| = |Q1|,",
      "V2 = V1 e |Q2| = |Q1|,",
      "V2 > V 1 e |Q2| = |Q1|,",
      "V2 > V 1 e |Q2| > |Q1|,",
      "V2 > V 1 e |Q2| < |Q1|,"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Resfriando a volume constante até a pressão cair à metade, a temperatura cai a $T/2$. Depois, a pressão constante até voltar a $T$, o volume dobra: $V_2>V_1$.",
      "No segundo processo, além de aquecer, o gás realiza trabalho ao expandir, então o calor absorvido é maior que o cedido no primeiro.",
      "Logo, $V_2>V_1$ e $|Q_2|>|Q_1|$: **alternativa D**"
    ]
  },
  {
    "id": 96230301,
    "code": "OBF 2023 · III · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · III",
    "year": 2023,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Dois feixes de luz de igual comprimento de onda, e coerentes, produzem",
    "text": "Dois feixes de luz de igual comprimento de onda, e coerentes, produzem franjas de interferência em uma tela. Os dois feixes tem diferente intensidade, sendo que intensidade do primeiro feixe é igual a 4 vezes a do outro. Qual a relação entre a intensidade máxima e mínima na tela?",
    "options": [
      "16:1",
      "2:1",
      "5:3",
      "9:1",
      "4:1"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Intensidade é proporcional ao quadrado da amplitude: se uma intensidade é $4$ vezes a outra, a amplitude é o dobro.",
      "Na interferência construtiva, amplitudes somam: $2+1=3$. Na destrutiva, subtraem: $2-1=1$. Intensidades na razão $9:1$.",
      "Logo, a relação entre intensidade máxima e mínima é 9:1: **alternativa D**"
    ]
  },
  {
    "id": 96230302,
    "code": "OBF 2023 · III · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · III",
    "year": 2023,
    "number": 2,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Uma bola de futebol de massa m se choca com uma parede com velocidade",
    "text": "Uma bola de futebol de massa m se choca com uma parede com velocidade v e quica na mesma direção (sentido contrário), com a mesma velocidade (choque perfeitamente elástico). Em relação à energia e momento linear da bola e da parede antes e depois do choque, podemos afirmar que",
    "options": [
      "a bola apenas recebeu energia da parede",
      "a bola apenas cedeu energia para a parede",
      "a bola e a parede trocaram apenas momento linear",
      "a bola e a parede trocaram energia e momento linear",
      "a parede e a bola não trocaram nem energia nem momento linear"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A bola volta com a mesma velocidade, então sua energia cinética é a mesma: não houve troca de energia.",
      "Mas o momento linear inverte o sentido, e essa variação é transferida à parede.",
      "Logo, bola e parede trocaram apenas momento linear: **alternativa C**"
    ]
  },
  {
    "id": 96230303,
    "code": "OBF 2023 · III · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · III",
    "year": 2023,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um mol de gás ideal à temperaturaT é resfriado através de uma transfor",
    "text": "Um mol de gás ideal à temperaturaT é resfriado através de uma transformação isocórica de volume V1 até a pressãoP cair paraP/2 e cede uma quantidade de calorQ1. Depois, através de um processo isobárico, o gás o gás é levado a um estado final de volumeV2 que de temperatura T2 = T, ou seja, o estado final tem a mesma temperatura que o estado inicial. SejaQ2 o calor trocado pela gás no processo 2, podemos afirmar que:",
    "options": [
      "V2 < V 1 e |Q2| = |Q1|,",
      "V2 = V1 e |Q2| = |Q1|,",
      "V2 > V 1 e |Q2| = |Q1|,",
      "V2 > V 1 e |Q2| > |Q1|,",
      "V2 > V 1 e |Q2| < |Q1|,"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Resfriando a volume constante até a pressão cair à metade, a temperatura cai a $T/2$. Depois, a pressão constante até voltar a $T$, o volume dobra: $V_2>V_1$.",
      "No segundo processo, além de aquecer, o gás realiza trabalho ao expandir, então o calor absorvido é maior que o cedido no primeiro.",
      "Logo, $V_2>V_1$ e $|Q_2|>|Q_1|$: **alternativa D**"
    ]
  },
  {
    "id": 96230011,
    "code": "OBF 2023 · Jr · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 11,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "Um recipiente aberto ao ar, em um local ao nível do mar, contém 1 kg d",
    "text": "Um recipiente aberto ao ar, em um local ao nível do mar, contém 1 kg de água a10 ◦C. Neste recipiente é inserida uma amostra de 0,5 kg de chumbo a250 ◦C. Como resultado dessa inserção, como as temperaturas das duas substâncias mudam?",
    "options": [
      "A temperatura da água diminui e a do chumbo não varia",
      "A temperatura da água aumenta e a do chumbo não varia",
      "A temperatura da água não varia e a do chumbo diminui",
      "A temperatura da água aumenta e a do chumbo diminui",
      "A temperatura da água não varia e a do chumbo aumenta"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O chumbo quente cede calor e a água fria recebe, até o equilíbrio térmico.",
      "Assim, a temperatura da água aumenta e a do chumbo diminui.",
      "Logo, a água esquenta e o chumbo esfria: **alternativa D**"
    ]
  },
  {
    "id": 96230012,
    "code": "OBF 2023 · Jr · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "O conta de energia elétrica de certo mês em uma residência apresenta u",
    "text": "O conta de energia elétrica de certo mês em uma residência apresenta um consumo de 92 kWh. Essa quantidade de energia corresponde a",
    "options": [
      "26 Js−2",
      "9,4 × 104 W",
      "3,8 × 105 J",
      "3,3 × 108 J",
      "3,3 × 108 Js−1"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "$1$ kWh $=1.000$ W durante $3.600$ s $=3{,}6\\times10^{6}$ J.",
      "Então $92$ kWh $=92\\cdot3{,}6\\times10^{6}\\approx3{,}3\\times10^{8}$ J.",
      "Logo, o consumo corresponde a $3{,}3\\times10^{8}$ J: **alternativa D**"
    ]
  },
  {
    "id": 96230013,
    "code": "OBF 2023 · Jr · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 13,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Os núcleos de substâncias radioativas não são estáveis e podem se desi",
    "text": "Os núcleos de substâncias radioativas não são estáveis e podem se desintegrar ao longo do tempo, emitindo radiação e formando outras substâncias. Uma característica importante dessas substâncias é o seu tempo de vida média, representado porτ, que é o intervalo de tempo em que metade da massa de uma amostra radioativa se desintegra. Suponha que uma amostra de 24 gramas de uma substância radioativa com tempo de vida médiaτ = 12 minutos seja analisada. Após 36 minutos, qual é aproximadamente a massa da substância radioativa remanescente?",
    "options": [
      "1,5 g",
      "3 g",
      "6 g",
      "9 g",
      "12 g"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em $36$ minutos passam $36/12=3$ tempos de meia desintegração.",
      "A massa cai pela metade três vezes: $24\\to12\\to6\\to3$ g.",
      "Logo, restam aproximadamente 3 g: **alternativa B**"
    ]
  },
  {
    "id": 96230015,
    "code": "OBF 2023 · Jr · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 15,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Um satélite artificial de massa muito pequena (insignificante) respeit",
    "text": "Um satélite artificial de massa muito pequena (insignificante) respeito ao planeta em torno do qual se encontra rotando, é observado por um astrônomo. As distâncias mínima e máxima do satélite ao planeta são medidas, assim como a velocidade orbital máxima do satélite. Qual das seguintes quantidades não pode ser obtida a partir dos dados medidos?",
    "options": [
      "A massa do satélite",
      "A massa do planeta",
      "A velocidade orbital mínima do satélite",
      "O semi-eixo maior da órbita do satélite",
      "O período da órbita do satélite"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Das distâncias e da velocidade máxima obtêm-se o semi-eixo maior, o período, a velocidade mínima e a massa do planeta.",
      "A massa do satélite, desprezível, não afeta a órbita e não pode ser obtida desses dados.",
      "Logo, não se pode obter a massa do satélite: **alternativa A**"
    ]
  },
  {
    "id": 96230016,
    "code": "OBF 2023 · Jr · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Na física, a ordem de grandeza e as unidades de medida são muito impor",
    "text": "Na física, a ordem de grandeza e as unidades de medida são muito importantes para a interpretação correta de um problema. A seguir, listamos vários objetos da vida cotidiana, qual desses objetos tem um peso da ordem de 1 N?",
    "options": [
      "Um clipe de papel",
      "Uma moeda",
      "Um litro de água",
      "Uma bola de bola de tênis",
      "Uma estudante de física"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Peso de $1$ N corresponde a uma massa de cerca de $100$ g.",
      "Uma bola de tênis tem cerca de $58$ g, a ordem de grandeza mais próxima; um litro de água pesa $10$ N.",
      "Logo, o objeto com peso da ordem de 1 N é a bola de tênis: **alternativa D**"
    ]
  },
  {
    "id": 96230017,
    "code": "OBF 2023 · Jr · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 17,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "O número de celulares ativos no mundo é aproximadamente igual ao da po",
    "text": "O número de celulares ativos no mundo é aproximadamente igual ao da população da Terra (cerca de 8 bilhões de habitantes). Se você pudesse colocar todos esses aparelhos, uns sobre os outros, sem que nenhum deles seja danificado, qual das seguintes alternativas chega mais perto da altura da pilha que seria obtida?",
    "options": [
      "105 m",
      "107 m",
      "109 m",
      "1011 m",
      "1013 m"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Um celular tem cerca de $1$ cm de espessura. Empilhando $8$ bilhões: $8\\times10^{9}\\cdot10^{-2}=8\\times10^{7}$ m.",
      "A ordem de grandeza mais próxima entre as alternativas é $10^{7}$ m.",
      "Logo, a pilha teria altura da ordem de $10^{7}$ m: **alternativa B**"
    ]
  },
  {
    "id": 96230018,
    "code": "OBF 2023 · Jr · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 18,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "As grandezas vetoriais na física são grandezas que possuem, além de mó",
    "text": "As grandezas vetoriais na física são grandezas que possuem, além de módulo, direção e sentido. Qual das alternativas a seguir representa uma grandeza vetorial com a respetiva unidade no sistema internacional (SI)?",
    "options": [
      "peso - quilograma",
      "massa - quilograma",
      "peso - Newton",
      "energia - Newton",
      "pressão - Pascal"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Peso é uma força, grandeza vetorial, medida em newton no SI.",
      "Massa é escalar, energia é medida em joule e pressão é escalar.",
      "Logo, a grandeza vetorial com unidade correta é peso - Newton: **alternativa C**"
    ]
  },
  {
    "id": 96230002,
    "code": "OBF 2023 · Jr · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 2,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Um ovo é colocado em uma solução de água e sal",
    "text": "Um ovo é colocado em uma solução de água e sal. O que pode acontecer?",
    "options": [
      "O ovo afundará no fundo do recipente",
      "O ovo flutuará na superfície da solução",
      "O ovo permanecerá suspenso no meio da solução",
      "A posição do ovo dependerá da densidade da solução",
      "A posição do ovo dependerá da intensidade aceleração da gravidade local"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Se a solução for menos densa que o ovo, ele afunda; se for mais densa, ele flutua; se tiver a mesma densidade, fica suspenso.",
      "Portanto, a posição do ovo depende da densidade da solução.",
      "Logo, depende da densidade da solução: **alternativa D**"
    ]
  },
  {
    "id": 96230003,
    "code": "OBF 2023 · Jr · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Considere a situação em que um satélite percorre em 4 horas uma órbita",
    "text": "Considere a situação em que um satélite percorre em 4 horas uma órbita circular de raioR em torno de certo planeta. Qual o período orbital de um segundo satélite com uma órbita de raio 4R em torno do mesmo planeta?",
    "options": [
      "4 h",
      "8 h",
      "16 h",
      "32 h",
      "64 h"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Pela terceira lei de Kepler, $T^{2}$ é proporcional a $R^{3}$.",
      "Com raio $4$ vezes maior, o período fica $4^{3/2}=8$ vezes maior: $4\\cdot8=32$ h.",
      "Logo, o período orbital é 32 h: **alternativa D**"
    ]
  },
  {
    "id": 96230004,
    "code": "OBF 2023 · Jr · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 4,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Uma pedra é lançada para cima, atinge sua altura máxima e retorna",
    "text": "Uma pedra é lançada para cima, atinge sua altura máxima e retorna. Qual das afirmações seguintes, em relação à aceleração da pedra, é verdadeira?",
    "options": [
      "Varia continuamente, sendo máxima no início e zero no topo",
      "Muda de sinal quando a pedra chega no topo",
      "Permanece sempre constante",
      "No ponto mais alto, é direcionada horizontalmente para frente",
      "Varia, sendo zero ao início e máxima no topo"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Desprezando o ar, a única força sobre a pedra é o peso, durante todo o voo.",
      "A aceleração é sempre a da gravidade, constante e para baixo, inclusive no topo.",
      "Logo, a aceleração permanece sempre constante: **alternativa C**"
    ]
  },
  {
    "id": 96230005,
    "code": "OBF 2023 · Jr · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 5,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Velocidade e aceleração são grandezas vetoriais, logo é possível anali",
    "text": "Velocidade e aceleração são grandezas vetoriais, logo é possível analisar, separadamente, seu módulo, direção e sentido. Se um objeto se move para o leste com velocidade com módulo decrescente, podemos dizer sobre sua velocidade⃗ ve sua aceleração⃗ a:",
    "options": [
      "⃗ ve ⃗ aapontam para o leste",
      "⃗ ve ⃗ aapontam para o oeste",
      "⃗ vaponta para o leste e⃗ apara o oeste",
      "⃗ vaponta para o leste e⃗ apara o leste",
      "⃗ vaponta para o leste ea = 0"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O objeto se move para o leste, então a velocidade aponta para o leste.",
      "Como o módulo da velocidade diminui, a aceleração aponta contra o movimento, para o oeste.",
      "Logo, $\\vec{v}$ para o leste e $\\vec{a}$ para o oeste: **alternativa C**"
    ]
  },
  {
    "id": 96230009,
    "code": "OBF 2023 · Jr · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2023",
    "phase": "1ª fase · Jr",
    "year": 2023,
    "number": 9,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "Sabendo que o latente de vaporização da água é2,26 × 106 J/kg, quanto",
    "text": "Sabendo que o latente de vaporização da água é2,26 × 106 J/kg, quanto calor é necessário, aproximadamente, para vaporizar 2,0 g de água à temperatura de ebulição e à pressão atmosférica?",
    "options": [
      "8,4 J",
      "500 J",
      "670 J",
      "840 J",
      "4500 J"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O calor de vaporização é $Q=mL=0{,}0020\\cdot2{,}26\\times10^{6}\\approx4.520$ J.",
      "Logo, são necessários aproximadamente 4500 J: **alternativa E**"
    ]
  },
  {
    "id": 96240110,
    "code": "OBF 2024 · I · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma pessoa quer elevar uma carga de pesoP de uma alturah",
    "text": "Uma pessoa quer elevar uma carga de pesoP de uma alturah. Ele pode fazer isso diretamente (movimento vertical) ou usando um plano inclinado. Nesse caso, aplica uma força ao longo do plano inclinado de intensidadeF por uma distância d até que a carga suba até uma alturah (d > h). Considere queW1 e W2 são, respectivamente, as energias necessárias para realizar a tarefa diretamente ou pelo plano inclinado e que não haja forças dissipativas (atritos). Considerando o exposto, assinale a alternativa correta",
    "options": [
      "F < P e W1 < W 2",
      "F < P e W1 = W2",
      "F < P e W1 > W 2",
      "F = P e W1 = W2",
      "F > P e W1 > W 2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No plano inclinado, a força necessária é menor que o peso, pois só se vence a componente ao longo do plano.",
      "Sem atrito, a energia gasta é a mesma nos dois jeitos: $Ph$, a energia potencial ganha.",
      "Logo, $F<P$ e $W_1=W_2$: **alternativa B**"
    ]
  },
  {
    "id": 96240111,
    "code": "OBF 2024 · I · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 11,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Em um laboratório com temperatura ambiente controlada há duas placas q",
    "text": "Em um laboratório com temperatura ambiente controlada há duas placas quadradas que estão há bastante tempo apoiadas em uma bancada de madeira. Uma das placas é de metal e outra é de plástico. Um estudante de física encosta rapidamente os dedos na placa de metal e depois na de plástico e tem a sensação que a de metal é mais fria. Depois, sobre cada placa coloca um cubo de gelo de mesma massa e observa que o gelo derrete mais rapidamente na placa de metal. SejamTm e Tp, respectivamente, as temperaturas iniciais das placas de metal e plástico, podemos afirmar que:",
    "options": [
      "Tm = Tp e o metal é melhor condutor de calor que o plástico",
      "Tm = Tp e o plástico é melhor condutor de calor que o metal",
      "Tm < T p e o metal é melhor condutor de calor que o plástico",
      "Tm < T p e o plástico é melhor condutor de calor que o metal",
      "Tm > T p e o metal é melhor condutor de calor que o plástico"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As duas placas estão há muito tempo no mesmo ambiente: têm a mesma temperatura.",
      "O metal parece mais frio porque conduz o calor da mão mais rápido, e pelo mesmo motivo derrete o gelo mais depressa.",
      "Logo, $T_m=T_p$ e o metal é melhor condutor: **alternativa A**"
    ]
  },
  {
    "id": 96240112,
    "code": "OBF 2024 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 12,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Em um dia de verão uma estudante de física encheu um copo com água e c",
    "text": "Em um dia de verão uma estudante de física encheu um copo com água e com alguns cubos de gelo. O copo estava inicialmente seco e à temperatura ambiente e foi enchido cuidadosamente, sem derramar, até a borda. Além disso, ela se certificou que nenhum cubo de gelo estaria tocando o fundo do copo. Após alguns instantes, ela observou que o copo acumulava gotas de água na parte externa e que parte do gelo havia fundido. Considere as seguintes assertivas sobre a situação descrita. 1. Houve condensação da umidade do ar na parte exterior do copo. 2. O gelo fundido elevou o nível da água e provocou seu escoamento pela borda do copo. 3. A água cedeu calor para a fusão do gelo. As assertivas verdadeiras são:",
    "options": [
      "apenas 1",
      "apenas 2",
      "apenas 1 e 3",
      "apenas 2 e 3",
      "todas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As gotas fora do copo vêm da condensação da umidade do ar na superfície fria: assertiva 1 verdadeira.",
      "O gelo flutuando, ao fundir, não eleva o nível da água: assertiva 2 falsa. E a água cede calor para fundir o gelo: assertiva 3 verdadeira.",
      "Logo, as assertivas verdadeiras são apenas 1 e 3: **alternativa C**"
    ]
  },
  {
    "id": 96240113,
    "code": "OBF 2024 · I · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um carro está fazendo uma curva à esquerda em uma estrada",
    "text": "Um carro está fazendo uma curva à esquerda em uma estrada. Considere que as rodas do carro estão girando sem deslizar e o carro mantém sua velocidade escalar (rapidez) constante durante a curva. Sejamωi e αi, respectivamente, a velocidade e aceleração angulares das rodas internas (mais próximas do centro de curvatura da estrada) eωe e αe as correspondentes grandezas para as rodas externas. É correto afirmar que:",
    "options": [
      "ωi < ω e e αi < α e",
      "ωi > ω e e αi > α e",
      "ωi = ωe e αi = αe = 0",
      "ωi < ω e e αi = αe = 0",
      "ωi > ω e e αi = αe = 0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na curva, as rodas externas percorrem caminho maior no mesmo tempo, então giram mais rápido: $\\omega_i<\\omega_e$.",
      "Como a rapidez do carro é constante, as velocidades angulares não mudam: acelerações angulares nulas.",
      "Logo, $\\omega_i<\\omega_e$ e $\\alpha_i=\\alpha_e=0$: **alternativa D**"
    ]
  },
  {
    "id": 96240114,
    "code": "OBF 2024 · I · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um arco-íris é um fenômeno ótico causado pela incidência da luz solar",
    "text": "Um arco-íris é um fenômeno ótico causado pela incidência da luz solar em gotículas de água suspensas no ar. O fenômeno ocorre sempre que o Sol está atrás e acima do observador, com o Sol em baixa altitude angular (final ou início do dia) e com as gotículas de água à frente do observador. Considerando os fenômenos óticos no interior das gotículas, a melhor explicação para a formação do arco-íris descrito no texto é:",
    "options": [
      "a refração causa a dispersão e o desvio da luz em direção ao observador",
      "a reflexão causa a dispersão e o desvio da luz em direção ao observador",
      "a refração causa a dispersão da luz e a transmissão desvia a luz em direção ao observador",
      "a refração causa a dispersão da luz e a reflexão total desvia a luz em direção ao observador",
      "a transmissão causa a dispersão da luz e a reflexão total desvia a luz em direção ao observador"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao entrar na gotícula, a luz sofre refração e se dispersa nas cores.",
      "Depois, a reflexão total no fundo da gotícula desvia a luz de volta em direção ao observador.",
      "Logo, refração dispersa e reflexão total desvia: **alternativa D**"
    ]
  },
  {
    "id": 96240119,
    "code": "OBF 2024 · I · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um parafuso se desprende do alto de um beiral de um prédio de alturah",
    "text": "Um parafuso se desprende do alto de um beiral de um prédio de alturah e cai sob a ação exclusiva da gravidade. Ele atinge o solo no instantetf com velocidade Vf. Sejam ta o instante em que o parafuso está a uma alturah/2 e tb o instante em que a velocidade do parafuso é Vf /2. É correto afirmar que:",
    "options": [
      "tb = ta e tb = tf /2",
      "tb = ta e tb < t f /2",
      "tb = ta e tb > t f /2",
      "tb < t a e tb = tf /2",
      "tb > t a e tb = tf /2"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade cresce linearmente com o tempo, então $V_f/2$ é atingida em $t_f/2$: $t_b=t_f/2$.",
      "Já metade da altura é percorrida depois da metade do tempo, pois a queda acelera: $t_a>t_f/2$. Logo, $t_b<t_a$.",
      "Portanto, $t_b<t_a$ e $t_b=t_f/2$: **alternativa D**"
    ]
  },
  {
    "id": 96240104,
    "code": "OBF 2024 · I · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m c",
    "text": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m com água inicialmente tranquila. A pedra cai verticalmente no centro da piscina e provoca uma onda circular que se propaga na superfície da água. A onda atinge os vértices da piscina0,5 s depois de ter atingido os lados. A velocidade da onda, em m/s, é aproximadamente:",
    "options": [
      "1,2",
      "2,0",
      "2,4",
      "3,6",
      "4,8"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Do centro ao lado são $3{,}00$ m; do centro ao vértice, $3\\sqrt{2}\\approx4{,}24$ m. A diferença é $1{,}24$ m.",
      "Percorrendo essa diferença em $0{,}5$ s, a velocidade é $1{,}24/0{,}5\\approx2{,}4$ m/s.",
      "Logo, a velocidade da onda é aproximadamente 2,4 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240106,
    "code": "OBF 2024 · I · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 6,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "A viscosidade de um fluido (líquido ou gás) é uma propriedade que cara",
    "text": "A viscosidade de um fluido (líquido ou gás) é uma propriedade que caracteriza a sua resistência ao escoamento. Quanto mais viscoso, menos um fluido escoa. No problema anterior, vimos que o asfalto é um líquido de altíssima viscosidade, pois ele demora muito para escoar por um funil. Popularmente, essa propridade é associada àgrossurado fluido. Considere sua experiência quotidiana com a água, mel de abelha (ou melaço de cana) e óleo comestível. Sejam µA, µM e µO suas respectivas viscosidades, podemos dizer que:",
    "options": [
      "µA < µ M < µ O",
      "µA < µ O < µ M",
      "µO < µ M < µ A",
      "µM < µ A < µ O",
      "µM < µ O < µ A"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água escoa fácil, o óleo é mais viscoso que a água, e o mel é o mais viscoso dos três.",
      "Assim, $\\mu_A<\\mu_O<\\mu_M$.",
      "Logo, a ordem das viscosidades é água, óleo e mel: **alternativa B**"
    ]
  },
  {
    "id": 96240107,
    "code": "OBF 2024 · I · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Cotidianamente temos contato com várias unidades de energia",
    "text": "Cotidianamente temos contato com várias unidades de energia: joule, caloria, quilowatt-hora e BTU. O joule (J) é a unidade de energia no Sistema Internacional (SI), mas não é uma de suas unidades fundamentais, como, por exemplo, são o metro (m), o quilograma (kg) e o segundo (s). Em termos destas unidades fundamentais, 1 J é equivalente a:",
    "options": [
      "kg· m2/s3",
      "kg·m/s2",
      "kg·m2/s2",
      "kg·m/s3",
      "kg·m3/s2"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Joule é newton vezes metro, e newton é $kg\\cdot m/s^{2}$.",
      "Então $1$ J $=kg\\cdot m^{2}/s^{2}$.",
      "Logo, 1 J equivale a kg·m²/s²: **alternativa C**"
    ]
  },
  {
    "id": 96240109,
    "code": "OBF 2024 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · I",
    "year": 2024,
    "number": 9,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Em muitas regiões costeiras há um regime de marés no qual há um interv",
    "text": "Em muitas regiões costeiras há um regime de marés no qual há um intervalo de 6 horas entre a maré alta e a baixa. Considere os seguintes fenômenos. 1. Atração gravitacional Terra-Lua. 2. Rotação da Terra em torno do próprio eixo. 3. Rotação da Lua em torno do próprio eixo. Os fenômenos acima que influenciam o regime de marés descrito são:",
    "options": [
      "nenhum",
      "apenas 1 e 2",
      "apenas 1 e 3",
      "apenas 2 e 3",
      "todos"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n1.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As marés vêm da atração gravitacional da Lua sobre os oceanos.",
      "Como a Terra gira em torno do próprio eixo, cada região passa pelas regiões de maré alta e baixa, com intervalo de cerca de $6$ horas.",
      "Logo, influenciam apenas 1 e 2: **alternativa B**"
    ]
  },
  {
    "id": 96240210,
    "code": "OBF 2024 · II · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 10,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Cotidianamente temos contato com várias unidades de energia",
    "text": "Cotidianamente temos contato com várias unidades de energia: joule, caloria, quilowatt-hora e BTU. O joule (J) é a unidade de energia no Sistema Internacional (SI), mas não é uma de suas unidades fundamentais, como, por exemplo, são o metro (m), o quilograma (kg) e o segundo (s). Em termos destas unidades fundamentais, 1 J é equivalente a:",
    "options": [
      "kg· m2/s3",
      "kg·m/s2",
      "kg·m2/s2",
      "kg·m/s3",
      "kg·m3/s2"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Joule é newton vezes metro, e newton é $kg\\cdot m/s^{2}$.",
      "Então $1$ J $=kg\\cdot m^{2}/s^{2}$.",
      "Logo, 1 J equivale a kg·m²/s²: **alternativa C**"
    ]
  },
  {
    "id": 96240214,
    "code": "OBF 2024 · II · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um parafuso se desprende do alto de um beiral de um prédio de alturah",
    "text": "Um parafuso se desprende do alto de um beiral de um prédio de alturah e cai sob a ação exclusiva da gravidade. Ele atinge o solo no instantetf com velocidade Vf. Sejam ta o instante em que o parafuso está a uma alturah/2 e tb o instante em que a velocidade do parafuso é Vf /2. É correto afirmar que:",
    "options": [
      "tb = ta e tb = tf /2",
      "tb = ta e tb < t f /2",
      "tb = ta e tb > t f /2",
      "tb < t a e tb = tf /2",
      "tb > t a e tb = tf /2"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade cresce linearmente com o tempo, então $V_f/2$ é atingida em $t_f/2$: $t_b=t_f/2$.",
      "Já metade da altura é percorrida depois da metade do tempo, pois a queda acelera: $t_a>t_f/2$. Logo, $t_b<t_a$.",
      "Portanto, $t_b<t_a$ e $t_b=t_f/2$: **alternativa D**"
    ]
  },
  {
    "id": 96240215,
    "code": "OBF 2024 · II · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 15,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Em um experimento de física, um grupo de estudantes mostrou que a equa",
    "text": "Em um experimento de física, um grupo de estudantes mostrou que a equação horária de uma partícula em movimento retilíneo uniformemente variado pode ser escrita na forma x(t) = 10(3 t − 5)(2t − 1), com x em cm et em s. Os valores da velocidade inicialv0 e da aceleração a da partícula são:",
    "options": [
      "v0 = −130 cm/s e a = 60 cm/s2",
      "v0 = −130 cm/s e a = 120 cm/s2",
      "v0 = 10 cm/s e a = 6 cm/s2",
      "v0 = 50 cm/s e a = 60 cm/s2",
      "v0 = 50 cm/s e a = 120 cm/s2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Expandindo: $x(t)=10(6t^{2}-13t+5)=60t^{2}-130t+50$.",
      "Comparando com $x=x_0+v_0t+\\frac{1}{2}at^{2}$, vem $v_0=-130$ cm/s e $\\frac{1}{2}a=60$, ou seja, $a=120$ cm/s².",
      "Logo, $v_0=-130$ cm/s e $a=120$ cm/s²: **alternativa B**"
    ]
  },
  {
    "id": 96240218,
    "code": "OBF 2024 · II · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 18,
    "topic": "Eletricidade e Magnetismo",
    "level": "Médio",
    "title": "Uma corda de violão é afinada girando a correspondente tarraxa localiz",
    "text": "Uma corda de violão é afinada girando a correspondente tarraxa localizada na cabeça do violão o que modifica a tensão da corda. Considere que inicialmente a corda de um violão está levemente desafinada e quando tocada seu primeiro harmônico de comprimento de onda λc,0 produz ondas sonoras de comprimento de ondaλs,0. Girando a tarraxa de forma a aumentar a tensão na corda essas grandezas passam a ser:λc para a onda na corda eλs para a onda sonora produzida. É correto afirmar que:",
    "options": [
      "λc = λc,0 e λs > λ s,0",
      "λc = λc,0 e λs < λ s,0",
      "λc = λc,0 e λs = λs,0",
      "λc > λ c,0 e λs = λs,0",
      "λc < λ c,0 e λs = λs,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda na corda é fixado pelo tamanho dela: no primeiro harmônico, $\\lambda_c$ é o dobro do comprimento da corda e não muda.",
      "Aumentando a tensão, a frequência sobe e o som fica mais agudo: o comprimento de onda sonora diminui.",
      "Logo, $\\lambda_c=\\lambda_{c,0}$ e $\\lambda_s<\\lambda_{s,0}$: **alternativa B**"
    ]
  },
  {
    "id": 96240219,
    "code": "OBF 2024 · II · Q19",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 19,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um motorista está dirigindo em um trecho retilíneo de uma estrada",
    "text": "Um motorista está dirigindo em um trecho retilíneo de uma estrada. De repente, quando o carro está com velocidade escalar (rapidez) de 20 m/s, ele percebe que a estrada está completamente bloqueada por uma árvore caída e aciona os freios com o carro 30 m à frente dela. Considere que a frenagem produz uma aceleração de intensidade constante de 5 m/s2. Em relação ao instante do início da frenagem é correto afirmar, aproximadamente, que:",
    "options": [
      "depois de 1,5 s o carro para",
      "depois de 2,0 s o carro para encostando na árvore",
      "depois de 2,0 s o carro, com velocidade de 10 m/s, colide com a árvore",
      "depois de 4,0 s o carro para",
      "depois de 6,0 s o carro para"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para parar de $20$ m/s freando a $5$ m/s², o carro precisaria de $v^{2}/(2a)=40$ m, mais que os $30$ m disponíveis.",
      "Ele atinge a árvore quando $30=20t-2{,}5t^{2}$, ou seja, em $t=2{,}0$ s, ainda a $20-5\\cdot2=10$ m/s.",
      "Logo, depois de 2,0 s o carro colide a 10 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240202,
    "code": "OBF 2024 · II · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 2,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Em muitas regiões costeiras há um regime de marés no qual há um interv",
    "text": "Em muitas regiões costeiras há um regime de marés no qual há um intervalo de 6 horas entre a maré alta e a baixa. Considere os seguintes fenômenos. 1. Atração gravitacional Terra-Lua. 2. Rotação da Terra em torno do próprio eixo. 3. Rotação da Lua em torno do próprio eixo. Os fenômenos acima que influenciam o regime de marés descrito são:",
    "options": [
      "nenhum",
      "apenas 1 e 2",
      "apenas 1 e 3",
      "apenas 2 e 3",
      "todos"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As marés vêm da atração gravitacional da Lua sobre os oceanos.",
      "Como a Terra gira em torno do próprio eixo, cada região passa pelas regiões de maré alta e baixa, com intervalo de cerca de $6$ horas.",
      "Logo, influenciam apenas 1 e 2: **alternativa B**"
    ]
  },
  {
    "id": 96240205,
    "code": "OBF 2024 · II · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma pessoa quer elevar uma carga de pesoP de uma altura h",
    "text": "Uma pessoa quer elevar uma carga de pesoP de uma altura h. Ele pode fazer isso diretamente (movimento vertical) ou usando um plano inclinado. Nesse caso, aplica uma força ao longo do plano inclinado de intensidadeF por uma distância d até que a carga suba até uma alturah (d > h). Considere queW1 e W2 são, respectivamente, as energias necessárias para realizar a tarefa diretamente ou pelo plano inclinado e que não haja forças dissipativas (atritos). Considerando o exposto, assinale a alternativa correta",
    "options": [
      "F < P e W1 < W 2",
      "F < P e W1 = W2",
      "F < P e W1 > W 2",
      "F = P e W1 = W2",
      "F > P e W1 > W 2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No plano inclinado, a força necessária é menor que o peso, pois só se vence a componente ao longo do plano.",
      "Sem atrito, a energia gasta é a mesma nos dois jeitos: $Ph$, a energia potencial ganha.",
      "Logo, $F<P$ e $W_1=W_2$: **alternativa B**"
    ]
  },
  {
    "id": 96240206,
    "code": "OBF 2024 · II · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 6,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m c",
    "text": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m com água inicialmente tranquila. A pedra cai verticalmente no centro da piscina e provoca uma onda circular que se propaga na superfície da água. A onda atinge os vértices da piscina0,5 s depois de ter atingido os lados. A velocidade da onda, em m/s, é aproximadamente:",
    "options": [
      "1,2",
      "2,0",
      "2,4",
      "3,6",
      "4,8"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Do centro ao lado são $3{,}00$ m; do centro ao vértice, $3\\sqrt{2}\\approx4{,}24$ m. A diferença é $1{,}24$ m.",
      "Percorrendo essa diferença em $0{,}5$ s, a velocidade é $1{,}24/0{,}5\\approx2{,}4$ m/s.",
      "Logo, a velocidade da onda é aproximadamente 2,4 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240209,
    "code": "OBF 2024 · II · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · II",
    "year": 2024,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Um carro está fazendo uma curva à esquerda em uma estrada",
    "text": "Um carro está fazendo uma curva à esquerda em uma estrada. Considere que as rodas do carro estão girando sem deslizar e o carro mantém sua velocidade escalar (rapidez) constante durante a curva. Sejam ωi e αi, respectivamente, a velocidade e aceleração angulares das rodas internas (mais próximas do centro de curvatura da estrada) eωe e αe as correspondentes grandezas para as rodas externas. É correto afirmar que:",
    "options": [
      "ωi < ω e e αi < α e",
      "ωi > ω e e αi > α e",
      "ωi = ωe e αi = αe = 0",
      "ωi < ω e e αi = αe = 0",
      "ωi > ω e e αi = αe = 0"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n2.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Na curva, as rodas externas percorrem caminho maior no mesmo tempo, então giram mais rápido: $\\omega_i<\\omega_e$.",
      "Como a rapidez do carro é constante, as velocidades angulares não mudam: acelerações angulares nulas.",
      "Logo, $\\omega_i<\\omega_e$ e $\\alpha_i=\\alpha_e=0$: **alternativa D**"
    ]
  },
  {
    "id": 96240301,
    "code": "OBF 2024 · III · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 1,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Uma corda de violão é afinada girando a correspondente tarraxa localiz",
    "text": "Uma corda de violão é afinada girando a correspondente tarraxa localizada na cabeça do violão o que modifica a tensão da corda. Considere que inicialmente a corda de um violão está levemente desafinada e quando tocada seu primeiro harmônico de comprimento de onda λc,0 produz ondas sonoras de comprimento de ondaλs,0. Girando a tarraxa de forma a aumentar a tensão na corda essas grandezas passam a ser:λc para a onda na corda eλs para a onda sonora produzida. É correto afirmar que:",
    "options": [
      "λc = λc,0 e λs > λ s,0",
      "λc = λc,0 e λs < λ s,0",
      "λc = λc,0 e λs = λs,0",
      "λc > λ c,0 e λs = λs,0",
      "λc < λ c,0 e λs = λs,0"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O comprimento de onda na corda é fixado pelo tamanho dela: no primeiro harmônico, $\\lambda_c$ é o dobro do comprimento da corda e não muda.",
      "Aumentando a tensão, a frequência sobe e o som fica mais agudo: o comprimento de onda sonora diminui.",
      "Logo, $\\lambda_c=\\lambda_{c,0}$ e $\\lambda_s<\\lambda_{s,0}$: **alternativa B**"
    ]
  },
  {
    "id": 96240315,
    "code": "OBF 2024 · III · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 15,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Um ambiente de uma casa pode ser aquecido por um ar-condicionado no ci",
    "text": "Um ambiente de uma casa pode ser aquecido por um ar-condicionado no ciclo quente ou uma estufa elétrica. O princípio de funcionamento da estufa é o efeito Joule presente nos resistores elétricos e que transformam energia elétrica em calor. O ar-condicionado no ciclo quente é um tipo de máquina térmica. Considere o coeficiente de performanceC = Q/E, onde Q é o calor que aquece o ambiente eE a energia consumida pelo dispositivo. Sejam, Ce e Cac, respectivamente, seus valores para a estufa elétrica e o ar-condicionado no ciclo quente. Considerando que os dispositivos operam idealmente, é correto afirmar que:",
    "options": [
      "Ce = Cac = 1",
      "Ce = Cac ≈ 4,2",
      "Ce = 1 e Cac < 1",
      "Ce = 1 e Cac > 1",
      "Ce < 1 e Cac < 1"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A estufa converte energia elétrica em calor um para um: $C_e=1$.",
      "O ar-condicionado no ciclo quente bombeia calor de fora para dentro, entregando mais calor que a energia consumida: $C_{ac}>1$.",
      "Logo, $C_e=1$ e $C_{ac}>1$: **alternativa D**"
    ]
  },
  {
    "id": 96240317,
    "code": "OBF 2024 · III · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Um motorista está dirigindo em um trecho retilíneo de uma estrada",
    "text": "Um motorista está dirigindo em um trecho retilíneo de uma estrada. De repente, quando o carro está com velocidade escalar (rapidez) de 20 m/s, ele percebe que a estrada está completamente bloqueada por uma árvore caída e aciona os freios com o carro 30 m à frente dela. Considere que a frenagem produz uma aceleração de intensidade constante de 5 m/s2. Em relação ao instante do início da frenagem é correto afirmar, aproximadamente, que:",
    "options": [
      "depois de 1,5 s o carro para",
      "depois de 2,0 s o carro para encostando na árvore",
      "depois de 2,0 s o carro, com velocidade de 10 m/s, colide com a árvore",
      "depois de 4,0 s o carro para",
      "depois de 6,0 s o carro para"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para parar de $20$ m/s freando a $5$ m/s², o carro precisaria de $v^{2}/(2a)=40$ m, mais que os $30$ m disponíveis.",
      "Ele atinge a árvore quando $30=20t-2{,}5t^{2}$, ou seja, em $t=2{,}0$ s, ainda a $20-5\\cdot2=10$ m/s.",
      "Logo, depois de 2,0 s o carro colide a 10 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240303,
    "code": "OBF 2024 · III · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m c",
    "text": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m com água inicialmente tranquila. A pedra cai verticalmente no centro da piscina e provoca uma onda circular que se propaga na superfície da água. A onda atinge os vértices da piscina0,5 s depois de ter atingido os lados. A velocidade da onda, em m/s, é aproximadamente:",
    "options": [
      "1,2",
      "2,0",
      "2,4",
      "3,6",
      "4,8"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Do centro ao lado são $3{,}00$ m; do centro ao vértice, $3\\sqrt{2}\\approx4{,}24$ m. A diferença é $1{,}24$ m.",
      "Percorrendo essa diferença em $0{,}5$ s, a velocidade é $1{,}24/0{,}5\\approx2{,}4$ m/s.",
      "Logo, a velocidade da onda é aproximadamente 2,4 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240305,
    "code": "OBF 2024 · III · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 5,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Processos termodinâmicos adiabáticos, ou seja, aqueles nos quais não h",
    "text": "Processos termodinâmicos adiabáticos, ou seja, aqueles nos quais não há troca de calor com a vizinhança, são de importância fundamental para compreender uma ampla variedade de fenômenos físicos e aplicações práticas como máquinas térmicas e sistemas de refrigeração. Sejam T e S a temperatura e a entropia de uma certa quantidade de gás monoatômico ideal. Ao realizar uma expansão adiabática quase estática, é correto afirmar que:",
    "options": [
      "T e S permanecem constantes",
      "T permanece constante eS aumenta",
      "T permanece constante eS diminui",
      "T aumenta e S permanece constante",
      "T diminui e S permanece constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Numa expansão adiabática quase estática, não há troca de calor e o processo é reversível: a entropia permanece constante.",
      "O gás realiza trabalho usando a própria energia interna, então esfria: a temperatura diminui.",
      "Logo, $T$ diminui e $S$ permanece constante: **alternativa E**"
    ]
  },
  {
    "id": 96240306,
    "code": "OBF 2024 · III · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 6,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Qual das seguintes afirmações sobre a velocidade de propagação da luz",
    "text": "Qual das seguintes afirmações sobre a velocidade de propagação da luz no vácuo é correta?",
    "options": [
      "Depende do comprimento de onda da luz",
      "Depende da intensidade da fonte luminosa",
      "Diminui se o observador e a fonte de luz estão se aproximando",
      "Aumenta se o observador e a fonte de luz estão se afastando",
      "É independente da velocidade relativa entre o observador e a fonte de luz"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade da luz no vácuo é a mesma para todos os observadores, independente do movimento da fonte ou de quem observa.",
      "É um dos postulados da relatividade restrita.",
      "Logo, ela é independente da velocidade relativa entre observador e fonte: **alternativa E**"
    ]
  },
  {
    "id": 96240308,
    "code": "OBF 2024 · III · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 8,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Em um experimento de física, um grupo de estudantes mostrou que a equa",
    "text": "Em um experimento de física, um grupo de estudantes mostrou que a equação horária de uma partícula em movimento retilíneo uniformemente variado pode ser escrita na forma x(t) = 10(3 t − 5)(2t − 1), com x em cm et em s. Os valores da velocidade inicialv0 e da aceleração a da partícula são:",
    "options": [
      "v0 = −130 cm/s e a = 60 cm/s2",
      "v0 = −130 cm/s e a = 120 cm/s2",
      "v0 = 10 cm/s e a = 6 cm/s2",
      "v0 = 50 cm/s e a = 60 cm/s2",
      "v0 = 50 cm/s e a = 120 cm/s2"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Expandindo: $x(t)=10(6t^{2}-13t+5)=60t^{2}-130t+50$.",
      "Comparando com $x=x_0+v_0t+\\frac{1}{2}at^{2}$, vem $v_0=-130$ cm/s e $\\frac{1}{2}a=60$, ou seja, $a=120$ cm/s².",
      "Logo, $v_0=-130$ cm/s e $a=120$ cm/s²: **alternativa B**"
    ]
  },
  {
    "id": 96240309,
    "code": "OBF 2024 · III · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · III",
    "year": 2024,
    "number": 9,
    "topic": "Eletricidade e Magnetismo",
    "level": "Difícil",
    "title": "Quando uma corrente contínua percorre uma mola helicoidal, o campo mag",
    "text": "Quando uma corrente contínua percorre uma mola helicoidal, o campo magnético gerado em uma espira interage com as correntes presentes nas espiras vizinhas. O efeito preponderante combinado dessas interações entre as espiras produz:",
    "options": [
      "contração da mola",
      "alongamento da mola",
      "aquecimento da mola",
      "rotação da mola no sentido da helicoidal",
      "rotação da mola no sentido oposto ao da helicoidal"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n3.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT106"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Espiras vizinhas com correntes no mesmo sentido se atraem magneticamente.",
      "Assim, cada espira puxa a vizinha e a mola se contrai.",
      "Logo, o efeito preponderante é a contração da mola: **alternativa A**"
    ]
  },
  {
    "id": 96240010,
    "code": "OBF 2024 · Jr · Q10",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 10,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "Em um dia de verão uma estudante de física encheu um copo com água e c",
    "text": "Em um dia de verão uma estudante de física encheu um copo com água e com alguns cubos de gelo. O copo estava inicialmente seco e à temperatura ambiente e foi enchido cuidadosamente, sem derramar, até a borda. Além disso, ela se certificou que nenhum cubo de gelo estaria tocando o fundo do copo. Após alguns instantes, ela observou que o copo acumulava gotas de água na parte externa e que parte do gelo havia fundido. Considere as seguintes assertivas sobre a situação descrita. 1. Houve condensação da umidade do ar na parte exterior do copo. 2. O gelo fundido elevou o nível da água e provocou seu escoamento pela borda do copo. 3. A água cedeu calor para a fusão do gelo. As assertivas verdadeiras são:",
    "options": [
      "apenas 1",
      "apenas 2",
      "apenas 1 e 3",
      "apenas 2 e 3",
      "todas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As gotas fora do copo vêm da condensação da umidade do ar na superfície fria: assertiva 1 verdadeira.",
      "O gelo flutuando, ao fundir, não eleva o nível da água: assertiva 2 falsa. E a água cede calor para fundir o gelo: assertiva 3 verdadeira.",
      "Logo, as assertivas verdadeiras são apenas 1 e 3: **alternativa C**"
    ]
  },
  {
    "id": 96240012,
    "code": "OBF 2024 · Jr · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Um arco-íris é um fenômeno ótico causado pela incidência da luz solar",
    "text": "Um arco-íris é um fenômeno ótico causado pela incidência da luz solar em gotículas de água suspensas no ar. O fenômeno ocorre sempre que o Sol está atrás e acima do observador, com o Sol em baixa altitude angular (final ou início do dia) e com as gotículas de água à frente do observador. Considerando os fenômenos óticos no interior das gotículas, a melhor explicação para a formação do arco-íris descrito no texto é:",
    "options": [
      "a refração causa a dispersão e o desvio da luz em direção ao observador",
      "a reflexão causa a dispersão e o desvio da luz em direção ao observador",
      "a refração causa a dispersão da luz e a transmissão desvia a luz em direção ao observador",
      "a refração causa a dispersão da luz e a reflexão total desvia a luz em direção ao observador",
      "a transmissão causa a dispersão da luz e a reflexão total desvia a luz em direção ao observador"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Ao entrar na gotícula, a luz sofre refração e se dispersa nas cores.",
      "Depois, a reflexão total no fundo da gotícula desvia a luz de volta em direção ao observador.",
      "Logo, refração dispersa e reflexão total desvia: **alternativa D**"
    ]
  },
  {
    "id": 96240013,
    "code": "OBF 2024 · Jr · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 13,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "O gelo seco é o dióxido de carbono (CO2) sólido",
    "text": "O gelo seco é o dióxido de carbono (CO2) sólido. Quando pedras de gelo seco são colocadas em um balde com água à temperatura ambiente, elas afundam e o gelo seco se transforma diretamente em gás, produzindo bolhas de CO2 em abundância, que emergem rapidamente, dando a falsa impressão que a água está fervendo. Considere o gelo seco na situação descrita e as seguintes afirmativas: 1. CO2 sólido é mais denso que a água. 2. O gelo seco em contato com a água está sublimando. 3. A sublimação do gelo seco é um processo exotérmico que faz a água ferver. As afirmativas verdadeiras são:",
    "options": [
      "apenas 1",
      "apenas 2",
      "apenas 3",
      "1 e 2",
      "2 e 3"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O gelo seco afunda, logo é mais denso que a água: afirmativa 1 verdadeira.",
      "Ele passa direto de sólido a gás, sublimação: afirmativa 2 verdadeira. A sublimação absorve calor, é endotérmica: afirmativa 3 falsa.",
      "Logo, as afirmativas verdadeiras são 1 e 2: **alternativa D**"
    ]
  },
  {
    "id": 96240004,
    "code": "OBF 2024 · Jr · Q4",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 4,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m c",
    "text": "Uma pessoa lança uma pedra em uma piscina quadrada de ladoL = 6,00 m com água inicialmente tranquila. A pedra cai verticalmente no centro da piscina e provoca uma onda circular que se propaga na superfície da água. A onda atinge os vértices da piscina0,5 s depois de ter atingido os lados. A velocidade da onda, em m/s, é aproximadamente:",
    "options": [
      "1,2",
      "2,0",
      "2,4",
      "3,6",
      "4,8"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Do centro ao lado são $3{,}00$ m; do centro ao vértice, $3\\sqrt{2}\\approx4{,}24$ m. A diferença é $1{,}24$ m.",
      "Percorrendo essa diferença em $0{,}5$ s, a velocidade é $1{,}24/0{,}5\\approx2{,}4$ m/s.",
      "Logo, a velocidade da onda é aproximadamente 2,4 m/s: **alternativa C**"
    ]
  },
  {
    "id": 96240007,
    "code": "OBF 2024 · Jr · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 7,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "A viscosidade de um fluido (líquido ou gás) é uma propriedade que cara",
    "text": "A viscosidade de um fluido (líquido ou gás) é uma propriedade que caracteriza a sua resistência ao escoamento. Quanto mais viscoso, menos um fluido escoa. No problema anterior, vimos que o asfalto é um líquido de altíssima viscosidade, pois ele demora muito para escoar por um funil. Popularmente, essa propridade é associada àgrossurado fluido. Considere sua experiência quotidiana com a água, mel de abelha (ou melaço de cana) e óleo comestível. Sejam µA, µM e µO suas respectivas viscosidades, podemos dizer que:",
    "options": [
      "µA < µ M < µ O",
      "µA < µ O < µ M",
      "µO < µ M < µ A",
      "µM < µ A < µ O",
      "µM < µ O < µ A"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A água escoa fácil, o óleo é mais viscoso que a água, e o mel é o mais viscoso dos três.",
      "Assim, $\\mu_A<\\mu_O<\\mu_M$.",
      "Logo, a ordem das viscosidades é água, óleo e mel: **alternativa B**"
    ]
  },
  {
    "id": 96240008,
    "code": "OBF 2024 · Jr · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 8,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Os automóveis híbridos vêm equipados com sistemas de recuperação de en",
    "text": "Os automóveis híbridos vêm equipados com sistemas de recuperação de energia no qual o sistema de freios normal, baseado na ação de algum tipo de atrito, é substituído por um freio regenerativo, que ao ser acionado faz com que o motor elétrico funcione como um dínamo. Considere as transformações de energia envolvidas na ação de um freio normal e de um regenerativo. Escolha a alternativa que possui as palavras que melhor preenchem os espaços do parágrafo seguinte. A energia do movimento do carro é transformada em energia por um freio normal e em em um freio regenerativo. Essa energia é posteriormente armazenada nas baterias na forma de energia química",
    "options": [
      "cinética, potencial, elétrica, térmica",
      "cinética, potencial, térmica, elétrica",
      "cinética, térmica, potencial, cinética",
      "cinética, térmica, elétrica, potencial",
      "potencial, cinética, elétrica, térmica"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O freio normal transforma a energia cinética do carro em energia térmica, pelo atrito.",
      "O freio regenerativo transforma a energia cinética em energia elétrica, armazenada depois como energia potencial química nas baterias.",
      "Logo, as palavras são cinética, térmica, elétrica e potencial: **alternativa D**"
    ]
  },
  {
    "id": 96240009,
    "code": "OBF 2024 · Jr · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2024",
    "phase": "1ª fase · Jr",
    "year": 2024,
    "number": 9,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "Emumlaboratóriocomtemperaturaambientecontroladaháduasplacasquadradas q",
    "text": "Emumlaboratóriocomtemperaturaambientecontroladaháduasplacasquadradas que estão há bastante tempo apoiadas em uma bancada de madeira. Uma das placas é de metal e outra é de plástico. Um estudante de física encosta rapidamente os dedos na placa de metal e depois na de plástico e tem a sensação que a de metal é mais fria. Depois, sobre cada placa coloca um cubo de gelo de mesma massa e observa que o gelo derrete mais rapidamente na placa de metal. SejamTm e Tp, respectivamente, as temperaturas iniciais das placas de metal e plástico, podemos afirmar que:",
    "options": [
      "Tm = Tp e o metal é melhor condutor de calor que o plástico",
      "Tm = Tp e o plástico é melhor condutor de calor que o metal",
      "Tm < T p e o metal é melhor condutor de calor que o plástico",
      "Tm < T p e o plástico é melhor condutor de calor que o metal",
      "Tm > T p e o metal é melhor condutor de calor que o plástico"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_njr.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "As duas placas estão há muito tempo no mesmo ambiente: têm a mesma temperatura.",
      "O metal parece mais frio porque conduz o calor da mão mais rápido, e pelo mesmo motivo derrete o gelo mais depressa.",
      "Logo, $T_m=T_p$ e o metal é melhor condutor: **alternativa A**"
    ]
  },
  {
    "id": 96250101,
    "code": "OBF 2025 · I · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 1,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "A queda em sequência de peças de dominó é uma brincadeira interessante",
    "text": "A queda em sequência de peças de dominó é uma brincadeira interessante que inclusive conta com competições e exibições especializadas. A atividade consiste em ordenar sequencialmente as peças de dominó de forma que a queda de uma acarrete a queda da próxima. Dessa forma, basta derrubar a primeira peça da sequência para que todas as demais caiam, cada uma a seu tempo, de maneira bastante similar. Suponha uma sequência linear de dominós idênticos, na qual a brincadeira é iniciada inclinando parcialmente o primeiro dominó e depois soltando-o a partir do repouso. Considerando a situação descrita, é correto afirmar que:",
    "options": [
      "A velocidade de queda do último dominó da sequência é significativamente maior que a velocidade de queda de um dominó do meio da sequência",
      "A velocidade de queda do último dominó da sequência é significativamente menor que a velocidade de queda de um dominó do meio da sequência",
      "O sistema é conservativo, e as únicas formas de energia relevantes são a energia potencial gravitacional e a cinética",
      "O processo pode ser visto como uma onda (pulso) de energia cinética se propagando pelo meio formado pela sequência de dominós. Depois da passagem do pulso por um dominó, ele volta ao seu estado inicial",
      "O processo pode ser visto como uma reação em cadeia na qual a energia potencial gravitacionaldeumdominódesequilibradosetransformaemenergiacinética, sendoparcialmente usada para desequilibrar o dominó à frente, e assim sucessivamente"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada dominó que cai transforma sua energia potencial gravitacional em energia cinética.",
      "Parte dessa energia desequilibra o dominó seguinte, que repete o processo: é uma reação em cadeia, com perdas a cada queda.",
      "Logo, é a reação em cadeia descrita: **alternativa E**"
    ]
  },
  {
    "id": 96250112,
    "code": "OBF 2025 · I · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arran",
    "text": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arranhacéus modernos utilizam pêndulos gigantes como forma de proteção. Esses pêndulos pesados, chamados deamortecedores de massa sintonizada, ficam presos próximos ao topo dos prédios e são projetados para oscilar em sentido contrário ao movimento do edifício. O objetivo é reduzir a amplitude das oscilações do prédio e aumentar a segurança das pessoas dentro dele. Um estudante faz as seguintes considerações sobre o funcionamento do pêndulo: I. Ao oscilar em sentido contrário à estrutura do edifício, o pêndulo absorve energia da oscilação, diminuindo a amplitude do movimento do prédio. II. O pêndulo oscila na direção oposta à do vento ou da onda sísmica. III. O amortecimento do pêndulo converte sua energia cinética em energia térmica, que é dissipada sem comprometer a estrutura da edificação. São fisicamente corretas apenas as considerações:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "Apenas I e II",
      "Apenas I e III"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O pêndulo oscila em sentido contrário ao do prédio, absorvendo energia da oscilação e reduzindo sua amplitude.",
      "O amortecimento converte essa energia em energia térmica dissipada com segurança.",
      "Logo, são corretas apenas I e III: **alternativa E**"
    ]
  },
  {
    "id": 96250114,
    "code": "OBF 2025 · I · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As células dos nossos olhos que nos permitem ver as cores são chamadas",
    "text": "As células dos nossos olhos que nos permitem ver as cores são chamadas de cones. Uma pessoa com visão normal tem três tipos de cones, sensíveis às cores primárias: vermelho, verde e azul. Já alguns animais, como a aranha saltadora, têm quatro tipos de cones. Suponha que os cones da aranha sejam sensíveis às cores: vermelho, amarelo, verde e azul. Considere as afirmativas: I. Um feixe de luz amarela pura (monocromática) estimula um único tipo de cone na aranha e dois tipos de cones em um ser humano. II. Um objeto que reflete uniformentente luz visível de uma lâmpada incandescente branca é visto tanto pela aranha quanto por um humano como branco. III. Dois objetos que a aranha vê como tendo cores diferentes podem parecer da mesma cor para um ser humano. São corretas as afirmativas:",
    "options": [
      "I",
      "II",
      "III",
      "II e III",
      "Todas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A luz amarela pura estimula o cone amarelo da aranha e, no humano, os cones vermelho e verde.",
      "Objeto branco e objetos que a aranha distingue mas o humano confunde completam o quadro: todas as afirmativas estão corretas.",
      "Logo, são corretas todas as afirmativas: **alternativa E**"
    ]
  },
  {
    "id": 96250115,
    "code": "OBF 2025 · I · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere os seguintes dois experimentos realizados em um laboratório",
    "text": "Considere os seguintes dois experimentos realizados em um laboratório de física, nos quais pequenas esferas são abandonadas do repouso e realizam uma queda livre vertical. Experimento A: duas pequenas esferas são soltas da mesma altura h, porém com um pequeno atraso de tempoτ entre elas. Experimento B: as duas esferas são soltassimultaneamente, porém de alturas ligeiramente diferentes. Seja dA(t) a distância, em função do tempo (comt > τ ), entre as duas esferas no caso A, e dB(t) a grandeza correspondente no caso B. Podemos afirmar que:",
    "options": [
      "dA(t) e dB(t) diminuem com o tempo",
      "dA(t) e dB(t) permanecem constantes",
      "dA(t) e dB(t) aumentam com o tempo",
      "dA(t) permanece constante edB(t) aumenta com o tempo",
      "dA(t) aumenta com o tempo edB(t) permanece constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No experimento A, a primeira esfera está sempre mais rápida que a segunda, então a distância entre elas aumenta.",
      "No experimento B, as duas têm sempre a mesma velocidade, então a distância permanece constante.",
      "Logo, $d_A(t)$ aumenta e $d_B(t)$ permanece constante: **alternativa E**"
    ]
  },
  {
    "id": 96250116,
    "code": "OBF 2025 · I · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades",
    "text": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades MTB e BMX. Ele aceitou o desafio de um fabricante de bebidas e realizou suas manobras em uma pista de BMX montada ao longo de vários vagões de um trem em movimento retilíneo e uniforme. A proeza foi filmada por uma câmera colocada na estrada, de forma a captar o movimento do trem e do atleta. Em relação à câmera, o atleta praticamente não se movimenta na direção horizontal. ref: https://www.redbull.com/int-en/dawid-godziekinterview-red-bull-bike-express Considerando os movimentos envolvidos, é correto afirmar que:",
    "options": [
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao trem igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual ao dobro da velocidade do trem, em sentido contrário",
      "Em relação ao ciclista, nem o solo nem a pista se movimentam na horizontal",
      "O ciclista não precisa pedalar; as rodas da bicicleta são impulsionadas pela pista em movimento"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para ficar parado em relação à câmera, o ciclista precisa cancelar o movimento do trem.",
      "Ele deve pedalar sobre o trem com velocidade igual à do trem em relação ao solo, em sentido contrário.",
      "Logo, velocidade em relação ao trem igual e contrária à do trem: **alternativa A**"
    ]
  },
  {
    "id": 96250117,
    "code": "OBF 2025 · I · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 17,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Em uma aula de Física sobre lançamento oblíquo, um estudante perguntou",
    "text": "Em uma aula de Física sobre lançamento oblíquo, um estudante perguntou por que os canhões de longo alcance, usados na artilharia moderna, têm tubos tão compridos. Considere os seguintes fatores que podem explicar essa escolha: I. Aumenta o intervalo de tempo de contato entre os gases aquecidos da explosão e o projétil, possibilitando maior transmissão de calor para o projétil. II. Permite que os gases da explosão realizem mais trabalho sobre o projétil. III. Redireciona a energia cinética da explosão para o projétil, diminuindo o recuo do canhão. São verdadeiros apenas os seguintes fatores:",
    "options": [
      "I",
      "II",
      "III",
      "I e III",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com o tubo mais comprido, os gases em expansão empurram o projétil por uma distância maior.",
      "Assim, realizam mais trabalho sobre ele, que sai com maior velocidade.",
      "Logo, o fator verdadeiro é apenas o II: **alternativa B**"
    ]
  },
  {
    "id": 96250102,
    "code": "OBF 2025 · I · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 2,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exa",
    "text": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exatamente com o plano do equador terrestre. Nessas condições, o período entre dois eclipses solares consecutivos seria aproximadamente:",
    "options": [
      "meio dia",
      "1 dia",
      "7 dias",
      "15 dias",
      "30 dias"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com a órbita da Lua no plano do equador, haveria eclipse solar a cada lua nova, quando a Lua passa entre a Terra e o Sol.",
      "Isso acontece uma vez por mês lunar, cerca de $30$ dias.",
      "Logo, o período entre eclipses seria aproximadamente 30 dias: **alternativa E**"
    ]
  },
  {
    "id": 96250105,
    "code": "OBF 2025 · I · Q5",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 5,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um satélite está em órbita geossíncrona quando seu período orbital coi",
    "text": "Um satélite está em órbita geossíncrona quando seu período orbital coincide com o período de rotação da Terra. Um satélite em órbita geoestacionária permanece sempre sobre o mesmo ponto da superfície terrestre, na perspectiva de um observador fixo na Terra. Com base nessas informações, analise as sentenças a seguir: I. Um satélite em órbita geossíncrona deve estar obrigatoriamente sobre a linha do Equador terrestre. II. Um satélite em órbita geossíncrona pode girar em sentido oposto ao giro da Terra. III. Um satélite em órbita geossíncrona pode ter um raio de órbita menor que o de um satélite em órbita geoestacionária. As sentenças verdadeiras são:",
    "options": [
      "I",
      "II",
      "III",
      "I e III",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Geossíncrono só exige o mesmo período da rotação da Terra; não precisa estar sobre o Equador nem girar no mesmo sentido.",
      "Um satélite geossíncrono pode, em princípio, girar em sentido oposto, com o mesmo período. O raio é fixado pelo período, igual ao do geoestacionário.",
      "Logo, só a sentença II é verdadeira: **alternativa B**"
    ]
  },
  {
    "id": 96250108,
    "code": "OBF 2025 · I · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Para garantir mais segurança nas estradas, é importante controlar a ve",
    "text": "Para garantir mais segurança nas estradas, é importante controlar a velocidade dos veículos. Uma forma de fazer isso é usando os chamadosradares de velocidade média . Esses radares funcionam em pares: um registra a passagem do veículo no início do trecho, e o outro no final. Depois, um sistema calcula quanto tempo o veículo demorou para percorrer essa distância. Considere as seguintes afirmações: I. A velocidade média é obtida dividindo a distância entre os dois radares pelo tempo gasto no percurso. II. Se a velocidade média for maior do que a velocidade máxima permitida, o motorista cometeu uma infração. III. Se a velocidade média for menor do que a velocidade máxima permitida, o motorista nunca ultrapassou o limite de velocidade. São verdadeiras apenas as afirmações:",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "I e III"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade média é a distância entre os radares dividida pelo tempo gasto: I verdadeira.",
      "Se a média passa do limite, houve infração: II verdadeira. Mas média abaixo do limite não garante que nunca passou dele: III falsa.",
      "Logo, são verdadeiras apenas I e II: **alternativa D**"
    ]
  },
  {
    "id": 96250109,
    "code": "OBF 2025 · I · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · I",
    "year": 2025,
    "number": 9,
    "topic": "Termologia",
    "level": "Médio",
    "title": "Um estudante de Física está viajando de avião em uma cabine pressuriza",
    "text": "Um estudante de Física está viajando de avião em uma cabine pressurizada. O voo está em um trecho retilíneo, sem turbulência, quando o piloto informa que a velocidade do avião é de 850 km/h. Na mesinha à sua frente, há um copo com água pela metade, cuja superfície funciona como um nível. Usando essa superfície como uminstrumento de medida, o estudante percebe que a situação é idêntica à que teria se o avião estivesse em repouso. Considere agora as seguintes mudanças, cada uma realizada em um intervalo de poucos segundos: I. O avião mantém sua trajetória retilínea, mas aumenta sua rapidez de 850 km/h para 900 km/h. II. O avião mantém sua rapidez, mas começa a fazer uma curva. III. O avião mantém sua rapidez e trajetória, mas ajusta ligeiramente a pressão interna da cabine. As mudanças que podem ser percebidas pelo estudante através da inclinação da superfície da água no copo são:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "I e II",
      "I e III"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n1_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A superfície da água se inclina quando há aceleração: ao aumentar a rapidez ou ao fazer curva.",
      "Mudar a pressão da cabine não inclina a superfície. Em velocidade constante, é como estar em repouso.",
      "Logo, as mudanças percebidas são I e II: **alternativa D**"
    ]
  },
  {
    "id": 96250201,
    "code": "OBF 2025 · II · Q1",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 1,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exa",
    "text": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exatamente com o plano do equador terrestre. Nessas condições, o período entre dois eclipses solares consecutivos seria aproximadamente:",
    "options": [
      "meio dia",
      "1 dia",
      "7 dias",
      "15 dias",
      "30 dias"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com a órbita da Lua no plano do equador, haveria eclipse solar a cada lua nova, quando a Lua passa entre a Terra e o Sol.",
      "Isso acontece uma vez por mês lunar, cerca de $30$ dias.",
      "Logo, o período entre eclipses seria aproximadamente 30 dias: **alternativa E**"
    ]
  },
  {
    "id": 96250211,
    "code": "OBF 2025 · II · Q11",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 11,
    "topic": "Mecânica",
    "level": "Médio",
    "title": "Um satélite está em órbita geossíncrona quando seu período orbital coi",
    "text": "Um satélite está em órbita geossíncrona quando seu período orbital coincide com o período de rotação da Terra. Um satélite em órbita geoestacionária permanece sempre sobre o mesmo ponto da superfície terrestre, na perspectiva de um observador fixo na Terra. Com base nessas informações, analise as sentenças a seguir: I. Um satélite em órbita geossíncrona deve estar obrigatoriamente sobre a linha do Equador terrestre. II. Um satélite em órbita geossíncrona pode girar em sentido oposto ao giro da Terra. III. Um satélite em órbita geossíncrona pode ter um raio de órbita menor que o de um satélite em órbita geoestacionária. As sentenças verdadeiras são:",
    "options": [
      "I",
      "II",
      "III",
      "I e III",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Geossíncrono só exige o mesmo período da rotação da Terra; não precisa estar sobre o Equador nem girar no mesmo sentido.",
      "Um satélite geossíncrono pode, em princípio, girar em sentido oposto, com o mesmo período. O raio é fixado pelo período, igual ao do geoestacionário.",
      "Logo, só a sentença II é verdadeira: **alternativa B**"
    ]
  },
  {
    "id": 96250214,
    "code": "OBF 2025 · II · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere os seguintes dois experimentos realizados em um laboratório",
    "text": "Considere os seguintes dois experimentos realizados em um laboratório de física, nos quais pequenas esferas são abandonadas do repouso e realizam uma queda livre vertical. Experimento A: duas pequenas esferas são soltas da mesma altura h, porém com um pequeno atraso de tempoτ entre elas. Experimento B: as duas esferas são soltassimultaneamente, porém de alturas ligeiramente diferentes. Seja dA(t) a distância, em função do tempo (comt > τ ), entre as duas esferas no caso A, e dB(t) a grandeza correspondente no caso B. Podemos afirmar que:",
    "options": [
      "dA(t) e dB(t) diminuem com o tempo",
      "dA(t) e dB(t) permanecem constantes",
      "dA(t) e dB(t) aumentam com o tempo",
      "dA(t) permanece constante edB(t) aumenta com o tempo",
      "dA(t) aumenta com o tempo edB(t) permanece constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No experimento A, a primeira esfera está sempre mais rápida que a segunda, então a distância entre elas aumenta.",
      "No experimento B, as duas têm sempre a mesma velocidade, então a distância permanece constante.",
      "Logo, $d_A(t)$ aumenta e $d_B(t)$ permanece constante: **alternativa E**"
    ]
  },
  {
    "id": 96250215,
    "code": "OBF 2025 · II · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arran",
    "text": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arranha-céus modernos utilizam pêndulos gigantes como forma de proteção. Esses pêndulos amortecidos pesados, chamados deamortecedores de massa sintonizada , ficam presos próximos ao topo dos prédios e são projetados para oscilar em sentido contrário ao movimento do edifício. O objetivo é reduzir a amplitude das oscilações do prédio e aumentar a segurança das pessoas dentro dele. Um estudante faz as seguintes considerações sobre o funcionamento do pêndulo: I. O pêndulo oscila na direção oposta à do vento ou da onda sísmica. II. A oscilação do pêndulo entra em ressonância com a oscilação do edifício. III. O comprimento da haste de sustentação da massa do pêndulo é determinado pela frequência de oscilação natural do edifício. São fisicamente corretas as considerações:",
    "options": [
      "Nenhuma",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O pêndulo é sintonizado para entrar em ressonância com a oscilação natural do edifício.",
      "Seu comprimento é escolhido a partir da frequência natural do prédio, para oscilar em oposição de fase e absorver energia.",
      "Logo, são corretas II e III: **alternativa D**"
    ]
  },
  {
    "id": 96250203,
    "code": "OBF 2025 · II · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 3,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "As células dos nossos olhos que nos permitem ver as cores são chamadas",
    "text": "As células dos nossos olhos que nos permitem ver as cores são chamadas de cones. Uma pessoa com visão normal tem três tipos de cones, sensíveis às cores primárias: vermelho, verde e azul. Já alguns animais, como a aranha saltadora, têm quatro tipos de cones. Suponha que os cones da aranha sejam sensíveis às cores: vermelho, amarelo, verde e azul. Considere as afirmativas: I. Um feixe de luz amarela pura (monocromática) estimula um único tipo de cone na aranha e dois tipos de cones em um ser humano. II. Um objeto que reflete uniformentente luz visível de uma lâmpada incandescente branca é visto tanto pela aranha quanto por um humano como branco. III. Dois objetos que a aranha vê como tendo cores diferentes podem parecer da mesma cor para um ser humano. São corretas as afirmativas:",
    "options": [
      "I",
      "II",
      "III",
      "II e III",
      "Todas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A luz amarela pura estimula o cone amarelo da aranha e, no humano, os cones vermelho e verde.",
      "Objeto branco e objetos que a aranha distingue mas o humano confunde completam o quadro: todas as afirmativas estão corretas.",
      "Logo, são corretas todas as afirmativas: **alternativa E**"
    ]
  },
  {
    "id": 96250207,
    "code": "OBF 2025 · II · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Emumlaboratóriodefísica, trêsestudantes—Ana, BeatrizeCarlos—investigam",
    "text": "Emumlaboratóriodefísica, trêsestudantes—Ana, BeatrizeCarlos—investigam o fenômeno da interferência entre ondas sonoras. Ana e Beatriz instalam em seus celulares aplicativos que emitem ondas sonoras e os posicionam sobre uma bancada em uma sala silenciosa. Carlos, por sua vez, usa um aplicativo de medição de intensidade sonora (decibelímetro) e percebe que há regiões da bancada onde a intensidade sonora varia significativamente, inclusive pontos em que é praticamente nula. Os estudantes levantam as seguintes hipóteses: I. As fontes sonoras devem ter a mesma frequência. II. Nos pontos de interferência destrutiva, a energia sonora é convertida em energia térmica. III. Nos pontos de máxima intensidade, esta é maior do que a soma das intensidades emitidas pelos celulares de Ana e Beatriz que seriam medidas isoladamente. As considerações fisicamente corretas são:",
    "options": [
      "I",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para haver interferência estável, as fontes devem ter a mesma frequência.",
      "Nos máximos, as amplitudes somam e a intensidade supera a soma das intensidades isoladas; nos mínimos, a energia é redistribuída, não virada em calor.",
      "Logo, as considerações corretas são I e III: **alternativa C**"
    ]
  },
  {
    "id": 96250208,
    "code": "OBF 2025 · II · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades",
    "text": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades MTB e BMX. Ele aceitou o desafio de um fabricante de bebidas e realizou suas manobras em uma pista de BMX montada ao longo de vários vagões de um trem em movimento retilíneo e uniforme. A proeza foi filmada por uma câmera colocada na estrada, de forma a captar o movimento do trem e do atleta. Em relação à câmera, o atleta praticamente não se movimenta na direção horizontal. ref: https://www.redbull.com/int-en/dawid-godziekinterview-red-bull-bike-express Considerando os movimentos envolvidos, é correto afirmar que:",
    "options": [
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao trem igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual ao dobro da velocidade do trem, em sentido contrário",
      "Em relação ao ciclista, nem o solo nem a pista se movimentam na horizontal",
      "O ciclista não precisa pedalar; as rodas da bicicleta são impulsionadas pela pista em movimento"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para ficar parado em relação à câmera, o ciclista precisa cancelar o movimento do trem.",
      "Ele deve pedalar sobre o trem com velocidade igual à do trem em relação ao solo, em sentido contrário.",
      "Logo, velocidade em relação ao trem igual e contrária à do trem: **alternativa A**"
    ]
  },
  {
    "id": 96250209,
    "code": "OBF 2025 · II · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · II",
    "year": 2025,
    "number": 9,
    "topic": "Ondulatória e Óptica",
    "level": "Médio",
    "title": "Considere um eclipse solar que, momentaneamente, projeta sua sombra na",
    "text": "Considere um eclipse solar que, momentaneamente, projeta sua sombra na região equatorial da Terra. Qual é o sentido do movimento da sombra sobre o globo terrestre? Use seus conhecimentos sobre os movimentos da Terra e da Lua. Considere que a distância da Lua até a Terra é de aproximadamente 60 raios terrestres",
    "options": [
      "Do sul para o norte",
      "Do norte para o sul",
      "Do leste para o oeste",
      "Do oeste para o leste",
      "A sombra permanece estacionária"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n2_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A Lua orbita a Terra de oeste para leste, mais rápido que a rotação terrestre projetada na sombra.",
      "Por isso a sombra do eclipse se move sobre a superfície de oeste para leste.",
      "Logo, o movimento da sombra é do oeste para o leste: **alternativa D**"
    ]
  },
  {
    "id": 96250312,
    "code": "OBF 2025 · III · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Em um laboratório de física, três estudantes — Ana, Beatriz e Carlos —",
    "text": "Em um laboratório de física, três estudantes — Ana, Beatriz e Carlos — investigam o fenômeno da interferência entre ondas sonoras. Ana e Beatriz instalam em seus celulares aplicativos que emitem ondas sonoras e os posicionam sobre uma bancada em uma sala silenciosa. Carlos, por sua vez, usa um aplicativo de medição de intensidade sonora (decibelímetro) e percebe que há regiões da bancada onde a intensidade sonora varia significativamente, inclusive pontos em que é praticamente nula. Os estudantes levantam as seguintes hipóteses: I. As fontes sonoras devem ter a mesma frequência. II. Nos pontos de interferência destrutiva, a energia sonora é convertida em energia térmica. III. Nos pontos de máxima intensidade, esta é maior do que a soma das intensidades emitidas pelos celulares de Ana e Beatriz que seriam medidas isoladamente. As considerações fisicamente corretas são:",
    "options": [
      "I",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para haver interferência estável, as fontes devem ter a mesma frequência.",
      "Nos máximos, as amplitudes somam e a intensidade supera a soma das intensidades isoladas; nos mínimos, a energia é redistribuída, não virada em calor.",
      "Logo, as considerações corretas são I e III: **alternativa C**"
    ]
  },
  {
    "id": 96250314,
    "code": "OBF 2025 · III · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 14,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arran",
    "text": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arranha-céus modernos utilizam pêndulos gigantes como forma de proteção. Esses pêndulos amortecidos pesados, chamados deamortecedores de massa sintonizada , ficam presos próximos ao topo dos prédios e são projetados para oscilar em sentido contrário ao movimento do edifício. O objetivo é reduzir a amplitude das oscilações do prédio e aumentar a segurança das pessoas dentro dele. Um estudante faz as seguintes considerações sobre o funcionamento do pêndulo: I. O pêndulo oscila na direção oposta à do vento ou da onda sísmica. II. A oscilação do pêndulo entra em ressonância com a oscilação do edifício. III. O comprimento da haste de sustentação da massa do pêndulo é determinado pela frequência de oscilação natural do edifício. São fisicamente corretas as considerações:",
    "options": [
      "Nenhuma",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O pêndulo é sintonizado para entrar em ressonância com a oscilação natural do edifício.",
      "Seu comprimento é escolhido a partir da frequência natural do prédio, para oscilar em oposição de fase e absorver energia.",
      "Logo, são corretas II e III: **alternativa D**"
    ]
  },
  {
    "id": 96250316,
    "code": "OBF 2025 · III · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Em um sistema binário, duas estrelas com as mesmas características orb",
    "text": "Em um sistema binário, duas estrelas com as mesmas características orbitam em torno de seu centro comum de massa. No instante observado da Terra, a estrelaA está se aproximando e a estrelaB está se afastando, conforme ilustrado. Umestudantefazasseguintesconsideraçõessobrealuzdasestrelas observada da Terra: I. A luz proveniente da estrelaA chega mais rápido à Terra que a da estrelaB. II. Para cada faixa do espectro, os fótons emitidos pela estrelaA são mais energéticos que os da estrelaB. III. A estrela A parece mais azulada e a B mais avermelhada do que pareceriam se não formassem um sistema binário. São corretas apenas as considerações:",
    "options": [
      "III",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A luz viaja sempre à mesma velocidade: não chega mais rápido de uma estrela que da outra.",
      "Pelo efeito Doppler, a estrela que se aproxima tem luz deslocada para o azul, com fótons mais energéticos; a que se afasta, para o vermelho.",
      "Logo, são corretas apenas II e III: **alternativa D**"
    ]
  },
  {
    "id": 96250318,
    "code": "OBF 2025 · III · Q18",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 18,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Uma região foi contaminada acidentalmente com césio-137",
    "text": "Uma região foi contaminada acidentalmente com césio-137. Sabendo que a meia-vida desse isótopo radioativo é de aproximadamente 30 anos, quanto tempo, no mínimo, deve-se esperar para que, nessa região, a quantidade de contaminante se reduza a menos de 7% da quantidade original?",
    "options": [
      "30 anos",
      "90 anos",
      "120 anos",
      "150 anos",
      "180 anos"
    ],
    "answer": 2,
    "answerLabel": "C",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A cada meia-vida de $30$ anos, a quantidade cai pela metade: $100\\%\\to50\\%\\to25\\%\\to12{,}5\\%\\to6{,}25\\%$.",
      "Para ficar abaixo de $7\\%$, são $4$ meias-vidas: $4\\cdot30=120$ anos.",
      "Logo, deve-se esperar no mínimo 120 anos: **alternativa C**"
    ]
  },
  {
    "id": 96250302,
    "code": "OBF 2025 · III · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Considere um eclipse solar que, momentaneamente, projeta sua sombra na",
    "text": "Considere um eclipse solar que, momentaneamente, projeta sua sombra na região equatorial da Terra. Qual é o sentido do movimento da sombra sobre o globo terrestre? Use seus conhecimentos sobre os movimentos da Terra e da Lua. Considere que a distância da Lua até a Terra é de aproximadamente 60 raios terrestres",
    "options": [
      "Do sul para o norte",
      "Do norte para o sul",
      "Do leste para o oeste",
      "Do oeste para o leste",
      "A sombra permanece estacionária"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A Lua orbita a Terra de oeste para leste, mais rápido que a rotação terrestre projetada na sombra.",
      "Por isso a sombra do eclipse se move sobre a superfície de oeste para leste.",
      "Logo, o movimento da sombra é do oeste para o leste: **alternativa D**"
    ]
  },
  {
    "id": 96250320,
    "code": "OBF 2025 · III · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Rutherford propôs um modelo atômico análogo a um sistema planetário, n",
    "text": "Rutherford propôs um modelo atômico análogo a um sistema planetário, no qual os elétrons orbitariam um núcleo central positivo. O principal obstáculo a esse modelo, que o tornou incompatível com as teorias da época e motivou o surgimento de novas leis culminando na Mecânica Quântica, foi:",
    "options": [
      "A velocidade dos elétrons, segundo esse modelo, excederia a velocidade da luz",
      "Haveria colisões inevitáveis entre elétrons em átomos multieletrônicos",
      "A força gravitacional se somaria à força eletrostática, impossibilitando que os elétrons sustentassem suas órbitas",
      "Um elétron em movimento circular está acelerado e deveria perder energia por irradiação e colapsar no núcleo",
      "A densidade do núcleo do hidrogênio seria maior que a densidade do átomo de chumbo"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No modelo planetário, o elétron em órbita circular está continuamente acelerado.",
      "Carga acelerada irradia energia eletromagnética, então o elétron perderia energia e espiralaria até colapsar no núcleo.",
      "Logo, o obstáculo era a perda de energia por irradiação: **alternativa D**"
    ]
  },
  {
    "id": 96250303,
    "code": "OBF 2025 · III · Q3",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 3,
    "topic": "Mecânica",
    "level": "Difícil",
    "title": "Um satélite está em órbita geossíncrona quando seu período orbital coi",
    "text": "Um satélite está em órbita geossíncrona quando seu período orbital coincide com o período de rotação da Terra. Um satélite em órbita geoestacionária permanece sempre sobre o mesmo ponto da superfície terrestre, na perspectiva de um observador fixo na Terra. Com base nessas informações, analise as sentenças a seguir: I. Um satélite em órbita geossíncrona deve estar obrigatoriamente sobre a linha do Equador terrestre. II. Um satélite em órbita geossíncrona pode girar em sentido oposto ao giro da Terra. III. Um satélite em órbita geossíncrona pode ter um raio de órbita menor que o de um satélite em órbita geoestacionária. As sentenças verdadeiras são:",
    "options": [
      "I",
      "II",
      "III",
      "I e III",
      "II e III"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 3,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Geossíncrono só exige o mesmo período da rotação da Terra; não precisa estar sobre o Equador nem girar no mesmo sentido.",
      "Um satélite geossíncrono pode, em princípio, girar em sentido oposto, com o mesmo período. O raio é fixado pelo período, igual ao do geoestacionário.",
      "Logo, só a sentença II é verdadeira: **alternativa B**"
    ]
  },
  {
    "id": 96250307,
    "code": "OBF 2025 · III · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · III",
    "year": 2025,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Difícil",
    "title": "Considere os seguintes dois experimentos realizados em um laboratório",
    "text": "Considere os seguintes dois experimentos realizados em um laboratório de física, nos quais pequenas esferas são abandonadas do repouso e realizam uma queda livre vertical. Experimento A: duas pequenas esferas são soltas da mesma altura h, porém com um pequeno atraso de tempoτ entre elas. Experimento B: as duas esferas são soltassimultaneamente, porém de alturas ligeiramente diferentes. Seja dA(t) a distância, em função do tempo (comt > τ ), entre as duas esferas no caso A, e dB(t) a grandeza correspondente no caso B. Podemos afirmar que:",
    "options": [
      "dA(t) e dB(t) diminuem com o tempo",
      "dA(t) e dB(t) permanecem constantes",
      "dA(t) e dB(t) aumentam com o tempo",
      "dA(t) permanece constante edB(t) aumenta com o tempo",
      "dA(t) aumenta com o tempo edB(t) permanece constante"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_n3_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "No experimento A, a primeira esfera está sempre mais rápida que a segunda, então a distância entre elas aumenta.",
      "No experimento B, as duas têm sempre a mesma velocidade, então a distância permanece constante.",
      "Logo, $d_A(t)$ aumenta e $d_B(t)$ permanece constante: **alternativa E**"
    ]
  },
  {
    "id": 96250012,
    "code": "OBF 2025 · Jr · Q12",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 12,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "O princípio da impenetrabilidade estabelece que dois corpos não podem",
    "text": "O princípio da impenetrabilidade estabelece que dois corpos não podem ocupar o mesmo espaço ao mesmo tempo. No entanto, ao misturar dois gases ou dois líquidos, essa mistura parece violar esse princípio. Por exemplo, imagine que você acrescente uma gota de corante em um copo com água. Após alguns instantes, toda a água se torna azulada. Considere as seguintes afirmações que buscam explicar essa aparente contradição: I. Em gases e líquidos, o princípio da impenetrabilidade se aplica a nível molecular. Em nenhum instante duas moléculas ocupam o mesmo lugar ao mesmo tempo. II. Gases e líquidos se comportam como ondas e podem se sobrepor uns aos outros, não se aplicando o princípio da impenetrabilidade. III. Gases e líquidos são moles e suas moléculas se fundem. No caso, as moléculas de água pura e de corante são substituídas por uma nova molécula deágua colorida. São verdadeiras apenas as afirmações:",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "I e III"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 6,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A impenetrabilidade vale para as moléculas: duas nunca ocupam o mesmo lugar ao mesmo tempo.",
      "Na mistura, as moléculas de água e de corante se intercalam nos espaços entre elas.",
      "Logo, só a afirmação I é verdadeira: **alternativa A**"
    ]
  },
  {
    "id": 96250013,
    "code": "OBF 2025 · Jr · Q13",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 13,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Para garantir mais segurança nas estradas, é importante controlar a ve",
    "text": "Para garantir mais segurança nas estradas, é importante controlar a velocidade dos veículos. Uma forma de fazer isso é usando os chamadosradares de velocidade média . Esses radares funcionam em pares: um registra a passagem do veículo no início do trecho, e o outro no final. Depois, um sistema calcula quanto tempo o veículo demorou para percorrer essa distância. Considere as seguintes afirmações: I. A velocidade média é obtida dividindo a distância entre os dois radares pelo tempo gasto no percurso. II. Se a velocidade média for maior do que a velocidade máxima permitida, o motorista cometeu uma infração. III. Se a velocidade média for menor do que a velocidade máxima permitida, o motorista nunca ultrapassou o limite de velocidade. São verdadeiras apenas as afirmações:",
    "options": [
      "I",
      "II",
      "III",
      "I e II",
      "I e III"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A velocidade média é a distância entre os radares dividida pelo tempo gasto: I verdadeira.",
      "Se a média passa do limite, houve infração: II verdadeira. Mas média abaixo do limite não garante que nunca passou dele: III falsa.",
      "Logo, são verdadeiras apenas I e II: **alternativa D**"
    ]
  },
  {
    "id": 96250014,
    "code": "OBF 2025 · Jr · Q14",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 14,
    "topic": "Termologia",
    "level": "Fácil",
    "title": "Um estudante de Física está viajando de avião em uma cabine pressuriza",
    "text": "Um estudante de Física está viajando de avião em uma cabine pressurizada. O voo está em um trecho retilíneo, sem turbulência, quando o piloto informa que a velocidade do avião é de 850 km/h. Na mesinha à sua frente, há um copo com água pela metade, cuja superfície funciona como um nível. Usando essa superfície como uminstrumento de medida, o estudante percebe que a situação é idêntica à que teria se o avião estivesse em repouso. Considere agora as seguintes mudanças, cada uma realizada em um intervalo de poucos segundos: I. O avião mantém sua trajetória retilínea, mas aumenta sua rapidez de 850 km/h para 900 km/h. II. O avião mantém sua rapidez, mas começa a fazer uma curva. III. O avião mantém sua rapidez e trajetória, mas ajusta ligeiramente a pressão interna da cabine. As mudanças que podem ser percebidas pelo estudante através da inclinação da superfície da água no copo são:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "I e II",
      "I e III"
    ],
    "answer": 3,
    "answerLabel": "D",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 7,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT102"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A superfície da água se inclina quando há aceleração: ao aumentar a rapidez ou ao fazer curva.",
      "Mudar a pressão da cabine não inclina a superfície. Em velocidade constante, é como estar em repouso.",
      "Logo, as mudanças percebidas são I e II: **alternativa D**"
    ]
  },
  {
    "id": 96250015,
    "code": "OBF 2025 · Jr · Q15",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 15,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "A queda em sequência de peças de dominó é uma brincadeira interessante",
    "text": "A queda em sequência de peças de dominó é uma brincadeira interessante que inclusive conta com competições e exibições especializadas. A atividade consiste em ordenar sequencialmente as peças de dominó de forma que a queda de uma acarrete a queda da próxima. Dessa forma, basta derrubar a primeira peça da sequência para que todas as demais caiam, cada uma a seu tempo, de maneira bastante similar. Suponha uma sequência linear de dominós idênticos, na qual a brincadeira é iniciada inclinando parcialmente o primeiro dominó e depois soltando-o a partir do repouso. Considerando a situação descrita, é correto afirmar que:",
    "options": [
      "A velocidade de queda do último dominó da sequência é significativamente maior que a velocidade de queda de um dominó do meio da sequência",
      "A velocidade de queda do último dominó da sequência é significativamente menor que a velocidade de queda de um dominó do meio da sequência",
      "O sistema é conservativo, e as únicas formas de energia relevantes são a energia potencial gravitacional e a cinética",
      "O processo pode ser visto como uma onda (pulso) de energia cinética se propagando pelo meio formado pela sequência de dominós. Depois da passagem do pulso por um dominó, ele volta ao seu estado inicial",
      "O processo pode ser visto como uma reação em cadeia na qual a energia potencial gravitacionaldeumdominódesequilibradosetransformaemenergiacinética, sendoparcialmente usada para desequilibrar o dominó à frente, e assim sucessivamente"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Cada dominó que cai transforma sua energia potencial gravitacional em energia cinética.",
      "Parte dessa energia desequilibra o dominó seguinte, que repete o processo: é uma reação em cadeia, com perdas a cada queda.",
      "Logo, é a reação em cadeia descrita: **alternativa E**"
    ]
  },
  {
    "id": 96250016,
    "code": "OBF 2025 · Jr · Q16",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 16,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Aviões a jato comerciais voam a maior parte do tempo em grandes altitu",
    "text": "Aviões a jato comerciais voam a maior parte do tempo em grandes altitudes, entre 10 e 12 mil metros, com o objetivo de economizar combustível. Assinale a alternativa que melhor explica por que isso ocorre:",
    "options": [
      "Em grandes altitudes, a atração gravitacional é menor, e há menos gasto de energia para sustentar o voo",
      "A baixa densidade do ar em grandes altitudes reduz a força de resistência do ar; com isso, perde-se menos energia cinética e economiza-se combustível",
      "Em grandes altitudes, a temperatura é mais baixa, e economiza-se a energia necessária para resfriar os motores",
      "Em altitudes maiores, não se gasta energia para contornar montanhas",
      "Em grandes altitudes, o avião possui maior energia potencial, que pode ser usada em substituição à queima de combustível"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 8,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Em grandes altitudes o ar é rarefeito, com baixa densidade.",
      "Isso reduz a força de resistência do ar, e o avião perde menos energia, economizando combustível.",
      "Logo, a economia vem da baixa densidade do ar: **alternativa B**"
    ]
  },
  {
    "id": 96250017,
    "code": "OBF 2025 · Jr · Q17",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 17,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arran",
    "text": "Em cidades sujeitas a ventos fortes ou tremores de terra, alguns arranhacéus modernos utilizam pêndulos gigantes como forma de proteção. Esses pêndulos pesados, chamados deamortecedores de massa sintonizada, ficam presos próximos ao topo dos prédios e são projetados para oscilar em sentido contrário ao movimento do edifício. O objetivo é reduzir a amplitude das oscilações do prédio e aumentar a segurança das pessoas dentro dele. Um estudante faz as seguintes considerações sobre o funcionamento do pêndulo: I. Ao oscilar em sentido contrário à estrutura do edifício, o pêndulo absorve energia da oscilação, diminuindo a amplitude do movimento do prédio. II. O pêndulo oscila na direção oposta à do vento ou da onda sísmica. III. O amortecimento do pêndulo converte sua energia cinética em energia térmica, que é dissipada sem comprometer a estrutura da edificação. São fisicamente corretas apenas as considerações:",
    "options": [
      "Apenas I",
      "Apenas II",
      "Apenas III",
      "Apenas I e II",
      "Apenas I e III"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 9,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O pêndulo oscila em sentido contrário ao do prédio, absorvendo energia da oscilação e reduzindo sua amplitude.",
      "O amortecimento converte essa energia em energia térmica dissipada com segurança.",
      "Logo, são corretas apenas I e III: **alternativa E**"
    ]
  },
  {
    "id": 96250002,
    "code": "OBF 2025 · Jr · Q2",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 2,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Um estudante visita um museu com piso de madeira e, por isso, precisa",
    "text": "Um estudante visita um museu com piso de madeira e, por isso, precisa usar uma sapatilha especial. Perto de uma pintura, ele vê uma placa dizendo: “Proibido fotografar com flash”. Ele pensa nas seguintes explicações: I. A sapatilha protege o chão porque desliza melhor e não arranha como o sapato. II. A sapatilha protege o chão porque faz menos força para baixo que o sapato. III. A luz do flash, ao ser absorvida pela pintura, pode mudar a cor da tinta. IV. A luz do flash, ao ser refletida pela pintura, pode mudar a cor da tinta. Quais dessas explicações estão corretas fisicamente?",
    "options": [
      "I e III",
      "I e IV",
      "II e III",
      "II e IV",
      "Todas"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 2,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A sapatilha protege o piso porque desliza sem arranhar; a força para baixo é o mesmo peso: I correta e II errada.",
      "A luz do flash absorvida pela pintura pode alterar quimicamente a tinta: III correta.",
      "Logo, as explicações corretas são I e III: **alternativa A**"
    ]
  },
  {
    "id": 96250020,
    "code": "OBF 2025 · Jr · Q20",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 20,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades",
    "text": "Dawid Godziek é um conhecido ciclista de estilo livre nas modalidades MTB e BMX. Ele aceitou o desafio de um fabricante de bebidas e realizou suas manobras em uma pista de BMX montada ao longo de vários vagões de um trem em movimento retilíneo e uniforme. A proeza foi filmada por uma câmera colocada na estrada, de forma a captar o movimento do trem e do atleta. Em relação à câmera, o atleta praticamente não se movimenta na direção horizontal. ref: https://www.redbull.com/int-en/dawid-godziekinterview-red-bull-bike-express Considerando os movimentos envolvidos, é correto afirmar que:",
    "options": [
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao trem igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual à velocidade do trem em relação ao solo, porém em sentido contrário",
      "O ciclista precisa desenvolver uma velocidade horizontal em relação ao solo igual ao dobro da velocidade do trem, em sentido contrário",
      "Em relação ao ciclista, nem o solo nem a pista se movimentam na horizontal",
      "O ciclista não precisa pedalar; as rodas da bicicleta são impulsionadas pela pista em movimento"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 10,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Para ficar parado em relação à câmera, o ciclista precisa cancelar o movimento do trem.",
      "Ele deve pedalar sobre o trem com velocidade igual à do trem em relação ao solo, em sentido contrário.",
      "Logo, velocidade em relação ao trem igual e contrária à do trem: **alternativa A**"
    ]
  },
  {
    "id": 96250006,
    "code": "OBF 2025 · Jr · Q6",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 6,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Um satélite está em órbita geossíncrona quando seu período orbital coi",
    "text": "Um satélite está em órbita geossíncrona quando seu período orbital coincide com o período de rotação da Terra. Um satélite em órbita geoestacionária permanece sempre sobre o mesmo ponto da superfície terrestre, na perspectiva de um observador fixo na Terra. Com base nessas informações e seus conhecimentos, analise as sentenças a seguir: I. Satélites em órbitas geossíncronas e geoestacionária possuem o mesmo período orbital. II. Um satélite em órbita geoestacionária deve estar obrigatoriamente sobre a linha do Equador terrestre. III. Satélites em órbitas geossíncronas e geoestacionárias giram necessariamente no mesmo sentido da rotação da Terra. As sentenças verdadeiras são:",
    "options": [
      "Nenhuma",
      "I e II",
      "I e III",
      "II e III",
      "Todas"
    ],
    "answer": 1,
    "answerLabel": "B",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 4,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Geossíncrono e geoestacionário têm o mesmo período, o da rotação da Terra: I verdadeira.",
      "O geoestacionário fica sempre sobre o mesmo ponto, o que exige órbita sobre o Equador: II verdadeira. Geossíncrono pode girar em sentido oposto: III falsa.",
      "Logo, as sentenças verdadeiras são I e II: **alternativa B**"
    ]
  },
  {
    "id": 96250007,
    "code": "OBF 2025 · Jr · Q7",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 7,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "Uma estudante de Física está se exercitando em um dia quente de verão",
    "text": "Uma estudante de Física está se exercitando em um dia quente de verão. Ela bebe bastante água gelada, mas, à medida que se exercita, percebe que seu corpo transpira muito. Considerando apenas os aspectos físicos ligados à sudorese (isto é, ao sistema fisiológico responsável pelo suor):",
    "options": [
      "As gotas de suor na pele, ao evaporar, absorvem calor do corpo, que é transferido para a atmosfera, ajudando a manter a temperatura corporal baixa",
      "As gotas de suor são formadas pela condensação da umidade do ar e contribuem para a sensação de calor sentida pela estudante",
      "A função do suor é eliminar água líquida para que a estudante possa se refrescar bebendo mais água gelada sem precisar urinar",
      "O corpo mantém a temperatura baixa graças exclusivamente à troca de calor com a água gelada que foi ingerida",
      "A sudorese é um mecanismo independente da ingestão de água"
    ],
    "answer": 0,
    "answerLabel": "A",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "O suor sobre a pele evapora absorvendo calor do corpo.",
      "Esse calor é levado para a atmosfera, ajudando a manter a temperatura corporal baixa.",
      "Logo, a evaporação do suor resfria o corpo: **alternativa A**"
    ]
  },
  {
    "id": 96250008,
    "code": "OBF 2025 · Jr · Q8",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 8,
    "topic": "Ondulatória e Óptica",
    "level": "Fácil",
    "title": "As células dos nossos olhos que nos permitem ver as cores são chamadas",
    "text": "As células dos nossos olhos que nos permitem ver as cores são chamadas de cones. Uma pessoa com visão normal tem três tipos de cones, sensíveis às cores primárias: vermelho, verde e azul. Já alguns animais, como a aranha saltadora, têm quatro tipos de cones. Suponha que os cones da aranha sejam sensíveis às cores: vermelho, amarelo, verde e azul. Considere as afirmações: I. Um feixe de luz amarela pura (monocromática) estimula um único tipo de cone na aranha e dois tipos de cones em um ser humano. II. Umobjetoqueévistocomopretopelaaranhatambémévistocomopretoporumhumano. III. Dois objetos que a aranha vê como tendo cores diferentes podem parecer da mesma cor para um ser humano. São corretas as afirmativas:",
    "options": [
      "I",
      "II",
      "III",
      "II e III",
      "Todas"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT103"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "A luz amarela pura estimula o cone amarelo da aranha e, no humano, os cones vermelho e verde.",
      "Objeto branco e objetos que a aranha distingue mas o humano confunde completam o quadro: todas as afirmativas estão corretas.",
      "Logo, são corretas todas as afirmativas: **alternativa E**"
    ]
  },
  {
    "id": 96250009,
    "code": "OBF 2025 · Jr · Q9",
    "institution": "OBF",
    "institutionName": "Olimpíada Brasileira de Física",
    "edition": "2025",
    "phase": "1ª fase · Jr",
    "year": 2025,
    "number": 9,
    "topic": "Mecânica",
    "level": "Fácil",
    "title": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exa",
    "text": "Suponha que o plano da órbita da Lua ao redor da Terra coincidisse exatamente com o plano do equador terrestre. Nessas condições, o período entre dois eclipses solares consecutivos seria aproximadamente:",
    "options": [
      "meio dia",
      "1 dia",
      "7 dias",
      "15 dias",
      "30 dias"
    ],
    "answer": 4,
    "answerLabel": "E",
    "status": "Importada",
    "video": "",
    "scriptStatus": "Pendente",
    "sourcePage": 5,
    "sourceFile": "fase1_njr_p.pdf",
    "sourceImage": "",
    "essentialFigure": false,
    "bnccCodes": [
      "EM13CNT101",
      "EM13CNT201"
    ],
    "curationNotes": "Importada do JSON estruturado do Canal (PC) em 17/12/2026; recorte sem figura essencial.",
    "resolution": [
      "Com a órbita da Lua no plano do equador, haveria eclipse solar a cada lua nova, quando a Lua passa entre a Terra e o Sol.",
      "Isso acontece uma vez por mês lunar, cerca de $30$ dias.",
      "Logo, o período entre eclipses seria aproximadamente 30 dias: **alternativa E**"
    ]
  }
];
