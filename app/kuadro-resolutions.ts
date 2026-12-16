// Resoluções textuais do Kuadro: 325 de 1.729 objetivas e 0 de 573 discursivas.
// Ordem: objetivas por instituição, das maiores primeiro (FUVEST, AFA, UNESP,
// ESPCEX, UNICAMP...), anos recentes para trás dentro de cada uma.
// Levas: FUVEST 2024-2016 (81 questões; sem FUVEST 2023 no acervo) e
// FUVEST 2015-2009 (69 questões), FUVEST 2008-2001 (83 questões; sem 2006
// no acervo) e FUVEST 2000-1987 (68 questões) — FUVEST fechada: 301 de 301.
// AFA começada: 2023 completa e 2022 Q17-Q25 (24 questões); AFA 2022 Q21
// anulada na prova original, sem alternativa válida, candidata a adaptação.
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
};
