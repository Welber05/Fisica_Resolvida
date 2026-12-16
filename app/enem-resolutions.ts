// Resoluções textuais do ENEM, primeira leva: 2024, 2023 e 2022 (44 questões).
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
  ]
};
