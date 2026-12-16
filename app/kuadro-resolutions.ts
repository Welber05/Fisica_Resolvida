// Resoluções textuais do Kuadro: 150 de 1.729 objetivas e 0 de 573 discursivas.
// Ordem: objetivas por instituição, das maiores primeiro (FUVEST, AFA, UNESP,
// ESPCEX, UNICAMP...), anos recentes para trás dentro de cada uma.
// Levas: FUVEST 2024-2016 (81 questões; sem FUVEST 2023 no acervo) e
// FUVEST 2015-2009 (69 questões). FUVEST: 150 de 301; restam 2008 para trás.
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
};
