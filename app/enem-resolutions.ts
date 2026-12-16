// Resoluções textuais do ENEM: 2024-2009 (247 questões, acervo completo;
// levas 2024-2022, 2021-2019, 2018-2016, 2015-2013 e 2012-2009).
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
  ],
  "92018133": [
    "Imagine trocar as rodas por rodas maiores como calçar sapatos de plataforma: o carro inteiro sobe, e o centro de massa fica mais alto em relação ao chão.",
    "Centro de massa mais alto torna o veículo mais instável nas curvas, como uma caixa alta e estreita tomba mais fácil que uma baixa e larga.",
    "Agora pense no velocímetro: ele não mede a velocidade na rua, ele conta quantas voltas a roda dá e multiplica pela circunferência original. Com a roda maior, cada volta percorre uma distância maior, $\\Delta s=2\\pi R$ por volta.",
    "Como o velocímetro continua 'achando' que a roda é a antiga, ele indica menos do que o carro realmente anda: a velocidade real fica maior que a indicada.",
    "Logo, centro de massa mais alto e mais instável, e velocidade real maior que a do velocímetro: **alternativa A**."
  ],
  "92018131": [
    "Pense em duas empurradas competindo no carro A: a ventoinha joga ar contra a vela e, por reação, empurra o carro para trás; mas o ar que bate na vela empurra a vela, e o carro, para a frente.",
    "Se a vela fosse plana e o ar parasse nela, as duas empurradas se cancelariam. Mas a cartolina é parabólica, como um espelho curvo: ela devolve o ar para trás, e essa devolução dá um empurrão extra na vela, para a frente.",
    "Esse extra é pequeno, porque parte do ar escapa pelas bordas e perde energia no caminho. Resultado: o carro A anda para a direita, no sentido do empurrão da vela, mas devagar.",
    "No carro B, a ventoinha invertida joga o ar para fora, sem vela no caminho para devolver parte do empurrão: a reação atua inteira e o carro acelera mais. Por isso $0<V_A<V_B$.",
    "Portanto: **alternativa B**."
  ],
  "92018128": [
    "Imagine o prisma como uma rampa que desvia a luz para a base: quanto maior o índice de refração, mais forte o desvio. E o enunciado avisa que o índice cresce com a frequência da luz.",
    "Pela escala da figura, a luz azul tem o menor comprimento de onda, logo a maior frequência; a vermelha, o maior comprimento de onda e a menor frequência; a verde fica no meio. Assim, o azul desvia mais, o verde desvia um pouco menos e o vermelho, menos ainda.",
    "Ao emergir da face B, os três raios descem inclinados em direção ao espelho horizontal, com o azul mais inclinado e o vermelho mais 'deitado'.",
    "No espelho, quem chega mais inclinado reflete também mais inclinado para cima, como uma bola quicando: o azul sobe mais íngreme e atinge o filme no ponto mais alto; o vermelho, mais deitado, acerta o ponto mais baixo; o verde fica entre os dois.",
    "Lendo o filme de baixo para cima: vermelha, verde, azul — **alternativa A**."
  ],
  "92018127": [
    "Pense no densímetro como uma boia com régua: quanto mais denso o líquido, mais ele 'segura' a boia para cima, e menos ela afunda. Na água pura, a superfície marca a referência da figura.",
    "Ao dissolver o sal, os íons ocupam os espaços entre as moléculas, então o volume continua sendo $2$ litros, mas a massa aumenta. No recipiente A: $d_A=\\frac{2000+100}{2000}=1{,}05\\ \\text{g/cm}^3$; no B: $d_B=\\frac{2000+200}{2000}=1{,}10\\ \\text{g/cm}^3$.",
    "Como cada divisão da escala vale $5{,}0\\times10^{-2}\\ \\text{g/cm}^3=0{,}05\\ \\text{g/cm}^3$, a solução A está uma divisão acima da água pura e a B, duas divisões acima.",
    "Líquido mais denso, boia mais para fora: em A o densímetro emerge uma marcação em relação à água pura, e em B emerge duas, ficando menos submerso nos dois casos, e ainda menos em B.",
    "Logo, a posição de equilíbrio é a representada em: **alternativa D**."
  ],
  "92018124": [
    "Imagine duas pessoas empurrando um balanço no mesmo ritmo: se empurram juntas, o balanço sobe mais; se uma empurra enquanto a outra puxa, os efeitos se cancelam. Com ondas sonoras acontece o mesmo.",
    "Invertendo a polaridade de uma caixa, o cone dela passa a se mover ao contrário do outro: quando um empurra o ar, o outro puxa. As ondas saem com a mesma frequência, mas em oposição de fase, defasadas de meia oscilação.",
    "Num ponto equidistante dos dois alto-falantes, as ondas chegam ao mesmo tempo e se encontram crista com vale: uma anula a outra. Esse cancelamento é a interferência destrutiva.",
    "Não há curto-circuito, batimento nem reverberação: as frequências continuam iguais, só a fase de uma delas inverteu.",
    "Portanto: **alternativa E**."
  ],
  "92018122": [
    "Imagine dois átomos vizinhos ligados por uma mola torta: existe uma distância 'confortável', $R_0$, em que a energia é mínima; apertar ou esticar além disso custa energia, mas esticar custa cada vez menos, porque a ligação vai afrouxando.",
    "É essa assimetria que a curva da figura mostra: do lado esquerdo ela sobe como uma parede, do lado direito sobe devagar. Ao aquecer, o átomo oscila com mais amplitude, mas 'bate' na parede da esquerda e avança folgado para a direita.",
    "Resultado: a posição média da oscilação, marcada pelos círculos cheios, desloca-se para distâncias maiores conforme a temperatura sobe de $T_1$ a $T_4$.",
    "Se a distância média entre átomos vizinhos aumenta, o sólido inteiro ocupa mais espaço: esse é exatamente o fenômeno da dilatação térmica.",
    "Logo: **alternativa B**."
  ],
  "92018118": [
    "Pense numa alavanca como uma gangorra: quem está mais longe do apoio faz menos força para equilibrar o outro lado. Se a sua mão fica mais perto do apoio que a carga, você precisa empurrar mais forte que o peso da carga.",
    "Na pinça, o apoio fica numa extremidade, os dedos apertam no meio e a ponta que segura o objeto fica na outra extremidade: a força potente atua mais perto do apoio que a força resistente.",
    "Pelo equilíbrio dos torques, $F_{potente}\\cdot d_{potente}=F_{resistente}\\cdot d_{resistente}$; com $d_{potente}<d_{resistente}$, só fecha a conta se $F_{potente}>F_{resistente}$. A pinça troca força por precisão e abertura da ponta.",
    "Nos outros objetos — alicate, quebra-nozes, carrinho de mão e abridor de garrafa — a mão fica mais longe do apoio que a carga, e a força potente sai menor que a resistente.",
    "Portanto, o objeto em que a força potente é maior que a resistente é a pinça: **alternativa A**."
  ],
  "92018117": [
    "Imagine as faixas do sonorizador como as teclas de um piano no chão: cada faixa que a roda atinge produz um 'toque', e a frequência é simplesmente quantos toques acontecem por segundo.",
    "Primeiro, a velocidade em unidades do dia a dia da conta: $108\\ \\text{km/h}=\\frac{108}{3{,}6}=30\\ \\text{m/s}$, ou seja, o carro avança $30$ metros a cada segundo.",
    "Como as faixas estão separadas por $8\\ \\text{cm}=0{,}08\\ \\text{m}$, o número de faixas atingidas por segundo é a distância percorrida dividida pelo espaçamento: $f=\\frac{v}{\\lambda}=\\frac{30}{0{,}08}=375$ toques por segundo.",
    "Toques por segundo é exatamente a definição de hertz, então a vibração percebida é de $375\\ \\text{Hz}$.",
    "Logo: **alternativa C (375 hertz)**."
  ],
  "92018110": [
    "Imagine a resistência como o 'preço' que o resistor cobra por ampère: se a tensão é o total pago e a corrente é a quantidade comprada, o preço unitário é a divisão dos dois.",
    "Traduzindo, $R=\\frac{V}{i}$. Substituindo a equação dada, $R=\\frac{10i+i^2}{i}=10+i$: o $i$ cancela um termo e simplifica o outro.",
    "Repare no que isso significa: a resistência não é fixa, ela cresce junto com a corrente. Quando $i=0$, $R=10\\ \\Omega$; quando $i=7\\ \\text{A}$, $R=10+7=17\\ \\Omega$.",
    "Como $R=10+i$ é uma função do primeiro grau, o gráfico é uma reta crescente que parte de $10\\ \\Omega$ e chega a cerca de $17\\ \\Omega$ em $i=7\\ \\text{A}$ — não é horizontal, como seria num resistor ôhmico comum.",
    "Portanto: **alternativa D**."
  ],
  "92018109": [
    "Pense na potência como o 'ritmo' com que o peixe entrega energia elétrica: voltagem diz o empurrão dado a cada carga, e corrente diz quanta carga passa por segundo. Multiplicando empurrão por fluxo, obtemos a energia entregue por segundo.",
    "Essa ideia vira a fórmula $P=U\\cdot i$. Com os dados do poraquê, $P=600\\ \\text{V}\\cdot 2\\ \\text{A}=1200\\ \\text{W}$.",
    "Comparando com o quadro, $1200\\ \\text{W}$ é exatamente a potência da churrasqueira elétrica; o aspirador, com $600\\ \\text{W}$, entrega só metade disso.",
    "Logo, o equipamento de potência similar à do peixe é a churrasqueira elétrica: **alternativa D (1 200 W)**."
  ],
  "92018106": [
    "Olhe o circuito da figura como um mapa de caminhos: são quatro resistores de $4\\ \\text{k}\\Omega$, dois na coluna da esquerda e dois na da direita, e o toque em A fecha a chave do meio, ligando o ponto A ao meio da coluna esquerda. A chave de B continua aberta.",
    "Com isso, o resistor de baixo da direita fica fora do caminho, como uma rua sem saída: nenhuma corrente passa por ele.",
    "A corrente que sai do polo positivo tem dois caminhos até o meio do circuito: pelo resistor de cima da esquerda ou pelo de cima da direita, chegando a A. Dois resistores iguais lado a lado dividem a dificuldade pela metade: $R=\\frac{4\\cdot 4}{4+4}=2\\ \\text{k}\\Omega$.",
    "Depois desse trecho, todos os caminhos se juntam e a corrente é obrigada a passar pelo resistor de baixo da esquerda, de $4\\ \\text{k}\\Omega$, em série com o conjunto anterior. Em série, as dificuldades se somam: $R_{eq}=2+4=6\\ \\text{k}\\Omega$.",
    "A resistência equivalente com o toque em A é $6{,}0\\ \\text{k}\\Omega$: **alternativa C (6,0 kΩ)**."
  ],
  "92018103": [
    "Imagine beber no canudo como uma queda de braço de pressões: quem empurra o suco para cima não é a sua boca 'puxando', e sim a pressão atmosférica apertando a superfície do suco no copo.",
    "Ao sugar, você diminui a pressão dentro da boca; com a pressão de fora maior que a de dentro, o suco é empurrado canudo acima. É a diferença de pressão que faz o trabalho.",
    "Com um segundo canudo aberto para o ar, o ar entra livremente por ele e repõe a pressão dentro da boca, como um vazamento num pneu que você tenta esvaziar.",
    "Assim, a pressão na boca fica praticamente igual à pressão atmosférica que atua sobre o suco, a diferença some e não há empurrão para fazer o líquido subir.",
    "Portanto: **alternativa E**."
  ],
  "92018098": [
    "Pense na mola comprimida como um cofrinho de energia: quanto mais você aperta, mais energia fica guardada; ao soltar, esse cofrinho paga tudo em movimento do cubo, já que não há atrito no trilho.",
    "O detalhe é que o cofrinho não cresce proporcionalmente ao aperto: a energia elástica é $E_{el}=\\frac{kx^2}{2}$, ou seja, dobrar a deformação $x$ quadruplica a energia guardada.",
    "Do outro lado, a energia do movimento também depende do quadrado: $E_c=\\frac{mv^2}{2}$. Igualando as duas, $\\frac{kx^2}{2}=\\frac{mv^2}{2}$, os quadrados se cancelam e sobra uma relação simples: $v$ é proporcional a $x$.",
    "Se a velocidade precisa ficar quatro vezes maior, a deformação também precisa ficar quatro vezes maior, mantendo a mesma mola. Trocar a mola por outra quatro vezes mais rígida só dobraria a velocidade, porque $v$ cresce com $\\sqrt{k}$.",
    "Logo, manter a mesma mola e aumentar quatro vezes a sua deformação: **alternativa B**."
  ],
  "92018092": [
    "Imagine a bobina da etiqueta como uma anteninha enrolada: ela não tem pilha, então precisa 'roubar' energia da onda de rádio que o leitor emite, como um catavento que só gira quando o vento passa.",
    "A onda de rádio carrega um campo magnético que varia o tempo todo, alternando de sentido milhões de vezes por segundo. É essa variação que importa: campo magnético parado não gera nada numa bobina.",
    "Quando o fluxo magnético através das espiras varia, aparece uma força eletromotriz induzida na bobina, $\\varepsilon=-\\frac{\\Delta\\Phi_B}{\\Delta t}$, e essa tensão faz circular uma corrente que alimenta o microprocessador.",
    "É o mesmo princípio do gerador e do transformador, só que sem fios: a energia vem do campo magnético variável da onda, não de aquecimento nem de ressonância diminuindo.",
    "Portanto, o campo magnético da onda de rádio induz corrente na bobina: **alternativa C**."
  ],
  "92017134": [
    "Pense na ducha como uma chaleira com água passando: a potência é o 'fogo', e para uma mesma vazão, quanto maior o fogo, maior o salto de temperatura $\\Delta T$ da água. Com a mesma vazão, potência e $\\Delta T$ crescem na mesma proporção.",
    "Em símbolos, aquecer a água que passa pede $P=\\dfrac{m}{\\Delta t}c\\Delta T$; fixando a vazão (e portanto a massa por tempo), sobra $P\\propto\\Delta T$. Assim, basta comparar as curvas 1 (morno) e 3 (superquente) numa mesma vazão qualquer.",
    "Escolhendo a vazão de $3\\ \\text{L/min}$, lemos no gráfico $\\Delta T\\approx32\\ ^\\circ\\text{C}$ no superquente e $\\Delta T\\approx12\\ ^\\circ\\text{C}$ no morno.",
    "A razão entre as potências é a razão entre esses saltos: $\\dfrac{P_{\\text{morno}}}{P_{\\text{superquente}}}=\\dfrac{12}{32}=\\dfrac{3}{8}$.",
    "Logo, a potência no morno é $\\dfrac{3}{8}$ da potência no superquente: **alternativa D (3/8)**."
  ],
  "92017130": [
    "Pense na cerca como uma fonte 'fraca de propósito': ela tem tensão altíssima para assustar, mas uma resistência interna enorme funciona como uma torneira quase fechada, limitando a corrente que consegue passar pelo corpo de quem toca.",
    "A corrente máxima segura é $0{,}01\\ \\text{A}$ com $10\\,000\\ \\text{V}$ disponíveis. Pela lei de Ohm, a resistência total do circuito — interna do gerador mais a do corpo — precisa ser $R_{\\text{total}}=\\dfrac{U}{i}=\\dfrac{10\\,000}{0{,}01}=1\\,000\\,000\\ \\Omega$.",
    "O corpo contribui com apenas cerca de $1\\,000\\ \\Omega$ desse total; sobra para a resistência interna do gerador algo como $1\\,000\\,000-1\\,000\\approx999\\,000\\ \\Omega$.",
    "Comparando com os $1\\,000\\ \\Omega$ do corpo, a resistência interna é cerca de mil vezes maior — ou seja, milhares de vezes maior.",
    "Portanto: **alternativa C**."
  ],
  "92017127": [
    "Pense no gerador como uma 'bomba' de tensão: girar a bobina no campo magnético induz uma tensão que cresce com o número de espiras, com a área de cada espira, com o campo e com a rapidez do giro — em símbolos, $V\\propto N\\cdot B\\cdot A\\cdot f$.",
    "Mas há um segundo personagem: a resistência do fio. A corrente de curto-circuito é $i=\\dfrac{V}{R}$, e $R$ cresce com o comprimento do fio enrolado, ou seja, cresce junto com o número de espiras $N$.",
    "Se dobrarmos $f$, $B$ ou $A$, a tensão dobra, mas $R$ continua o mesmo, então a corrente de curto também dobra — não serve.",
    "Se dobrarmos o número de espiras, $V$ dobra e, ao mesmo tempo, o fio fica duas vezes mais longo, dobrando $R$; na razão $i=\\dfrac{V}{R}$, os dois efeitos se cancelam e a corrente fica igual. Dobrar o diâmetro do fio, por sua vez, nem altera $V$.",
    "Portanto, deve-se dobrar o número de espiras: **alternativa A**."
  ],
  "92017125": [
    "Vamos acompanhar os dois carros como num filme em duas cenas: primeiro o segundo de desatenção, depois a frenagem. O motorista atento freia a partir de $14{,}0\\ \\text{m/s}$; o desatento passa $1{,}00\\ \\text{s}$ a mais acelerando antes de frear.",
    "Nesse segundo extra, o carro desatento ainda acelera a $1{,}00\\ \\text{m/s}^2$: ele avança $\\Delta s=14{,}0\\cdot1{,}00+\\dfrac{1{,}00\\cdot1{,}00^2}{2}=14{,}5\\ \\text{m}$ e sua velocidade sobe para $v=14{,}0+1{,}00\\cdot1{,}00=15{,}0\\ \\text{m/s}$.",
    "Agora a frenagem, com desaceleração de $5{,}00\\ \\text{m/s}^2$. Usando $v^2=2a\\Delta s$, o atento para em $\\Delta s=\\dfrac{14{,}0^2}{2\\cdot5{,}00}=\\dfrac{196}{10}=19{,}6\\ \\text{m}$, enquanto o desatento, mais rápido, precisa de $\\Delta s=\\dfrac{15{,}0^2}{10}=22{,}5\\ \\text{m}$ só para frear.",
    "Somando as cenas do desatento: $14{,}5+22{,}5=37{,}0\\ \\text{m}$ até parar, contra $19{,}6\\ \\text{m}$ do atento.",
    "A diferença é $37{,}0-19{,}6=17{,}4\\ \\text{m}$: **alternativa E (17,4 m)**."
  ],
  "92017124": [
    "Pense na criança como um pêndulo vertical: nos pontos mais alto ($h_{\\text{máx}}$) e mais baixo ($h_{\\text{mín}}$) ela para por um instante antes de inverter o movimento, então a energia cinética é zero nos dois extremos do gráfico.",
    "Entre os extremos, ela ganha velocidade ao passar pela região de equilíbrio e perde velocidade ao se afastar dela, de modo que $E_c$ cresce até um máximo e depois diminui — uma curva arredondada, como a de um oscilador, e não retas triangulares.",
    "Detalhe importante: $h=0$ é o equilíbrio da lona vazia. Com o peso da criança, o equilíbrio do conjunto fica um pouco abaixo de zero, e é ali, levemente deslocado para $h<0$, que a velocidade — e portanto $E_c$ — é máxima.",
    "Além disso, o salto para cima é bem maior que o afundamento na lona, ou seja, $|h_{\\text{máx}}|$ é maior que $|h_{\\text{mín}}|$, e a curva se estende mais para a direita.",
    "O esboço com $E_c$ nula nos extremos, máximo arredondado um pouco abaixo de $h=0$ e maior alcance para cima é o da **alternativa C**."
  ],
  "92017123": [
    "Pense no laser como uma luz que precisa 'acertar' só o pelo: ela deve ser bem absorvida pela melanina, que esquenta e lesiona o folículo, mas quase ignorada pelo sangue (oxi-hemoglobina) e pela água dos tecidos vizinhos.",
    "Então procuramos no gráfico um comprimento de onda em que a curva da melanina esteja alta e as outras duas estejam lá embaixo, perto de zero.",
    "Em $400$ e $500\\ \\text{nm}$, a oxi-hemoglobina absorve muito, quase tanto quanto a melanina — o sangue seria atingido junto. Em $900$ e $1\\,100\\ \\text{nm}$, quem cresce é a absorção da água, e a da melanina já caiu bastante.",
    "Em torno de $700\\ \\text{nm}$, a melanina ainda absorve cerca de $37{,}5\\%$, enquanto a oxi-hemoglobina toca o mínimo, praticamente zero, e a água também não absorve nada.",
    "Esse é o comprimento de onda ideal, $700\\ \\text{nm}$: **alternativa B (700)**."
  ],
  "92017113": [
    "Imagine duas ondinhas saindo juntas da entrada, uma por cada caminho do tubo, e se reencontrando na saída: se chegarem 'em passo', somam-se e o som é intenso; se uma chegar meio passo atrasada, o pico de uma encontra o vale da outra e elas se cancelam.",
    "Com os trajetos iguais, elas chegam em passo e o som é máximo, como diz o enunciado. Ao deslizar a parte móvel, o trajeto $ADC$ fica mais longo que o $AEC$: pela figura, um lado mede $40\\ \\text{cm}$ e o outro $30\\ \\text{cm}$, e como o tubo vai e volta, a diferença de caminho é o dobro: $\\Delta=2\\cdot(40-30)=20\\ \\text{cm}$.",
    "O som praticamente some na saída, ou seja, houve cancelamento: a diferença de caminho corresponde a meio comprimento de onda, $\\Delta=\\dfrac{\\lambda}{2}$, logo $\\lambda=2\\cdot20=40\\ \\text{cm}=0{,}40\\ \\text{m}$.",
    "Com a velocidade do som no tubo, $v=\\lambda f$, a frequência é $f=\\dfrac{v}{\\lambda}=\\dfrac{320}{0{,}40}=800\\ \\text{Hz}$.",
    "Portanto, a fonte emite $800\\ \\text{Hz}$: **alternativa C (800)**."
  ],
  "92017111": [
    "O desenho assusta, mas o truque é redesenhar: chame de $L$ o nó da esquerda e de $R$ o da direita, onde a fonte $U$ está ligada, de $T$ o vértice de cima e de $B$ o de baixo. O fusível ideal é só um fio, então o nó de cima dele é o próprio $B$.",
    "Com isso, o resistor de $120\\ \\Omega$ fica ligado entre $L$ e $B$, em paralelo com o de $60\\ \\Omega$ da esquerda embaixo: juntos valem $\\dfrac{60\\cdot120}{60+120}=40\\ \\Omega$. Os resistores de cima ($60$, $60$ e $30\\ \\Omega$) formam outro ramo entre $L$ e $R$ e não interferem na corrente do fusível.",
    "Do nó $B$ até $R$ há o resistor de $40\\ \\Omega$. Então, entre $L$ e $R$, temos $40\\ \\Omega$ (o paralelo) em série com $40\\ \\Omega$: a tensão se divide meio a meio, e $B$ fica com metade de $U$ em relação a $R$.",
    "A corrente do fusível é exatamente a que atravessa o resistor de $120\\ \\Omega$, pois é o único caminho que chega ao topo dele: $i=\\dfrac{U-U/2}{120}=\\dfrac{U}{240}$.",
    "No limite do fusível, $i=500\\ \\text{mA}=0{,}5\\ \\text{A}$, logo $U=240\\cdot0{,}5=120\\ \\text{V}$: **alternativa D (120 V)**."
  ],
  "92017108": [
    "Pense na resistência como a 'dificuldade' que o material impõe à passagem da corrente: quanto maior a tensão necessária para empurrar uma certa corrente, maior é essa dificuldade.",
    "Sem amônia, a polianilina é um resistor ôhmico e o gráfico é uma reta. Escolhendo um ponto fácil de ler, com $3{,}0\\ \\text{V}$ a corrente é $6{,}0\\cdot10^{-6}\\ \\text{A}$.",
    "Traduzindo a ideia de dificuldade: $R=\\dfrac{U}{i}=\\dfrac{3{,}0}{6{,}0\\cdot10^{-6}}=5{,}0\\cdot10^{5}\\ \\Omega$ na ausência de amônia.",
    "Com altas concentrações de amônia, o enunciado diz que essa resistência quadruplica: $R'=4\\cdot5{,}0\\cdot10^{5}=2{,}0\\cdot10^{6}\\ \\Omega$.",
    "Logo, a resistência na presença de amônia vale $2{,}0\\cdot10^{6}\\ \\Omega$: **alternativa E**."
  ],
  "92017103": [
    "Pense na estação como uma casa com caixa-d'água: quando sobra água (vento forte), ela enche a caixa; quando a torneira da rua falha (o vento para), a casa continua abastecida pela reserva guardada.",
    "No esquema, a 'caixa-d'água' é o armazenamento de hidrogênio: a eletricidade excedente das turbinas eólicas é usada na produção de hidrogênio, que fica guardado em tanques.",
    "Sem vento, esse hidrogênio armazenado segue pela válvula de mistura, junta-se ao biogás e alimenta a planta mista de geração de energia.",
    "Na planta mista, a combustão da mistura gera calor e eletricidade, que volta para a rede de distribuição — é a reserva trabalhando no lugar do vento.",
    "Portanto, a cidade continua abastecida porque o hidrogênio produzido e armazenado é utilizado na combustão com o biogás para gerar calor e eletricidade: **alternativa B**."
  ],
  "92017102": [
    "Pense no carbono-14 como um relógio que vai 'apagando' depois da morte: a cada $5\\,730$ anos, metade do que restava desaparece, e as emissões beta caem junto, pela metade.",
    "Primeiro, quanto esse fragmento emitiria se estivesse vivo? São $15$ emissões por minuto para cada grama; com $30\\ \\text{g}$, seriam $15\\cdot30=450$ emissões por minuto, ou $450\\cdot60=27\\,000$ emissões por hora.",
    "A medição encontrou $6\\,750$ emissões por hora. Comparando: $\\dfrac{6\\,750}{27\\,000}=\\dfrac{1}{4}$, ou seja, restou um quarto da emissão original.",
    "Um quarto é metade da metade: o relógio apagou duas vezes. Logo, passaram-se duas meias-vidas: $2\\cdot5\\,730=11\\,460$ anos.",
    "A idade do fóssil é de $11\\,460$ anos: **alternativa C (11 460)**."
  ],
  "92017101": [
    "Imagine o sinal como uma voz que vai enfraquecendo ao longo de um corredor: ele parte com uma intensidade máxima permitida e, quando fica fraco demais, precisa ser 'repetido' por um retransmissor.",
    "O enunciado dá os limites dessa voz: ela pode partir de até $100\\ \\text{dB}$ e precisa ser retransmitida ao cair abaixo de $10\\ \\text{dB}$. Ou seja, ao longo do caminho ela pode perder no máximo $100-10=90\\ \\text{dB}$.",
    "Para ir o mais longe possível, escolhemos o comprimento de onda em que a fibra 'rouba' menos sinal por quilômetro: no gráfico, o vale mais fundo da curva fica perto de $1{,}5\\ \\mu\\text{m}$, com perda de apenas $1\\ \\text{dB/km}$.",
    "Se cada quilômetro consome $1\\ \\text{dB}$ do orçamento de $90\\ \\text{dB}$, a distância máxima é $d=\\dfrac{90\\ \\text{dB}}{1\\ \\text{dB/km}}=90\\ \\text{km}$.",
    "Portanto, o sinal pode viajar até $90\\ \\text{km}$ sem retransmissão: **alternativa D (90)**."
  ],
  "92017099": [
    "Pense em cada lâmpada como um orçamento de energia: o que sai em luz visível ilumina a sala; o que sai em infravermelho (IV) não ilumina nada, só vira calor no ambiente; e o ultravioleta (UV) também não serve para enxergar.",
    "O arquiteto quer, então, a lâmpada cuja área cinza esteja quase toda dentro da faixa do visível, acompanhando a curva pontilhada da sensibilidade do olho, e com o mínimo possível na região do IV.",
    "Olhando os painéis: o tungstênio emite cada vez mais rumo ao IV, o xênon e o mercúrio têm picos fortes no UV e no IV, e o haleto metálico também desperdiça parte no UV.",
    "O LED, ao contrário, concentra a emissão entre cerca de $400$ e $700\\ \\text{nm}$, bem na faixa visível, com praticamente nada no infravermelho.",
    "Boa iluminação sem aquecer o ambiente é o LED: **alternativa E**."
  ],
  "92017097": [
    "Imagine girar um balde com água e areia: ao girar rápido, o material mais pesado é 'jogado' para fora com mais força e se acumula no fundo, enquanto o mais leve fica mais para dentro.",
    "Na centrífuga acontece o mesmo: todos os componentes giram juntos, com a mesma velocidade angular, mas a tendência de se afastar do eixo depende de quanta massa há em cada volume, isto é, da densidade de cada substância.",
    "Traduzindo: a aceleração centrípeta é a mesma para quem está à mesma distância do eixo, $a_c=\\omega^2 r$; o que separa as fases é a diferença de densidade, com a mais densa indo para a periferia e a menos densa ficando mais perto do centro.",
    "Portanto, a separação ocorre em função das diferentes densidades: **alternativa A**."
  ],
  "92017093": [
    "Pense no cinto como uma mão segurando o corpo numa freada brusca: se ela segura de uma vez só, com um tranco forte, machuca; se segura espalhando o esforço ao longo do tempo, o tranco é bem mais suave.",
    "Nos cinco testes, o boneco perde a mesma velocidade no mesmo intervalo total, então o que muda de um cinto para outro é só como essa perda se distribui no tempo — a área sob cada curva de aceleração por tempo, que representa a variação de velocidade $\\Delta v$, é a mesma para todos.",
    "O que lesiona é a força máxima do tranco, e força e aceleração andam juntas: $F=ma$. Com a mesma massa, o cinto mais seguro é o de menor pico de desaceleração.",
    "Lendo o gráfico, os cintos 1, 3 e 5 têm picos altos e estreitos, acima de $140\\ \\text{m/s}^2$, e o cinto 4 chega a cerca de $85\\ \\text{m/s}^2$; já a curva pontilhada do cinto 2 é larga e baixa, com pico de apenas cerca de $65\\ \\text{m/s}^2$.",
    "É ele que espalha a frenagem por mais tempo, com a menor força máxima sobre o tórax: **alternativa B (cinto 2)**."
  ],
  "92016089": [
    "A taxa média de aquecimento é a inclinação da curva no gráfico temperatura por tempo: curva subindo depressa significa aquecimento rápido; curva deitada significa temperatura quase sem mudar.",
    "Entre $0\\ \\text{s}$ e $40\\ \\text{s}$, as curvas da água, do metanol, do etanol e do propanol sobem bastante, de cerca de $30\\ ^\\circ\\text{C}$ para valores entre $50\\ ^\\circ\\text{C}$ e $90\\ ^\\circ\\text{C}$.",
    "Já a curva do n-hexano fica praticamente horizontal, colada em torno de $30\\ ^\\circ\\text{C}$ durante todo o intervalo: a variação de temperatura é quase zero.",
    "Com $\\Delta T\\approx0$, a taxa média $\\frac{\\Delta T}{\\Delta t}$ também fica mais próxima de zero que a de qualquer outro solvente — o n-hexano, por ser apolar, quase não interage com as micro-ondas.",
    "O solvente é o n-hexano, $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3$: **alternativa E**."
  ],
  "92016088": [
    "Imagine as nanopartículas magnéticas como ímãzinhos dentro das células do tumor: um campo magnético externo tenta alinhá-las, como uma bússola apontando para o norte.",
    "Como o campo é alternado, ele muda de sentido sem parar, e as nanopartículas são obrigadas a girar e oscilar o tempo todo para acompanhar essa mudança, como uma agulha de bússola balançando.",
    "Esse giro constante dentro da célula gera atrito com o meio ao redor, e atrito transforma energia de movimento em calor — é o mesmo princípio de esfregar as mãos para esquentá-las.",
    "É esse calor do atrito que eleva a temperatura da célula tumoral; o campo não 'fornece calor' pronto nem acelera as partículas num único sentido.",
    "Portanto: **alternativa B**."
  ],
  "92016086": [
    "Dentro do micro-ondas forma-se uma onda estacionária, como uma corda de violão vibrando: há pontos que quase não vibram, os nós, e pontos de vibração máxima, os ventres.",
    "A manteiga derrete onde a vibração do campo é máxima, ou seja, nos ventres da onda; nos nós, praticamente não há aquecimento e a manteiga fica intacta.",
    "Na figura, as posições I, III e V estão no meio de cada 'barriga' da onda, os ventres, enquanto II e IV estão nos cruzamentos, os nós.",
    "Dois pontos consecutivos de manteiga derretida são dois ventres vizinhos, como I e III (o próximo seria V, o terceiro ponto observado).",
    "Portanto: **alternativa A (I e III)**."
  ],
  "92016084": [
    "As duas bandejas ficaram horas sobre a mesa, então estão na mesma temperatura do ambiente; a sensação de 'mais fria' do alumínio é uma ilusão do tato.",
    "Ao tocar o alumínio, o calor da sua mão escapa rapidamente para dentro dele, porque o metal conduz calor muito bem; é essa fuga rápida de calor que a pele interpreta como frio. No plástico, o calor escapa devagar e ele parece mais quente.",
    "Com o cubo de gelo acontece o mesmo transporte: a bandeja de alumínio entrega calor ao gelo muito mais rápido, por sua maior condutividade térmica, repondo o calor que o derretimento consome.",
    "Na bandeja de plástico, o calor chega devagar ao gelo, e o derretimento demora mais, mesmo com as duas bandejas na mesma temperatura inicial.",
    "Logo, o gelo derrete mais rapidamente na bandeja de alumínio, pela maior condutividade térmica: **alternativa A**."
  ],
  "92016082": [
    "Imagine cada polia móvel como um ajudante que dobra a força: com uma polia móvel, a força que puxa o navio é o dobro da força aplicada; com duas, o quádruplo; cada polia a mais multiplica a força por dois outra vez.",
    "Para começar a mover o navio, é preciso vencer o atrito estático máximo com a areia: $F_{at}=\\mu mg=0{,}8\\cdot3000\\cdot10=24\\,000\\ \\text{N}$.",
    "Arquimedes puxa com apenas $400\\ \\text{N}$, então as polias precisam multiplicar essa força por pelo menos $\\frac{24\\,000}{400}=60$ vezes.",
    "Com $n$ polias móveis, a multiplicação é $2^n$: $2^5=32$ ainda não basta, mas $2^6=64$ já passa dos 60 necessários.",
    "O número mínimo é 6 polias móveis: **alternativa B (6)**."
  ],
  "92016077": [
    "Primeiro, descubra as velocidades pela tabela, como quem lê um velocímetro em dois momentos: antes da batida, o carrinho 1 vai de $15{,}0\\ \\text{cm}$ a $30{,}0\\ \\text{cm}$ em $1{,}0\\ \\text{s}$, ou seja, $v_1=\\frac{30{,}0-15{,}0}{1{,}0}=15{,}0\\ \\text{cm/s}$.",
    "Depois da batida, os dois carrinhos juntos vão de $75{,}0\\ \\text{cm}$ a $90{,}0\\ \\text{cm}$ entre $8{,}0\\ \\text{s}$ e $11{,}0\\ \\text{s}$: $v=\\frac{90{,}0-75{,}0}{11{,}0-8{,}0}=5{,}0\\ \\text{cm/s}$. O conjunto ficou três vezes mais devagar.",
    "Num trilho sem atrito, a quantidade de movimento se conserva, como um 'empurrão total' que não se perde: antes, só o carrinho 1 se move; depois, os dois se movem juntos.",
    "Traduzindo: $m_1v_1=(m_1+m_2)v$, isto é, $150{,}0\\cdot15{,}0=(150{,}0+m_2)\\cdot5{,}0$, donde $150{,}0+m_2=\\frac{2250}{5{,}0}=450{,}0\\ \\text{g}$.",
    "Portanto, $m_2=450{,}0-150{,}0=300{,}0\\ \\text{g}$: **alternativa C (300,0 g)**."
  ],
  "92016074": [
    "Redesenhe o circuito na cabeça seguindo os fios: cada lâmpada tem um lado ligado ao mesmo fio da esquerda e o outro lado ligado ao mesmo fio da direita, ou seja, as três lâmpadas idênticas estão em paralelo, cada uma recebendo a mesma tensão da bateria.",
    "Sendo idênticas e com a mesma tensão, cada lâmpada é atravessada pela mesma corrente, digamos $i$.",
    "Os pontos C e D estão nos fios de saída das lâmpadas $L_1$ e $L_2$, então carregam só a corrente de uma lâmpada cada: $I_C=I_D=i$.",
    "Já os pontos A e E ficam junto à bateria, no caminho por onde passa a corrente total, que é a soma das três lâmpadas: $I_A=I_E=3i$. O ponto B, no meio do fio da esquerda, carrega a soma de duas lâmpadas, $2i$, diferente dos demais.",
    "Logo, as correntes iguais são $I_A=I_E$ e $I_C=I_D$: **alternativa A**."
  ],
  "92016070": [
    "Imagine o carbono-14 como uma ampulheta dentro de cada ser vivo: enquanto ele vive, troca carbono com a atmosfera e mantém a mesma proporção entre carbono-14 e carbono-12 que existe no ar.",
    "Quando o organismo morre, a troca para: o carbono-12 fica, mas o carbono-14 vai se desintegrando aos poucos, e a proporção entre eles diminui com o tempo.",
    "Para transformar essa proporção medida hoje em idade, é preciso saber qual era a proporção inicial, ou seja, a proporção conhecida entre carbono-14 e carbono-12 na atmosfera ao longo dos anos.",
    "Não é o carbono-12 que se decompõe nem se transforma em carbono-14; quem diminui é o carbono-14 após a morte.",
    "Portanto: **alternativa A**."
  ],
  "92016066": [
    "Pense nas engrenagens como rodas dentadas que se empurram: se uma engrenagem grande é empurrada por uma pequena, ela gira mais devagar, na proporção inversa do número de dentes.",
    "O motor, a $18\\ \\text{RPM}$, gira a engrenagem A, de 24 dentes, que empurra a B, de 72 dentes: como B tem o triplo de dentes, gira com um terço da frequência, $f_B=18\\cdot\\frac{24}{72}=6\\ \\text{RPM}$.",
    "A engrenagem C, de 36 dentes, está no mesmo eixo de B, então gira junto com ela, também a $6\\ \\text{RPM}$, e empurra a D, de 108 dentes, onde está o ponteiro.",
    "Como D tem o triplo de dentes de C, gira com um terço da frequência: $f_D=6\\cdot\\frac{36}{108}=2\\ \\text{RPM}$.",
    "A frequência do ponteiro é $2\\ \\text{RPM}$: **alternativa B (2)**."
  ],
  "92016063": [
    "Divida a parada em dois atos: primeiro o motorista ainda não pisou no freio, então o carro segue com a mesma velocidade, só gastando distância; depois o freio age e a velocidade cai até zero.",
    "No gráfico de velocidade por distância, o primeiro ato é um trecho horizontal: a distância aumenta e a velocidade não muda. Isso já elimina os gráficos que começam caindo ou subindo.",
    "No segundo ato, com desaceleração constante, vale a relação $v^2=v_0^2-2a\\Delta x$: a velocidade não cai em linha reta com a distância, e sim seguindo uma curva que vai ficando mais inclinada perto do fim, quando o carro já está devagar.",
    "Repare que a reta inclinada seria o gráfico de velocidade por tempo, não por distância — é a pegadinha da questão.",
    "O esboço com trecho horizontal seguido de curva decrescente é o da **alternativa D**."
  ],
  "92016059": [
    "Olhe o desenho do sorvete como três caminhos de grafite entre A e B: o arco de cima vale $5\\ \\text{k}\\Omega$, o traço do meio vale $20\\ \\text{k}\\Omega$ e o caminho por baixo, passando por C, soma $10+10=20\\ \\text{k}\\Omega$.",
    "Entre A e B, os três caminhos estão em paralelo, como três ruas ligando os mesmos dois pontos: $\\frac{1}{R_{AB}}=\\frac{1}{5}+\\frac{1}{20}+\\frac{1}{20}=\\frac{6}{20}$, logo $R_{AB}=\\frac{20}{6}=\\frac{10}{3}\\ \\text{k}\\Omega$.",
    "Entre B e C há dois caminhos: o direto, de $10\\ \\text{k}\\Omega$, e o que dá a volta por A. Nesse desvio, o arco e o traço do meio estão em paralelo, $\\frac{5\\cdot20}{5+20}=4\\ \\text{k}\\Omega$, e depois vêm os $10\\ \\text{k}\\Omega$ de A até C, totalizando $14\\ \\text{k}\\Omega$.",
    "Esses dois caminhos entre B e C também estão em paralelo: $R_{BC}=\\frac{10\\cdot14}{10+14}=\\frac{140}{24}=\\frac{35}{6}\\ \\text{k}\\Omega$.",
    "A razão pedida é $\\frac{R_{AB}}{R_{BC}}=\\frac{10/3}{35/6}=\\frac{10}{3}\\cdot\\frac{6}{35}=\\frac{4}{7}$.",
    "Portanto: **alternativa B (4/7)**."
  ],
  "92016057": [
    "Imagine o morcego gritando e ouvindo o eco, como quem bate palmas num vale: quanto mais longe está o obstáculo, mais o eco demora para voltar e mais fraco ele chega.",
    "A mariposa está se afastando, então a distância aumenta: o pulso tem um caminho cada vez maior para ir e voltar, e o tempo de retorno aumenta.",
    "Com a distância maior, a energia do eco se espalha mais pelo caminho, então a intensidade percebida diminui.",
    "E há o efeito Doppler: uma fonte (o eco refletido) se afastando devolve ondinhas mais espaçadas, ou seja, frequência percebida menor que a emitida.",
    "Juntando tudo: intensidade diminuída, tempo de retorno aumentado e frequência diminuída — **alternativa A**."
  ],
  "92016055": [
    "Leia a Figura 1 como uma foto de quatro curvas, uma para cada distância do microfone: onde as curvas estão separadas, a distância muda a intensidade; onde estão coladas, não muda.",
    "As curvas se separam na parte esquerda do gráfico, nas frequências baixas, até algumas centenas de hertz: ali, quanto maior a distância (de $3\\ \\text{mm}$ para $60\\ \\text{mm}$), menor o nível em decibéis.",
    "Pela Figura 2, essa região de frequências baixas corresponde às faixas subgrave e grave (o grave vai de $63\\ \\text{Hz}$ a $250\\ \\text{Hz}$).",
    "Nas frequências médias e agudas, as quatro curvas praticamente coincidem, então a intensidade quase não muda com a distância nessas faixas.",
    "Logo, ao afastar o microfone, a intensidade diminui na faixa das frequências graves: **alternativa C**."
  ],
  "92016054": [
    "Pense na água do rio como um caminhão que carrega calor para longe: para levar o mesmo calor sem esquentar demais, ou passam mais caminhões por segundo, ou cada um sai mais quente. Aqui o aquecimento permitido é pequeno, só $3\\ ^\\circ\\text{C}$, então precisa passar bastante água.",
    "O calor a carregar é o dobro da potência elétrica: $2\\cdot1{,}0=2{,}0\\ \\text{MW}=2\\,000\\,000\\ \\text{J}$ a cada segundo.",
    "Cada quilograma de água, esquentando $3\\ ^\\circ\\text{C}$, carrega $Q=mc\\Delta T=1\\cdot4\\cdot3=12\\ \\text{kJ}=12\\,000\\ \\text{J}$.",
    "Dividindo o calor total pelo que cada quilograma carrega, achamos quantos quilogramas precisam passar por segundo: $\\frac{2\\,000\\,000}{12\\,000}\\approx167\\ \\text{kg/s}$.",
    "Esse é o fluxo mínimo, pois com menos água ela esquentaria mais que o permitido: **alternativa C (167 kg/s)**."
  ],
  "92016049": [
    "Imagine as frentes de onda da sirene como ondinhas saindo de um barco em movimento: na frente da ambulância elas ficam mais juntinhas, e atrás ficam mais espaçadas, como mostra o desenho.",
    "Ondinhas chegando mais juntas no tempo são percebidas como som mais agudo: enquanto a ambulância se aproxima, a frequência detectada é maior que a emitida, $f_O>f_A$, e fica praticamente constante nesse patamar.",
    "Depois que ela passa e se afasta, acontece o contrário: as frentes chegam mais espaçadas, o som fica mais grave e $f_O<f_A$, também num patamar praticamente constante.",
    "Na passagem, a frequência cai de um patamar para o outro, cruzando o valor $f_A$; não oscila, não sobe e não fica igual à emitida o tempo todo.",
    "O esboço com patamar alto, queda na passagem e patamar baixo é o da **alternativa D**."
  ],
  "92016047": [
    "Imagine a água represada como um peso enorme esperando para cair: quanto mais massa desce por segundo e de quanto mais alto ela cai, mais energia a usina tem para aproveitar.",
    "Em cada unidade, a vazão é $690\\ \\text{m}^3/\\text{s}$; como cada metro cúbico de água tem $1000\\ \\text{kg}$, são $690\\cdot1000=690\\,000\\ \\text{kg}$ caindo a cada segundo, de uma altura de $118{,}4\\ \\text{m}$.",
    "Essa ideia vira a potência teórica, que é a energia potencial entregue por segundo: $P=\\rho Qgh=1000\\cdot690\\cdot10\\cdot118{,}4=816\\,960\\,000\\ \\text{W}=816{,}96\\ \\text{MW}$ por unidade.",
    "Mas a potência instalada total é $14\\,000\\ \\text{MW}$ para 20 unidades, ou seja, $\\frac{14\\,000}{20}=700\\ \\text{MW}$ aproveitados em cada uma.",
    "A parte que se perde é a diferença: $816{,}96-700=116{,}96\\ \\text{MW}$ por unidade geradora.",
    "Portanto: **alternativa C (116,96 MW)**."
  ],
  "92015049": [
    "Imagine o painel como uma 'peneira' de energia: o Sol despeja energia sobre ele a cada segundo, mas só uma fração atravessa a peneira e vira movimento do carro. É essa fração que vai encher, aos poucos, o 'tanque' de energia cinética.",
    "Primeiro, quanto o Sol entrega: com insolação de $1\\,000\\ \\text{W/m}^2$ sobre $9{,}0\\ \\text{m}^2$, chegam $1\\,000 \\cdot 9{,}0 = 9\\,000\\ \\text{W}$. Com rendimento de $30\\%$, a potência útil é $P = 0{,}30 \\cdot 9\\,000 = 2\\,700\\ \\text{W}$, ou seja, $2\\,700$ joules de movimento a cada segundo.",
    "Agora o tamanho do 'tanque': a velocidade final é $108\\ \\text{km/h} = 30\\ \\text{m/s}$, e a energia cinética de um carro de $200\\ \\text{kg}$ a essa velocidade é $E_c = \\dfrac{mv^2}{2} = \\dfrac{200 \\cdot 30^2}{2} = 90\\,000\\ \\text{J}$.",
    "Encher um tanque de $90\\,000\\ \\text{J}$ com uma torneira de $2\\,700\\ \\text{J/s}$ leva $t = \\dfrac{E_c}{P} = \\dfrac{90\\,000}{2\\,700} \\approx 33\\ \\text{s}$, desprezando a resistência do ar.",
    "Logo, o tempo para atingir $108\\ \\text{km/h}$ é de aproximadamente $33\\ \\text{s}$: **alternativa D (33 s)**"
  ],
  "92015050": [
    "Pense nas faixas UV como estações de rádio definidas pela frequência, mas o gráfico dos filtros está 'sintonizado' em comprimento de onda. Para comparar, precisamos traduzir a faixa UV-B da linguagem da frequência para a do comprimento de onda.",
    "Na figura, o UV-B vai de $9{,}34 \\times 10^{14}\\ \\text{s}^{-1}$ a $1{,}03 \\times 10^{15}\\ \\text{s}^{-1}$. A tradução é $\\lambda = \\dfrac{c}{f}$: repare que frequência maior significa onda mais curta, como passinhos mais rápidos cobrindo distâncias menores.",
    "Calculando as bordas: $\\lambda = \\dfrac{3{,}0 \\times 10^8}{1{,}03 \\times 10^{15}} \\approx 291\\ \\text{nm}$ e $\\lambda = \\dfrac{3{,}0 \\times 10^8}{9{,}34 \\times 10^{14}} \\approx 321\\ \\text{nm}$. Ou seja, o UV-B corresponde a comprimentos de onda entre aproximadamente $291\\ \\text{nm}$ e $321\\ \\text{nm}$.",
    "Agora olhe os espectros como 'montanhas' de absorção: queremos o filtro cujo pico, o topo da montanha, caia dentro dessa janela de $291$ a $321\\ \\text{nm}$. É o que acontece com a curva do filtro IV; os demais têm pico fora da faixa UV-B.",
    "Portanto, o filtro a selecionar é o IV: **alternativa B (filtro IV)**"
  ],
  "92015053": [
    "Imagine duas ondinhas chegando juntas ao olho: se elas chegam 'em fase', crista com crista, reforçam-se e a cor aparece forte; se chegam desencontradas, cancelam-se. A cor vista é a do comprimento de onda em que os raios 2 e 5 chegam em fase.",
    "O raio 2 reflete na interface ar/óleo com inversão de fase, o que equivale a ele já sair 'atrasado' de meio comprimento de onda, $\\dfrac{\\lambda}{2}$, como quem começa a corrida meio passo atrás.",
    "O raio 5 faz o caminho mais longo: atravessa a película, reflete sem inversão e volta, percorrendo $2E$ a mais que o raio 2. Para os dois chegarem em fase, o atraso total precisa fechar um comprimento de onda inteiro.",
    "Traduzindo: $2E + \\dfrac{\\lambda}{2} = \\lambda$, o que dá $2E = \\dfrac{\\lambda}{2}$ e, portanto, $E = \\dfrac{\\lambda}{4}$, a menor espessura que produz esse reforço.",
    "Logo, a espessura mínima é $\\dfrac{\\lambda}{4}$: **alternativa A ($\\lambda/4$)**"
  ],
  "92015057": [
    "Pense no nitrogênio como uma mola de gás: para guardar energia nele, é preciso 'apertar a mola', comprimindo e liquefazendo o gás, que passa a ocupar um volume $700$ vezes menor. Depois, ao soltá-la, a expansão gira as turbinas e devolve parte da energia.",
    "Quem faz esse aperto é o excedente de energia elétrica: ele é gasto realizando trabalho sobre o nitrogênio durante a liquefação, como quem empurra a mola e a trava comprimida.",
    "Repare nas etapas de recuperação: a expansão e a absorção de calor durante a ebulição são o momento de recuperar a energia guardada, não de armazená-la. E a liberação de calor na liquefação é perda para a vizinhança, não o armazenamento em si.",
    "Portanto, o excedente é armazenado pela realização de trabalho sobre o nitrogênio durante a liquefação: **alternativa C**"
  ],
  "92015063": [
    "Imagine a geladeira como uma caixa selada cheia de ar: quando você a abre, entra ar quente da cozinha; ao fechar a porta, esse ar fica preso lá dentro, como numa garrafa tampada.",
    "Com o tempo, o ar preso esfria até a temperatura interna da geladeira. Ar frio é 'preguiçoso': suas moléculas batem nas paredes com menos força, e a pressão interna cai.",
    "Traduzindo com o gás ideal, $PV = nRT$: com volume e quantidade de ar praticamente constantes, se $T$ diminui, $P$ diminui junto, ficando abaixo da pressão atmosférica de fora.",
    "É a pressão externa, maior, que 'empurra' a porta contra a geladeira, como uma mão segurando a porta fechada. Por isso reabrir exige força extra.",
    "Logo, a dificuldade ocorre porque a pressão no interior está abaixo da pressão externa: **alternativa D**"
  ],
  "92015064": [
    "Pense no trabalho das passadas como o esforço que vai 'enchendo' o tanque de energia cinética do corredor: ele sai do repouso e, ao fim dos $30\\ \\text{m}$, está a $12\\ \\text{m/s}$. Todo o trabalho líquido virou velocidade.",
    "Essa ideia é o teorema do trabalho e energia cinética: $W = \\Delta E_c = E_{c,\\text{final}} - E_{c,\\text{inicial}}$, e como ele parte do repouso, o termo inicial é zero.",
    "Calculando a energia final de um corredor de $90\\ \\text{kg}$ a $12\\ \\text{m/s}$: $E_c = \\dfrac{mv^2}{2} = \\dfrac{90 \\cdot 12^2}{2} = 6\\,480\\ \\text{J}$.",
    "Ou seja, $W \\approx 6{,}5 \\times 10^3\\ \\text{J}$, sem precisar saber nada sobre cada passada individualmente.",
    "Portanto, o trabalho total nas 13 primeiras passadas é mais próximo de $6{,}5 \\times 10^3\\ \\text{J}$: **alternativa B ($6{,}5 \\times 10^3$ J)**"
  ],
  "92015065": [
    "Imagine misturar água fria e quente como equilibrar uma gangorra térmica: a temperatura de equilíbrio fica mais perto da amostra maior. Aqui são dois terços de água a $40\\ ^\\circ\\text{C}$ para um terço a $10\\ ^\\circ\\text{C}$, então o equilíbrio pende para o lado quente.",
    "Traduzindo a gangorra, a média ponderada pelas massas: $T_{\\text{eq}} = \\dfrac{1 \\cdot 10 + 2 \\cdot 40}{3} = \\dfrac{90}{3} = 30\\ ^\\circ\\text{C}$. Essa é a temperatura inicial de referência do selo.",
    "Seis horas depois, a água está a $16\\ ^\\circ\\text{C}$: ela variou $30 - 16 = 14\\ ^\\circ\\text{C}$ em relação ao valor inicial.",
    "Em porcentagem do valor inicial: $\\dfrac{14}{30} \\approx 0{,}467$, ou seja, variação de aproximadamente $47\\%$.",
    "Pela tabela, variação entre $40\\%$ e $55\\%$ corresponde ao selo D: **alternativa D (selo D)**"
  ],
  "92015068": [
    "Pense na rede elétrica como duas 'ruas' (os dois fios) e cada aparelho como uma casa que precisa ter sua própria ligação direta entre elas: assim, cada um recebe a tensão inteira da rede, sem dividir com ninguém. Isso é ligar em paralelo.",
    "Se os aparelhos ficassem em fila, em série, a tensão se repartiria entre eles e desligar um apagaria todos, como as lâmpadas de um pisca-pisca antigo. Não é o que se quer.",
    "O interruptor tem um papel só: ficar no caminho da lâmpada, em série com ela, como uma porteira que abre e fecha apenas a entrada daquela casa, sem mexer nas tomadas.",
    "No esquema correto, as duas tomadas ligam-se diretamente entre os dois fios da rede, e a lâmpada forma um ramo próprio em paralelo, com o interruptor em série nesse ramo. É o circuito E; nos demais, ou o interruptor comanda tudo, ou há aparelhos em série dividindo a tensão.",
    "Portanto, o circuito que atende às exigências é o da **alternativa E**"
  ],
  "92015070": [
    "Imagine puxar os dois estilingues com a mesma força: a borracha dura é como uma mola teimosa, que estica pouco; a mole estica bem mais com o mesmo puxão. E é o quanto a borracha estica que guarda a energia do arremesso.",
    "Com a mesma força $F = kx$, a deformação é $x = \\dfrac{F}{k}$: como $k_d = 2k_m$, a borracha dura estica só metade, $x_d = \\dfrac{x_m}{2}$.",
    "A energia guardada na borracha esticada é $E_{\\text{el}} = \\dfrac{kx^2}{2} = \\dfrac{F^2}{2k}$: repare que, com a mesma força, quem tem $k$ maior guarda menos energia. O estilingue duro guarda metade da energia do mole.",
    "Essa energia vira energia cinética da pedra, $\\dfrac{mv_0^2}{2}$, e o alcance horizontal, nas mesmas condições de lançamento, é proporcional a $v_0^2$, ou seja, proporcional à energia guardada.",
    "Logo, $\\dfrac{D_d}{D_m} = \\dfrac{1}{2}$: **alternativa B (1/2)**"
  ],
  "92015073": [
    "Imagine um núcleo de urânio-235 como uma bola de bilhar instável: quando um nêutron o atinge, ele se parte em dois pedaços menores, liberando energia e, o que importa aqui, novos nêutrons voando para os lados.",
    "Esses nêutrons liberados atingem outros núcleos de $^{235}\\text{U}$, que também se partem e liberam mais nêutrons, como dominós derrubando os próximos: é a reação em cadeia da fissão.",
    "Repare no que não é: não é o calor que dá continuidade à reação, nem há fusão de $^{235}\\text{U}$ com $^{238}\\text{U}$ formando elementos mais pesados. Quem carrega a cadeia de um núcleo ao outro são os nêutrons.",
    "Portanto, a reação é em cadeia porque na fissão do $^{235}\\text{U}$ ocorre liberação de nêutrons, que bombardearão outros núcleos: **alternativa C**"
  ],
  "92015075": [
    "Imagine a luz viajando por camadas de ar como um carro mudando de asfalto: ao passar de um meio para outro com densidade diferente, ela muda de velocidade e 'entorta' o caminho, como a colher que parece quebrada dentro do copo d'água.",
    "Na Fata Morgana, a camada de ar quente sobre a água fria tem densidade diferente da do ar frio, e o índice de refração muda de camada para camada. A luz refletida pela água vai se desviando aos poucos, em curva, até chegar ao observador vinda de ângulos inesperados.",
    "Esse desvio da luz ao mudar de meio, por mudança de velocidade, é a refração. Não é reflexão (rebater numa superfície), nem difração (contornar obstáculos), ressonância ou difusão.",
    "Logo, o fenômeno que provoca a Fata Morgana é a refração: **alternativa B (refração)**"
  ],
  "92015079": [
    "Pense no fluido arrefecedor como um 'caminhão de transporte' de calor: ele passa pelo motor, carrega o calor excedente e o descarrega no radiador. Queremos um caminhão que carregue muita carga sem esquentar demais no caminho.",
    "Quem mede essa capacidade de carregar calor esquentando pouco é o calor específico: $Q = mc\\Delta T$. Com $c$ alto, a mesma massa de fluido absorve muito calor com pequena variação de temperatura.",
    "As outras propriedades atrapalham ou não ajudam: baixa condutividade dificultaria receber e entregar o calor; baixa temperatura de ebulição faria o fluido ferver dentro do motor; e calor latente de fusão e dilatação não são o que transporta o calor nesse circuito.",
    "Portanto, o fluido deve possuir alto calor específico: **alternativa A (alto calor específico)**"
  ],
  "92015082": [
    "Imagine a barra como uma gangorra: de um lado, o saco de arroz pendurado na extremidade; do outro, o próprio peso da barra, que age como se estivesse todo concentrado no seu centro. No equilíbrio, os dois lados 'pesam' igual no giro.",
    "Contando as marcações da figura: a barra tem oito partes iguais e o apoio está a três partes da extremidade do arroz. O centro da barra fica a quatro partes dessa extremidade, ou seja, a apenas uma parte do apoio, do lado oposto ao saco.",
    "Traduzindo a gangorra, os torques em relação ao apoio se igualam, $\\tau = F \\cdot d$: o arroz faz $5{,}00 \\cdot 3$ de um lado, e a barra faz $M \\cdot 1$ do outro, com as distâncias medidas em partes iguais.",
    "Igualando: $5{,}00 \\cdot 3 = M \\cdot 1$, o que dá $M = 15{,}00\\ \\text{kg}$. Repare que a barra é bem mais pesada que o saco, mas age pertinho do apoio, por isso equilibra.",
    "Logo, a massa da barra obtida pelos alunos foi $15{,}00\\ \\text{kg}$: **alternativa E (15,00 kg)**"
  ],
  "92015085": [
    "Pense na câmara escura como um olho simplificado: a luz das edificações entra por um orifício estreito, cruza-se ali dentro e projeta a imagem invertida sobre o tecido no fundo, como numa tela de cinema.",
    "No olho humano, quem faz o papel dessa tela no fundo é a retina: é sobre ela que o cristalino projeta a imagem invertida do que vemos, e é ela que transforma a luz em sinais para o cérebro.",
    "As outras estruturas têm outros papéis: a córnea e o cristalino são as 'lentes' que focalizam, a íris é o diafragma colorido e a pupila é a abertura por onde a luz entra, análoga ao orifício da câmara, não ao tecido.",
    "Portanto, o tecido corresponde à retina: **alternativa B (retina)**"
  ],
  "92015086": [
    "Imagine duas pessoas cantando a mesma nota: a altura é igual, mas você reconhece quem é quem pela 'cor' da voz. Com a flauta e o piano emitindo a mesma nota acontece o mesmo: a frequência fundamental é a mesma, mas o som não é igual.",
    "O que muda de um instrumento para outro é a mistura de harmônicos que acompanha a nota, e isso muda o formato da onda sonora resultante, como duas assinaturas diferentes escritas com a mesma letra.",
    "Essa qualidade que permite distinguir sons de mesma altura e intensidade é o timbre. Intensidade e potência dizem respeito ao volume, a altura à frequência, e a velocidade do som no ar é a mesma para os dois instrumentos.",
    "Logo, a diferenciação se deve ao timbre do som: **alternativa D (timbre)**"
  ],
  "92015088": [
    "Pense no tempo de resposta como uma fita métrica invisível: sabendo quanto tempo o sinal levou até uma torre, sabemos a distância do celular a ela, mas não a direção. O celular pode estar em qualquer ponto de um círculo em volta da torre, como quem sabe a distância até um farol, mas não para que lado olhar.",
    "Com uma segunda torre, temos dois círculos que se cruzam em, no máximo, dois pontos: restam duas posições possíveis, uma de cada lado da linha que liga as torres. Ainda há ambiguidade.",
    "A terceira torre traz um terceiro círculo, que passa por apenas um desses dois pontos e elimina o outro. É como a triangulação: três distâncias conhecidas fixam a posição no plano.",
    "Portanto, o número mínimo de torres necessárias é três: **alternativa C (três)**"
  ],
  "92014046": [
    "Imagine o pêndulo como um metrônomo: o que marca o ritmo é o tempo de ir e voltar, e um pêndulo mais comprido balança mais devagar, como um balanço de parque com cordas longas.",
    "Essa ideia vira a fórmula do período das pequenas oscilações, $T=2\\pi\\sqrt{\\frac{L}{g}}$: só entram o comprimento $L$ da haste e a gravidade $g$, que o enunciado manda considerar constante.",
    "Repare no que não aparece na fórmula: nem a massa do corpo suspenso, nem a amplitude (desde que pequena) alteram o período. Trocar o peso da ponta não muda o ritmo.",
    "Então o perigo para a pontualidade é a temperatura dilatar a haste: se $L$ cresce no calor, $T$ cresce junto e o relógio atrasa. É por isso que a liga especial, que se comporta regularmente com a temperatura, foi a inovação citada.",
    "Para o período ficar sempre igual, é preciso manter constante o comprimento da haste: **alternativa A**."
  ],
  "92014050": [
    "Pense nas cores-luz como tintas de luz que se somam: vermelho, verde e azul são as primárias, e somando as três em equilíbrio obtemos o branco.",
    "O problema da lâmpada fluorescente é o excesso de verde: é como se alguém tivesse jogado verde demais na mistura, e os objetos brancos, que devolvem todas as cores, aparecem esverdeados.",
    "Para corrigir, o filtro precisa segurar justamente o verde, deixando passar o resto. Um filtro só deixa passar as cores que o compõem e absorve a cor complementar.",
    "Entre as secundárias, magenta é vermelho + azul: ela não contém verde, então o filtro magenta absorve o verde excedente e deixa passar vermelho e azul, reequilibrando a foto. Ciano e amarelo contêm verde, e o filtro verde pioraria o excesso.",
    "Logo, o filtro adequado é o magenta: **alternativa D (magenta)**."
  ],
  "92014055": [
    "Imagine a caixa-d'água como uma coluna empurrando a água para baixo: quanto mais alto o nível da água em relação à ducha, maior a pressão, e a unidade metros de coluna de água (mca) mede exatamente essa altura.",
    "A ducha está $6\\ \\text{m}$ abaixo do nível da água, logo a pressão é de $6\\ \\text{mca}$. Lendo o gráfico nesse ponto, a vazão máxima é de $12\\ \\text{L/min}$.",
    "Agora é só contar o tempo de ducha aberta, como quem soma minutos de torneira: são $4$ pessoas, $8\\ \\text{min}$ por banho, durante $30$ dias, ou seja, $4\\cdot 8\\cdot 30=960\\ \\text{min}$ de banho no mês.",
    "O volume é a vazão multiplicada pelo tempo, $V=12\\ \\text{L/min}\\cdot 960\\ \\text{min}=11\\,520\\ \\text{L}$.",
    "Portanto, o consumo em 30 dias é de $11\\,520$ litros: **alternativa C (11 520)**."
  ],
  "92014057": [
    "Pense nas lâmpadas como torneiras dividindo a tensão do gerador: quanto maior a fatia de tensão que uma lâmpada recebe, maior a potência dela, $P=\\frac{U^2}{R}$, e mais forte o brilho.",
    "Na posição A, a chave liga o gerador diretamente nos terminais das lâmpadas 1 e 3, que ficam em paralelo recebendo a tensão inteira $U$; a lâmpada 2 fica desligada. A resistência equivalente é a do paralelo, $R_{eq}=\\frac{R}{2}$.",
    "Na posição B, a lâmpada 2 entra em série com o conjunto 1–3: a tensão passa a ser dividida, a lâmpada 1 recebe só uma fração de $U$ e brilha menos. A resistência equivalente sobe para $R_{eq}=R+\\frac{R}{2}=\\frac{3R}{2}$.",
    "Comparando, na posição A a resistência equivalente é menor, a corrente total é maior e a lâmpada 1 fica com a tensão cheia do gerador.",
    "Logo, a lâmpada 1 brilha mais na posição A, pois a resistência equivalente é menor nesse caso: **alternativa C**."
  ],
  "92014062": [
    "Imagine dois balões aquecidos com a mesma chama: o que esquenta mais fácil incha mais, porque o gás quente empurra o êmbolo para cima com mais expansão.",
    "No pistão, o objeto sobre o êmbolo mantém a pressão constante, e a elevação $\\Delta h$ mede a expansão do gás: quanto maior $\\Delta h$ para o mesmo calor fornecido, maior foi o aumento de temperatura.",
    "No gráfico, a reta do gás M é bem mais inclinada que a do V: para o mesmo calor, M sobe muito mais, ou seja, sua temperatura aumenta mais com a mesma energia recebida.",
    "Isso é a assinatura de uma capacidade calorífica menor: como em $Q=C\\,\\Delta T$, se $C$ é pequeno, o mesmo $Q$ produz um $\\Delta T$ maior. As quantidades são equimolares e a pressão é a mesma, então não é massa molecular nem compressibilidade que explica a diferença.",
    "Portanto, o gás M apresenta menor capacidade calorífica que o V: **alternativa E**."
  ],
  "92014064": [
    "Pense nas esferas como bolas de bilhar idênticas: numa colisão elástica entre massas iguais, a que chega para e a que estava parada sai com a velocidade dela, como se elas trocassem de lugar no movimento.",
    "Aqui chegam três esferas juntas, com quantidade de movimento total $3mv$, e há só duas paradas do outro lado. Para conservar a quantidade de movimento e a energia cinética ao mesmo tempo, o número de esferas em movimento depois precisa ser o mesmo de antes: três.",
    "É como uma fila que passa o empurrão adiante: as três que chegam param, e três saem do outro lado com a mesma velocidade, enquanto as duas restantes ficam paradas à esquerda.",
    "Nas figuras, a que mostra duas esferas paradas à esquerda e três se afastando para a direita é a C.",
    "Logo, após a primeira colisão, três esferas se movem para a direita: **alternativa C**."
  ],
  "92014066": [
    "Imagine a usina nuclear como uma chaleira gigante: o calor da fissão ferve a água, o vapor gira as turbinas e, no fim do ciclo, esse vapor precisa voltar a ser líquido para recomeçar.",
    "Para condensar o vapor, ele é resfriado com água captada de um rio, lago ou mar. O calor retirado do vapor não some: ele é entregue a essa água de resfriamento, que volta ao ambiente mais quente.",
    "É essa água devolvida aquecida que eleva a temperatura do corpo d'água, diminui a solubilidade do oxigênio e caracteriza a poluição térmica.",
    "Nas outras etapas — fissão, geração de vapor, passagem pelas turbinas e conversão nos geradores — o calor circula dentro da usina, sem ser lançado no ambiente aquático.",
    "Portanto, a etapa associada à poluição térmica é a condensação do vapor-d'água no final do processo: **alternativa B**."
  ],
  "92014067": [
    "Pense na esfera como um skatista numa rampa em U sem atrito: ela desce ganhando velocidade e sobe do outro lado até a mesma altura de onde partiu, porque nada rouba sua energia no caminho.",
    "Se a rampa de subida fica cada vez mais deitada, a esfera precisa andar cada vez mais para tentar recuperar a altura inicial. No limite, com a inclinação reduzida a zero, ela nunca mais sobe: o plano vira horizontal.",
    "No plano horizontal sem atrito, o peso e a normal se cancelam, a força resultante é nula e, com ela, o impulso resultante também é nulo, $\\vec I=\\vec F_{res}\\,\\Delta t=\\vec 0$.",
    "Sem impulso resultante, a quantidade de movimento não muda e a velocidade fica constante: é a lei da inércia que Galileu estava enxergando nesse experimento.",
    "Logo, a esfera manterá sua velocidade constante, pois o impulso resultante sobre ela será nulo: **alternativa A**."
  ],
  "92014068": [
    "Imagine o raio de luz entrando na gasolina como uma roda que sai do asfalto para a areia: ao mudar de meio, ele desvia, aproximando-se da normal quando o meio é mais refringente.",
    "Esse desvio é descrito pela lei de Snell, $n_{ar}\\,\\text{sen}\\,i=n_{gas}\\,\\text{sen}\\,r$, ou seja, a razão $\\frac{\\text{sen}\\,i}{\\text{sen}\\,r}$ mede o quanto o raio entorta ao entrar no combustível.",
    "No teste, o ângulo de incidência $i$ é fixo, mas a razão subiu de $1{,}4$ para $1{,}9$. Com o numerador fixo, a razão só aumenta se o denominador diminuir: $\\text{sen}\\,r$ ficou menor.",
    "$\\text{sen}\\,r$ menor significa ângulo de refração $r$ menor, isto é, o raio refratado ficou mais colado à direção perpendicular à superfície.",
    "Portanto, o raio refratado aproximou-se da normal à superfície de separação: **alternativa E**."
  ],
  "92014072": [
    "Pense no fluxo magnético dentro da bobina como a quantidade de 'linhas de campo' atravessando as espiras: a corrente induzida nasce quando essa quantidade muda, e o sentido dela depende de o fluxo estar aumentando ou diminuindo, pela lei de Lenz.",
    "Na figura, o polo norte do ímã está voltado para a bobina, com o campo apontando para a direita dentro dela. O ímã se afasta para a esquerda e a bobina se afasta para a direita: a distância cresce e o fluxo para a direita diminui, gerando a corrente $i$ indicada.",
    "Para repetir o mesmo sentido de corrente, precisamos da mesma variação: fluxo para a direita diminuindo, ou, equivalentemente, fluxo para a esquerda aumentando.",
    "Na alternativa A, a polaridade é invertida, então o campo dentro da bobina aponta para a esquerda; e a bobina vai para a esquerda enquanto o ímã vai para a direita, ou seja, eles se aproximam e o fluxo para a esquerda aumenta — exatamente a variação equivalente.",
    "Logo, a outra possibilidade é mover a espira para a esquerda e o ímã para a direita com polaridade invertida: **alternativa A**."
  ],
  "92014076": [
    "Pense no corpo humano como uma brasa morna: tudo que está quente emite radiação eletromagnética, e quanto menor a temperatura, mais essa emissão se desloca para frequências baixas, fora do que os olhos enxergam.",
    "A temperatura do corpo, em torno de $37\\ ^\\circ\\text{C}$, faz a emissão se concentrar na região do infravermelho, a mesma radiação que sentimos como calor vindo de uma pessoa próxima, sem precisar encostar.",
    "É esse 'brilho de calor' invisível que polariza a substância do sensor e gera a tensão amplificada que dispara o alarme quando alguém se aproxima.",
    "Não é luz visível, pois não enxergamos pessoas brilhando no escuro, nem ultravioleta, micro-ondas ou ondas de rádio, que correspondem a outras faixas de frequência.",
    "Portanto, a radiação captada está na região do infravermelho: **alternativa C (infravermelho)**."
  ],
  "92014082": [
    "Pense no coelhinho em órbita como um carro fazendo uma curva com o velocímetro travado: a velocidade muda de direção o tempo todo, mas o módulo dela não muda.",
    "A aceleração pode ser separada em duas partes: a tangencial, ao longo da velocidade, que acelera ou freia o corpo, e a centrípeta, perpendicular a ela, que só vira a direção do movimento.",
    "Como o enunciado manda considerar o módulo da velocidade constante, não há aceleração nem freada ao longo da trajetória: a componente tangencial é nula, $a_t=\\frac{\\Delta |\\vec v|}{\\Delta t}=0$.",
    "A aceleração que existe é só a centrípeta, perpendicular à velocidade e apontando para o centro da Terra — mas a pergunta é sobre a tangencial, no terceiro quadrinho.",
    "Logo, o vetor aceleração tangencial do coelhinho é nulo: **alternativa A (nulo)**."
  ],
  "92014084": [
    "Imagine empurrar um balanço: se você empurra no ritmo certo, o do próprio balanço, ele sobe cada vez mais alto com empurrões pequenos; fora do ritmo, o esforço se perde.",
    "No receptor de rádio acontece o mesmo: o circuito tem uma frequência natural de oscilação, e ajustar a sintonia é escolher esse ritmo.",
    "Das inúmeras ondas que chegam juntas à antena, só a que oscila na frequência natural do circuito é absorvida com máxima energia, como o empurrão no ritmo do balanço; as outras são praticamente ignoradas.",
    "Esse fenômeno de absorção máxima quando a frequência externa coincide com a natural chama-se ressonância — diferente de difração, refração, polarização e interferência.",
    "Portanto, o fenômeno descrito é a ressonância: **alternativa E (ressonância)**."
  ],
  "92014087": [
    "Pense nas notas de um violão como vibrações de ritmos diferentes: uma corda mais curta ou mais esticada vibra mais rápido e soa mais aguda; uma mais frouxa vibra devagar e soa mais grave.",
    "Esse ritmo da vibração é a frequência da onda sonora, medida em hertz: cada nota musical corresponde a uma frequência bem definida, como o lá de $440\\ \\text{Hz}$ usado para afinar instrumentos.",
    "Quem tem ouvido absoluto reconhece justamente esse ritmo, identificando a nota isolada sem referência, do mesmo jeito que reconhecemos uma cor pelo seu comprimento de onda.",
    "Intensidade e amplitude dizem respeito ao volume do som, a forma da onda ao timbre, e a velocidade de propagação é praticamente a mesma para todas as notas no ar.",
    "Logo, a propriedade que permite distinguir as notas é a frequência: **alternativa A (frequência)**."
  ],
  "92014090": [
    "Pense na lente ideal como um óculos que reage rápido e escurece de verdade: ela deve escurecer em pouco tempo, clarear rápido ao sair do Sol e deixar passar pouca luz quando escurecida, ou seja, ter transmitância baixa.",
    "Olhando a transmitância primeiro: as amostras 3 e 4 deixam passar só $50\\%$ da luz, enquanto 1, 2 e 5 deixam passar $80\\%$, $90\\%$ e $95\\%$ — essas quase não escurecem, por mais rápidas que sejam.",
    "Entre as que escurecem bem, compare os tempos: a amostra 3 escurece em $20\\ \\text{s}$ e esmaece em $30\\ \\text{s}$, contra $50\\ \\text{s}$ e $50\\ \\text{s}$ da amostra 4, que é lenta nos dois sentidos.",
    "Ou seja, a amostra 3 reúne os três aspectos ao mesmo tempo: escurece bastante, escurece rápido e clareia rápido.",
    "Portanto, a melhor amostra é a 3: **alternativa C (amostra 3)**."
  ],
  "92013046": [
    "Pense no sanduíche como duas esponjas ligadas por um canal no meio: quando um filme de polipirrol se oxida e fica positivo, ele precisa 'puxar' ânions para dentro para compensar a carga e inchar; o outro filme, ao se reduzir, expulsa ânions e murcha.",
    "Para um lado inchar e o outro murchar ao mesmo tempo, os íons precisam atravessar de um filme ao outro. Quem oferece esse caminho é a camada central de eletrólito polimérico, que contém o sal inorgânico, fonte dos íons.",
    "Com a diferença de potencial aplicada, os íons migram (difundem) por essa camada, e esse movimento de cargas é justamente a corrente no interior do dispositivo, fechando o circuito: nos fios circulam elétrons, no eletrólito circulam íons.",
    "Não é condução de elétrons livres na camada central, nem efeito térmico: o movimento nasce da entrada e saída de íons nos filmes.",
    "Portanto, a camada central permite a difusão dos íons promovida pela diferença de potencial, fechando o circuito elétrico: **alternativa B**"
  ],
  "92013048": [
    "Imagine duas camisetas no sol, uma preta e uma branca: a preta 'bebe' quase toda a luz que chega, enquanto a branca devolve boa parte dela refletida. Quem absorve mais energia radiante por segundo esquenta mais rápido.",
    "Com a lâmpada acesa, a garrafa preta absorve mais radiação que a branca, então sua temperatura sobe com taxa maior: ela aquece mais depressa.",
    "Agora desligue a lâmpada e pense no caminho inverso: o mesmo corpo que absorve bem também emite bem. É a ideia de que um bom absorvedor é um bom emissor de radiação térmica.",
    "Por isso, no resfriamento, a garrafa preta também perde calor por radiação mais rapidamente, e sua temperatura cai com taxa maior que a da branca, até o equilíbrio com o ambiente.",
    "Resumindo: taxa maior no aquecimento e maior no resfriamento: **alternativa E**"
  ],
  "92013052": [
    "Pense em duas pessoas falando ao mesmo tempo no mesmo tom de voz: as falas se misturam e ninguém entende nada. Se uma fala bem grave e a outra bem aguda, dá para separar as duas pelo ouvido.",
    "Com ondas eletromagnéticas é parecido: um receptor de rádio é sintonizado para 'escutar' uma faixa de frequências. Um aparelho emitindo em frequência próxima entra na mesma faixa e embaralha a comunicação.",
    "Não é a amplitude, a fase ou a intensidade que decide a interferência, e sim a proximidade das frequências: é ela que faz o sinal indesejado ser captado junto com o sinal do piloto.",
    "Por isso desligam-se os aparelhos que emitem ou recebem ondas eletromagnéticas durante o voo.",
    "A propriedade que justifica o procedimento é terem frequências próximas: **alternativa E**"
  ],
  "92013057": [
    "Pense na garrafa tampada como um canudo com o dedo em cima: ao tentar sair um pouquinho de água pelo furo, o ar preso lá dentro se expande e a pressão interna cai, até ficar menor que a pressão atmosférica de fora.",
    "A atmosfera então 'empurra' a água de volta pelo furo com força maior que a pressão interna, e o vazamento para: é a pressão atmosférica que impede a saída da água.",
    "Ao destampar, o ar entra livremente e a pressão sobre a superfície da água passa a ser a atmosférica, igual à pressão do lado de fora dos furos. Ela age dos dois lados e se cancela na conta.",
    "O que sobra empurrando a água para fora é só a pressão da coluna de água acima de cada furo, $p=\\rho g h$: quanto mais fundo o furo, maior a velocidade do jato, como mostra a figura.",
    "Logo: tampada, a atmosfera impede a saída por ser maior que a pressão interna; destampada, ela não muda a velocidade de escoamento, que só depende da coluna de água: **alternativa A**"
  ],
  "92013061": [
    "Pense no elevador hidráulico como uma gangorra de pressões: a pressão que a bomba faz no fluido se espalha igual por todo ele, mas a força resultante cresce com a área onde essa pressão empurra, como empurrar com a palma da mão em vez de um dedo.",
    "Primeiro, o peso total a levantar: pessoa, cadeira e plataforma somam $65+15+20=100\\ \\text{kg}$, ou seja, um peso de $P=mg=100\\cdot10=1000\\ \\text{N}$. Com velocidade constante, o pistão precisa empurrar com esses mesmos $1000\\ \\text{N}$.",
    "Como a área do pistão é cinco vezes a da tubulação da bomba, a mesma pressão gera no pistão uma força cinco vezes maior que a força feita na tubulação. É o princípio de Pascal: $\\dfrac{F_{\\text{bomba}}}{A}=\\dfrac{F_{\\text{pistão}}}{5A}$.",
    "Então a bomba só precisa fazer um quinto da força: $F_{\\text{bomba}}=\\dfrac{1000}{5}=200\\ \\text{N}$.",
    "Portanto, a força do motor da bomba sobre o fluido é **alternativa C (200 N)**"
  ],
  "92013065": [
    "Pense na ola como uma onda de verdade: cada 'crista' é um grupo de pessoas em pé, e a distância entre uma crista e a seguinte é o comprimento de onda. Um período de oscilação contém 16 pessoas espaçadas de $80\\ \\text{cm}$.",
    "Logo, o comprimento de onda é $\\lambda=16\\cdot0{,}80=12{,}8\\ \\text{m}$: é o tamanho de uma 'corcova' completa da onda humana.",
    "A velocidade de propagação é $45\\ \\text{km/h}$; passando para metros por segundo, dividimos por $3{,}6$: $v=\\dfrac{45}{3{,}6}=12{,}5\\ \\text{m/s}$.",
    "A frequência conta quantas corcovas passam por segundo: é a velocidade dividida pelo tamanho de cada corcova, $f=\\dfrac{v}{\\lambda}=\\dfrac{12{,}5}{12{,}8}\\approx0{,}98\\ \\text{Hz}$.",
    "Ou seja, cerca de uma oscilação por segundo: **alternativa C (1,0 Hz)**"
  ],
  "92013066": [
    "Pense na correia como uma esteira que não escorrega: a borda da polia do motor e a borda da polia que ela abraça andam juntas, com a mesma velocidade linear. O que muda é quantas voltas cada uma dá: uma roda grande, com a borda andando na mesma velocidade, gira mais devagar, como a roda de um trator comparada à de um patinete.",
    "Na montagem P, a correia liga a polia 1 do motor à polia 2, que é pequena: borda rápida numa roda pequena significa muitas voltas por segundo, frequência alta do conjunto 2–3, e a serra corre depressa.",
    "Na montagem Q, a correia liga a polia 1 diretamente à polia 3, que é grande. As polias 1 e 3 têm velocidades lineares iguais nos pontos periféricos, mas, tendo a 3 maior raio, ela gira com menor frequência.",
    "Como a serra de fita acompanha esse conjunto, girar com menor frequência significa menor velocidade linear da serra, que é o que a segurança pede.",
    "Logo, o açougueiro deve optar pela montagem Q, pois as polias 1 e 3 giram com velocidades lineares iguais em pontos periféricos e a de maior raio tem menor frequência: **alternativa A**"
  ],
  "92013072": [
    "Pense nos instrumentos como dois tipos de 'olhos': o voltímetro compara dois pontos, como medir a altura entre dois andares, então ele é ligado em paralelo com o aparelho; o amperímetro conta quanta corrente passa, como um contador numa catraca, então a corrente precisa atravessá-lo, em série.",
    "Para medir a tensão na geladeira, o voltímetro vai em paralelo com ela, um terminal no fase e outro no neutro, no mesmo ramo da geladeira.",
    "Para medir a corrente total, um amperímetro vai em série com a alimentação geral, por exemplo no fio neutro antes das ramificações, por onde passa a soma das correntes de geladeira, tomada e lâmpada.",
    "Para medir só a corrente da lâmpada, o outro amperímetro vai em série apenas com ela, no ramo da lâmpada.",
    "O esquema com voltímetro em paralelo com G, amperímetro geral no neutro e amperímetro em série com L é o da **alternativa E**"
  ],
  "92013075": [
    "Pense na potência do chuveiro como o 'ritmo de esquentar a água': queremos o mesmo ritmo, mas agora a tomada empurra com o dobro da tensão, $220\\ \\text{V}$ em vez de $110\\ \\text{V}$.",
    "A potência de um resistor é $P=\\dfrac{V^2}{R}$. Se a tensão dobra, $V^2$ fica quatro vezes maior; para a potência continuar a mesma, a resistência precisa ficar quatro vezes maior também.",
    "A resistência do fio depende do material, do comprimento e da grossura: $R=\\rho\\dfrac{L}{A}$. Fio mais fino (menor área $A$) é como um canudo mais estreito: dificulta mais a passagem, aumentando a resistência.",
    "Para multiplicar $R$ por quatro mantendo o material e o comprimento, basta reduzir a área da seção reta à quarta parte, pois $R$ é inversamente proporcional a $A$. Dobrar o comprimento só dobraria a resistência, o que não basta.",
    "Portanto, troca-se a resistência por outra com a quarta parte da área da seção reta do fio: **alternativa E**"
  ],
  "92013076": [
    "Imagine subir uma rampa de meias num piso encerado: o pé tende a escorregar rampa abaixo a cada passo, e é o atrito que 'segura' o pé, empurrando-o rampa acima para você avançar.",
    "É esse empurrão que permite andar: ao empurrar o chão para trás e para baixo com o pé, o chão devolve a força de atrito para a frente, no sentido do deslocamento.",
    "Como o atrito atua ao longo da superfície de contato, sua direção é paralela ao plano da rampa, e não perpendicular nem horizontal ou vertical.",
    "Juntando direção e sentido: atrito paralelo ao plano e no mesmo sentido do movimento da pessoa que sobe.",
    "Portanto: **alternativa C**"
  ],
  "92013079": [
    "Pense nos elétrons do fio como uma fila de pessoas já ocupando todo o corredor: eles não precisam viajar da pilha até a lâmpada; já há elétrons dentro do filamento esperando o 'empurrão'.",
    "Ao fechar a chave, o que se espalha pelo circuito quase na velocidade da luz é o campo elétrico, como uma ordem de 'andem!' que chega a todos da fila praticamente ao mesmo tempo.",
    "Com o campo estabelecido em todos os pontos, os elétrons de cada trecho começam a se mover localmente, inclusive os do filamento, que então esquenta e brilha quase instantaneamente.",
    "A velocidade de arraste dos elétrons em si é bem pequena; se a lâmpada dependesse de um elétron sair da pilha e chegar ao filamento, ela demoraria muito para acender.",
    "Logo, o acendimento quase instantâneo está relacionado à rapidez com que o campo elétrico se estabelece em todos os pontos do circuito: **alternativa D**"
  ],
  "92013082": [
    "Pense nas figuras como fotos da onda tiradas durante o mesmo tempo $T$: contar quantas 'corcovas' completas cabem na foto diz quantas oscilações acontecem naquele intervalo, e isso é a frequência.",
    "No Dó central, dentro do intervalo $T$ cabe um certo número de oscilações; no Dó maior, no mesmo intervalo $T$, cabe o dobro de oscilações: a onda se repete duas vezes mais rápido.",
    "Frequência é o número de oscilações por segundo, $f=\\dfrac{n}{T}$. Se no mesmo tempo o Dó maior oscila o dobro, sua frequência é o dobro da do Dó central: $f_{\\text{maior}}=2\\,f_{\\text{central}}$.",
    "A razão pedida é a do Dó central para o Dó maior: $\\dfrac{f_{\\text{central}}}{f_{\\text{maior}}}=\\dfrac{1}{2}$.",
    "Portanto, a razão entre as frequências é **alternativa A (1/2)**"
  ],
  "92013083": [
    "Pense na ponte como duas 'escadas' de tensão lado a lado, alimentadas pelos mesmos $10\\ \\text{V}$: em cada lado, dois resistores em série dividem a tensão, e o voltímetro compara a altura do degrau do meio de uma escada com a da outra.",
    "No lado esquerdo, os resistores são $470\\ \\Omega$ em cima e $R_S=100\\ \\Omega$ embaixo. O potencial do ponto ligado ao terminal $+$ é a fração que cabe ao resistor de baixo: $V_+=10\\cdot\\dfrac{100}{470+100}=10\\cdot\\dfrac{100}{570}\\approx1{,}75\\ \\text{V}$.",
    "No lado direito, são $470\\ \\Omega$ em cima e $120\\ \\Omega$ embaixo, então o ponto do terminal $-$ fica um pouco mais alto: $V_-=10\\cdot\\dfrac{120}{470+120}=10\\cdot\\dfrac{120}{590}\\approx2{,}03\\ \\text{V}$.",
    "O voltímetro lê a diferença $V_+-V_-\\approx1{,}75-2{,}03=-0{,}28\\ \\text{V}$, ou seja, cerca de $-0{,}3\\ \\text{V}$; o sinal negativo aparece porque o terminal $+$ está num potencial menor que o terminal $-$.",
    "Portanto, a leitura será de **alternativa D (−0,3 V)**"
  ],
  "92013085": [
    "Imagine a barra como um trilho que a força magnética empurra de lado, esticando a mola: ela avança até a mola puxar de volta com a mesma força, e é nesse ponto, junto à catraca, que o dispositivo abre a porta.",
    "Primeiro, quanto a barra anda: com velocidade média de $5\\ \\text{m/s}$ durante $6$ milissegundos, o deslocamento é $x=vt=5\\cdot6\\times10^{-3}=3\\times10^{-2}\\ \\text{m}=3\\ \\text{cm}$.",
    "Esticada de $3\\ \\text{cm}$, a mola exerce $F_{\\text{mola}}=kx=(5\\times10^{-2}\\ \\text{N/cm})\\cdot3\\ \\text{cm}=0{,}15\\ \\text{N}$. Para a barra chegar à catraca, a força magnética precisa vencer esse valor.",
    "A força magnética sobre a barra é $F_{\\text{mag}}=BiL$, com $i=6\\ \\text{A}$ e $L=5\\ \\text{cm}=0{,}05\\ \\text{m}$. Igualando: $B\\cdot6\\cdot0{,}05=0{,}15$, donde $B=\\dfrac{0{,}15}{0{,}30}=0{,}5\\ \\text{T}=5\\times10^{-1}\\ \\text{T}$.",
    "Portanto, a intensidade do campo magnético é **alternativa A (5 × 10⁻¹ T)**"
  ],
  "92013087": [
    "Pense na força resultante como o 'empurrão líquido' sobre o paraquedista: no início da queda, quase só o peso empurra para baixo, então a resultante é máxima, apontando para baixo (valores positivos no gráfico).",
    "Conforme a velocidade aumenta, a resistência do ar cresce e empurra cada vez mais para cima, cancelando o peso aos poucos. A resultante diminui até zerar: é a velocidade limite, e o gráfico encosta no zero antes de $T_A$.",
    "Em $T_A$, o paraquedas abre e a resistência do ar salta de repente, ficando maior que o peso: a resultante passa a apontar para cima (valores negativos) e freia a queda.",
    "Com a velocidade diminuindo, a resistência do ar também diminui, até igualar o peso outra vez: a resultante volta a zero e a queda segue com velocidade constante, segura para a aterrissagem.",
    "O gráfico que mostra a resultante decaindo a zero, negativa após $T_A$ e retornando a zero é o da **alternativa B**"
  ],
  "92013089": [
    "Pense na mistura como um cabo de guerra de temperaturas: a água quente precisa esfriar de $70\\ ^\\circ\\text{C}$ até $30\\ ^\\circ\\text{C}$, perdendo $40\\ ^\\circ\\text{C}$, enquanto a água fria esquenta de $25\\ ^\\circ\\text{C}$ até $30\\ ^\\circ\\text{C}$, ganhando só $5\\ ^\\circ\\text{C}$.",
    "O calor que a água quente perde é o mesmo que a fria ganha. Como cada grama de água quente 'entrega' o equivalente a $40$ graus e cada grama de fria 'recebe' só $5$, é preciso bem menos água quente que fria: na proporção de $5$ para $40$.",
    "Formalizando com $Q=mc\\Delta T$ e o mesmo calor específico dos dois lados: $m_{\\text{quente}}\\cdot40=m_{\\text{fria}}\\cdot5$.",
    "Isolando a razão pedida: $\\dfrac{m_{\\text{quente}}}{m_{\\text{fria}}}=\\dfrac{5}{40}=0{,}125$.",
    "Portanto, a razão entre a massa de água quente e a de água fria é **alternativa B (0,125)**"
  ],
  "92012088": [
    "Pense na luz como uma chuva de pacotinhos de energia, os fótons: para a pele produzir melanina, cada pacotinho precisa ter energia suficiente para disparar a reação, como uma moeda que precisa ter o valor exato para a máquina funcionar.",
    "A energia de cada fóton é decidida pela frequência da luz, $E=hf$: a ultravioleta tem frequência alta e fótons energéticos; a luz visível da lâmpada incandescente tem frequência bem menor e fótons 'fracos' demais para a reação.",
    "Aumentar a intensidade, ou seja, mandar mais pacotinhos, não resolve: são muitos fótons, mas cada um continua sem energia suficiente, como tentar pagar com muitas moedas de valor menor que o exigido, uma de cada vez.",
    "Logo, o bronzeamento não ocorreu porque a luz da lâmpada é de baixa frequência, e não por falta de intensidade ou por ter espectro contínuo.",
    "Portanto: **alternativa B**."
  ],
  "92012083": [
    "Imagine o motor como uma máquina que recebe calor da queima do combustível e tenta transformá-lo em movimento: parte vira trabalho útil, mas uma parte sempre escapa com os gases quentes do escapamento e pelo sistema de arrefecimento.",
    "Isso não é defeito de projeto nem falta de tecnologia: é uma lei da natureza. A segunda lei da termodinâmica diz que nenhuma máquina térmica trabalhando em ciclos consegue converter todo o calor recebido em trabalho; sempre é preciso rejeitar uma parcela de calor para a fonte fria.",
    "O rendimento, $\\eta=\\dfrac{W}{Q_{\\text{quente}}}$, tem portanto um teto menor que $100\\%$, dado no limite ideal pelo rendimento de Carnot, $\\eta_{\\text{máx}}=1-\\dfrac{T_{\\text{fria}}}{T_{\\text{quente}}}$.",
    "Melhorar a ignição com plasma pode aproximar o motor desse limite, mas nunca ultrapassá-lo: o fator limitante é o princípio termodinâmico de que o rendimento nunca atinge o ideal.",
    "Portanto: **alternativa B**."
  ],
  "92012078": [
    "Imagine segurar uma caixa pesada tentando arrastá-la: você empurra cada vez mais forte e ela não sai do lugar, até que, num certo empurrão máximo, ela desgruda e desliza com uma força menor e constante. Com o pneu freando é igualzinho.",
    "Sem ABS, ao apertar o pedal, a força de atrito estático cresce proporcionalmente à pressão $p$, até atingir o valor máximo no limiar do deslizamento. Se a roda trava, quem manda passa a ser o atrito cinético, menor que o máximo: a curva sobe, cai de repente e fica constante, $f_{at}=\\mu_c N$.",
    "Com ABS, o sistema percebe a roda prestes a travar e alivia o freio por um instante, depois reaplica, repetindo esse ciclo várias vezes por segundo.",
    "No gráfico, isso aparece como uma sequência de subidas até perto do atrito máximo, com pequenas quedas a cada alívio: um serrilhado que mantém a frenagem sempre perto do melhor valor, sem deixar a roda travar de vez.",
    "O par de gráficos com essa cara — queda para um patamar constante sem ABS e serrilhado com ABS — é o da alternativa A.",
    "Portanto: **alternativa A**."
  ],
  "92012077": [
    "Pense na água que subiu no recipiente como uma 'fotografia' da parte mergulhada dos legumes: o nível foi de $1{,}0\\ \\text{L}$ para $1{,}5\\ \\text{L}$, então o volume submerso é $1{,}5-1{,}0=0{,}5\\ \\text{L}$.",
    "Mas essa parte mergulhada é só o que ficou dentro d'água: como $\\dfrac13$ do volume ficou fora, o submerso corresponde a $\\dfrac23$ do volume total. Logo, $\\dfrac23V=0{,}5\\ \\text{L}$ e $V=0{,}75\\ \\text{L}=750\\ \\text{cm}^3$.",
    "Agora entra a densidade: os legumes têm metade da densidade da água, ou seja, $\\rho=0{,}5\\ \\text{g/cm}^3$. Cada centímetro cúbico de legume pesa meio grama.",
    "Multiplicando, $m=\\rho V=0{,}5\\times 750=375\\ \\text{g}=0{,}375\\ \\text{kg}$, bem menos que os $0{,}500\\ \\text{kg}$ registrados: a balança estava mesmo descalibrada.",
    "Portanto: **alternativa D**."
  ],
  "92012074": [
    "Imagine ultrapassar um carro mais lento na estrada: enquanto você passa, o outro carro parece andar para trás em relação à paisagem ao fundo, embora ele continue seguindo para a frente. Com Marte acontece a mesma ilusão.",
    "Terra e Marte giram em torno do Sol no mesmo sentido, mas a Terra, mais perto do Sol, tem velocidade orbital maior e completa a volta em menos tempo.",
    "Quando a Terra alcança e ultrapassa Marte, a linha de visada Terra–Marte, projetada contra as estrelas fixas ao fundo, gira no sentido contrário ao movimento usual, e Marte parece desenhar uma laçada, o chamado movimento retrógrado aparente.",
    "Marte não volta para trás de verdade, nem sua órbita é irregular: é só o efeito do ponto de vista de quem ultrapassa, como no carro da estrada.",
    "Portanto: **alternativa A**."
  ],
  "92012073": [
    "Imagine dois interruptores como duas chaves de ferrovia ligadas por dois trilhos paralelos: cada chave escolhe por qual trilho a 'corrente-trem' vai passar, e a lâmpada acende quando as duas chaves apontam para o mesmo trilho, fechando o caminho.",
    "Para isso funcionar, os dois terminais de um interruptor precisam estar ligados aos dois terminais do outro por dois fios, os chamados fios de retorno, enquanto o polo de um vai à rede e o polo do outro vai à lâmpada.",
    "Assim, se os dois polos estão conectados ao mesmo fio de retorno, o circuito fecha e a lâmpada acende; virando qualquer um dos interruptores, o polo dele troca de fio, o caminho se abre e a lâmpada apaga. Virando de novo, qualquer um deles, volta a acender.",
    "É exatamente esse o circuito em que os dois interruptores estão ligados terminal a terminal por dois fios paralelos, com a lâmpada em série com o conjunto. Nos outros desenhos, ou falta um dos fios de retorno, ou a lâmpada fica fora do caminho principal.",
    "Portanto: **alternativa E**."
  ],
  "92012072": [
    "Pense na viagem como duas pernas separadas: em cada trecho, o tempo é o caminho dividido pelo ritmo, como contar quantas horas cabem em tantos quilômetros andando a tantos quilômetros por hora.",
    "No primeiro trecho, são $80\\ \\text{km}$ a $80\\ \\text{km/h}$: $t_1=\\dfrac{\\Delta s_1}{v_1}=\\dfrac{80}{80}=1{,}0\\ \\text{h}$.",
    "No segundo, são $60\\ \\text{km}$ a $120\\ \\text{km/h}$: $t_2=\\dfrac{\\Delta s_2}{v_2}=\\dfrac{60}{120}=0{,}5\\ \\text{h}$, meia hora.",
    "Somando as duas pernas, $t=t_1+t_2=1{,}0+0{,}5=1{,}5\\ \\text{h}$. Cuidado com a armadilha de tirar a média simples das velocidades: os trechos têm distâncias e tempos diferentes.",
    "Portanto: **alternativa C**."
  ],
  "92012071": [
    "Vamos casar o país com a fonte de energia, como escolher a roupa certa para o clima: o país é plano, chuvoso, com ventos constantes, pouca água represável e nenhum combustível fóssil.",
    "Relevo plano e poucos recursos hídricos descartam a hidrelétrica, que precisa de queda d'água e reservatório; a chuva constante e o céu encoberto prejudicam a solar; sem fósseis, nada de termoelétrica a carvão ou gás.",
    "A nuclear até caberia num país pequeno, mas traz o maior risco ambiental em caso de acidente e o problema dos resíduos radioativos.",
    "Sobram os ventos constantes, que são justamente o 'combustível' da energia eólica: ela aproveita o que o país tem de sobra e, em operação, não emite gases do efeito estufa nem gera resíduos.",
    "Portanto: **alternativa E**."
  ],
  "92012067": [
    "Imagine a caixa d'água como uma pilha de água pesando sobre o cano: quanto mais alta a coluna de água acima do ponto de saída, maior o empurrão da água ali, como acontece no fundo de uma piscina, onde a pressão é maior.",
    "O que importa, então, é a altura medida da superfície livre da água na caixa até o nível da ducha, nem a altura total da caixa, nem a distância até o piso.",
    "Na figura, essa é exatamente a altura $h_3$: ela começa na superfície da água e desce até o nível em que a ducha é conectada. As outras alturas ou partem do fundo da caixa, ou vão até o piso, ou param em pontos que não são a saída.",
    "A fórmula que traduz a ideia é a pressão hidrostática, $p=\\rho g h_3$: é esse $h_3$ que precisa ser grande o bastante para a pressão atingir os $20\\ \\text{kPa}$ mínimos do manual.",
    "Portanto: **alternativa C**."
  ],
  "92012064": [
    "Imagine olhar um canudo dentro de um copo de água: ele parece quebrado e deslocado, porque a luz que sai da parte mergulhada muda de direção ao passar da água para o ar. Com o peixe acontece o mesmo.",
    "Os raios refletidos pelo peixe viajam na água, atravessam a superfície e se desviam ao entrar no ar, afastando-se da normal, pois o ar é um meio menos refringente. É a refração, descrita por $n_{\\text{água}}\\,\\text{sen}\\,\\theta_{\\text{água}}=n_{\\text{ar}}\\,\\text{sen}\\,\\theta_{\\text{ar}}$.",
    "Nosso olho não percebe o desvio: ele prolonga o raio que chega em linha reta, como se a luz tivesse vindo sempre na mesma direção, e 'coloca' o peixe numa posição aparente, mais rasa e mais alta que a real.",
    "Por isso, para acertar o peixe de verdade, o índio mira abaixo da posição em que o enxerga. E note: quem emite luz não são os olhos; os raios saem do peixe, refletidos por ele.",
    "Portanto: **alternativa E**."
  ],
  "92012061": [
    "Pense na eficiência como 'quanta luz eu ganho por cada watt que pago': é uma divisão, luz produzida dividida pela potência consumida, como quilômetros por litro num carro.",
    "Para a incandescente de $40\\ \\text{W}$, essa conta é $\\dfrac{600\\ \\text{lm}}{40\\ \\text{W}}=15\\ \\text{lm/W}$.",
    "Para a fluorescente, $\\dfrac{3\\,000\\ \\text{lm}}{40\\ \\text{W}}=75\\ \\text{lm/W}$, cinco vezes mais luz para o mesmo consumo. Como a razão é considerada linear, uma fluorescente de apenas $8\\ \\text{W}$ produz $75\\times 8=600\\ \\text{lm}$, a mesma luz da incandescente de $40\\ \\text{W}$.",
    "Ou seja, a incandescente gasta cinco vezes mais potência para entregar a mesma quantidade de luz: a eficiência dela é menor que a da fluorescente de $8\\ \\text{W}$, que produz a mesma luz.",
    "Portanto: **alternativa C**."
  ],
  "92012060": [
    "Num gráfico de posição por tempo, pense na inclinação da curva como o velocímetro desenhado: quanto mais inclinada a curva, maior a velocidade; curva deitada significa trem parado.",
    "No primeiro terço, o trem parte do repouso e acelera: a inclinação começa zero e vai crescendo, então a curva nasce deitada e vai ficando cada vez mais inclinada, uma parábola com concavidade para cima, como em $x=x_0+\\dfrac{at^2}{2}$.",
    "No terço do meio, a velocidade é constante: a inclinação não muda, e o gráfico é um trecho reto e bem inclinado, $x=x_0+vt$. Repare que a posição continua aumentando, o trem não para no meio do caminho.",
    "No trecho final, ele freia até parar: a inclinação vai diminuindo até zero, e a curva vai deitando, com concavidade para baixo, até ficar horizontal na estação seguinte.",
    "O gráfico com esse formato de 'S' deitado — sobe curvando, depois reto, depois deita — é o da alternativa C.",
    "Portanto: **alternativa C**."
  ],
  "92012055": [
    "Imagine a porta pendurada pelas dobradiças como um quadro pendurado por um canto: o peso age para baixo no centro da porta, que fica afastado da linha das dobradiças, e isso tende a fazer a porta girar, 'caindo' para o lado livre.",
    "Para a porta ficar em equilíbrio, as dobradiças precisam fazer duas coisas ao mesmo tempo: segurar o peso para cima e impedir esse giro.",
    "O giro é impedido por um par de empurrões horizontais opostos: a dobradiça de cima puxa a porta para a esquerda e a de baixo empurra para a direita, formando um binário contrário ao giro do peso.",
    "Somando com a sustentação para cima, cada força fica inclinada: a de cima aponta para cima e para a esquerda, e a de baixo, para cima e para a direita. As componentes horizontais se cancelam e as verticais somam o peso, $\\sum \\vec F=\\vec 0$.",
    "Esse é o diagrama em que as duas setas sobem inclinadas em sentidos horizontais opostos.",
    "Portanto: **alternativa D**."
  ],
  "92012054": [
    "Imagine as cristas como marquinhas que cada gota deixa na água: se as gotas caem com menos frequência, cada nova marquinha nasce mais tarde, e nesse tempo a anterior já andou mais longe. Resultado: as cristas ficam mais espaçadas.",
    "Já a velocidade com que cada crista viaja até a borda é decidida pela própria água da piscina, como a velocidade de uma ondinha numa corda depende da corda, e não de quantas vezes você balança a mão.",
    "Confira os números da versão adaptada com $v=\\lambda f$: no início, $v=0{,}25\\ \\text{m}\\times 4\\ \\text{Hz}=1{,}0\\ \\text{m/s}$. Quando a frequência cai para $1\\ \\text{Hz}$ e a velocidade continua a mesma, $\\lambda=\\dfrac{v}{f}=\\dfrac{1{,}0}{1}=1{,}0\\ \\text{m}$, bem maior que os $25\\ \\text{cm}$ iniciais.",
    "Ou seja, a distância entre cristas fica maior que $25\\ \\text{cm}$ e a velocidade continua igual a $1{,}0\\ \\text{m/s}$.",
    "Portanto: **alternativa B**."
  ],
  "92012050": [
    "Pense no carrinho puxado para trás como numa mola espremida guardando energia, igual a um elástico esticado esperando para soltar: enquanto está comprimida, a energia está armazenada, sem movimento.",
    "Ao soltar, a mola volta à forma inicial e entrega essa energia guardada empurrando o carrinho: a energia potencial elástica, $E_{el}=\\dfrac{kx^2}{2}$, vai se transformando em energia cinética, $E_c=\\dfrac{mv^2}{2}$.",
    "Agora procure, nas alternativas, quem faz a mesma troca: guardar energia deformando algo elástico e depois devolver como movimento.",
    "É a atiradeira (estilingue): o elástico esticado guarda energia potencial elástica e, ao ser solto, transforma essa energia em energia cinética da pedrinha. Dínamo, freio, motor a combustão e usina hidrelétrica fazem outras conversões.",
    "Portanto: **alternativa E**."
  ],
  "92012047": [
    "Imagine pisar na neve com um sapato comum e depois com uma raquete de neve: o peso é o mesmo, mas a raquete espalha esse peso por uma área bem maior e você afunda muito menos.",
    "Com o trator acontece a mesma coisa: o que compacta o solo não é só o peso da máquina, e sim o quanto esse peso fica concentrado em cada pedacinho de chão sob o pneu.",
    "Essa concentração é a pressão, que escrevemos como $p=\\dfrac{F}{A}$: a força é o peso do trator, que não muda; se a área de contato $A$ aumenta, a pressão diminui.",
    "Pneu mais largo significa maior área de contato com o solo, logo menor pressão e menos compactação. Pneu alto, sem ser mais largo, não aumenta essa área do mesmo jeito.",
    "Portanto: **alternativa A**."
  ],
  "92011086": [
    "Pense no salto como uma troca de 'moedas' de energia: o atleta chega correndo com energia de movimento, a vara guarda essa energia dobrando, e depois devolve tudo empurrando o atleta para cima, onde a energia vira altura.",
    "Na etapa I, correndo com a vara, o que ele tem é energia cinética, $E_c=\\frac{mv^2}{2}$. Na etapa II, ao apoiar a vara no chão, ela se curva e armazena energia potencial elástica, $E_{el}=\\frac{kx^2}{2}$, como um arco esticado.",
    "Na etapa III, no ponto mais alto, a vara já devolveu o que guardou e o atleta está elevado: a energia agora é potencial gravitacional, $E_{pg}=mgh$.",
    "Desprezando as perdas por atrito e resistência do ar, para o salto ser o mais alto possível é preciso que a energia cinética da corrida (etapa I) seja totalmente convertida em energia potencial gravitacional na altura máxima (etapa III), passando pela vara como intermediária.",
    "Portanto: **alternativa C**."
  ],
  "92011084": [
    "Imagine uma onda chegando a uma abertura ou a um obstáculo: se o tamanho da abertura é comparável ao comprimento de onda, a onda 'dobra a esquina' e se espalha para o outro lado, como a água de um rio contornando uma pedra.",
    "É o que a figura mostra com a luz ao fechar o orifício: em vez de seguir só em linha reta, ela se espalha. Esse fenômeno é a difração.",
    "Com o som acontece o mesmo, e com ainda mais facilidade, porque seu comprimento de onda é da ordem de metros, comparável a muros e portas. Por isso o menino escondido atrás do muro ouve a conversa dos colegas: o som contorna o muro por difração.",
    "As outras situações são fenômenos diferentes: eco é reflexão, ouvir pelo chão é propagação em outro meio, a ambulância é efeito Doppler e a taça quebrando é ressonância.",
    "Portanto: **alternativa A**."
  ],
  "92011080": [
    "Pense no impacto total como o produto de duas coisas: quanto cada fonte emite e o tamanho dela na matriz. Uma emissão 'por unidade' comparável à das termelétricas, multiplicada por uma participação gigante, vira um impacto gigante.",
    "Os dados mostram que as hidrelétricas respondem por $80\\%$ da matriz elétrica brasileira, muito mais que todas as termelétricas juntas ($19{,}9\\%$).",
    "E o texto avisa que as emissões de metano ($CH_4$) dos reservatórios podem ser comparáveis às emissões de $CO_2$ das termelétricas — ou seja, a hidrelétrica não é isenta de gases de efeito estufa.",
    "Juntando as duas informações: emissão relevante vezes participação enorme significa contribuição alta para o efeito estufa; nesse critério, as hidrelétricas contam como fonte poluidora, e não como energia limpa.",
    "Portanto: **alternativa D**."
  ],
  "92011078": [
    "Imagine a diferença entre deixar uma torneira aberta 'no olho' e despejar um balde de tamanho fixo: com a torneira, a água corre enquanto você segura; com o balde, sai só o que estava dentro dele, nem uma gota a mais.",
    "A válvula de descarga antiga é a torneira: ligada direto à rede, ela libera água sob pressão enquanto estiver acionada, e o gasto depende do tempo de acionamento.",
    "Na caixa acoplada, o tanque guarda um volume fixo de água; ao acionar a alavanca, escoa somente aquele volume armazenado, e depois a caixa se enche de novo até o nível certo e para.",
    "A pressão da coluna de água (Teorema de Stevin) ajuda a empurrar os rejeitos pelo sifão, mas quem limita o gasto a cada descarga é o volume do tanque.",
    "Portanto: **alternativa B**."
  ],
  "92011077": [
    "Pense na régua caindo como um carro que arranca do repouso acelerando sempre do mesmo jeito: no primeiro instante ela quase não anda, mas a cada instante seguinte ela está mais rápida e percorre um trecho maior.",
    "Quem garante essa aceleração constante é a força peso, que não muda durante a queda: $P=mg$, gerando a aceleração da gravidade, $a=g$, sempre a mesma.",
    "Com aceleração constante a partir do repouso, a distância cresce com o quadrado do tempo, $d=\\frac{g t^2}{2}$: dobrar o tempo quadruplica a distância. É por isso que, na tabela, o tempo cresce devagar ($0{,}14\\ \\text{s}$, $0{,}17\\ \\text{s}$, $0{,}24\\ \\text{s}$) enquanto a distância dispara ($0{,}10\\ \\text{m}$, $0{,}15\\ \\text{m}$, $0{,}30\\ \\text{m}$).",
    "Conferindo: para $t=0{,}24\\ \\text{s}$, $d=\\frac{10\\cdot(0{,}24)^2}{2}\\approx0{,}29\\ \\text{m}$, bem perto dos $0{,}30\\ \\text{m}$ da tabela.",
    "Logo, a distância aumenta mais rapidamente que o tempo porque o peso constante produz um movimento acelerado.",
    "Portanto: **alternativa D**."
  ],
  "92011074": [
    "Imagine procurar um objeto no fundo de uma piscina turva: a luz da lanterna é absorvida e espalhada pela água e pela sujeira, e logo não se enxerga mais nada; já um som emitido ali atravessa a água e volta como eco, contando onde as coisas estão.",
    "É essa a situação do Titanic, a $4\\ \\text{km}$ de profundidade e coberto por camadas de sedimentos: a luz é fortemente atenuada na água e nos materiais do fundo, enquanto o som se propaga muito melhor nesse meio.",
    "O sonar aproveita isso: emite pulsos sonoros, recebe os ecos refletidos nas camadas e, pelo tempo de ida e volta, monta o mapa do navio, mesmo através dos sedimentos.",
    "O ponto decisivo, portanto, é que a atenuação da luz nesses materiais é muito diferente (bem maior) que a atenuação do som.",
    "Portanto: **alternativa D**."
  ],
  "92011073": [
    "Imagine segurar uma pedra dentro da água: ela parece mais leve porque a água empurra para cima, 'segurando' parte do peso. O dinamômetro sente exatamente isso: a leitura cai de $30\\ \\text{N}$ para $24\\ \\text{N}$.",
    "Essa diferença de $30-24=6\\ \\text{N}$ é o empuxo, que corresponde ao peso da água deslocada pela parte submersa do cubo. Em massa, são $m=\\frac{6}{10}=0{,}6\\ \\text{kg}$ de água deslocada.",
    "O cubo tem $10\\ \\text{cm}$ de aresta, logo volume de $10^3=1\\,000\\ \\text{cm}^3$; com metade submersa, o volume de água deslocada é $500\\ \\text{cm}^3=0{,}5\\ \\text{L}$.",
    "Juntando a ideia: $0{,}6\\ \\text{kg}$ de água ocupando $0{,}5\\ \\text{L}$ dá densidade $d=\\frac{m}{V}=\\frac{0{,}6}{0{,}5}=1{,}2\\ \\text{kg/L}$, que é o mesmo que $1{,}2\\ \\text{g/cm}^3$. Em fórmula, é o empuxo $E=d\\,V_{\\text{sub}}\\,g$ rearranjado.",
    "Portanto: **alternativa B (1,2 g/cm³)**."
  ],
  "92011070": [
    "Pense no circuito como um caminho fechado de ida e volta: a corrente precisa sair de um polo da pilha, atravessar o filamento da lâmpada e voltar ao outro polo. Se faltar qualquer trecho, nada acende.",
    "A lâmpada tem dois contatos na base: a pontinha central e a rosca lateral. Para acender, um contato precisa encostar num polo da pilha e o outro contato precisa ser ligado, pelo fio, ao polo oposto.",
    "Conferindo montagem por montagem, só em (1), (3) e (7) os dois contatos da lâmpada estão ligados aos dois polos da pilha, fechando o caminho da corrente.",
    "Nas demais, algum contato fica sem ligação ou o fio encosta onde não completa o circuito, e o caminho fica aberto: a lâmpada não acende.",
    "Portanto: **alternativa D ((1), (3) e (7))**."
  ],
  "92011067": [
    "Imagine tentar distinguir pessoas numa foto em preto e branco: a separação fica fácil quando cada uma aparece com um tom bem diferente das outras; se todos os tons forem parecidos, ninguém se destaca.",
    "Com os alvos do satélite é a mesma ideia: a melhor banda é aquela em que as curvas de refletância estão mais afastadas umas das outras, cada alvo com seu 'tom' próprio.",
    "Olhando o gráfico, nas faixas de $0{,}4$ a $0{,}7\\ \\mu\\text{m}$ várias curvas se cruzam ou ficam coladas (grama, água e asfalto, por exemplo, andam juntos perto de $10\\%$).",
    "Já entre $0{,}8$ e $0{,}9\\ \\mu\\text{m}$ as curvas estão bem espalhadas: grama perto de $49\\%$, concreto em torno de $34\\%$, solo arenoso subindo de $23\\%$ a $26\\%$, asfalto perto de $8\\%$ e água praticamente em zero.",
    "Com valores tão distintos, cada alvo é identificado sem confusão nessa banda do infravermelho próximo.",
    "Portanto: **alternativa E (0,8 a 0,9 µm)**."
  ],
  "92011066": [
    "Imagine o motor como uma máquina que recebe um pacote de energia do combustível e precisa transformá-lo em movimento: parte do pacote vira trabalho útil, mas uma parte sempre 'escapa' em forma de calor para o escapamento e para o ambiente.",
    "Essa perda não é defeito de fabricação nem falta de capricho: é uma limitação da própria natureza, descrita pela Segunda Lei da Termodinâmica.",
    "Na linguagem da Física, nenhum motor térmico consegue converter integralmente o calor recebido em trabalho; sempre sobra calor rejeitado para uma fonte fria, de modo que o rendimento é sempre menor que $100\\%$, $\\eta=\\frac{W}{Q_{\\text{recebido}}}<1$.",
    "É exatamente isso que o texto descreve ao dizer que parte da energia da combustão não pode ser utilizada para realizar trabalho.",
    "Portanto: **alternativa C**."
  ],
  "92011063": [
    "Pense na cor de um objeto como o que sobra depois que ele 'come' parte da luz: a substância absorve algumas cores e devolve aos nossos olhos as restantes, e é esse resto que enxergamos.",
    "No espectro da Figura 1, a absorção é máxima em torno de $500\\ \\text{nm}$, bem na região do verde do espectro visível. É essa cor que a substância está 'comendo' com mais apetite.",
    "A roda de cores da Figura 2 traduz a ideia do resto: a cor percebida fica no lado oposto ao da cor absorvida. O setor do verde (entre $490\\ \\text{nm}$ e $560\\ \\text{nm}$) tem como oposto o setor do vermelho.",
    "Logo, absorvendo principalmente o verde, a substância reflete/transmite o restante e é percebida como vermelha.",
    "Portanto: **alternativa E (vermelho)**."
  ],
  "92011060": [
    "Pense nos dois chuveiros como duas mangueiras entregando a mesma 'força' de aquecimento: o modelo B trabalha com tensão maior, então precisa de menos corrente para a mesma potência, e é por isso que o disjuntor dele é menor.",
    "Da tabela, o modelo A é de $127\\ \\text{V}$ (disjuntor de $50\\ \\text{A}$) e o B, de $220\\ \\text{V}$ (disjuntor de $30\\ \\text{A}$, que é $40\\%$ menor). Ambos dissipam $4\\,400\\ \\text{W}$ na posição comparada.",
    "A ideia de 'mesma potência, tensão maior, corrente menor' vira fórmula juntando $P=Vi$ com $V=Ri$: a potência dissipada num resistor é $P=\\frac{V^2}{R}$, ou seja, $R=\\frac{V^2}{P}$.",
    "Como a potência é a mesma nos dois, ela cancela na razão, e sobra só o quadrado das tensões: $\\frac{R_A}{R_B}=\\left(\\frac{127}{220}\\right)^2\\approx(0{,}58)^2\\approx0{,}33$.",
    "Ou seja, a resistência do modelo A é cerca de um terço da do modelo B, valor mais próximo de $0{,}3$.",
    "Portanto: **alternativa A (0,3)**."
  ],
  "92011056": [
    "Imagine o captador como um 'ouvido magnético': ele não escuta o som da corda no ar, e sim percebe a corda magnetizada se mexendo perto da bobina, como um ímã balançando na frente dela.",
    "Com a corda de aço, o ímã permanente magnetiza a corda; ao vibrar, ela faz o fluxo magnético através da bobina variar, e essa variação induz a corrente que vai ao amplificador, $\\varepsilon=-\\frac{\\Delta\\Phi_B}{\\Delta t}$.",
    "O náilon, porém, não é um material magnético: sob a ação do ímã, sua magnetização é desprezível. A corda vibra, mas magneticamente é como se não houvesse nada balançando ali.",
    "Sem corda magnetizada, o fluxo na bobina praticamente não varia, nenhuma corrente é induzida e o amplificador fica mudo.",
    "Portanto: **alternativa C**."
  ],
  "92011054": [
    "Pense na liga como uma mistura em que cada metal 'pesa' na densidade final na proporção em que aparece: quanto mais chumbo, que é bem denso, maior a densidade da solda; quanto mais estanho, menor.",
    "Na conta montada pela questão, a densidade de cada amostra é a média ponderada pelas porcentagens, $d=\\frac{\\%_{Sn}\\cdot7{,}3+\\%_{Pb}\\cdot11{,}3}{100}$, com as densidades em $\\text{g/mL}$.",
    "Calculando uma a uma: I, $d=0{,}60\\cdot7{,}3+0{,}40\\cdot11{,}3=8{,}90$; II, $d=0{,}62\\cdot7{,}3+0{,}38\\cdot11{,}3=8{,}82$; III, $d=0{,}65\\cdot7{,}3+0{,}35\\cdot11{,}3=8{,}70$.",
    "Continuando: IV, $d=0{,}63\\cdot7{,}3+0{,}37\\cdot11{,}3=8{,}78$; V, $d=0{,}59\\cdot7{,}3+0{,}41\\cdot11{,}3=8{,}94$, tudo em $\\text{g/mL}$.",
    "A norma exige densidade entre $8{,}74\\ \\text{g/mL}$ e $8{,}82\\ \\text{g/mL}$. Dentro dessa faixa ficam apenas a amostra II ($8{,}82$) e a IV ($8{,}78$); I e V passam do máximo e III fica abaixo do mínimo.",
    "Observação de curadoria: essa média ponderada é o modelo pretendido pela prova. Pela física estrita da mistura, com volumes aditivos, valeria $\\dfrac{1}{d}=\\dfrac{w_{Sn}}{d_{Sn}}+\\dfrac{w_{Pb}}{d_{Pb}}$, e as cinco densidades ficariam entre $8{,}33\\ \\text{g/mL}$ e $8{,}54\\ \\text{g/mL}$, todas abaixo do mínimo da norma — nenhuma amostra atenderia. Mantém-se, portanto, a conta da questão e o gabarito oficial.",
    "Portanto: **alternativa C (II e IV)**."
  ],
  "92011046": [
    "Imagine as palhetas como uma catraca de bicicleta recebendo empurrõezinhos de todos os lados: as moléculas do fluido batem nelas ora num sentido, ora no outro, sem preferência nenhuma.",
    "Se os empurrões são igualmente prováveis nos dois sentidos, o efeito médio se cancela: o eixo balança para lá e para cá, mas não gira de forma contínua, e nenhum peso é levantado de maneira sustentada. É o equilíbrio estatístico do sistema.",
    "O dente assimétrico com trava funciona como a catraca: ele deixa o eixo avançar num sentido e bloqueia o retorno no outro, 'escolhendo' os empurrões favoráveis e impedindo que os contrários desfaçam o avanço.",
    "Ou seja, a engrenagem é necessária para determinar um sentido de movimento a partir de um processo aleatório cuja tendência natural é o equilíbrio, sem giro resultante.",
    "Portanto: **alternativa D**."
  ],
  "92010089": [
    "Antes de escolher a usina, leia o retrato do lugar: vale cercado de montanhas de difícil acesso, território pequeno, rio essencial para beber, irrigar e pescar — e Sol forte o ano todo. A melhor fonte é a que usa o que o lugar tem de sobra e mexe o mínimo com o que ele não pode perder.",
    "Hidrelétrica represaria justamente o rio de que a cidade depende; termelétrica e nuclear trariam poluição, refrigeração e transporte difícil de combustível e resíduos para um vale isolado; e o vento, cercado de montanhas, não é o recurso generoso ali.",
    "Já a fotovoltaica aproveita a alta incidência solar, ocupa pouco espaço, não represa rio nenhum e pode abastecer só aquele município, com o menor impacto ambiental entre as opções.",
    "Portanto: **alternativa D (fotovoltaica)**."
  ],
  "92010084": [
    "Num material comum, a luz que entra inclinada desvia para o outro lado da normal, como um carro que muda de direção ao entrar num terreno diferente. A lei que traduz esse desvio é a de Snell: $n_1\\sin\\theta_1=n_2\\sin\\theta_2$.",
    "Agora vem o comportamento 'canhoto': se o índice de refração relativo $n_2$ é negativo, o sinal de $\\sin\\theta_2$ também fica negativo — ou seja, o raio refratado desvia para o mesmo lado da normal em que estava o raio incidente, ao contrário do que acontece nos materiais naturais.",
    "Olhando as figuras: a que mostra o raio entrando no metamaterial e seguindo do mesmo lado da normal, 'dobrando para trás' em relação ao desvio comum, é a figura D. As demais mostram reflexão, refração comum ou desvios que não correspondem ao índice negativo.",
    "Portanto: **alternativa D**."
  ],
  "92010081": [
    "Quando a piscina enche, a água passa a 'segurar' a escultura de baixo para cima: é o empuxo, a força com que o fluido empurra qualquer corpo mergulhado, igual ao peso da água deslocada pelo volume da escultura, $E=\\rho_{\\text{água}}Vg$.",
    "Repare nos detalhes que derrubam as outras alternativas: o peso da escultura não diminui — a massa e a gravidade são as mesmas; o que diminui é o peso aparente, porque agora o empuxo ajuda os trabalhadores. E o empuxo é proporcional ao volume submerso, não à massa da escultura.",
    "Como o ferro é bem mais denso que a água, a escultura não flutua sozinha; mas a soma da força dos trabalhadores com o empuxo pode superar o peso, e levantá-la fica bem mais fácil.",
    "Portanto: **alternativa E**."
  ],
  "92010078": [
    "Imagine a caixa de metal como uma gaiola de Faraday: diante da onda eletromagnética do celular, as cargas livres do metal se rearranjam na superfície de um jeito que cancela o campo lá dentro, como um escudo que 'absorve' a perturbação na casca.",
    "Com o campo praticamente nulo no interior, o sinal da operadora não chega ao aparelho — para a rede, é como se ele estivesse desligado ou fora de área. É a blindagem eletrostática (eletromagnética) proporcionada pelo metal.",
    "A madeira, por ser isolante, não faz esse rearranjo de cargas e deixa a onda passar quase sem dificuldade; por isso o celular da caixa de madeira continuou recebendo ligações. Não é questão de área nem de espessura da caixa.",
    "Portanto: **alternativa B (metal, blindagem eletrostática)**."
  ],
  "92010070": [
    "Na tabela, o modelo de maior potência da versão $220\\ \\text{V}$, na posição quente, é o de $5500\\ \\text{W}$. Pense na resistência da torneira como um cano de largura fixa: ela foi feita para aquela tensão, e o 'cano' não muda quando ligamos no lugar errado.",
    "Primeiro descobrimos a largura do cano, isto é, a resistência. Como $P=\\frac{U^2}{R}$, temos $R=\\frac{U^2}{P}=\\frac{220^2}{5500}=8{,}8\\ \\Omega$.",
    "Agora ligamos essa mesma resistência em $127\\ \\text{V}$. A potência cai com o quadrado da tensão: $P'=\\frac{127^2}{8{,}8}\\approx1833\\ \\text{W}$. Repare como faz sentido: a tensão caiu para pouco mais da metade, e a potência, que depende do quadrado, caiu para cerca de um terço.",
    "Portanto: **alternativa A (1.830 W)**."
  ],
  "92010068": [
    "O medidor é como um odômetro de carro com quatro mostradores: da direita para a esquerda, unidade, dezena, centena e milhar de quilowatt-hora. Se o ponteiro está entre dois números, vale o último número que ele já ultrapassou.",
    "Lendo os esquemas, a leitura do mês passado é $2563\\ \\text{kWh}$ e a leitura atual é $2783\\ \\text{kWh}$. O consumo do mês é a diferença, como na conta de luz de casa: $2783-2563=220\\ \\text{kWh}$.",
    "Cada quilowatt-hora custa $0{,}20$ real, então o valor a pagar é o consumo vezes o preço: $220\\times0{,}20=44{,}00$ reais.",
    "Portanto: **alternativa E (44 reais)**."
  ],
  "92010067": [
    "Pense na reação como uma bateria química sendo carregada pelo Sol: o sinal '+ calor' do lado dos reagentes mostra que ela absorve energia para acontecer — é um processo endotérmico, que guarda energia nas substâncias formadas.",
    "Os produtos, $\\text{CO}$ e $\\text{H}_2$, são combustíveis: mais tarde, ao reagirem de volta liberando calor, devolvem a energia guardada para gerar trabalho útil, justamente quando o Sol não estiver brilhando.",
    "É exatamente a estratégia descrita no texto: estocar a energia solar, que é diluída e oscila ao longo do dia, em ligações químicas para uso posterior.",
    "Como a reação direta absorve calor e forma substâncias combustíveis aproveitáveis depois, a estratégia é satisfatória.",
    "Portanto: **alternativa D**."
  ],
  "92010063": [
    "Na figura, repare no caminho dos elétrons: o hidrogênio entra de um lado, o oxigênio do outro, os elétrons são obrigados a passar pelo circuito externo — é aí que fazem trabalho elétrico — e, no fim, sai água.",
    "Ou seja, a energia guardada nas ligações químicas do $\\text{H}_2$ e do $\\text{O}_2$ vira diretamente energia elétrica, sem precisar queimar combustível para esquentar água, gerar vapor e girar turbina, como nas termelétricas convencionais.",
    "E o subproduto principal dessa reação é simplesmente água, $\\text{H}_2+\\frac{1}{2}\\text{O}_2\\rightarrow\\text{H}_2\\text{O}$, sem os gases poluentes da queima de combustíveis fósseis.",
    "Portanto: **alternativa A**."
  ],
  "92010059": [
    "Imagine a cidade como uma panela com tampa: os gases do efeito estufa seguram parte do calor que escaparia, e o asfalto e o concreto funcionam como pedras quentes, absorvendo calor de dia e devolvendo-o ao ar em forma de radiação térmica.",
    "Juntando os dois efeitos, o ar urbano fica mais quente — são as ilhas de calor. E ar mais quente pede mais geladeira, mais ar-condicionado, mais refrigeração em casas e indústrias.",
    "Refrigeração é trabalho feito por máquinas elétricas: quanto mais calor é preciso retirar dos ambientes, maior o consumo de energia elétrica.",
    "Portanto: **alternativa D (aumenta, pela maior refrigeração)**."
  ],
  "92010058": [
    "Ferver não é só 'estar quente': uma bolha de vapor dentro do líquido só consegue crescer se empurrar a pressão que aperta a superfície. Quanto maior a pressão externa, mais quente a água precisa estar para ferver; quanto menor a pressão, menor a temperatura de ebulição.",
    "Na seringa tapada, a água já tinha esfriado um pouco e parado de ferver. Ao erguer o êmbolo, o garoto aumenta o volume disponível para o ar e o vapor lá dentro — e, com mais espaço, a pressão interna cai.",
    "Com a pressão menor, o ponto de ebulição cai abaixo da temperatura em que a água já está. É como se, de repente, ela estivesse 'quente demais' para aquela pressão — e volta a ferver sem receber calor novo.",
    "Não foi atrito nem entrada de calor: foi a queda de pressão diminuindo o ponto de ebulição.",
    "Portanto: **alternativa D**."
  ],
  "92010056": [
    "Olhe a figura como um desenho em corte da Terra: lá embaixo está o magma, rocha derretida e muito quente, e a água subterrânea que se aproxima dele esquenta, vira vapor e sobe para impulsionar turbinas e gerar energia elétrica.",
    "É como uma chaleira gigante enterrada: o 'fogo' não é carvão queimando nem o Sol aquecendo a superfície, é o calor do interior do planeta, trazido pela circulação do magma no subsolo.",
    "Essa é a energia geotérmica — geo, Terra; térmica, calor. Ela não depende de erupções constantes de vulcões nem de cinzas e detritos vulcânicos; aproveita o calor interno de forma contínua.",
    "Portanto: **alternativa A (circulação do magma no subsolo)**."
  ],
  "92010054": [
    "Pense em Júpiter como um palco iluminado pelo Sol: nós não vemos o planeta 'por dentro', vemos a luz do Sol que bate nas nuvens e volta para os telescópios. A faixa escura é uma região de nuvens que reflete menos luz que as vizinhas.",
    "Se as camadas de nuvens se movimentam e a densidade delas muda — nuvens mais ralas ou mais espessas naquela região —, muda também a quantidade de luz refletida dali, e a faixa pode 'sumir' da imagem, coberta ou desfeita.",
    "Repare que isso não exige mudar a composição química das nuvens, nem o campo gravitacional ou o formato do planeta: basta rearranjar o material que já está lá, alterando sua densidade.",
    "Como a imagem nasce da reflexão nas nuvens, é a alteração na densidade delas que explica o desaparecimento da faixa sul.",
    "Portanto: **alternativa E (densidade das nuvens)**."
  ],
  "92010052": [
    "Imagine dois fornos esquentando amostras diferentes: não basta olhar quem entregou mais energia no total, nem quem terminou primeiro, porque as amostras têm massas e substâncias diferentes — cada uma pede uma quantidade própria de energia para subir os mesmos $10\\ ^\\circ\\text{C}$, $Q=mc\\Delta T$.",
    "O que compara os fornos de forma justa é a rapidez com que cada um entrega energia, isto é, a potência útil: energia entregue dividida pelo tempo gasto, $P=\\frac{E}{\\Delta t}$.",
    "Um forno que entrega muita energia, mas demora demais, pode ter potência menor que outro que entrega um pouco menos em bem menos tempo. Eficiência aqui é 'muita energia, pouco tempo'.",
    "Logo, o forno mais eficiente é o que forneceu a maior quantidade de energia em menos tempo.",
    "Portanto: **alternativa C**."
  ],
  "92010050": [
    "No dia a dia, a gente mistura as palavras: 'que calor!' quer dizer 'que temperatura alta!'. Na Física, são coisas diferentes: temperatura mede o grau de agitação das partículas, e calor é energia em trânsito, passando de um corpo para outro.",
    "Pense numa panela de água fervendo no fogão: a chama continua entregando energia à água, ou seja, continua entrando calor. Pela ideia corriqueira, a temperatura deveria subir sem parar.",
    "Mas o termômetro teima em ficar parado em $100\\ ^\\circ\\text{C}$ enquanto a água ferve: a energia que chega é gasta para separar as moléculas e transformar líquido em vapor, o chamado calor latente, $Q=mL$, e não para agitar mais as partículas.",
    "Ou seja, entra calor e a temperatura não muda — exatamente o que os conceitos do cotidiano não conseguem explicar.",
    "Portanto: **alternativa A**."
  ],
  "92010048": [
    "Pense no fusível como um porteiro que só aguenta certa fila de elétrons por segundo: se a corrente passa do limite dele, ele derrete e abre o circuito antes que a fiação sofra.",
    "Primeiro, quanta corrente pede um farol? Potência é tensão vezes corrente, $P=Ui$, então a ideia se traduz em $i=\\frac{P}{U}=\\frac{55}{36}\\approx1{,}53\\ \\text{A}$ por farol.",
    "Em paralelo, cada farol continua recebendo os mesmos $36\\ \\text{V}$ e puxando sua própria corrente; no fio comum, as correntes se somam, como dois chuveiros abertos na mesma tubulação: $i_{\\text{total}}\\approx1{,}53+1{,}53\\approx3{,}06\\ \\text{A}$.",
    "Agora olhe a tabela com calma: azul $1{,}5\\ \\text{A}$ e amarelo $2{,}5\\ \\text{A}$ são menores que $3{,}06\\ \\text{A}$ e derreteriam no uso normal. O próximo, o laranja, suporta $5{,}0\\ \\text{A}$: aguenta os dois faróis e ainda protege o circuito.",
    "Portanto: **alternativa C (laranja, 5,0 A)**."
  ],
  "92010047": [
    "Imagine tentar enxergar alguém do outro lado de uma ladeira enorme: em linha reta, a curvatura da Terra fica no caminho. Com a onda de rádio acontece o mesmo — ela sairia reta e passaria por cima da região amazônica, sem 'dobrar' sozinha até lá.",
    "A ionosfera, camada alta da atmosfera cheia de partículas carregadas, funciona como um espelho para certas ondas de rádio: a onda sobe do litoral, bate nessa camada e volta para a Terra bem mais longe, como uma bola quicando no teto.",
    "Esse 'bater e voltar' para o mesmo meio é a reflexão. Não é refração, que seria atravessar para outro meio mudando de direção, nem difração, que é contornar obstáculos ou espalhar-se por uma abertura.",
    "É esse quique na ionosfera que permite vencer a curvatura da Terra e ligar o litoral à Amazônia.",
    "Portanto: **alternativa A (reflexão)**."
  ],
  "92009045": [
    "Desenhe o circuito como caminhos de uma estrada: a corrente sai da bateria, passa por $L_1$ e chega a uma bifurcação. Ali, ela pode descer pelo ramo de $L_2$ e $L_3$ em série, ou seguir pelo ramo que começa em $L_4$; mais adiante, esse segundo ramo se divide de novo entre $L_5$ com $L_6$ e $L_7$ com $L_8$.",
    "Todas as lâmpadas são iguais, cada uma com resistência $R$. No fundo do circuito, os ramos $L_5$+$L_6$ e $L_7$+$L_8$ têm $2R$ cada e estão em paralelo, valendo juntos $R$. Somando $L_4$ em série, o ramo da direita, visto da primeira bifurcação, tem $R+R=2R$.",
    "O ramo da esquerda, $L_2$+$L_3$, também tem $2R$. Dois ramos de mesma resistência em paralelo dividem a corrente meio a meio: a corrente que desce por $L_2$ e $L_3$ é igual à que segue por $L_4$.",
    "Como lâmpadas iguais com a mesma corrente têm o mesmo brilho ($P=Ri^2$), as três de brilho igual — e maior que o das demais, que dividem a corrente outra vez — são $L_2$, $L_3$ e $L_4$.",
    "Portanto: **alternativa B (L2, L3 e L4)**."
  ],
  "92009039": [
    "Pense na geladeira como uma 'bomba de calor': ela retira calor de dentro, onde está frio, e o despeja fora, onde está quente. Na natureza, o calor flui sozinho do quente para o frio; fazer o caminho inverso exige trabalho, fornecido pelo motor do compressor.",
    "O ciclo funciona assim: na parte interna, o gás se expande e absorve calor dos alimentos; o compressor, na parte externa, comprime o gás, que então cede calor ao ambiente. É o trabalho do compressor que 'empurra' o calor morro acima, do frio para o quente.",
    "Pela conservação da energia, o calor despejado fora é o calor retirado de dentro mais o trabalho do motor: $Q_{\\text{quente}}=Q_{\\text{fria}}+W$. Por isso abrir a porta não economiza nada — o calor retirado voltaria para dentro e o motor trabalharia ainda mais.",
    "Logo, o processo é um fluxo de calor não-espontâneo, da parte mais fria para a mais quente, sustentado pelo trabalho do compressor.",
    "Portanto: **alternativa B**."
  ],
  "92009038": [
    "O truque do posto é vender 'volume inflado': ao aquecer, o álcool se dilata e ocupa mais litros, sem que haja mais álcool de verdade. A ideia é calcular quantos litros extras o aquecimento cria por dia.",
    "A variação de temperatura é $\\Delta T=35-5=30\\ ^\\circ\\text{C}$. A dilatação volumétrica é $\\Delta V=V_0\\gamma\\Delta T=20000\\cdot1\\times10^{-3}\\cdot30=600$ litros extras por dia.",
    "Esses $600$ litros 'nascidos do nada' são vendidos a R$ $1{,}60$ o litro: ganho de $600\\times1{,}60=960$ reais por dia, só por causa do aquecimento.",
    "Em uma semana, $7\\times960=6720$ reais, valor que cai na faixa de R$ $6.000{,}00$ a R$ $6.900{,}00$.",
    "Portanto: **alternativa D (R$ 6.720,00)**."
  ],
  "92009037": [
    "Separe os dois tipos de sensores da retina: os cones são os 'sensores de cor', que distinguem vermelho, verde e azul; os bastonetes são 'sensores de brilho', que só percebem quanta luz chega, sem dizer de que cor ela é.",
    "O objeto é branco, ou seja, reflete a luz que recebe; iluminado só com luz vermelha, ele reflete luz vermelha para o olho. A luz chega à retina normalmente — o problema do indivíduo é só nos cones.",
    "Sem as informações dos cones, sobram os bastonetes: eles registram a intensidade da luz refletida, mas não a cor. Sem cor, o cérebro percebe apenas um tom de cinza, cuja claridade depende da intensidade.",
    "Portanto, o objeto será percebido como cinza.",
    "Portanto: **alternativa D (objeto cinza)**."
  ],
  "92009035": [
    "Primeiro, a energia para esquentar a água: $1\\ \\text{m}^3$ são $1000\\ \\text{kg}$, subindo de $20\\ ^\\circ\\text{C}$ para $100\\ ^\\circ\\text{C}$, variação de $80\\ ^\\circ\\text{C}$. A ideia 'massa vezes calor específico vezes variação' vira $Q=mc\\Delta T=1000\\cdot4200\\cdot80=3{,}36\\times10^8\\ \\text{J}$.",
    "Isso deve acontecer em uma hora, então a potência necessária é $P=\\frac{Q}{\\Delta t}=\\frac{3{,}36\\times10^8}{3600}\\approx9{,}3\\times10^4\\ \\text{W}$, cerca de $93\\ \\text{kW}$.",
    "Cada metro quadrado do refletor recebe $800\\ \\text{W}$ do Sol e focaliza essa energia no receptor. A área necessária é, portanto, $A=\\frac{P}{800}\\approx\\frac{93000}{800}\\approx117\\ \\text{m}^2$.",
    "O refletor tem $6\\ \\text{m}$ de largura; o comprimento é a área dividida pela largura: $L=\\frac{117}{6}\\approx19{,}5\\ \\text{m}$, dentro da faixa de $15\\ \\text{m}$ a $21\\ \\text{m}$.",
    "Portanto: **alternativa A (entre 15 m e 21 m)**."
  ],
  "92009032": [
    "A radiação descrita, com comprimento de onda bem menor que o do ultravioleta, é raio X: atravessa tecidos moles com facilidade, mas é barrada pelos materiais mais densos. Pense no filme como um papel que escurece onde a radiação chega: onde algo bloqueia os raios, o filme fica mais claro.",
    "Na imagem do pescoço, as vértebras aparecem claras, sinal de que os ossos absorveram muito mais radiação que os tecidos ao redor. O osso é rico em cálcio, um átomo bem mais pesado (maior número atômico) que o carbono e os demais átomos dos tecidos moles, e átomos mais pesados absorvem raios X com muito mais eficiência.",
    "Repare que absorver não é transmutar: ionizar um átomo de cálcio não o transforma em fósforo, pois o elemento é definido pelo número de prótons do núcleo, que a radiação não altera aqui.",
    "Portanto, a imagem se forma pela maior absorção da radiação pelos átomos de cálcio dos ossos.",
    "Portanto: **alternativa B**."
  ],
  "92009031": [
    "Pense na antena como uma lâmpada acesa no escuro: a energia se espalha por uma esfera cada vez maior, e a intensidade que chega a uma distância $r$ cai com o quadrado da distância, $I=\\frac{P}{4\\pi r^2}$. É a geometria do espalhamento que manda no alcance.",
    "O enunciado fixa as condições da comparação: mesma intensidade de transmissão e mesmo nível mínimo de recepção para as duas tecnologias. Com a mesma potência espalhada do mesmo jeito, o raio de cobertura — onde a intensidade ainda é suficiente — é o mesmo.",
    "A frequência muda o comprimento de onda, $\\lambda=\\frac{c}{f}$ (o GSM, com $1800\\ \\text{MHz}$, tem onda mais curta), mas, nas condições dadas, não muda a forma como a intensidade decai com a distância; e a velocidade das ondas eletromagnéticas no ar é a mesma para as duas.",
    "Logo, para a mesma cobertura, o número de antenas é o mesmo: pode-se escolher qualquer uma das duas tecnologias.",
    "Portanto: **alternativa E**."
  ],
  "92009030": [
    "Primeiro, quanto calor a água precisa receber? São $200$ litros, ou seja, $m=200000\\ \\text{g}$, aquecidos de $20\\ ^\\circ\\text{C}$ a $55\\ ^\\circ\\text{C}$, uma variação de $35\\ ^\\circ\\text{C}$. A ideia 'massa vezes calor específico vezes variação de temperatura' vira $Q=mc\\Delta T=200000\\cdot4{,}19\\cdot35\\approx2{,}9\\times10^7\\ \\text{J}$.",
    "Na combustão direta, $1$ litro de gasolina fornece todo esse calor. No gerador, quem entrega o calor é o resistor de $11\\ \\Omega$ ligado a $110\\ \\text{V}$: a potência dissipada é $P=\\frac{U^2}{R}=\\frac{110^2}{11}=1100\\ \\text{W}$, isto é, $1100$ joules por segundo.",
    "Para entregar $2{,}9\\times10^7\\ \\text{J}$ a esse ritmo, o tempo necessário é $\\Delta t=\\frac{Q}{P}\\approx\\frac{2{,}9\\times10^7}{1100}\\approx2{,}7\\times10^4\\ \\text{s}$, cerca de $7{,}4$ horas.",
    "Como o gerador consome $1$ litro de gasolina por hora, serão gastos aproximadamente $7$ litros — sete vezes mais que na combustão direta, porque o gerador converte só uma fração da energia do combustível em eletricidade.",
    "Portanto: **alternativa D (sete vezes maior)**."
  ],
  "92009029": [
    "Leia o gráfico como um mapa: no eixo horizontal, o número de prótons $Z$; no vertical, o de nêutrons $N$. Os pontinhos dos núcleos estáveis formam uma faixa que, para núcleos leves, acompanha a linha $Z=N$, mas vai se afastando dela para cima conforme $Z$ cresce — núcleos pesados precisam de nêutrons extras para serem estáveis.",
    "O antimônio tem $Z=50$ prótons. Subindo pela vertical $Z=50$ até encontrar a faixa dos núcleos estáveis, lemos $N$ aproximadamente entre $62$ e $74$ nêutrons.",
    "Comparando com os $50$ prótons, são $62-50=12$ até $74-50=24$ nêutrons a mais que o número de prótons.",
    "Portanto: **alternativa D (entre 12 e 24 nêutrons a mais)**."
  ],
  "92009027": [
    "A primeira metade da frase está certa: massa é inércia, a 'teimosia' do telescópio em mudar de movimento, e isso não muda em órbita. Empurrar o Hubble continua difícil porque a massa dele é grande.",
    "O problema está na segunda metade: peso é a força da gravidade da Terra sobre o telescópio, $P=mg$. A $560\\ \\text{km}$ de altura, a gravidade mal enfraqueceu — $g$ ainda vale cerca de $8{,}3\\ \\text{m/s}^2$, mais de $80\\%$ do valor na superfície.",
    "É justamente esse peso, nada pequeno, que curva a trajetória do Hubble e o mantém em órbita, fazendo o papel de força centrípeta. Astronauta e telescópio 'flutuam' porque estão em queda livre juntos, não porque a gravidade sumiu.",
    "Portanto a frase não se justifica: a força-peso existe, é considerável e é a responsável por manter o telescópio em órbita.",
    "Portanto: **alternativa D**."
  ],
  "92009024": [
    "Imagine o ar como uma esponja para vapor de água: quanto mais quente, maior a esponja, isto é, mais vapor ela consegue guardar antes de saturar. A umidade relativa compara o vapor que há com o máximo que caberia naquela temperatura: $UR=\\frac{\\text{vapor presente}}{\\text{vapor de saturação}}\\times100\\%$.",
    "No gráfico, as duas curvas andam em sentidos opostos: de madrugada, com temperatura baixa (perto de $4\\ ^\\circ\\text{C}$), a umidade relativa é alta, acima de $70\\%$; à tarde, com o Sol aquecendo o ar até cerca de $11\\ ^\\circ\\text{C}$, ela cai para perto de $46\\%$.",
    "Isso acontece porque, ao aquecer, a 'esponja' cresce: mesmo sem perder vapor, a fração ocupada diminui, e a umidade relativa cai. Quem comanda esse aquecimento ao longo do dia é a insolação.",
    "Logo, não é o ar ganhando vapor ao aquecer, nem proporcionalidade direta — é o contrário: a insolação provoca a variação da umidade relativa.",
    "Portanto: **alternativa A**."
  ],
  "92009020": [
    "Olhe o esquema como uma máquina de transformar calor em eletricidade: o combustível aquece a caldeira, o vapor gira a turbina e o gerador, e o condensador joga fora, na água do lago, o calor que sobrou. Repare também na chaminé: os gases quentes da combustão escapam levando energia embora.",
    "Melhorar o rendimento é aproveitar melhor a energia que já entra, sem gerar menos eletricidade. Energia que sai pela chaminé sem fazer trabalho é desperdício puro.",
    "Se esse calor dos gases mover um outro gerador, parte do que era perda vira eletricidade extra com o mesmo combustível — rendimento maior, mesma capacidade de geração.",
    "As outras propostas ou reduzem a geração (menos combustível), ou atrapalham o ciclo (menos água no condensador, bomba menor) ou aumentam as perdas (dutos conduzindo mais calor para o ambiente).",
    "Portanto: **alternativa E**."
  ],
  "92009019": [
    "Pense na conta como duas somas separadas: a dos aparelhos ligados e a das lâmpadas, cuja potência depende da área de cada cômodo na planta.",
    "Somando os aparelhos que aparecem na planta — geladeira $200\\ \\text{W}$, chuveiro $3000\\ \\text{W}$, ferro $500\\ \\text{W}$, rádio $50\\ \\text{W}$, televisor $200\\ \\text{W}$ e aparelho de som $120\\ \\text{W}$ — obtemos $200+3000+500+50+200+120=4070\\ \\text{W}$.",
    "Agora as lâmpadas, lendo as medidas da planta: a sala/cozinha tem $3\\ \\text{m}\\times3\\ \\text{m}=9\\ \\text{m}^2$, faixa de $100\\ \\text{W}$; o banheiro tem $1{,}5\\ \\text{m}\\times2{,}1\\ \\text{m}\\approx3{,}2\\ \\text{m}^2$, faixa de $60\\ \\text{W}$; o quarto tem $2{,}8\\ \\text{m}\\times3\\ \\text{m}=8{,}4\\ \\text{m}^2$, faixa de $100\\ \\text{W}$; e o corredor, pequeno, fica na faixa de $60\\ \\text{W}$.",
    "Somando as quatro lâmpadas, $100+60+100+60=320\\ \\text{W}$. Juntando com os aparelhos, a potência total é $4070+320=4390\\ \\text{W}$.",
    "Portanto: **alternativa D (4.390 W)**."
  ],
  "92009018": [
    "Separe o problema em duas perguntas, como faria um instalador: primeiro, 'quanto calor preciso retirar do auditório?'; depois, 'quanta corrente vai passar nos fios?'. Cada pergunta pede uma informação da tabela.",
    "Para manter a temperatura constante com 40 pessoas produzindo calor, o aparelho precisa retirar calor na mesma taxa em que ele é gerado. Quem mede essa taxa de retirada é a capacidade de refrigeração, em $\\text{kW}$ ou $\\text{BTU/h}$ — é ela que diz quantos e quais aparelhos bastam.",
    "Já a espessura da fiação é dimensionada pela corrente que o fio terá de suportar sem aquecer demais: fio fino demais para a corrente esquenta e pode derreter. Quem informa isso é a corrente elétrica no ciclo frio, em ampères.",
    "Vazão de ar, frequência e eficiência (COP) são dados úteis para outros fins, mas não são os essenciais para essas duas decisões.",
    "Portanto: **alternativa E**."
  ],
  "92009017": [
    "Imagine-se num carro fazendo uma curva fechada rápido demais: o corpo é 'jogado' para fora. É a aceleração centrípeta que segura o trem na curva, e o enunciado limita esse empurrão lateral a $0{,}1g=1\\ \\text{m/s}^2$ para o conforto dos passageiros.",
    "Primeiro, a velocidade do trem: são $403\\ \\text{km}$ em $1\\ \\text{h}\\ 25\\ \\text{min}=5100\\ \\text{s}$. Traduzindo a ideia de 'distância dividida pelo tempo', $v=\\frac{403000}{5100}\\approx79\\ \\text{m/s}$, quase $285\\ \\text{km/h}$.",
    "Numa curva de raio $R$, a aceleração lateral necessária é $a_c=\\frac{v^2}{R}$: quanto mais fechada a curva (menor $R$), maior o empurrão. Para não passar do limite, isolamos o raio: $R=\\frac{v^2}{a_c}$.",
    "Substituindo os valores do quadro, $R\\approx\\frac{79^2}{1}\\approx6200\\ \\text{m}$, ou seja, curvas bem abertas, da ordem de $6{,}4\\ \\text{km}$ de raio.",
    "Portanto: **alternativa E (6.400 m)**."
  ],
  "92009014": [
    "Imagine a energia fazendo uma viagem com três pedágios: na usina, nas linhas de transmissão e na lâmpada. Em cada pedágio, só uma fração da energia segue viagem como energia útil; o resto se perde, em geral como calor.",
    "Na figura, as frações que passam são $E_1=0{,}35$ na usina, $E_2=0{,}90$ nas linhas e $E_3=0{,}05$ na luz. Como as frações se multiplicam, a eficiência geral é $E=E_1\\cdot E_2\\cdot E_3=0{,}35\\cdot0{,}90\\cdot0{,}05\\approx0{,}016$, ou seja, só cerca de $1{,}6\\%$ da energia química vira luz.",
    "Repare onde está o maior vazamento: a lâmpada incandescente aproveita só $5\\%$ — quase tudo vira calor. Trocar por lâmpadas fluorescentes aumenta bastante esse $E_3$, e usar condutores melhores diminui as perdas por efeito Joule nas linhas, aumentando $E_2$.",
    "Queimar mais combustível só aumenta a entrada, sem melhorar fração nenhuma; cabos mais finos têm mais resistência e perdem mais. Logo, a proposta que ataca os vazamentos é a dos melhores condutores com lâmpadas fluorescentes.",
    "Portanto: **alternativa E**."
  ],
  "92009005": [
    "Pense na história como uma troca de desenhos do céu: Ptolomeu colocou a Terra no centro, Copérnico colocou o Sol no centro e Kepler, depois de anos observando Marte, percebeu que a órbita nem circular era — era uma elipse.",
    "Em ciência, um desenho novo não vence por ser mais antigo ou mais bonito: ele vence quando faz previsões que podem ser conferidas com observações. É isso que chamamos de uma teoria testável.",
    "Foi o caso de Kepler: a órbita elíptica encontrada para Marte pôde ser verificada e estendida aos demais planetas, ou seja, generalizada. As outras alternativas trocam os contextos históricos: Copérnico viveu bem antes do Rei Sol e numa época de forte controle religioso sobre as ideias, por exemplo.",
    "Portanto: **alternativa E**."
  ]
};
