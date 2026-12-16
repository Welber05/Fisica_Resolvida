// Resoluções textuais do ENEM: 2024-2019 (91 questões; levas 2024-2022 e 2021-2019).
// Formato confirmado pelo Welber: passo a passo, com fórmulas desenhadas
// (KaTeX + Modo quadro) e cálculos construídos/explicados de forma
// intuitiva — a ideia vem antes da fórmula, como no quadro da sala.
// Chave: id da questão. Cada passo é um item da lista exibida após
// verificar a resposta; fórmulas inline em $...$.
export const enemResolutions: Record<number, string[]> = {
  "92024091": [
    "Imagine o carro batendo como uma lata amassando devagar, em vez de uma pedra dura parando de uma vez: ao amassar, a frente do carro vai 'gastando' o movimento aos poucos, dobrando metal, fazendo barulho e esquentando.",
    "Essa ideia de 'gastar o movimento' é, na linguagem da Física, transformar energia cinética em outras formas. A energia do movimento é escrita como $E_c=\\frac{mv^2}{2}$: se parte dela vira deformação, calor e som, sobra menos para machucar quem está dentro.",
    "Repare no que não muda: num sistema isolado, a quantidade de movimento total se conserva, $\\vec Q_{\\text{antes}}=\\vec Q_{\\text{depois}}$. Ela não é consumida pelo amassado; quem diminui é a energia cinética, porque a colisão tem deformação permanente.",
    "Então o papel da estrutura deformável é absorver, no amassado, parte da energia cinética do sistema.",
    "Portanto: **alternativa B**."
  ],
  "92024096": [
    "Pense na roda como uma gangorra circular: se um lado está mais pesado, ela 'puxa' para esse lado e vibra ao girar. Na figura, o centro de massa está deslocado do centro geométrico para cima e para a direita, como se houvesse peso sobrando nessa direção.",
    "Para equilibrar a gangorra, colocamos peso extra do lado oposto: embaixo e à esquerda. É a ideia de compensar o deslocamento, puxando o centro de massa de volta para o meio.",
    "Traduzindo: o novo centro de massa é uma média ponderada das posições, $\\vec r_{CM}=\\frac{\\sum m_i\\vec r_i}{\\sum m_i}$; somar massa no lado oposto ao deslocamento desloca essa média na direção contrária, rumo ao centro.",
    "Entre os pontos marcados, o que fica na parte inferior esquerda da roda é o ponto 3.",
    "Com a massa de chumbo ali, o CM se aproxima do centro geométrico e as vibrações diminuem: **alternativa C (ponto 3)**."
  ],
  "92024099": [
    "Imagine as frentes de onda da sirene como ondinhas saindo de um barco: se a ambulância vem em sua direção, ela 'empurra' as ondinhas e elas chegam mais juntinhas ao seu ouvido; ondinhas mais juntas no tempo são percebidas como som mais agudo.",
    "Essa ideia vira a relação do efeito Doppler: aproximação aumenta a frequência percebida, afastamento diminui. Frequência maior, som mais agudo; frequência menor, som mais grave.",
    "No radar acontece a mesma coisa duas vezes: a ambulância que se aproxima primeiro 'recebe' a onda do radar com frequência maior, como um observador indo ao encontro das ondinhas.",
    "Depois ela reflete essa onda como uma fonte se aproximando, juntando as frentes outra vez e aumentando ainda mais a frequência de retorno, ou seja, $f_r>f_0$.",
    "Logo, sirene mais aguda na aproximação e frequência refletida maior: **alternativa D**."
  ],
  "92024100": [
    "Pense no mirascópio como dois espelhos côncavos se olhando, um em cima do outro, como duas tigelas frente a frente. O objeto fica no fundo da tigela de baixo, e a 'mágica' é a imagem aparecer flutuando na boca da tigela de cima.",
    "Do esquema, cada espelho tem altura de $3{,}8\\ \\text{cm}$; somando as duas alturas, a distância entre os vértices de $E_1$ e $E_2$ é $3{,}8+3{,}8=7{,}6\\ \\text{cm}$, e essa é a distância focal de cada espelho.",
    "Como o objeto está sobre o vértice de $E_1$, ele está exatamente no foco de $E_2$. A regra que traduz o desenho é: raio que sai do foco reflete e sai paralelo ao eixo.",
    "Esses raios paralelos chegam a $E_1$ e, pela regra inversa, convergem para o foco de $E_1$, que coincide com o vértice de $E_2$, na abertura do mirascópio.",
    "Como os raios realmente se encontram ali, a imagem é real, e fica $7{,}6\\ \\text{cm}$ acima do objeto: **alternativa C (real e 7,6 cm)**."
  ],
  "92024101": [
    "Imagine tentar conversar numa sala barulhenta: não basta a voz existir, ela precisa se destacar do ruído de fundo, como um desenho que só aparece se for mais forte que o fundo do papel.",
    "O enunciado quantifica esse destaque: o ruído máximo é $45\\ \\text{dB}$ e a fala precisa ficar $5\\ \\text{dB}$ acima dele. Somando, o nível mínimo da fala é $45+5=50\\ \\text{dB}$.",
    "Agora pense na voz enfraquecendo ao se afastar: no infográfico, a fala tem $60\\ \\text{dB}$ a $1\\ \\text{m}$ e o nível cai conforme a distância aumenta.",
    "Lendo a curva, o nível chega a aproximadamente $50\\ \\text{dB}$ quando a distância é de cerca de $3\\ \\text{m}$; além disso, a voz já não se destaca o bastante do ruído.",
    "A maior distância para ser compreendido é $3{,}0\\ \\text{m}$: **alternativa A**."
  ],
  "92024103": [
    "Pense numa panela de água esquentando: a água quente fica mais leve e sobe, a fria, mais pesada, desce, e esse sobe-e-desce carrega o calor junto, como uma esteira rolante feita do próprio líquido.",
    "No aquecedor solar acontece o mesmo: nos coletores, o Sol aquece a água, ela fica menos densa e sobe em direção ao reservatório, que fica mais alto.",
    "Ao mesmo tempo, a água fria e mais densa do reservatório desce para os coletores, fechando o circuito da 'esteira'.",
    "Esse transporte de calor pelo movimento do próprio fluido tem nome próprio: convecção, pelas correntes de convecção. Não é condução (calor passando de molécula em molécula sem o fluido viajar) nem radiação.",
    "Logo, a transferência dos coletores ao reservatório ocorre por convecção: **alternativa E**."
  ],
  "92024106": [
    "Imagine os raios X como uma lanterna atravessando a mala: materiais leves deixam a 'luz' passar, mas um objeto denso e metálico bloqueia a passagem e projeta uma sombra atrás dele, como um guarda-chuva contra o Sol.",
    "O computador, com seus componentes metálicos, é exatamente esse guarda-chuva: ele atenua fortemente os raios X e a região alinhada com ele fica 'apagada' na imagem.",
    "O problema é que qualquer objeto escondido nessa sombra, à frente ou atrás do computador, some da imagem junto com ele.",
    "Passando o computador isoladamente, a sombra dele não cobre mais o restante da bagagem, e cada item pode ser inspecionado.",
    "Portanto: **alternativa D**."
  ],
  "92024119": [
    "Imagine nadar num rio com correnteza: para atravessar em linha reta, você precisa mirar um pouco contra a corrente, gastando parte do seu esforço só para não ser arrastado de lado. Só o que sobra empurra você para a frente.",
    "Nas arestas longas, de $800\\ \\text{m}$, é isso que acontece: dos $50\\ \\text{m/min}$ do nadador, $30\\ \\text{m/min}$ cancelam a corrente. O que sobra na direção do percurso vem do triângulo retângulo, $v=\\sqrt{50^2-30^2}=\\sqrt{1600}=40\\ \\text{m/min}$, e o tempo de cada aresta longa é $t=\\frac{800}{40}=20\\ \\text{min}$.",
    "Na subida de 2 para 3, de $400\\ \\text{m}$, ele nada direto contra a corrente: a velocidade efetiva é a diferença, $v=50-30=20\\ \\text{m/min}$, e o tempo é $t=\\frac{400}{20}=20\\ \\text{min}$.",
    "Na descida de 4 para 1, também de $400\\ \\text{m}$, a corrente ajuda: as velocidades se somam, $v=50+30=80\\ \\text{m/min}$, e o tempo cai para $t=\\frac{400}{80}=5\\ \\text{min}$.",
    "Somando a volta inteira, $20+20+20+5=65\\ \\text{min}$: **alternativa B (65)**."
  ],
  "92024121": [
    "Pela tirinha, Calvin chega ao chão de cabeça, deslizando para baixo e para a esquerda, como quem escorrega e precisa ser freado pelo chão.",
    "Para parar esse movimento, o chão precisa empurrar no sentido contrário ao da velocidade dele: se ele vai para baixo e para a esquerda, o empurrão tem de ser para cima e para a direita.",
    "Esse empurrão se divide em duas partes conhecidas: a componente para cima é a força normal, que impede Calvin de atravessar o chão; a componente para a direita é o atrito, que freia o deslize para a esquerda.",
    "Juntando as duas, a força resultante do chão aponta na diagonal, para cima e para a direita.",
    "Esse é o vetor da **alternativa A**."
  ],
  "92024122": [
    "Imagine o iglu como um casaco bem grosso de neve: por fora faz um frio extremo, mas por dentro o calor dos corpos fica preso, como acontece dentro de um cobertor, e o ambiente interno fica bem menos frio do que parece.",
    "As paredes de neve e gelo são boas isolantes térmicas, então a temperatura dentro do iglu se mantém acima de $0\\ ^\\circ\\text{C}$, que é a temperatura em que a água congela.",
    "Se o interior está acima de $0\\ ^\\circ\\text{C}$, a água simplesmente não congela sozinha ali dentro, por mais frio que esteja lá fora.",
    "Para congelar a água, é preciso retirar calor dela ativamente, e é esse o trabalho da geladeira.",
    "Portanto, a geladeira é necessária porque a temperatura interna é maior que a de solidificação da água: **alternativa A**."
  ],
  "92024127": [
    "Imagine as linhas de campo como fios esticados indo da barra positiva A para a negativa B, quase retos e paralelos. Ao colocar um cilindro metálico oco no caminho, é como pôr um escudo no meio dos fios: eles precisam contornar o escudo.",
    "O metal se reorganiza: cargas induzidas aparecem na superfície do cilindro de um jeito que cancela o campo lá dentro. Dentro do condutor oco, o campo elétrico é nulo, $\\vec E=\\vec 0$, e por isso não há linhas no interior.",
    "Fora, as linhas se deformam ao redor do cilindro, chegando e saindo perpendicularmente à sua superfície, sem atravessá-lo.",
    "O esquema que mostra as linhas contornando o cilindro, com o interior vazio de linhas, é o da **alternativa E**."
  ],
  "92024129": [
    "Pense na conta como numa receita: de toda a energia que a tomada entrega, só uma parte vira água quente; o resto se perde. A eficiência é justamente essa fração aproveitada, como dizer 'de cada 10 partes, 8 viraram calor útil'.",
    "Primeiro, o calor que de fato aqueceu a água. Aquecer $500\\ \\text{g}$ de água de $20\\ ^\\circ\\text{C}$ a $100\\ ^\\circ\\text{C}$ pede $Q=mc\\Delta T=500\\cdot1\\cdot(100-20)=40\\,000\\ \\text{cal}$, que em joules é $40\\,000\\cdot4{,}2=168\\,000\\ \\text{J}$.",
    "Depois, o total entregue pela tomada: um aparelho de $700\\ \\text{W}$ ligado por $5\\ \\text{min}=300\\ \\text{s}$ fornece $E=Pt=700\\cdot300=210\\,000\\ \\text{J}$.",
    "A fração aproveitada é a razão entre o útil e o total: $\\eta=\\dfrac{Q}{E}=\\dfrac{168\\,000}{210\\,000}=0{,}80$.",
    "Ou seja, $\\eta=80\\%$: **alternativa C (80%)**."
  ],
  "92024130": [
    "Pense no motor como uma sequência de empurrões: primeiro o combustível queima e a pressão sobe de repente, como numa explosão contida; só depois esse gás 'inchado' empurra o pistão e faz o carro andar.",
    "No ciclo de Otto, a queima é a etapa III ($2\\to3$): o calor da combustão entra e eleva a pressão do gás, preparando o empurrão, mas ainda sem mover o pistão.",
    "O empurrão em si é a etapa IV ($3\\to4$): o gás se expande adiabaticamente, empurrando o pistão e realizando trabalho, que no diagrama $P\\text{-}V$ aparece como a área $W$ sob a curva.",
    "É nessa expansão que a energia térmica vira energia útil, mecânica.",
    "Portanto, a etapa é a IV: **alternativa C (IV)**."
  ],
  "92024131": [
    "Imagine o circuito como uma torneira que precisa dosar a corrente: o LED sozinho, ligado direto na fonte, receberia corrente demais e queimaria; o resistor em série é quem segura esse excesso.",
    "Cada LED trabalha com $3{,}0\\ \\text{V}$; sobram para o resistor $4{,}5-3{,}0=1{,}5\\ \\text{V}$. É essa sobra que o resistor precisa 'segurar'.",
    "Com $R=1{,}5\\ \\text{k}\\Omega$, a corrente no ramo é $I=\\dfrac{1{,}5}{1{,}5\\times10^3}=1{,}0\\times10^{-3}\\ \\text{A}=1{,}0\\ \\text{mA}$, exatamente a corrente máxima permitida, $I_{\\text{máx}}=1{,}0\\ \\text{mA}$.",
    "Como são dois LEDs, cada um precisa do seu próprio ramo dosado: dois ramos em paralelo, cada um com um LED no sentido permitido em série com um resistor de $1{,}5\\ \\text{k}\\Omega$.",
    "Esse é o circuito da **alternativa B**."
  ],
  "92024132": [
    "Pense nas duas lâmpadas em série como duas pessoas dividindo uma corda de tensão: a corrente que passa por uma é a mesma que passa pela outra, então primeiro conferimos se elas 'pedem' a mesma corrente.",
    "A corrente nominal de cada uma é $I=\\dfrac{P}{V}$: para $L_1$, $I_1=\\dfrac{9}{6}=1{,}5\\ \\text{A}$; para $L_2$, $I_2=\\dfrac{18}{12}=1{,}5\\ \\text{A}$. Iguais, como convém a lâmpadas em série.",
    "Para acenderem nas especificações, $L_1$ deve ficar com $6\\ \\text{V}$ e $L_2$ com $12\\ \\text{V}$, totalizando $V_{QR}=6+12=18\\ \\text{V}$ entre Q e R.",
    "O ponto P, entre as lâmpadas, deve estar a $6\\ \\text{V}$ de Q, ou seja, a uma fração $\\dfrac{6}{18}=\\dfrac13$ do fio QR a partir de Q: a divisão da tensão acompanha a divisão do fio.",
    "O fio é dividido em 6 segmentos iguais; $\\dfrac13$ corresponde a 2 segmentos, Q–A–B, ou seja, o ponto B: **alternativa B (ponto B)**."
  ],
  "92023091": [
    "Imagine a voz fazendo uma latinha tremer e esse tremor viajando pelo barbante esticado, como uma ondinha correndo por uma corda, até sacudir a outra lata.",
    "No caminho, a ondinha vai perdendo energia: o barbante esquenta um pouquinho por dentro e empurra o ar ao redor. Quanto mais longo o barbante, mais caminho para essa perda acontecer.",
    "É como empurrar um balanço de longe por uma corda comprida: o empurrão chega, mas chega mais fraco. O que diminui é o tamanho da tremida que chega do outro lado.",
    "Esse tamanho da tremida é o que chamamos de amplitude: $A_{\\text{chega}} < A_{\\text{sai}}$. Já a altura do som (grave ou agudo) depende da voz, e a velocidade depende do barbante, que não mudaram.",
    "Logo, com o barbante mais longo, reduz-se a amplitude. **Alternativa C.**"
  ],
  "92023092": [
    "Imagine escrever letras cada vez menores: chega uma hora em que a ponta da caneta é grossa demais e borra tudo. Com a luz acontece algo parecido ao tentar ler cavidades minúsculas no disco.",
    "Quando o obstáculo tem tamanho parecido com o comprimento de onda da luz, ela se espalha (difração) e a leitura embaralha. Para enxergar cavidades menores, precisamos de uma 'ponta' de luz mais fina, ou seja, de onda mais curta.",
    "Pense no arco-íris: o vermelho é uma onda longa e 'preguiçosa'; o violeta é a onda mais curta das cores visíveis. O infravermelho, que nem vemos, tem onda ainda mais longa que o vermelho.",
    "Traduzindo: queremos o menor comprimento de onda possível, $\\lambda_{\\text{violeta}} < \\lambda_{\\text{outras cores}} < \\lambda_{\\text{infravermelho}}$.",
    "Logo, o laser que otimiza o armazenamento é o violeta. **Alternativa A.**"
  ],
  "92023093": [
    "Imagine o som saindo de um ponto e se espalhando em todas as direções, como a casca de uma bolha que vai crescendo. A mesma potência vai sendo repartida por uma casca cada vez maior, então em cada pedacinho dela chega menos energia.",
    "A $10\\ \\text{m}$ de distância, essa casca é a superfície de uma esfera de raio $r = 10\\ \\text{m}$: já é uma área enorme, da ordem de mil metros quadrados, para repartir uma potência bem pequenininha, de miliwatts.",
    "A fórmula é só a tradução dessa ideia de repartir: intensidade é potência por área, $I = \\dfrac{P}{A}$, com $A = 4\\pi r^2$.",
    "Calculando a área da casca, com $\\pi \\approx 3$: $A = 4 \\cdot 3 \\cdot (10)^2 = 1\\,200\\ \\text{m}^2 = 1{,}2 \\times 10^{3}\\ \\text{m}^2$.",
    "A potência em watts: $P = 2{,}4\\ \\text{mW} = 2{,}4 \\times 10^{-3}\\ \\text{W}$. Repartindo: $I = \\dfrac{2{,}4 \\times 10^{-3}}{1{,}2 \\times 10^{3}} = 2{,}0 \\times 10^{-6}\\ \\text{W/m}^2$.",
    "Esse é o valor mínimo detectável a $10\\ \\text{m}$. **Alternativa A.**"
  ],
  "92023095": [
    "Imagine o vapor quente entrando no aparelho como uma xícara de chá fervendo: primeiro ele apenas esfria, de $120\\ ^\\circ\\text{C}$ até $100\\ ^\\circ\\text{C}$, continuando vapor, e só depois acontece a mudança de fase.",
    "Na segunda etapa, a $100\\ ^\\circ\\text{C}$, o vapor vira líquido, como o vapor do banho que condensa no espelho. Condensar libera muita energia, porque é o caminho inverso de ferver a água.",
    "São, portanto, duas entregas de energia ao produto: o resfriamento e a condensação. A evaporação acontece no produto, não no vapor que está cedendo energia, então ela não entra nessa conta.",
    "Traduzindo cada etapa: resfriar sem mudar de fase é calor sensível, $Q = mc\\Delta\\theta$; virar líquido a temperatura constante é calor latente de condensação, $Q = mL$.",
    "Logo, usa-se calor sensível e calor latente de condensação. **Alternativa D.**"
  ],
  "92023098": [
    "Imagine três conjuntos em fila dividindo a tensão da fonte, como três trechos de uma mesma estrada. Em cada conjunto, a lâmpada e o resistor $R$ ficam lado a lado, em paralelo: são dois caminhos para a corrente passar.",
    "Quando $L_2$ queima, um dos caminhos do conjunto dela fecha e sobra só o resistor $R$. É como fechar uma faixa da estrada: aquele trecho fica mais 'apertado', ou seja, sua resistência aumenta, pois antes o paralelo valia menos que $R$.",
    "Com um trecho mais apertado, a fila inteira anda mais devagar: a resistência total do circuito aumenta e a corrente que atravessa todos os conjuntos diminui.",
    "Traduzindo: $i = \\dfrac{U}{R_{\\text{eq}}}$, com $R_{\\text{eq}}$ maior, $i$ fica menor. A tensão em cada conjunto bom é $U_{\\text{conjunto}} = i \\cdot R_{\\text{eq, conjunto}}$, então ela também cai.",
    "Com menos tensão chegando a $L_1$ e $L_3$, cada uma dissipa menos potência, $P = \\dfrac{U^2}{R}$, e brilha menos.",
    "Logo, $L_1$ e $L_3$ passam a brilhar com menor intensidade. **Alternativa C.**"
  ],
  "92023101": [
    "Imagine a bobina embaixo do vidro do fogão como um eletroímã que liga, desliga e inverte o sentido sem parar, porque a corrente nela é alternada. O campo magnético dela fica 'piscando' e atravessa o fundo da panela, sem tocar nela.",
    "É como ficar mexendo um ímã bem perto de uma chapa de metal: os elétrons da chapa sentem esse empurra-puxa magnético e começam a circular pelo fundo da panela, em correntes induzidas.",
    "Essa corrente circulando no metal encontra resistência e esquenta a panela, do mesmo jeito que um fio esquenta quando passa corrente por ele: é o efeito Joule, só que gerado sem fio e sem contato.",
    "A fórmula traduz essa ideia: fluxo magnético variando induz força eletromotriz, pela lei de Faraday, $\\varepsilon = -\\dfrac{\\Delta\\Phi}{\\Delta t}$; é ela que faz a corrente circular no fundo da panela.",
    "Logo, a corrente na panela é induzida por um campo magnético variável. **Alternativa D.**"
  ],
  "92023102": [
    "Imagine segurar um peso pendurado numa corda que passa por uma polia fixa no teto: a polia só muda a direção da puxada, como virar uma esquina. Você continua segurando o peso inteiro, sozinho.",
    "Agora imagine a polia móvel presa junto à carga: o peso fica pendurado em dois trechos de corda ao mesmo tempo, como se duas pessoas dividissem o peso, cada uma segurando metade.",
    "Por isso, com a mesma força nas mãos, no aparelho com polia móvel dá para levantar o dobro da carga: cada trecho de corda carrega metade do peso.",
    "Traduzindo, com velocidade constante (força resultante nula): no tipo 1, $F = M_1 g$; no tipo 2, os dois trechos somam, $2F = M_2 g$.",
    "Com a mesma força $F$: $M_2 g = 2 M_1 g \\Rightarrow \\dfrac{M_2}{M_1} = 2$. **Alternativa D.**"
  ],
  "92023106": [
    "Imagine jogar uma bola para cima e tirar uma foto exatamente no ponto mais alto: naquele instante ela está parada no ar, antes de começar a cair. A velocidade ali é zero.",
    "Mas repare: se a aceleração também fosse zero naquele instante, a bola ficaria flutuando parada para sempre. Ela não fica, porque a gravidade continua puxando para baixo durante todo o voo, sem tirar férias no topo.",
    "É a gravidade que freia a bola na subida, zera a velocidade no topo e depois a acelera na descida, sempre apontando para baixo.",
    "Traduzindo a foto do topo: $v = 0$ e $a = g \\neq 0$, com a aceleração para baixo.",
    "Logo, no ponto mais alto a velocidade é nula e a aceleração é a da gravidade. **Alternativa C.**"
  ],
  "92023114": [
    "Imagine dar um grito e ouvir dois ecos: o primeiro volta rapidinho, refletido na superfície do líquido; o segundo demora mais, porque o som mergulha, atravessa a camada de líquido, bate no fundo e volta.",
    "O tempo a mais do segundo eco é só o tempo dessa viagem de ida e volta dentro do líquido. E repare que ele atravessa a camada duas vezes: desce $450\\ \\text{m}$ e sobe outros $450\\ \\text{m}$.",
    "Traduzindo: o tempo gasto só no líquido é $\\Delta t = 1{,}1 - 0{,}5 = 0{,}6\\ \\text{s}$, e a distância percorrida nele é $\\Delta s = 2 \\cdot 450 = 900\\ \\text{m}$.",
    "Velocidade é distância dividida pelo tempo: $v = \\dfrac{\\Delta s}{\\Delta t} = \\dfrac{900}{0{,}6} = 1\\,500\\ \\text{m/s}$.",
    "Logo, a velocidade do som no líquido é $1\\,500\\ \\text{m/s}$. **Alternativa D.**"
  ],
  "92023115": [
    "Imagine o rádio do avião como um ouvido treinado para escutar uma única estação, a da torre de controle. Ele ignora as outras estações e só 'presta atenção' nos sinais que chegam na frequência para a qual foi sintonizado.",
    "Um sinal estranho só atrapalha se entrar na mesma estação, misturando-se à conversa da torre, como duas pessoas falando no mesmo canal de um walkie-talkie. Em outra frequência, o receptor simplesmente não o escuta.",
    "É a ressonância do receptor: ele responde à sua frequência de sintonia. Potência, intensidade e velocidade de propagação não são o critério dessa interferência, e onda de rádio nem é audível.",
    "Logo, a interferência ocorre se as ondas tiverem a mesma frequência. **Alternativa C.**"
  ],
  "92023119": [
    "Imagine o ar preso numa garrafa bem fechada e rígida: a quantidade de ar e o volume não mudam, só a temperatura cai. As moléculas vão ficando mais 'preguiçosas', batem nas paredes com menos força e a pressão diminui junto.",
    "Se a temperatura caísse até o zero absoluto, as moléculas parariam e a pressão iria a zero. Ou seja, pressão e temperatura (em kelvin) andam juntas, na mesma proporção: uma cai junto com a outra, em linha reta até a origem.",
    "Traduzindo com o gás ideal: $PV = nRT$, com $V$ e $n$ constantes, dá $\\dfrac{P}{T} = \\dfrac{nR}{V} = \\text{constante}$, ou seja, $P$ diretamente proporcional a $T$.",
    "No gráfico $P \\times T$, isso é uma reta inclinada cujo prolongamento passa pela origem; ao resfriar de $T_0$ para $T$, o ponto desce por essa reta de $P_0$ para uma pressão menor.",
    "É o gráfico da **alternativa E**."
  ],
  "92023130": [
    "Imagine a carga na carroceria: quando o caminhão acelera, ela quer ficar para trás; quando freia, quer continuar para a frente. Quem segura a carga primeiro é o atrito com o piso, como uma mão segurando, mas essa mão tem um limite de força.",
    "A corda 1 fica atrás e a corda 2, na frente (sentido de $\\vec{v}$). A ideia é: o atrito ajuda até o seu limite, e a corda do lado certo só completa o que faltar. Se o atrito der conta sozinho, a corda fica frouxa.",
    "Traduzindo o limite da 'mão': atrito estático máximo $f_{\\text{máx}} = \\mu M g = 0{,}2 \\cdot 200 \\cdot 10 = 400\\ \\text{N}$, sempre contra a tendência de deslizamento.",
    "Acelerando a $3\\ \\text{m/s}^2$, a força resultante necessária é $F_R = M a = 200 \\cdot 3 = 600\\ \\text{N}$ para a frente. O atrito entrega $400\\ \\text{N}$ e a corda da frente completa o resto: $T_2 = 600 - 400 = 200\\ \\text{N}$, com $T_1 = 0$.",
    "Freando a $5\\ \\text{m/s}^2$, são $F_R = 200 \\cdot 5 = 1\\,000\\ \\text{N}$ para trás. O atrito segura $400\\ \\text{N}$ e quem completa é a corda de trás: $T_1 = 1\\,000 - 400 = 600\\ \\text{N}$, com $T_2 = 0$.",
    "Logo: na aceleração, $T_1 = 0$ e $T_2 = 200\\ \\text{N}$; na frenagem, $T_1 = 600\\ \\text{N}$ e $T_2 = 0$. **Alternativa A.**"
  ],
  "92023133": [
    "Imagine a dose de radiação como uma conta que vai pingando a cada hora de voo em cruzeiro: quanto mais horas lá em cima, maior a conta no fim do ano. Primeiro, então, contamos quantas horas são essas.",
    "De $1\\,000\\ \\text{h}$ de voo no ano, $80\\%$ são em cruzeiro: $0{,}8 \\times 1\\,000 = 800\\ \\text{h}$. É nessas horas que a dose vai pingando a $2\\ \\mu\\text{Sv}$ por hora.",
    "Traduzindo a conta acumulada: $800\\ \\text{h} \\times 2\\ \\mu\\text{Sv/h} = 1\\,600\\ \\mu\\text{Sv}$. Como $1\\,000\\ \\mu\\text{Sv} = 1\\ \\text{mSv}$, isso dá $1{,}6\\ \\text{mSv}$ no ano.",
    "Agora comparamos com algo conhecido: uma radiografia torácica vale $0{,}2\\ \\text{mSv}$. Quantas 'fatias' dessas cabem na dose anual? $\\dfrac{1{,}6}{0{,}2} = 8$.",
    "Logo, a dose anual corresponde a 8 radiografias torácicas. **Alternativa A.**"
  ],
  "92023135": [
    "Imagine uma corrida de $480\\ \\text{km}$: o carro é mais rápido, mas para em todos os pedágios; o caminhão é mais lento, porém com o serviço automático ele passa direto, sem parar. A pergunta é se as paradas apagam a vantagem do carro.",
    "Estimando de cabeça: a $100\\ \\text{km/h}$, o carro faz o trajeto em pouco menos de $5\\ \\text{h}$; o caminhão, a $80\\ \\text{km/h}$, leva umas $6\\ \\text{h}$. A vantagem do carro é de mais de uma hora, e os pedágios somam só meia hora de parada, então o carro ainda chega antes.",
    "Traduzindo o tempo em movimento, $\\Delta t = \\dfrac{\\Delta s}{v}$: carro, $\\dfrac{480\\ \\text{km}}{100\\ \\text{km/h}} = 4{,}8\\ \\text{h} = 288\\ \\text{min}$; caminhão, $\\dfrac{480\\ \\text{km}}{80\\ \\text{km/h}} = 6\\ \\text{h} = 360\\ \\text{min}$.",
    "Somando as paradas do carro: $10 \\times 3\\ \\text{min} = 30\\ \\text{min}$, total $288 + 30 = 318\\ \\text{min}$. O caminhão, sem parar, fica nos $360\\ \\text{min}$.",
    "A diferença é $360 - 318 = 42\\ \\text{min}$ a menos para o carro.",
    "Logo, o carro leva 42 minutos a menos. **Alternativa B.**"
  ],
  "92022092": [
    "Imagine os dois carros batendo na mesma velocidade: na parede de blocos, o carro simplesmente para, como quem cai e fica no chão; na parede de pneus, ele funciona como num trampolim e volta para trás, ainda em movimento.",
    "Pense no empurrão que a parede precisa dar, no mesmo tempo de colisão: parar o carro já exige um empurrão, mas parar e ainda jogá-lo de volta exige um empurrão maior — é como frear uma bola que vem e ainda devolvê-la.",
    "Traduzindo para a quantidade de movimento: nos blocos, $|\\Delta \\vec p|=mv$; nos pneus, como a velocidade inverte de sentido, $|\\Delta \\vec p|=m(v+v')>mv$.",
    "Pelo teorema do impulso, $F_{\\mathrm{m\\acute ed}}\\Delta t=|\\Delta \\vec p|$; com o mesmo $\\Delta t$, quem tem maior $|\\Delta \\vec p|$ sofre maior força média: a colisão com os pneus.",
    "Agora olhe a energia: nos blocos, o carro para e toda a energia cinética inicial se perde na deformação; nos pneus, parte dela volta com o carro no retorno, então dissipa-se menos energia ali.",
    "Portanto, força maior nos pneus e energia dissipada maior nos blocos: alternativa A."
  ],
  "92022095": [
    "Imagine uma corrida do som pela mesma pista: um caminho vai pela água, onde o som é bem rápido, e o outro pelo ar, onde ele é bem mais lento — o detector da água recebe o sinal primeiro, como um corredor que chega antes na mesma distância.",
    "Comparando pontos correspondentes dos gráficos, como o pico principal, o sinal chega ao detector A, na água, cerca de $12\\ \\mathrm{s}$ antes de chegar ao detector B, no ar; essa diferença de tempo é a pista para descobrir a distância.",
    "Como a distância $L$ é a mesma nos dois meios, o tempo de cada um é distância dividida pela velocidade: $t_{\\mathrm{ar}}-t_{\\mathrm{\\acute agua}}=\\dfrac{L}{340}-\\dfrac{L}{1540}=12\\ \\mathrm{s}$.",
    "Isolando $L$: $L=\\dfrac{12}{\\frac{1}{340}-\\frac{1}{1540}}\\approx 5\\,236\\ \\mathrm{m}$ — repare que o termo do ar domina, pois é ele que demora muito mais.",
    "Logo, $L$ é mais próxima de $5\\,240\\ \\mathrm{m}$: alternativa D."
  ],
  "92022096": [
    "Imagine a garrafa PET cheia de água no telhado como uma lente improvisada: a luz do Sol, que vinha viajando pelo ar, é obrigada a atravessar o plástico e a água antes de entrar no cômodo.",
    "Ao trocar de meio, a luz muda de velocidade e, com isso, entorta a sua direção, espalhando-se pelo interior da casa em vez de seguir em linha reta — é o mesmo efeito que faz um canudo parecer quebrado dentro do copo.",
    "Esse desvio da luz ao mudar de meio é a refração.",
    "A difração fica descartada porque ela só aparece quando a abertura é comparável ao comprimento de onda da luz, e o diâmetro da garrafa é enormemente maior que isso.",
    "Portanto, o fenômeno é a refração: alternativa E."
  ],
  "92022099": [
    "Pense em cada rota como um caminho que oferece uma certa dificuldade à passagem: quanto maior a tensão necessária para empurrar a mesma corrente, mais difícil — mais resistente — é aquele caminho, como uma rua em que é preciso acelerar mais para andar no mesmo ritmo.",
    "No modelo, essa dificuldade é medida como na lei de Ohm: $R=\\dfrac{U}{i}$, ou seja, tensão dividida pela corrente.",
    "Calculando rota a rota: $R_1=\\dfrac{510}{4}=127{,}5$; $R_2=\\dfrac{608}{4}=152$; $R_3=\\dfrac{575}{3}\\approx191{,}7$ (nas unidades do modelo).",
    "Comparando os valores, $R_1<R_2<R_3$; como o aplicativo ordena da menor para a maior resistência, a ordem é $1, 2, 3$.",
    "Portanto, a ordenação indicada é 1, 2, 3: alternativa A."
  ],
  "92022105": [
    "Imagine o jato da mangueira na horizontal desenhando um arco: na horizontal ele avança com velocidade constante, e na vertical ele simplesmente cai — quem manda no relógio dessa queda é a gravidade, e é esse tempo que decide o quanto o jato avança para a frente.",
    "A queda é de $1\\ \\mathrm{m}$: $1=\\dfrac{g t^2}{2}=\\dfrac{10t^2}{2}$, logo $t=\\sqrt{0{,}2}\\approx0{,}45\\ \\mathrm{s}$ de voo.",
    "Nesse tempo o jato avança $3\\ \\mathrm{m}$ na horizontal, então $v_0=\\dfrac{3}{t}=\\dfrac{3}{\\sqrt{0{,}2}}$, ou seja, $v_0^2=\\dfrac{9}{0{,}2}=45\\ \\mathrm{m^2/s^2}$ (uma velocidade de saída de uns $6{,}7\\ \\mathrm{m/s}$).",
    "Virando a mangueira para cima, essa mesma velocidade de saída vira uma subida que a gravidade freia até parar no topo: $0=v_0^2-2gh$.",
    "Assim, $h=\\dfrac{v_0^2}{2g}=\\dfrac{45}{20}=2{,}25\\ \\mathrm{m}$.",
    "Portanto, o alcance vertical obtido foi de $2{,}25\\ \\mathrm{m}$: alternativa B."
  ],
  "92022108": [
    "Desenhe mentalmente a muleta inclinada, apoiada no chão: cada força nasce num lugar — o empurrão da mão no topo, o peso no meio do corpo e as reações do piso bem na pontinha que toca o chão.",
    "A força $\\vec F$ da mão é mantida paralela à muleta, aplicada na extremidade superior e apontando ao longo dela, para baixo, como quem empurra seguindo o comprimento do cabo.",
    "O peso $\\vec P$ é aplicado no centro de massa (CM) e aponta verticalmente para baixo, enquanto a normal $\\vec N$, no contato com o piso, é vertical para cima, perpendicular ao chão.",
    "Como $\\vec F$ inclinada empurra a base da muleta para a esquerda, o atrito estático $\\vec f_e$ aponta para a direita, segurando a ponta para ela não escorregar — o atrito sempre se opõe à tendência de deslize.",
    "O único esquema com $\\vec F$ paralela à muleta, $\\vec P$ no CM para baixo, $\\vec N$ para cima no contato e $\\vec f_e$ horizontal no contato, para a direita, é o da alternativa E."
  ],
  "92022111": [
    "Pense no chuveiro como uma máquina de esquentar um rio de água que passa sem parar: quanto mais água por segundo e quanto mais ela precisa esquentar, mais potência ele consome — o disjuntor tem que aguentar o pior caso, o nível superquente.",
    "Nesse nível, com vazão de $3\\ \\mathrm{L/min}$, passam $3\\,000\\ \\mathrm{g}$ de água por minuto, ou seja, $50\\ \\mathrm{g/s}$, aquecidos de $\\Delta T=30\\ ^\\circ\\mathrm{C}$.",
    "A potência térmica é o calor entregue a cada segundo: $P=\\dfrac{m c \\Delta T}{\\Delta t}=50\\cdot4{,}2\\cdot30=6\\,300\\ \\mathrm{W}$. (Com $6\\ \\mathrm{L/min}$ e $\\Delta T=15\\ ^\\circ\\mathrm{C}$, o resultado é o mesmo: o dobro de água esquentando metade.)",
    "Como toda a energia elétrica vira calor, $P=Ui$, logo a corrente é $i=\\dfrac{P}{U}=\\dfrac{6\\,300}{220}\\approx28{,}6\\ \\mathrm{A}$.",
    "O disjuntor precisa de uma folga: é o múltiplo de $5\\ \\mathrm{A}$ imediatamente superior a $28{,}6\\ \\mathrm{A}$, isto é, $30\\ \\mathrm{A}$.",
    "Portanto, o disjuntor adequado é o de $30\\ \\mathrm{A}$: alternativa B."
  ],
  "92022115": [
    "Imagine cada planeta preso ao Sol por uma corda invisível: o planeta não enxerga o tamanho nem o brilho do Sol, ele só sente o puxão dessa corda, que depende de quanta massa há no centro e de quão longe ele está.",
    "Trocar o Sol por um Buraco Negro de mesma massa, no mesmo lugar, é como trocar a âncora sem mudar nem o peso dela nem o comprimento da corda: para os planetas, muito longe (bem além do horizonte de eventos de $3{,}0\\ \\mathrm{km}$), nada muda no puxão.",
    "Traduzindo: a força gravitacional é $F=\\dfrac{GMm}{r^2}$, e nem $M$ nem $r$ se alteram nessa troca.",
    "Logo, a força sobre cada planeta continua a mesma, e suas órbitas não se alteram.",
    "Portanto, os planetas manteriam suas órbitas inalteradas: alternativa E."
  ],
  "92022118": [
    "Imagine o fio como o eixo de um redemoinho: o campo magnético gira em volta dele em círculos, como a água girando em torno de um ralo, e em cada ponto ele aponta ao longo desse giro, tangente ao círculo.",
    "A regra da mão direita mostra o sentido do giro: polegar no sentido da corrente (para cima) e os dedos enrolados indicam as linhas do campo — visto de cima, o campo circula no sentido anti-horário.",
    "A agulha da bússola funciona como uma setinha que se alinha a esse giro, com o polo norte apontando no sentido de $\\vec B$ em cada ponto, tangente à circunferência que passa por A, B e C.",
    "O esquema em que os polos norte das três bússolas acompanham essa circulação anti-horária, tangentes à circunferência, é o da alternativa D."
  ],
  "92022119": [
    "Pense no corpo com a pele molhada como um caminho bem mais fácil para a corrente passar: com a resistência baixa, até uma tensão modesta já empurra uma corrente perigosa — a questão é se ela chega à faixa que causa parada respiratória.",
    "Essa faixa vai de $20\\ \\mathrm{mA}$ a $100\\ \\mathrm{mA}$, e a pele molhada tem resistência de $1\\ \\mathrm{k\\Omega}=1\\,000\\ \\Omega$.",
    "Pela lei de Ohm, $i=\\dfrac{U}{R}$: uma bateria só, de $12\\ \\mathrm{V}$, daria $i=\\dfrac{12}{1\\,000}=12\\ \\mathrm{mA}$, abaixo dos $20\\ \\mathrm{mA}$ — ainda não basta.",
    "É preciso somar as tensões: duas baterias de $12\\ \\mathrm{V}$ em série, ligadas no mesmo sentido (polo $-$ de uma no polo $+$ da outra), funcionam como duas pilhas empurrando juntas e dão $U=24\\ \\mathrm{V}$ entre A e B. Nas demais associações, os empurrões se cancelam.",
    "Assim, $i=\\dfrac{24}{1\\,000}=24\\ \\mathrm{mA}$, dentro da faixa de parada respiratória.",
    "Portanto, a associação responsável é a de baterias em série somando $24\\ \\mathrm{V}$: alternativa A."
  ],
  "92022124": [
    "Imagine o parque solar como uma colheita de luz: cada metro quadrado de painel é um pedacinho de terra que recebe a luz do Sol e só consegue aproveitar uma parte dela — para colher a potência total, é só contar quantos pedacinhos são necessários.",
    "Cada metro quadrado recebe $1\\,500\\ \\mathrm{W}$ e aproveita $20\\%$, ou seja, um quinto: $P_{\\mathrm{\\acute util}}=0{,}20\\cdot1\\,500=300\\ \\mathrm{W/m^2}$.",
    "A potência total pedida é $P=150\\ \\mathrm{MW}=150\\cdot10^6\\ \\mathrm{W}$; dividindo o total pelo que cada metro quadrado entrega, $A=\\dfrac{P}{P_{\\mathrm{\\acute util}}}=\\dfrac{150\\cdot10^6}{300}=500\\,000\\ \\mathrm{m^2}$.",
    "Portanto, a área total dos painéis é mais próxima de $500\\,000\\ \\mathrm{m^2}$: alternativa B."
  ],
  "92022126": [
    "Imagine a criança solta com o balanço na horizontal, como quem desce uma ladeira: ela desce uma altura igual ao comprimento das cordas, ganha velocidade, e no ponto mais baixo a corda precisa segurar o peso dela e ainda curvar a trajetória para cima — por isso a tensão ali é bem maior que o peso.",
    "A descida transforma energia potencial em velocidade: $mgL=\\dfrac{mv^2}{2}$, logo $v^2=2gL$ no ponto mais baixo.",
    "Nesse ponto, o que sobra da tensão depois de sustentar o peso é o que curva a trajetória: $T_{\\mathrm{total}}-mg=\\dfrac{mv^2}{L}=2mg$, ou seja, $T_{\\mathrm{total}}=3mg=3\\cdot24\\cdot10=720\\ \\mathrm{N}$ — três vezes o peso, como a intuição sugeria.",
    "Essa tensão se divide entre os dois segmentos de corda: cada um suporta no máximo $\\dfrac{720}{2}=360\\ \\mathrm{N}$.",
    "E ainda é preciso uma margem de segurança: a tensão de ruptura deve ser $25\\%$ maior, $1{,}25\\cdot360=450\\ \\mathrm{N}$.",
    "Portanto, a tensão de ruptura da corda escolhida é $450\\ \\mathrm{N}$: alternativa D."
  ],
  "92022129": [
    "Imagine dois blocos do mesmo tamanho, um de água e um de concreto, recebendo o mesmo sol: a água é famosa por guardar muito calor sem esquentar quase nada, como uma esponja térmica, enquanto o concreto esquenta bem mais com o mesmo calor recebido.",
    "O que importa é quanto calor cada volume guarda por grau: esse produto é $\\rho c$, que vale $1\\,000\\cdot4{,}2=4\\,200$ para a água e $2\\,500\\cdot0{,}8=2\\,000$ para o concreto — o concreto guarda cerca de metade, então deve esquentar cerca do dobro.",
    "Traduzindo: de $Q=mc\\Delta T$ com $m=\\rho V$, vem $\\Delta T=\\dfrac{Q}{\\rho V c}$; com o mesmo $Q$ e o mesmo $V$, a variação de temperatura é inversamente proporcional a $\\rho c$.",
    "A razão pedida é $\\dfrac{\\Delta T_{\\mathrm{concreto}}}{\\Delta T_{\\mathrm{\\acute agua}}}=\\dfrac{(\\rho c)_{\\mathrm{\\acute agua}}}{(\\rho c)_{\\mathrm{concreto}}}=\\dfrac{4\\,200}{2\\,000}=2{,}1$, confirmando a estimativa do dobro.",
    "Portanto, a razão entre as variações de temperatura é mais próxima de $2{,}1$: alternativa B."
  ],
  "92022132": [
    "Pense no painel solar como um relógio das estações: ele produz mais quando os dias são longos e o Sol passa alto no céu, e menos quando os dias encurtam e o Sol fica baixo — o gráfico é o retrato desse vai e vem ao longo do ano.",
    "No gráfico, a energia é máxima em 10/01, mínima em 10/07 e intermediária em 10/04 e 10/10: verão em janeiro e inverno em julho, que é o padrão do hemisfério sul.",
    "Perto do Equador, a produção seria quase igual o ano todo, e perto dos polos os extremos seriam muito mais radicais; a variação moderada do gráfico combina com uma latitude tropical.",
    "Em 21 de dezembro, a incidência direta ao meio-dia ocorre sobre o Trópico de Capricórnio, como mostra a figura — é justamente perto dele que o ano tem esse desenho, com o auge no verão de dezembro/janeiro.",
    "Portanto, a residência fica próxima ao Trópico de Capricórnio: alternativa A."
  ],
  "92022133": [
    "Imagine três pilhas empurrando a corrente pelo circuito, mas com uma delas virada ao contrário, empurrando para trás: o empurrão líquido que sobra é o de uma pilha só, e ainda há as resistências internas freando o caminho.",
    "Primeiro, a resistência da lâmpada pelas suas especificações: de $P=\\dfrac{U^2}{R}$, vem $R=\\dfrac{4{,}5^2}{4{,}5}=4{,}5\\ \\Omega$.",
    "Com uma pilha invertida, as f.e.m. se cancelam parcialmente: $\\varepsilon_{\\mathrm{total}}=1{,}5+1{,}5-1{,}5=1{,}5\\ \\mathrm{V}$, como a intuição do empurrão líquido previa.",
    "A resistência total é a da lâmpada mais as resistências internas das três pilhas: $R_{\\mathrm{total}}=4{,}5+3\\cdot0{,}5=6{,}0\\ \\Omega$.",
    "A corrente é o empurrão dividido pelo freio total: $i=\\dfrac{\\varepsilon_{\\mathrm{total}}}{R_{\\mathrm{total}}}=\\dfrac{1{,}5}{6{,}0}=0{,}25\\ \\mathrm{A}$.",
    "Portanto, a corrente na lâmpada é $0{,}25\\ \\mathrm{A}$: alternativa A."
  ],
  "92021134": [
    "Pense em duas cordas de violão do mesmo material: a corda mais curta vibra mais rápido e produz som mais agudo; a mais comprida vibra devagar e soa mais grave. Com as barras do sino dos ventos acontece o mesmo.",
    "A barra de menor comprimento, de frequência $f_1$, vibra mais rapidamente que a de maior comprimento, de frequência $f_2$. Logo, $f_1>f_2$.",
    "Já a velocidade do som no ar não depende de quem produziu o som, e sim do meio onde ele se propaga, como a velocidade de uma onda numa piscina não depende de quem jogou a pedra.",
    "Como os dois sons se propagam no mesmo ar, $v_1=v_2$, mesmo com frequências diferentes — o que muda entre eles é o comprimento de onda, $v=\\lambda f$.",
    "Portanto, $f_1>f_2$ e $v_1=v_2$: **alternativa D**."
  ],
  "92021128": [
    "Imagine a bala desenhando uma parábola, como uma bola chutada para o alto: na horizontal ela avança com velocidade constante, e na vertical sobe freando e depois cai acelerando. Os dois movimentos acontecem ao mesmo tempo, mas podem ser pensados separadamente.",
    "Da figura, o canhão A está $120\\ \\text{m}$ à frente de B e $35\\ \\text{m}$ acima dele. Com $\\theta=53^\\circ$, as componentes da velocidade inicial são $v_{0x}=v_0\\cos53^\\circ=0{,}6\\,v_0$ e $v_{0y}=v_0\\,\\text{sen}\\,53^\\circ=0{,}8\\,v_0$.",
    "Na horizontal, o tempo para cobrir os $120\\ \\text{m}$ é $t=\\frac{120}{0{,}6\\,v_0}=\\frac{200}{v_0}$. É esse o tempo que a bala tem para subir e descer até a altura de A.",
    "Na vertical, a altura nesse instante é $y=v_{0y}t-\\frac{g t^2}{2}=0{,}8\\,v_0\\cdot\\frac{200}{v_0}-5\\left(\\frac{200}{v_0}\\right)^2=160-\\frac{200\\,000}{v_0^2}$. Para atingir A, $y=35\\ \\text{m}$: $160-\\frac{200\\,000}{v_0^2}=35$, logo $\\frac{200\\,000}{v_0^2}=125$ e $v_0^2=1\\,600$.",
    "Assim, $v_0=40\\ \\text{m/s}$: com velocidade menor, a bala chega à linha de A abaixo dos $35\\ \\text{m}$ e bate na encosta. O menor valor é $40\\ \\text{m/s}$: **alternativa C**."
  ],
  "92021127": [
    "Pense em cada par cobre-zinco mergulhado nas soluções como uma pilha de Daniell: o papel umedecido faz o papel de ponte salina, fechando o circuito dentro da pilha, como nas pilhas comuns de laboratório.",
    "Na montagem há dois desses pares, e eles estão ligados um ao outro pelo fio que une o zinco do primeiro ao cobre do segundo: são duas pilhas em série, somando suas tensões, como duas pilhas enfileiradas numa lanterna.",
    "O cronômetro é o aparelho alimentado, ou seja, funciona como a carga do circuito, representada por um resistor. O voltímetro, ligado entre os dois fios que vão ao cronômetro, está em paralelo com essa carga, medindo a tensão sobre ela: $2{,}20\\ \\text{V}$, cerca de $1{,}1\\ \\text{V}$ de cada pilha.",
    "Juntando as peças: duas pilhas em série alimentando um resistor, com o voltímetro em paralelo com o resistor. Pilhas em oposição se cancelariam, e voltímetro em série não mediria a tensão da carga.",
    "Portanto, o circuito equivalente é o da **alternativa B**."
  ],
  "92021126": [
    "Pense na condução como água atravessando uma parede: quanto maior a condutividade $k$, mais calor atravessa por segundo. A panela mais econômica é a que conduz mais, pois cozinha mais rápido gastando menos gás.",
    "Para as panelas de um material só, compare direto os valores de $k$: alumínio, $k=20\\ \\text{W/m K}$, conduz bem mais que o ferro, $k=8\\ \\text{W/m K}$.",
    "Na panela composta, o calor atravessa duas camadas em sequência, metade cobre e metade aço, como dois trechos de cano um depois do outro: quem manda é o trecho mais 'apertado'. Pela fórmula dada, com espessura total $d$, $\\frac{\\Delta Q}{\\Delta t}=\\frac{A\\,\\Delta T}{\\frac{d/2}{40}+\\frac{d/2}{5}}=\\frac{A\\,\\Delta T}{d\\left(\\frac{1}{80}+\\frac{1}{10}\\right)}=\\frac{80}{9}\\frac{A\\,\\Delta T}{d}\\approx8{,}9\\,\\frac{A\\,\\Delta T}{d}$.",
    "Ou seja, a panela cobre-aço se comporta como um material de $k$ efetivo de aproximadamente $8{,}9\\ \\text{W/m K}$: o aço, mau condutor, 'segura' o cobre. Ela fica entre o alumínio ($20$) e o ferro ($8$).",
    "Da mais econômica para a menos: alumínio, cobre-aço e ferro: **alternativa B**."
  ],
  "92021121": [
    "Primeiro, monte a cena mental: olhamos o haltere de cima, a gravidade aponta para dentro da página ($\\otimes$) e é para lá que o sistema está caindo, ou seja, a velocidade das cargas entra na página. O campo magnético $\\vec B$ aponta para a direita, no plano da página.",
    "A força magnética sobre uma carga em movimento é sempre perpendicular à velocidade e ao campo, $\\vec F=q\\,\\vec v\\times\\vec B$: ela empurra 'de lado', nunca ao longo do movimento.",
    "Aplicando a regra da mão direita com $\\vec v$ entrando na página e $\\vec B$ para a direita, o produto $\\vec v\\times\\vec B$ aponta para baixo na página. Para a carga positiva, a força é para baixo.",
    "Para a carga negativa, o sinal inverte tudo: a força aponta para cima na página. As duas forças formam um par em sentidos opostos, tendendo a girar o haltere.",
    "O diagrama com força para baixo na carga positiva e para cima na negativa é o da **alternativa A**."
  ],
  "92021117": [
    "Imagine a corrente como água passando por canos: cano mais comprido dificulta a passagem, cano mais largo facilita. A resistência de um fio segue essa ideia, $R=\\rho\\frac{L}{A}$: cresce com o comprimento $L$ e diminui com a área $A$.",
    "Como a resistividade $\\rho$ é a mesma para todos, basta comparar a razão $\\frac{L}{A}$ de cada fio, como quem compara o 'aperto' de cada cano.",
    "Calculando: fio 1, $\\frac{312}{9}\\approx34{,}7$; fio 2, $\\frac{47}{4}=11{,}75$; fio 3, $\\frac{54}{2}=27$; fio 4, $\\frac{106}{1}=106$.",
    "Ordenando do menor aperto para o maior: fio 2, depois fio 3, depois fio 1 e por último o fio 4, bem mais resistente que os outros.",
    "Portanto, $R_2<R_3<R_1<R_4$: **alternativa C**."
  ],
  "92021116": [
    "O cordel dá duas pistas, como um enigma: uma sobre a distância do planeta e outra sobre a densidade, dizendo que ele é 'menos denso que a água' no estado normal.",
    "Comece pela pista mais forte, a densidade: na tabela, a densidade relativa da água vale $1$, e o único corpo com densidade menor que $1$ é Saturno, com $0{,}7$. Todos os demais passam de $1$.",
    "Confira com a pista da distância: Saturno está a $9{,}6\\ \\text{u.a.}$ do Sol e a Terra, a $1{,}0\\ \\text{u.a.}$; a distância de Saturno ao nosso planeta é $9{,}6-1{,}0=8{,}6\\ \\text{u.a.}$, um pouco menos que a distância dele ao Sol, como diz a sextilha.",
    "E o título do cordel fecha o enigma: 'Senhor dos Anéis' é Saturno, o planeta dos anéis bem visíveis.",
    "Logo, o planeta do cordel é Saturno: **alternativa D**."
  ],
  "92021115": [
    "Pense na cor de um objeto como o que sobra da luz: o pigmento 'come' algumas cores da luz do Sol e devolve as outras aos nossos olhos. A cor que vemos é a que foi refletida, não a que foi absorvida.",
    "O enunciado dá o exemplo da clorofila: ela absorve o azul e o vermelho, e o que sobra refletido é o verde. Com as antocianinas, que absorvem do azul ao verde, sobra o vermelho-alaranjado.",
    "Os carotenos têm coloração amarelo-alaranjada, ou seja, refletem o amarelo e o laranja. Para sobrar justamente essas cores, eles precisam absorver as cores complementares, do outro lado do espectro.",
    "As complementares do amarelo-alaranjado ficam na região do violeta e do azul, que é onde os carotenos absorvem majoritariamente.",
    "Portanto, os carotenos absorvem entre o violeta e o azul: **alternativa A**."
  ],
  "92021112": [
    "Pense em tentar correr dentro de uma piscina: a água empurra você para trás e freia seu movimento. No ar acontece o mesmo, só que o empurrão é bem mais fraco — e depende de quanta 'frente' o corpo oferece ao ar.",
    "É isso que o colega B percebeu: a folha esticada oferece uma frente enorme ao ar, é muito freada e desce devagar, flutuando; amassada, a mesma folha, com a mesma massa e o mesmo peso, oferece uma frente pequena e cai rápido.",
    "O mesmo vale para a pedra e a rolha do colega A: a rolha é leve e 'fofa', com muita superfície para pouco peso, então o ar a freia muito mais; a pedra, compacta e pesada, quase não sente esse freio.",
    "Sem ar, como mostrou Galileu, todos cairiam juntos, com a mesma aceleração da gravidade. A diferença observada vem do freio do ar sobre cada corpo.",
    "Logo, o aspecto comum que explica os dois casos é a resistência do ar: **alternativa B**."
  ],
  "92021111": [
    "Pense nos três jeitos de o calor viajar: pela luz, sem precisar de matéria (irradiação); passando de molécula em molécula num material parado (condução); ou pegando carona num fluido que se move (convecção).",
    "Entre o Sol e a ilha de calor há o vazio do espaço, sem ar para conduzir ou carregar nada. O calor só pode chegar como radiação eletromagnética, a luz do Sol aquecendo as superfícies da cidade: irradiação.",
    "Já entre a ilha de calor e a brisa marítima, quem transporta a energia é o próprio ar: o ar quente sobre a cidade fica menos denso, sobe em fluxo vertical e leva a energia térmica junto, desviando a brisa para o alto.",
    "Transporte de calor pelo movimento do fluido é convecção, a mesma 'esteira rolante' de ar quente subindo e ar frio descendo.",
    "Portanto, os mecanismos são, respectivamente, irradiação e convecção: **alternativa A**."
  ],
  "92021107": [
    "Pense no suor como o 'ar-condicionado' do corpo: ele só refresca quando evapora, porque a evaporação rouba calor da pele, como a água que some de uma roupa molhada levando energia junto.",
    "Para evaporar, a água da pele precisa 'caber' no ar. Em dia úmido, o ar já está cheio de vapor-d'água, quase saturado, como uma esponja já encharcada que não absorve mais nada.",
    "Com a esponja cheia, o suor evapora bem mais devagar, fica sobre a pele e o corpo perde calor com dificuldade. É esse o incômodo do personagem: não é o ar estar mais quente, é o resfriamento pelo suor que falha.",
    "Por isso, em dias úmidos, a sensação de calor aumenta mesmo com a temperatura do ambiente abaixo da corporal.",
    "Logo, o incômodo se deve à maior dificuldade de o suor evaporar: **alternativa B**."
  ],
  "92021105": [
    "Pense em cada interruptor como uma chave de trilho de trem: o terminal $B$ é a entrada e o trem sai ou pelo $A$ (fecha $AB$) ou pelo $C$ (fecha $BC$), nunca pelos dois. Precisamos de um circuito em que, em qualquer posição das chaves, exatamente uma lâmpada feche o caminho com a bateria.",
    "Elimine os que falham de cara: no circuito C, a lâmpada azul está ligada direto à bateria e fica sempre acesa; no E, verde e vermelha estão no mesmo fio e acendem juntas; no A, a azul está ligada a um terminal sem saída e nunca acende; no B, há posição das chaves em que nenhuma lâmpada fecha circuito com a bateria.",
    "Sobra o circuito D, em que a corrente sai da bateria, entra no $B$ do interruptor esquerdo e segue um caminho só: se ele fecha $AB$, acende a verde; se fecha $BC$, a corrente passa ao interruptor direito.",
    "Chegando ao interruptor direito, de novo um caminho só: fechando $AB$, acende a vermelha; fechando $BC$, acende a azul. Em qualquer combinação, uma única lâmpada acende de cada vez.",
    "Portanto, o circuito que satisfaz a necessidade do garoto é o da **alternativa D**."
  ],
  "92021104": [
    "Imagine dois corredores idênticos saindo do repouso até a mesma velocidade final: quem chega lá em menos tempo precisou entregar a mesma energia em menos tempo, ou seja, com mais 'força de entrega' por segundo.",
    "É exatamente a situação dos dois motores: mesmo carro, mesma massa, mesma variação de velocidade, de $0$ a $100\\ \\text{km/h}$. A variação de energia cinética, $\\Delta E_c=\\frac{mv^2}{2}-0$, é a mesma nas duas versões.",
    "O que muda é o tempo: o motor a álcool faz isso em $12{,}9\\ \\text{s}$, contra $13{,}4\\ \\text{s}$ do a gasolina. Potência é energia entregue por tempo, $P=\\frac{\\Delta E_c}{\\Delta t}$.",
    "Mesma energia em tempo menor significa maior taxa de variação da energia cinética e, portanto, maior potência para a versão a álcool. A velocidade máxima um pouco maior da gasolina não entra nessa conta, pois não sabemos em quanto tempo ela é atingida.",
    "Logo, a maior potência é a do motor a álcool: **alternativa C**."
  ],
  "92021099": [
    "Pense no eletrocardiograma como a partitura de um tambor: cada pico alto é uma batida, e o que importa é o tempo entre um pico e o próximo, como o intervalo entre duas batidas do coração.",
    "Na grade do gráfico, cada quadradinho vale $0{,}2\\ \\text{s}$, como indica a marca abaixo do traçado. Contando do pico destacado até o pico seguinte, são $5$ quadradinhos.",
    "O período de uma batida é, então, $T=5\\cdot0{,}2=1{,}0\\ \\text{s}$: uma batida por segundo.",
    "Passando para o minuto, $1$ batida por segundo vezes $60$ segundos dá $60$ batimentos por minuto, ou seja, $f=\\frac{1}{T}=1\\ \\text{Hz}=60\\ \\text{bpm}$.",
    "Portanto, o paciente tinha $60$ batimentos por minuto: **alternativa B**."
  ],
  "92021096": [
    "Pense na bateria como um tanque e no desempenho como o consumo: se o carro faz $5{,}0\\ \\text{km}$ com cada $\\text{kWh}$, percorrer $110\\ \\text{km}$ gastou $\\frac{110}{5{,}0}=22\\ \\text{kWh}$ de energia.",
    "Agora pense no carregador como uma torneira enchendo esse tanque: a 'vazão' de energia é a potência, $P=Ui=220\\cdot20=4\\,400\\ \\text{W}=4{,}4\\ \\text{kW}$.",
    "Tempo de enchimento é o total dividido pela vazão: $t=\\frac{E}{P}=\\frac{22\\ \\text{kWh}}{4{,}4\\ \\text{kW}}=5{,}0\\ \\text{h}$.",
    "Confira as unidades: $\\text{kWh}$ dividido por $\\text{kW}$ sobra hora, como deve ser.",
    "Logo, são necessárias $5{,}0$ horas de recarga: **alternativa D**."
  ],
  "92021093": [
    "Imagine o alcoolômetro como uma boia com régua: ele flutua na mistura e a marca que fica na superfície indica o teor. Se o líquido fica 'mais ralo', a boia afunda um pouco mais e a leitura muda, mesmo sem mudar a quantidade de álcool.",
    "É isso que o aquecimento faz: como quase todo material, a mistura álcool-água se dilata ao esquentar, ocupando mais volume com a mesma massa. Volume maior com a mesma massa significa densidade menor, $d=\\frac{m}{V}$.",
    "Com a densidade menor, o empuxo sobre a parte submersa diminui e o instrumento afunda mais, indicando um teor aparente maior que o real. Por isso a tabela corrige para baixo: a $25\\ ^\\circ\\text{C}$, a leitura $35\\ ^\\circ\\text{GL}$ corresponde a $33{,}0\\ ^\\circ\\text{GL}$ reais.",
    "Repare que não houve reação química nem mudança de concentração: foi só o volume dos materiais que mudou com a temperatura, e a escala, aferida a $20\\ ^\\circ\\text{C}$, precisa de correção.",
    "Portanto, a correção é necessária pela mudança do volume dos materiais por dilatação: **alternativa C**."
  ],
  "92020135": [
    "Imagine encolher a torre como numa fotocopiadora: cada comprimento vira $\\dfrac{1}{100}$ do original, mas massa e área não encolhem do mesmo jeito, porque dependem de quantas dimensões estão envolvidas.",
    "A massa acompanha o volume, que tem três dimensões: $M_{\\text{modelo}}=M_{\\text{torre}}\\cdot\\left(\\dfrac{1}{100}\\right)^3=\\dfrac{M_{\\text{torre}}}{10^6}$. Já a área da base tem duas dimensões: $A_{\\text{modelo}}=\\dfrac{A_{\\text{torre}}}{100^2}=\\dfrac{A_{\\text{torre}}}{10^4}$.",
    "A pressão na fundação é o peso dividido pela área, $P=\\dfrac{Mg}{A}$; no modelo, o numerador encolheu $10^6$ vezes e o denominador só $10^4$, então a pressão do modelo é $\\dfrac{10^4}{10^6}=\\dfrac{1}{100}$ da pressão da torre real.",
    "Ou seja, $\\dfrac{P_{\\text{torre}}}{P_{\\text{modelo}}}=100=10^2$: a torre de verdade 'aperta' a fundação cem vezes mais que a miniatura, mesmo sendo feita do mesmo material.",
    "Logo, a razão entre as pressões é $10^2$: **alternativa C**."
  ],
  "92020134": [
    "Imagine o bolsão de ar como uma bolha presa no fundo: o ar dentro dele está apertado pela coluna de água acima, e a interface entre a água e o ar está a $50\\ \\text{m}$ de profundidade, como mostra a figura (os $30\\ \\text{m}$ são distância horizontal, que não entra na conta).",
    "Cada metro de água acrescenta $\\rho g=1000\\cdot10=10\\,000\\ \\text{Pa}$ de pressão; em $50\\ \\text{m}$, o excesso sobre a pressão atmosférica é $\\Delta p=\\rho g h=1000\\cdot10\\cdot50=500\\,000\\ \\text{Pa}=500\\ \\text{kPa}$.",
    "É essa variação de pressão, de $500\\ \\text{kPa}$, que o corpo do mergulhador precisa desfazer aos poucos ao voltar à superfície.",
    "Lendo o gráfico do tempo de descompressão em função da variação de pressão, para $\\Delta p=500\\ \\text{kPa}$ o tempo recomendado é de $60\\ \\text{min}$.",
    "Portanto, o tempo de descompressão é de $60$ minutos: **alternativa C**."
  ],
  "92020133": [
    "Pense na geladeira como uma 'bomba de calor': ela retira calor de dentro e o joga para fora, no condensador (a grade atrás do aparelho), onde o gás refrigerante precisa esfriar e voltar a virar líquido.",
    "Para o gás liquefazer no condensador, ele precisa estar mais quente que o ambiente, para o calor fluir dele para o ar ao redor, como uma xícara quente esfriando na mesa.",
    "Se o ambiente ao redor está quente — perto do fogão ou sob o Sol —, essa 'descida' de temperatura fica mais difícil: para continuar rejeitando calor, o compressor precisa comprimir o gás a pressões e temperaturas ainda maiores.",
    "Comprimir mais exige mais trabalho do compressor, e é esse trabalho extra que aparece na conta de energia.",
    "Logo, o consumo aumenta porque a liquefação do refrigerante no condensador exige mais trabalho do compressor: **alternativa D**."
  ],
  "92020131": [
    "Imagine o espectro da luz solar como um arco-íris esticado: o prisma separa as cores do violeta ao vermelho, mas a luz não acaba no vermelho — além dele continua o infravermelho, invisível aos nossos olhos.",
    "Foi isso que Herschel percebeu: o termômetro colocado além da faixa vermelha, onde não se via luz nenhuma, era o que mais esquentava, revelando essa radiação invisível que carrega muito calor.",
    "Na figura, o espectro visível vai do vermelho, à esquerda, ao violeta, à direita, sobre os recipientes B a E; o recipiente A fica fora do visível, justamente do lado do vermelho, onde incide o infravermelho.",
    "Como é o infravermelho que mais aquece, a água do recipiente A terá o maior aumento de temperatura.",
    "Portanto, o recipiente de maior temperatura é o A: **alternativa A**."
  ],
  "92020130": [
    "Pense no gerador como uma bomba de elétrons movida pelo ímã girando: a cada volta, o fluxo magnético através das bobinas cresce e diminui, e é essa variação que empurra as cargas e gera a diferença de potencial.",
    "A lei de Faraday traduz a ideia: a força eletromotriz induzida é proporcional à rapidez com que o fluxo muda, $|\\varepsilon|=\\left|\\dfrac{\\Delta\\Phi_B}{\\Delta t}\\right|$. Não basta o fluxo ser grande; ele precisa variar depressa.",
    "Se o eixo passa a girar mais rápido, o mesmo fluxo varia num intervalo de tempo menor, a razão $\\dfrac{\\Delta\\Phi_B}{\\Delta t}$ aumenta e a diferença de potencial nos terminais cresce — é o aumento inesperado percebido pelo operador.",
    "Área das bobinas e intensidade do campo são características construtivas da máquina, que não mudam de repente durante o funcionamento; o que muda é a velocidade de rotação.",
    "Logo, o aumento vem da maior rapidez de variação do fluxo, pelo aumento da velocidade angular: **alternativa D**."
  ],
  "92020125": [
    "Na tirinha, o gato se esfrega na calça e depois fica com os pelos arrepiados: é o atrito entre os pelos e o tecido que eletriza os dois, como esfregar um balão no cabelo.",
    "O que se move nesse esfrega-esfrega são os elétrons, as partículas leves e móveis dos átomos; os prótons ficam presos no núcleo e não são transferidos, nem novas partículas são criadas.",
    "Ao perder ou ganhar elétrons, os pelos ficam todos com carga de mesmo sinal, e cargas iguais se repelem: é por isso que os pelos se afastam uns dos outros e o gato fica 'armado'.",
    "Portanto, a eletrização ocorre pela movimentação de elétrons entre a calça e os pelos do gato: **alternativa D**."
  ],
  "92020122": [
    "Imagine a viagem em duas partes: primeiro o carro 'embala', acelerando, e depois segue em velocidade de cruzeiro. A velocidade final é $72\\ \\text{km/h}=20\\ \\text{m/s}$, atingida com aceleração de $1\\ \\text{m/s}^2$ em $t=\\dfrac{20}{1}=20\\ \\text{s}$.",
    "Nesses $20\\ \\text{s}$ de aceleração, ele percorre $\\Delta s=\\dfrac{at^2}{2}=\\dfrac{1\\cdot20^2}{2}=200\\ \\text{m}$; daí em diante, anda $20\\ \\text{m}$ a cada segundo.",
    "O semáforo A está a $500\\ \\text{m}$ e deve abrir quando o carro estiver $100\\ \\text{m}$ antes dele, ou seja, após percorrer $400\\ \\text{m}$: são os $200\\ \\text{m}$ acelerando ($20\\ \\text{s}$) mais $200\\ \\text{m}$ a $20\\ \\text{m/s}$ ($10\\ \\text{s}$), total $30\\ \\text{s}$.",
    "Para B, o ponto de abertura fica a $900\\ \\text{m}$ percorridos: $20\\ \\text{s}$ de aceleração mais $\\dfrac{700}{20}=35\\ \\text{s}$ de cruzeiro, total $55\\ \\text{s}$. Para C, são $1400\\ \\text{m}$: $20+\\dfrac{1200}{20}=80\\ \\text{s}$.",
    "Logo, A, B e C devem abrir após $30\\ \\text{s}$, $55\\ \\text{s}$ e $80\\ \\text{s}$: **alternativa D**."
  ],
  "92020113": [
    "Pense na proveta como uma régua de volume: cada moeda mergulhada empurra a água para cima exatamente pelo seu próprio volume, como o corpo na banheira faz o nível subir.",
    "Lendo os níveis — $5$, $7$, $10$, $12$ e $16\\ \\text{mL}$ — os volumes deslocados são: A desloca $7-5=2\\ \\text{cm}^3$, B desloca $10-7=3\\ \\text{cm}^3$, C desloca $12-10=2\\ \\text{cm}^3$ e D desloca $16-12=4\\ \\text{cm}^3$.",
    "A densidade de cada uma é massa dividida por esse volume, $d=\\dfrac{m}{V}$: A tem $\\dfrac{26}{2}=13\\ \\text{g/cm}^3$, B tem $\\dfrac{27}{3}=9\\ \\text{g/cm}^3$, C tem $\\dfrac{10}{2}=5\\ \\text{g/cm}^3$ e D tem $\\dfrac{36}{4}=9\\ \\text{g/cm}^3$.",
    "Como o cobre puro tem densidade próxima de $9\\ \\text{g/cm}^3$, só B e D batem com esse valor; A é densa demais e C, leve demais para serem cobre puro.",
    "O investidor adquiriu as moedas B e D: **alternativa D**."
  ],
  "92020112": [
    "Imagine a carroceria metálica do carro como uma gaiola: quando um raio atinge o carro, as cargas se espalham pela superfície externa do metal, como água escorrendo por fora de um guarda-chuva.",
    "Dentro de um condutor fechado, esse rearranjo de cargas na superfície cancela o campo elétrico no interior: $\\vec E=\\vec 0$ lá dentro, mesmo com o raio descarregando por fora.",
    "É o efeito conhecido como blindagem eletrostática (gaiola de Faraday): a corrente do raio percorre a lataria e segue para o solo, sem passar pelos ocupantes.",
    "Não é o isolamento dos pneus que protege — a tensão de um raio atravessaria essa borracha facilmente —, e sim a carcaça metálica ao redor de quem está dentro.",
    "Portanto, a proteção é a blindagem pela carcaça metálica: **alternativa C**."
  ],
  "92020109": [
    "Pense na cavidade como um tubo de órgão fechado no fundo: o som só 'encaixa' bem, ressoando, quando cabem no tubo um quarto de onda, três quartos, cinco quartos... só múltiplos ímpares de $\\dfrac{\\lambda}{4}$.",
    "Com profundidade $L=30\\ \\text{m}$ e velocidade do som $v=360\\ \\text{m/s}$, a frequência mais baixa possível (fundamental) seria $f_1=\\dfrac{v}{4L}=\\dfrac{360}{120}=3\\ \\text{Hz}$.",
    "As ressonâncias permitidas são os múltiplos ímpares disso: $3, 9, 15, \\ldots$ Hz, sempre de $6\\ \\text{Hz}$ em $6\\ \\text{Hz}$, que é o espaçamento $\\Delta f=\\dfrac{v}{2L}=\\dfrac{360}{60}=6\\ \\text{Hz}$ entre ressonâncias consecutivas.",
    "A frequência medida, $135\\ \\text{Hz}$, é um desses múltiplos ímpares ($135=45\\cdot3$); a próxima é somar o espaçamento: $135+6=141\\ \\text{Hz}$.",
    "Logo, a próxima ressonância será de $141\\ \\text{Hz}$: **alternativa C**."
  ],
  "92020108": [
    "Imagine a bolinha com dois movimentos acontecendo ao mesmo tempo, como andar numa esteira enquanto desce de elevador: para a frente, ela segue com a velocidade $V_0$ que já tinha; para baixo, a gravidade a acelera a partir do repouso.",
    "Na horizontal não há força empurrando nem freando (desprezando o ar), então o avanço é uniforme: $x=V_0t$, passos iguais em tempos iguais.",
    "Na vertical, a queda é acelerada: $y=\\dfrac{gt^2}{2}$, ou seja, a bolinha desce cada vez mais rápido, e os 'passos' para baixo vão ficando maiores.",
    "Juntando os dois, a trajetória começa quase horizontal, saindo da mesa, e vai encurvando para baixo cada vez mais inclinada: é uma parábola com a concavidade para baixo, não uma reta nem uma queda vertical de desenho animado.",
    "Essa é a trajetória da figura D: **alternativa D**."
  ],
  "92020106": [
    "Pense na carga da bateria como um tanque que esvazia aos poucos: se $60\\ \\text{Ah}$ se esgotam em cinco dias, a 'torneira' da fuga tem vazão constante igual à carga dividida pelo tempo.",
    "Cinco dias são $5\\cdot24=120\\ \\text{h}$, então a corrente de fuga é $I=\\dfrac{Q}{\\Delta t}=\\dfrac{60\\ \\text{Ah}}{120\\ \\text{h}}=0{,}5\\ \\text{A}$.",
    "Para medir corrente, o amperímetro precisa ficar no caminho dela, em série com o circuito do veículo, como um pedágio por onde toda a corrente de fuga é obrigada a passar; ligado em paralelo com a bateria, ele fecharia um curto-circuito.",
    "O esquema que coloca o amperímetro em série, entre a bateria e o circuito do veículo, marcando $0{,}5\\ \\text{A}$, é o da figura B.",
    "Portanto: **alternativa B**."
  ],
  "92020101": [
    "Imagine o aquário como uma garrafa térmica imperfeita que vai 'vazando' calor para o ambiente: o aquecedor de $50\\ \\text{W}$ foi dimensionado justamente para repor esse vazamento, então a taxa de perda de calor é de $50\\ \\text{W}$.",
    "Desligando o aquecedor por $1\\ \\text{h}=3600\\ \\text{s}$, a energia perdida é $Q=Pt=50\\cdot3600=180\\,000\\ \\text{J}=180\\ \\text{kJ}$.",
    "Agora pense em quanta água precisa esfriar: são $50\\ \\text{L}$, e com densidade $1\\ \\text{kg/L}$ a massa é $m=50\\ \\text{kg}$. Para baixar $1\\ ^\\circ\\text{C}$ dessa massa são necessários $mc=50\\cdot4{,}0=200\\ \\text{kJ}$.",
    "A queda de temperatura é a razão entre o calor perdido e esse 'custo por grau': $\\Delta T=\\dfrac{Q}{mc}=\\dfrac{180}{200}=0{,}9\\ ^\\circ\\text{C}$.",
    "Logo, a redução é de aproximadamente $0{,}9\\ ^\\circ\\text{C}$: **alternativa C**."
  ],
  "92020096": [
    "Pense nos quatro resistores em série como quatro degraus iguais de uma escada de tensão: a fonte de $12\\ \\text{V}$ é repartida igualmente entre eles, então cada degrau 'desce' $\\dfrac{12}{4}=3\\ \\text{V}$.",
    "Tomando o ponto E como referência (o lado negativo), os potenciais sobem de degrau em degrau: D está a $3\\ \\text{V}$, C a $6\\ \\text{V}$, B a $9\\ \\text{V}$ e A a $12\\ \\text{V}$ em relação a E.",
    "O equipamento precisa de $9{,}0\\ \\text{V}$, ou seja, deve ser ligado entre B e E, onde a diferença de potencial é exatamente $9\\ \\text{V}$.",
    "A corrente nele é a que atravessa sua resistência interna de $10\\ \\text{k}\\Omega=10\\,000\\ \\Omega$: $I=\\dfrac{U}{R}=\\dfrac{9}{10\\,000}=0{,}0009\\ \\text{A}=0{,}9\\ \\text{mA}$. Repare que os $30\\ \\text{mA}$ das outras alternativas são a corrente nos resistores do divisor, não no equipamento.",
    "Portanto, entre B e E, com $0{,}9\\ \\text{mA}$: **alternativa D**."
  ],
  "92020094": [
    "Imagine duas ondinhas numa piscina se encontrando: se a crista de uma encontra o vale da outra, elas se anulam e a água fica quase parada naquele ponto.",
    "O fone faz exatamente isso com o som: um microfone 'escuta' o ruído de fora e o aparelho gera uma onda sonora invertida, com crista onde o ruído tem vale e vale onde o ruído tem crista.",
    "Somando as duas ondas, o resultado é quase zero: é a interferência destrutiva, $A_{\\text{total}}=A-A=0$ quando as amplitudes são iguais e as fases são opostas.",
    "Isso funciona bem para ruídos regulares e previsíveis, como o ronco contínuo da turbina, porque dá tempo de gerar a onda invertida certinha; já um choro de bebê muda rápido demais.",
    "Logo, o fenômeno é a interferência: **alternativa B**."
  ],
  "92020092": [
    "Pense na panela de pressão como uma panela com uma 'tampa que apita': quando o vapor começa a sair pela válvula, a pressão lá dentro já chegou ao valor de trabalho e a válvula passa a segurar esse valor, soltando o excesso.",
    "Como a pressão fica praticamente fixa, a temperatura de ebulição também fica fixa: é essa temperatura mais alta que cozinha o alimento mais rápido, e ela não sobe só porque a chama está maior.",
    "Com fogo alto depois do apito, o calor extra não esquenta mais a água; ele só transforma mais água em vapor, que escapa pela válvula. É como encher um balde furado mais rápido: o nível não sobe, só se gasta mais água.",
    "Abaixando o fogo, mantém-se a mesma pressão e a mesma temperatura de cozimento, apenas repondo o calor que se perde.",
    "Portanto, evita-se o consumo de gás desnecessário: **alternativa E**."
  ],
  "92019135": [
    "Imagine a câmera do vant como uma lanterna apontada para o chão, abrindo um cone de $90^\\circ$: a 'mancha' iluminada no solo é a fotografia, e fotos vizinhas precisam se sobrepor um pouco, como telhas num telhado, para não deixar buracos no mapa.",
    "Com abertura de $90^\\circ$, cada lado do cone faz $45^\\circ$ com a vertical. Voando a $H=1\\,000\\ \\text{m}$, a meia-largura da foto no solo é $H\\operatorname{tg}45^\\circ=1\\,000\\cdot1=1\\,000\\ \\text{m}$, então cada imagem cobre $2\\,000\\ \\text{m}$ no sentido do voo.",
    "Com $20\\%$ de sobreposição frontal, o vant só pode avançar os outros $80\\%$ dessa cobertura entre uma foto e outra: $\\Delta S=0{,}80\\cdot2\\,000=1\\,600\\ \\text{m}$, como andar dando passos menores que o comprimento do pé para as pegadas se sobreporem.",
    "A $50\\ \\text{m/s}$, o tempo para percorrer esse avanço é $\\Delta t=\\dfrac{\\Delta S}{v}=\\dfrac{1\\,600}{50}=32\\ \\text{s}$.",
    "Logo, o intervalo entre imagens consecutivas é de $32$ segundos: **alternativa B**."
  ],
  "92019132": [
    "Imagine duas mangueiras de jardim cruzando os jatos de água: os jatos se atravessam e se atrapalham, respingando para todo lado. Huygens observa que com a luz isso não acontece: feixes vindos de direções opostas se cruzam sem se perturbar.",
    "Se a luz fosse um enxame de partículas materiais, como flechas ou balas lançadas do objeto até nós, essas partículas colidiriam ao se cruzar, do mesmo jeito que os jatos de água se atrapalham.",
    "Como os feixes se atravessam livremente, a luz não pode ser transporte de matéria: ela se comporta como uma onda, e ondas podem se cruzar e seguir adiante sem se destruir.",
    "É exatamente a concepção de Newton que está sendo contestada: o modelo corpuscular, que descreve a luz como um feixe de partículas.",
    "Portanto: **alternativa C**."
  ],
  "92019131": [
    "Imagine o papel de filtro como um feixe de canudinhos microscópicos grudados uns nos outros: dentro de um canudo bem fino, a água sobe sozinha um pouquinho, puxada pela atração entre o líquido e as paredes do tubo.",
    "Nos poros do papel acontece o mesmo, em escala ainda menor: a tensão superficial e a adesão do etanol às fibras do papel puxam o líquido para cima pelos canalículos, vencendo a gravidade, como uma esponja que 'bebe' o líquido derramado.",
    "Esse fenômeno tem nome próprio: capilaridade. Quanto mais finos os poros, mais alto o líquido consegue subir, $h\\propto\\dfrac{1}{r}$.",
    "Não é evaporação, nem reação química, nem diferença de densidades: é o líquido sendo puxado pelos poros finos do papel.",
    "Portanto, o movimento é explicado pela capilaridade nos poros do papel: **alternativa D**."
  ],
  "92019129": [
    "Imagine olhar através de uma lente de óculos bem nas bordas: a imagem sai torta e borrada, porque os raios que passam longe do centro são desviados de forma irregular. Já olhando bem pelo centro da lente, a visão fica nítida.",
    "Debaixo d'água, o problema é parecido: a água tem índice de refração próximo ao da córnea, então o olho perde boa parte do seu poder de focalizar, e os raios que entram longe do eixo óptico são refratados com desvio exagerado, borrando a imagem na retina.",
    "Ao reduzir a pupila, os moken fazem o mesmo que olhar pelo centro da lente: só passam os raios quase paralelos ao eixo óptico, os chamados raios paraxiais.",
    "Esses raios sofrem um desvio bem menor e mais regular ao serem refratados no interior do olho, formando uma imagem mais nítida, mesmo com menos luz entrando.",
    "Portanto, a acuidade melhora pela diminuição do desvio dos feixes refratados: **alternativa D**."
  ],
  "92019124": [
    "Imagine o calor como a água de uma caixa que vaza: ele sempre escapa do lugar quente para o frio, e o que chamamos de 'frio' não é uma coisa que entra, é só a falta desse calor, como a escuridão é a falta de luz.",
    "Por isso, a porta fechada não 'impede a entrada do frio' nem aquece a casa: ela apenas dificulta a fuga do calor interno para o exterior, como tampar a caixa que vaza.",
    "Com os cobertores acontece o mesmo: a lã não produz calor algum, ela só funciona como isolante térmico, retardando a perda do calor que o próprio corpo produz.",
    "Se cobertor aquecesse por si só, ele esquentaria também um objeto inanimado enrolado nele, o que não acontece: ele só conserva o calor de quem já está quente.",
    "Logo, porta e cobertores minimizam a perda de calor pela casa e pelos corpos: **alternativa C**."
  ],
  "92019122": [
    "Imagine o calor atravessando as paredes da caixa como água vazando por uma peneira: quanto maior a área da peneira e mais 'aberta' a malha (a condutividade $k$), mais calor entra para derreter o gelo. A taxa de entrada é $\\Phi=\\dfrac{kA\\Delta T}{e}$.",
    "Primeiro, as áreas. A caixa A é um cubo de $40\\ \\text{cm}$: $A_A=6\\cdot40\\cdot40=9\\,600\\ \\text{cm}^2$. A caixa B, de $60\\times40\\times40\\ \\text{cm}$, tem $A_B=2(60\\cdot40+60\\cdot40+40\\cdot40)=12\\,800\\ \\text{cm}^2$, ou seja, uma área $\\dfrac{12\\,800}{9\\,600}=\\dfrac43$ vezes maior.",
    "Como a espessura e a diferença de temperatura são as mesmas, o calor que entra em cada caixa é proporcional a $kA$. O gelo derretido mede esse calor: em B derreteu o dobro, logo entrou o dobro de calor, $k_BA_B=2k_AA_A$.",
    "Isolando a razão pedida: $\\dfrac{k_A}{k_B}=\\dfrac{A_B}{2A_A}=\\dfrac{12\\,800}{2\\cdot9\\,600}=\\dfrac23\\approx0{,}67$. Repare que B derreteu mais gelo em parte por ser maior; corrigindo a área, o material de A isola melhor.",
    "Portanto, $\\dfrac{k_A}{k_B}\\approx0{,}67$: **alternativa B**."
  ],
  "92019120": [
    "Imagine a Terra girando sob o foguete como uma esteira rolante gigante: os fragmentos orbitavam no mesmo sentido dessa esteira, de oeste para leste, mas muito mais rápido que ela.",
    "Um objeto em órbita baixa dá uma volta completa em cerca de uma hora e meia, enquanto a Terra leva $24\\ \\text{h}$ para girar uma vez. Em termos de velocidade angular, $\\omega=\\dfrac{2\\pi}{T}$, o período bem menor do foguete significa $\\omega_{\\text{foguete}}>\\omega_{\\text{Terra}}$.",
    "É por isso que poucos minutos faziam tanta diferença: nesse intervalo curto, a posição relativa entre os fragmentos e a superfície já muda o bastante para deslocar o ponto de queda do oceano para a área urbana do Rio.",
    "Se as velocidades angulares fossem iguais, os fragmentos acompanhariam o mesmo ponto da superfície e o local da queda não mudaria com alguns minutos de atraso.",
    "Logo, a velocidade angular do foguete era superior à da Terra e no mesmo sentido: **alternativa B**."
  ],
  "92019117": [
    "Imagine a atleta sobre a fita como uma roupa pesada pendurada num varal quase reto: como a fita está só $10^\\circ$ inclinada, cada lado precisa puxar com uma força enorme para que a componente vertical desse puxão, que é só uma fraçãozinha dele, consiga sustentar o peso.",
    "O peso da atleta é $P=mg=80\\cdot10=800\\ \\text{N}$, e ele é dividido entre os dois lados da fita. De cada lado, só a componente vertical da tração, $T\\operatorname{sen}10^\\circ$, ajuda a segurar a atleta.",
    "No equilíbrio, as duas componentes verticais somam o peso: $2T\\operatorname{sen}10^\\circ=P$, ou seja, $2\\cdot T\\cdot0{,}17=800$.",
    "Isolando, $T=\\dfrac{800}{0{,}34}\\approx2\\,353\\ \\text{N}\\approx2{,}4\\times10^3\\ \\text{N}$: quase três vezes o peso da atleta, porque a fita quase horizontal 'desperdiça' a maior parte da tração na direção horizontal.",
    "É essa tração que a fita exerce em cada árvore: **alternativa D**."
  ],
  "92019113": [
    "Pense na castanha como uma 'bateria' de energia química: a tabela diz que $10\\ \\text{g}$ guardam $70\\ \\text{kcal}$. Queimando só $2{,}5\\ \\text{g}$, que é um quarto da porção, liberamos um quarto dessa energia: $\\dfrac{70}{4}=17{,}5\\ \\text{kcal}=17\\,500\\ \\text{cal}$.",
    "Mas nem tudo vira aquecimento da água: parte escapa para o ar e para o recipiente. Como só $50\\%$ foi aproveitado, o calor útil é metade: $Q=0{,}50\\cdot17\\,500=8\\,750\\ \\text{cal}$.",
    "Esse calor se espalha pelos $350\\ \\text{g}$ de água. Como cada grama de água precisa de $1\\ \\text{cal}$ para subir $1\\ ^\\circ\\text{C}$, a elevação de temperatura é $\\Delta T=\\dfrac{Q}{mc}=\\dfrac{8\\,750}{350\\cdot1}=25\\ ^\\circ\\text{C}$.",
    "Somando à temperatura inicial de $20\\ ^\\circ\\text{C}$, a água termina a $20+25=45\\ ^\\circ\\text{C}$.",
    "Portanto: **alternativa C (45)**."
  ],
  "92019109": [
    "Imagine o íon como um pião avançando em espiral: ele gira em círculos no plano $yz$ enquanto desliza ao longo do eixo $x$, desenhando uma hélice. O segredo do aparelho é que o ritmo desse giro não depende da velocidade de lançamento, só da carga, do campo e da massa.",
    "No giro, a força magnética faz o papel de força centrípeta, puxando o íon para o centro do círculo: $qvB=\\dfrac{mv^2}{R}$. Cancelando a velocidade, sobra a velocidade angular do giro, $\\omega=\\dfrac{v}{R}=\\dfrac{qB}{m}$.",
    "Uma volta completa leva um período $T=\\dfrac{2\\pi}{\\omega}=\\dfrac{2\\pi m}{qB}$: íon mais pesado gira mais devagar e demora mais por volta, como um carrossel carregado.",
    "Se o tempo de voo para $N$ voltas é $t$, então $t=NT=\\dfrac{2\\pi Nm}{qB}$. Isolando a massa, $m=\\dfrac{qBt}{2\\pi N}$.",
    "Portanto, a massa do íon é $m=\\dfrac{qBt}{2\\pi N}$: **alternativa A**."
  ],
  "92019107": [
    "Imagine o tijolo chegando ao capacete como um carro que precisa parar: primeiro calculamos a velocidade com que ele chega. Caindo de $5\\ \\text{m}$, ele ganha $v=\\sqrt{2gh}=\\sqrt{2\\cdot10\\cdot5}=10\\ \\text{m/s}$, como se viesse a $36\\ \\text{km/h}$.",
    "Para parar, é preciso 'apagar' a quantidade de movimento dele, $Q=mv=2{,}5\\cdot10=25\\ \\text{kg}\\cdot\\text{m/s}$. O capacete faz isso espalhando o empurrão ao longo de $0{,}5\\ \\text{s}$, como um colchão que amortece a queda.",
    "O empurrão total é o impulso, $I=F_{\\text{méd}}\\Delta t$, e ele deve igualar a variação da quantidade de movimento: $F_{\\text{méd}}=\\dfrac{mv}{\\Delta t}=\\dfrac{25}{0{,}5}=50\\ \\text{N}$.",
    "O peso de um tijolo é $P=mg=2{,}5\\cdot10=25\\ \\text{N}$. Comparando, $\\dfrac{50}{25}=2$: a força impulsiva média equivale ao peso de dois tijolos.",
    "Portanto: **alternativa A (2)**."
  ],
  "92019100": [
    "Pense nos dois pneus como balões de larguras diferentes sustentando o ciclista: o pneu estreito da bicicleta de corrida precisa estar bem mais 'duro' para não amassar até o aro, enquanto o pneu largo do passeio pode trabalhar mais macio, espalhando o peso numa área maior.",
    "É exatamente isso que a observação mostra: sob os mesmos esforços, o pneu de A deforma muito menos, sinal de que o ar lá dentro empurra com mais força por área, ou seja, a pressão de calibração de A é maior: $p_A>p_B$.",
    "Já a quantidade de ar é outra história: a massa de ar comprimido é proporcional ao volume do pneu, $m\\propto V$, e o pneu estreito de A tem volume menor que o largo de B.",
    "Menos volume, menos ar guardado: $m_A<m_B$, mesmo com a pressão maior, porque pressão mede o 'aperto' do ar, não a quantidade dele.",
    "Portanto, $p_A>p_B$ e $m_A<m_B$: **alternativa B**."
  ],
  "92019097": [
    "Imagine o disco de Maxwell como um ioiô que, ao descer, troca altura por giro: a energia que ele tinha guardada por estar alto vai virando energia de rotação, como uma moeda que cai rolando cada vez mais rápido.",
    "Primeiro, de que altura ele realmente desce? A haste tem $A=410\\ \\text{mm}=0{,}410\\ \\text{m}$ e, no ponto mais baixo, o topo do disco está a $\\dfrac13$ dessa altura do chão. Ou seja, o disco desceu $\\Delta h=A-\\dfrac{A}{3}=\\dfrac{2A}{3}=\\dfrac{2\\cdot0{,}410}{3}\\approx0{,}273\\ \\text{m}$.",
    "A energia potencial perdida nessa descida é o 'orçamento' total da troca: $\\Delta E_p=mg\\Delta h=0{,}030\\cdot10\\cdot0{,}273\\approx8{,}2\\times10^{-2}\\ \\text{J}$.",
    "Como o sistema é conservativo e a velocidade de translação do centro de massa é desprezível, praticamente todo esse orçamento vira energia cinética de rotação no ponto mais baixo: $E_{c,\\text{rot}}\\approx mg\\Delta h$.",
    "Logo, $E_{c,\\text{rot}}\\approx 8{,}20\\times10^{-2}\\ \\text{J}$: **alternativa B**."
  ],
  "92019095": [
    "Imagine a cerca como uma antena comprida estendida sob a linha de alta tensão: o campo magnético variável da rede 'sacode' as cargas do arame, do mesmo jeito que um ímã em movimento induz corrente numa bobina, e o arame fica energizado mesmo sem tocar em fio algum.",
    "O choque acontece porque o arame fica a um potencial diferente do solo: ao tocar nele, a pessoa vira o caminho para essa carga escoar para a terra, como uma ponte entre dois níveis diferentes de água.",
    "A solução é dar a esse escoamento um caminho permanente e seguro, ligando o arame diretamente à terra: assim o potencial da cerca fica preso ao do solo, $V_{\\text{cerca}}\\approx V_{\\text{solo}}$, e não sobra diferença de potencial para empurrar corrente pelo corpo de quem encosta.",
    "Fusíveis e isolantes na rede não resolvem, porque o problema não é contato nem curto-circuito: é indução pelo campo variável, que continua existindo.",
    "Portanto, deve-se fazer o aterramento dos arames da cerca: **alternativa A**."
  ],
  "92019091": [
    "Imagine o cabo mal dimensionado como um pedágio na entrada da casa: antes de a energia chegar aos aparelhos, uma parte da tensão fica 'retida' nesse cabo de $10\\ \\Omega$. Quanto mais aparelhos ligados, mais corrente passa pelo pedágio e maior a parte retida, sobrando menos tensão para a televisão.",
    "As lâmpadas e a TV estão em paralelo, como várias portas abertas lado a lado: cada lâmpada a mais abre um novo caminho para a corrente, e a resistência do conjunto diminui. Com $n$ lâmpadas, $\\dfrac{1}{R_p}=\\dfrac{1}{50}+\\dfrac{n}{200}$, ou seja, $R_p=\\dfrac{200}{4+n}\\ \\Omega$.",
    "A tensão que sobra para a TV é a fração que cabe ao conjunto no divisor formado com o cabo: $V_{TV}=120\\cdot\\dfrac{R_p}{10+R_p}$. Como o divisor nunca entrega mais que os $120\\ \\text{V}$ da rede, o limite de $130\\ \\text{V}$ não é o problema; o perigo é cair abaixo de $90\\ \\text{V}$.",
    "Impondo $V_{TV}\\geq 90\\ \\text{V}$: $\\dfrac{R_p}{10+R_p}\\geq\\dfrac{90}{120}=\\dfrac34$, o que dá $4R_p\\geq 30+3R_p$, isto é, $R_p\\geq 30\\ \\Omega$.",
    "Logo, $\\dfrac{200}{4+n}\\geq 30$, donde $4+n\\leq 6{,}7$ e $n\\leq 2{,}7$: cabem no máximo 2 lâmpadas acesas sem a TV apagar: **alternativa B**."
  ]
};
