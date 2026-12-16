// Resoluções textuais do Kuadro: 81 de 1.729 objetivas e 0 de 573 discursivas.
// Ordem: objetivas por instituição, das maiores primeiro (FUVEST, AFA, UNESP,
// ESPCEX, UNICAMP...), anos recentes para trás dentro de cada uma.
// Esta leva: FUVEST 2024-2016 (81 questões; sem FUVEST 2023 no acervo).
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
};
