// Resoluções textuais do ITA: 2026-2008 (325 de 325 questões, completo; levas por ano,
// dos mais recentes para trás).
// Formato confirmado pelo Welber: passo a passo, com fórmulas desenhadas
// (KaTeX + Modo quadro) e cálculos construídos/explicados de forma
// intuitiva — a ideia vem antes da fórmula, como no quadro da sala.
// Chave: id da questão. Cada passo é um item da lista exibida após
// verificar a resposta; fórmulas inline em $...$.
export const itaResolutions: Record<number, string[]> = {
  "2026013": [
    "Pense num cano imaginário: num intervalo $\\Delta t$, só atravessa a seção reta a carga que estava num cilindro de base $A$ e comprimento $v\\Delta t$ à frente dela.",
    "O volume desse cilindro é $A\\,v\\Delta t$; multiplicando pela densidade de carga $\\rho$ (carga por volume), a carga que atravessa é $\\Delta Q = \\rho A v\\,\\Delta t$.",
    "Corrente é carga por tempo, então dividimos por $\\Delta t$: $I = \\dfrac{\\Delta Q}{\\Delta t} = \\rho A v$, a menos da constante adimensional $C$ do enunciado.",
    "Confira os expoentes: dobrar a área ou a velocidade dobra a carga que passa por segundo — nada de $A^2$ ou $v^2$. Logo $I = C\\rho A v$: **alternativa B**."
  ],
  "2026014": [
    "O truque é olhar o movimento relativo: projétil e esfera sofrem a mesma gravidade, então, um em relação ao outro, é como se não houvesse gravidade — o projétil precisa apenas 'mirar' o deslocamento relativo total.",
    "A esfera cai de $H$ partindo do repouso; o tempo de queda sai de $H = \\tfrac{1}{2}gt^2$, ou seja, $t = \\sqrt{2H/g}$. É esse o tempo de voo do projétil.",
    "Na horizontal, o projétil precisa vencer $D$: $v\\cos\\theta\\cdot t = D$. Na vertical, ele parte de $h$ e termina no solo, mas a gravidade já o derruba $\\tfrac{1}{2}gt^2 = H$; para compensar, a componente vertical inicial precisa 'subir' $H-h$: $v\\operatorname{sen}\\theta\\cdot t = H-h$.",
    "Elevando as duas componentes ao quadrado e somando, o ângulo some: $(vt)^2 = D^2 + (H-h)^2$.",
    "Substituindo $t^2 = 2H/g$, vem $v^2 = \\dfrac{g}{2H}\\left[(H-h)^2 + D^2\\right]$, isto é, $v = \\sqrt{\\dfrac{g}{2H}\\left[(H-h)^2 + D^2\\right]}$: **alternativa A**."
  ],
  "2026015": [
    "Na subida, peso e arrasto apontam os dois para baixo: a desaceleração é maior que $g$. Com $g = 10\\ \\text{m/s}^2$, a força total é $mg + f_d = 10 + 2 = 12\\ \\text{N}$ sobre $1{,}00\\ \\text{kg}$, ou seja, $12\\ \\text{m/s}^2$.",
    "A altura máxima sai de Torricelli com velocidade final nula: $0 = v_0^2 - 2\\cdot 12\\cdot h_{\\text{max}}$, logo $h_{\\text{max}} = \\dfrac{30^2}{24} = 37{,}5\\ \\text{m}$.",
    "Na descida o arrasto inverte e 'segura' a queda: a aceleração é $(mg - f_d)/m = 8\\ \\text{m/s}^2$. Chegando ao solo, $v^2 = 2\\cdot 8\\cdot 37{,}5 = 600$, e a energia cinética é $\\tfrac{1}{2}\\cdot 1\\cdot 600 = 300\\ \\text{J}$.",
    "Ao comprimir a mola de $x$, essa energia vira energia elástica, mas o peso ajuda um pouco e a força dissipativa de $410\\ \\text{N}$ rouba $410x$: $300 + mgx = \\tfrac{1}{2}kx^2 + 410x$, ou seja, $400x^2 + 400x - 300 = 0$, cuja raiz positiva é $x = 0{,}50\\ \\text{m}$.",
    "A energia dissipada nessa compressão é $410\\cdot 0{,}50 = 205\\ \\text{J}$. Mas o enunciado pede a dissipação total: some o arrasto no ar, $f_d$ vezes o caminho total $2\\cdot 37{,}5 = 75\\ \\text{m}$, que dá $150\\ \\text{J}$.",
    "Total dissipado: $205 + 150 = 355\\ \\text{J}$, com altura máxima de $37{,}5\\ \\text{m}$: **alternativa D** ($37{,}5\\ \\text{m}$; $355\\ \\text{J}$)."
  ],
  "2026016": [
    "Pela figura, os três planetas formam um triângulo equilátero de lado $a$ com a estrela no centro. A distância de cada planeta ao centro é o raio da circunferência circunscrita: $r = \\dfrac{a}{\\sqrt{3}}$.",
    "Quem faz o papel de força centrípeta são duas atrações: a da estrela, $\\dfrac{GMm}{r^2} = \\dfrac{3GMm}{a^2}$, apontando para o centro, e a dos outros dois planetas.",
    "Cada planeta vizinho atrai com $\\dfrac{Gm^2}{a^2}$ ao longo do lado do triângulo; somando os dois, as componentes tangenciais se cancelam e sobra a radial, com fator $\\cos 30^{\\circ} = \\tfrac{\\sqrt{3}}{2}$ de cada um: $F_{\\text{planetas}} = \\sqrt{3}\\,\\dfrac{Gm^2}{a^2}$.",
    "A resultante é a centrípeta: $m\\omega^2 r = \\dfrac{Gm}{a^2}\\left(3M + \\sqrt{3}\\,m\\right)$, com $r = a/\\sqrt{3}$.",
    "Isolando $\\omega = 2\\pi/T$: $\\dfrac{4\\pi^2}{T^2}\\cdot\\dfrac{a}{\\sqrt{3}} = \\dfrac{G\\left(3M + \\sqrt{3}\\,m\\right)}{a^2}$, donde $T^2 = \\dfrac{4\\pi^2 a^3}{3G\\left(\\sqrt{3}\\,M + m\\right)}$.",
    "Portanto $T = \\dfrac{2\\pi a^{3/2}}{\\sqrt{3G\\left(\\sqrt{3}\\,M + m\\right)}}$: **alternativa C**."
  ],
  "2026017": [
    "Há duas informações escondidas: as velocidades finais são iguais e os dois corpos são soltos ao mesmo tempo e se encontram ao mesmo tempo. É o sincronismo que amarra a mola ao pêndulo.",
    "Cada um leva um quarto de período para ir do repouso (extremo) até a posição de equilíbrio. Chegar juntos significa períodos iguais: $2\\pi\\sqrt{\\ell/g} = 2\\pi\\sqrt{m/k}$, ou seja, $k = \\dfrac{mg}{\\ell}$ (pêndulo em pequeno ângulo).",
    "Agora compare as energias. O pêndulo desce $\\ell(1 - \\cos\\theta)$ e chega com $\\tfrac{1}{2}mv^2 = mg\\ell(1 - \\cos\\theta)$.",
    "A massa da mola parte comprimida de $|x_1 - x_0|$ e chega ao comprimento natural com $\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}k(x_1 - x_0)^2$.",
    "Velocidades iguais e massas iguais significam energias iguais: $mg\\ell(1 - \\cos\\theta) = \\tfrac{1}{2}k(x_1 - x_0)^2$. Substituindo $k = mg/\\ell$, o $mg$ cancela e sobra $1 - \\cos\\theta = \\dfrac{(x_1 - x_0)^2}{2\\ell^2}$.",
    "Logo $\\cos\\theta = 1 - \\dfrac{(x_1 - x_0)^2}{2\\ell^2}$: **alternativa A**."
  ],
  "2026018": [
    "As massas sobre as colunas funcionam como 'tampas pesadas': cada uma impõe uma pressão extra sobre a água, $m_1g/A_1$ de um lado e $m_2g/A_2$ do outro.",
    "Convertendo em altura de coluna de água equivalente: $\\dfrac{m_1}{A_1} = \\dfrac{200\\ \\text{g}}{100\\ \\text{cm}^2}$ equivale a $2{,}00\\ \\text{cm}$ de água, e $\\dfrac{m_2}{A_2} = \\dfrac{100}{400}$ equivale a $0{,}25\\ \\text{cm}$. O lado 1 é empurrado com mais força, então sua coluna fica mais baixa.",
    "No fundo do vaso, as pressões dos dois lados se igualam: $\\dfrac{m_1g}{A_1} + \\rho g h_1 = \\dfrac{m_2g}{A_2} + \\rho g h_2$, donde $h_2 - h_1 = 2{,}00 - 0{,}25 = 1{,}75\\ \\text{cm}$.",
    "Falta usar o volume total. Pela figura, a água ocupa as duas colunas mais o tubo de conexão: $V_0 = A_1h_1 + A_2h_2 + A_cL_0$, isto é, $2000 = 100h_1 + 400h_2 + 100\\cdot 10$ (tudo em $\\text{cm}^3$).",
    "Substituindo $h_2 = h_1 + 1{,}75$: $1000 = 100h_1 + 400h_1 + 700$, logo $500h_1 = 300$ e $h_1 = 0{,}60\\ \\text{cm}$.",
    "A altura sob $m_1$ é $0{,}60\\ \\text{cm}$: **alternativa E**."
  ],
  "2026019": [
    "Um ar-condicionado é um refrigerador: ele retira calor $Q_f$ do ambiente frio gastando trabalho $W$. A eficiência máxima é a de Carnot, e para refrigerador ela é $\\dfrac{Q_f}{W} = \\dfrac{T_f}{T_q - T_f}$, com temperaturas absolutas.",
    "Convertendo: $T_f = 17 + 273 = 290\\ \\text{K}$ e $T_q = 37 + 273 = 310\\ \\text{K}$. A eficiência máxima é $\\dfrac{290}{20} = 14{,}5$ — para cada joule elétrico, ele retira $14{,}5$ joules de calor.",
    "O calor a retirar é o dos 10 funcionários: $10\\cdot 100 = 1000\\ \\text{W}$. A potência elétrica mínima é $\\dfrac{1000}{14{,}5} \\approx 69\\ \\text{W}$.",
    "O tempo de uso em 4 semanas é $4\\cdot 5\\cdot 8 = 160\\ \\text{h}$. A energia consumida é $0{,}069\\ \\text{kW}\\cdot 160\\ \\text{h} \\approx 11\\ \\text{kWh}$.",
    "A $0{,}91$ reais por kWh, o custo é $11\\cdot 0{,}91 \\approx 10$ reais: **alternativa B**."
  ],
  "2026020": [
    "A cor vista é interferência em filme fino: parte da luz reflete na superfície do óleo e parte atravessa, reflete no fundo (interface óleo–água) e volta. As duas ondas precisam chegar em fase para o verde aparecer forte.",
    "Detalhe decisivo: na reflexão ar–óleo a luz vai para um meio mais refringente ($n = 3/2$) e sofre inversão de fase de $\\pi$; na reflexão óleo–água vai para meio menos refringente ($4/3 < 3/2$) e não inverte. Com uma só inversão, a condição de máximo é $2nt\\cos r = \\left(m + \\tfrac{1}{2}\\right)\\lambda$.",
    "O ângulo dentro do óleo sai da lei de Snell: $\\operatorname{sen} r = \\dfrac{\\operatorname{sen} 45^{\\circ}}{3/2} \\approx 0{,}471$, logo $\\cos r \\approx 0{,}882$.",
    "Para a menor espessura, tome $m = 0$: $t = \\dfrac{\\lambda}{4n\\cos r} = \\dfrac{520\\ \\text{nm}}{4\\cdot 1{,}5\\cdot 0{,}882} \\approx 98\\ \\text{nm}$.",
    "O valor mais próximo é $100\\ \\text{nm}$: **alternativa C**."
  ],
  "2026021": [
    "Primeiro leia o circuito na figura: o cursor divide o potenciômetro em $R_1$ (lado do terminal negativo) e $R_2$ (lado do positivo), com $R_1 + R_2$ constante. O resistor de teste fica em paralelo com $R_1$, e o voltímetro mede a tensão sobre esse paralelo.",
    "Chamando o resistor de teste de $R_x$, a tensão é a de um divisor: $V = 12\\cdot\\dfrac{R_1 \\parallel R_x}{R_2 + (R_1 \\parallel R_x)}$. Quanto maior $R_x$, menos ele 'rouba' corrente do paralelo e maior fica $V$ para a mesma posição do cursor.",
    "No gráfico, a curva do Teste 2 está sempre acima da do Teste 1 para o mesmo $R_1/R_2$. Portanto $R_4 > R_3$ — a alternativa A afirma o contrário e está fora.",
    "Nos extremos dá para eliminar mais: quando $R_2 \\to 0$, as duas curvas tendem a $12\\ \\text{V}$ e a corrente no resistor de teste tende a $12/R_x$, maior no Teste 1 (menor resistência) — a B é falsa. E a razão entre as tensões tende a 1 nesse extremo, não a uma constante $R_4/R_3$ — a E é falsa.",
    "Se o ramo fosse aberto ($R_x \\to \\infty$), a tensão seria ainda maior que nos dois testes, ou seja, a curva ficaria acima da do Teste 2, mais perto dela do que da do Teste 1 — a C também é falsa.",
    "Sobra a D, que é verdadeira: fixada a abscissa $s = R_1/R_x$, tem-se $R_1 = sR_x$; como $R_4 > R_3$, no Teste 2 o $R_1$ é maior (e o $R_2$, que completa o total constante do potenciômetro, é menor), o que eleva $V$. Assim, a curva $V \\times R_1/R_3$ fica abaixo da curva $V \\times R_1/R_4$: **alternativa D**."
  ],
  "2026022": [
    "O ímã caindo dentro do tubo condutor faz o fluxo magnético variar na parede, induzindo correntes de Foucault que, pela lei de Lenz, freiam a queda e dissipam energia por efeito Joule. Os furos são interrupções nesse caminho das correntes.",
    "I é verdadeira: furos tendendo a zero significam tubo praticamente fechado, correntes induzidas máximas, freio máximo e, portanto, aceleração mínima.",
    "II é falsa: com $a = c < b$, os furos em $b$ são maiores e interrompem mais as correntes, logo o freio em $b$ é menor e a aceleração em $b$ é maior que em $c$ — o contrário do afirmado.",
    "III é verdadeira: com $a = b > c$, na região $c$ os furos menores deixam as correntes induzidas mais intensas, e é ali que a dissipação por efeito Joule — e o aquecimento local — é maior.",
    "IV é verdadeira: se a região $b$ for dielétrica ideal, não há correntes induzidas nem freio ali; o ímã chega a $c$ mais rápido e, mesmo freando em $c$, sai com velocidade final maior que no tubo todo condutor.",
    "V é falsa: num tubo todo dielétrico não há correntes induzidas em região alguma; a aceleração é $g$ em $b$ e em $c$, qualquer que seja o tamanho dos furos. Corretas apenas I, III e IV: **alternativa E**."
  ],
  "2026023": [
    "São dois efeitos Doppler encadeados: o sangue se aproxima da fonte (a onda vai contra o fluxo), então ele 'recebe' a onda com frequência maior, e ao refletir funciona como fonte que se aproxima do aparelho, elevando a frequência de novo.",
    "Se $u$ é a velocidade do sangue na artéria, cada etapa multiplica a frequência por aproximadamente $\\left(1 + \\dfrac{u}{v}\\right)$, pois $u \\ll v$. No total, $\\dfrac{\\Delta f}{f} \\approx \\dfrac{2u}{v}$, donde $u = \\dfrac{v\\,\\Delta f}{2f}$. É daí que vem o fator 2 no denominador.",
    "Agora ligue coração e artéria por Bernoulli. Como estão na mesma altura, não há termo gravitacional: $p_{\\text{art}} + \\tfrac{1}{2}\\rho u^2 = p_{\\text{cor}} + \\tfrac{1}{2}\\rho v_c^2$.",
    "A variação de pressão é a diferença entre os termos cinéticos: $p_{\\text{art}} - p_{\\text{cor}} = \\tfrac{1}{2}\\rho\\left(v_c^2 - u^2\\right)$.",
    "Substituindo $u$: $\\Delta p = \\dfrac{1}{2}\\rho\\left[v_c^2 - \\left(\\dfrac{v\\,\\Delta f}{2f}\\right)^2\\right]$: **alternativa C**."
  ],
  "2026024": [
    "Os gráficos são do efeito fotoelétrico em $M$: o patamar é a corrente de saturação, proporcional à intensidade que efetivamente chega a $M$; o ponto onde a curva zera, em $V$ negativo, é o potencial de corte, que só depende da energia do fóton, $e|V_0| = hf - \\phi$.",
    "Leia os gráficos: em (1) e (2) o corte é o mesmo (mesmo $\\lambda$), mas o patamar de (2) é maior; em (3) o patamar é igual ao de (2), mas o corte é bem mais negativo (fótons mais energéticos, $\\lambda$ menor); em (4) não há corrente alguma.",
    "De (2) para (1): mesmo corte, patamar menor — basta diminuir $A$. Possível. De (2) para (4): aumentando $\\lambda$ até o fóton não ter energia para arrancar elétrons (ou até $M$ cair num mínimo de interferência das duas fendas), a corrente some mesmo aumentando $A$. Possível.",
    "De (4) para (3) mudando só $\\lambda$: diminuir $\\lambda$ pode tirar o sistema da situação sem emissão e ainda colocar $M$ num máximo de interferência, gerando o patamar de (3) sem mexer em $A$. Possível. De (3) para (1), aumentar $\\lambda$ reduz o módulo do corte e diminuir $A$ reduz o patamar. Possível.",
    "Já de (2) para (3) o módulo do potencial de corte aumenta, o que exige fótons mais energéticos, ou seja, $\\lambda$ menor. Afirmar que isso se faz aumentando apenas $\\lambda$ é falso: **alternativa C**."
  ],
  "2025013": [
    "Não confunda deslocamento com distância percorrida. A velocidade média é deslocamento sobre tempo: ela se anula quando a partícula volta à posição inicial, $x(t) = x(0)$.",
    "No início, $x(0) = \\sqrt{D^2 + D^2} = \\sqrt{2}\\,D$. A função $x(t) = \\sqrt{D^2 + (Vt - D)^2}$ diminui até o mínimo $x = D$ em $Vt = D$ e depois cresce simetricamente.",
    "A partícula retorna a $\\sqrt{2}\\,D$ quando $(Vt - D)^2 = D^2$ com $t > 0$, isto é, em $Vt = 2D$. Nesse instante o deslocamento é nulo e $\\bar{v} = 0$.",
    "Mas o caminho andado não é nulo: ela desceu de $\\sqrt{2}\\,D$ até $D$ e subiu de volta, percorrendo $\\left(\\sqrt{2} - 1\\right)D$ em cada trecho.",
    "A distância total percorrida é $2\\left(\\sqrt{2} - 1\\right)D$: **alternativa B**."
  ],
  "2025014": [
    "Pela figura, o carrinho acelera no trecho horizontal $AB$ de comprimento $\\ell$, desce a semicircunferência de raio $R$ até $C$ (uma queda de $2R$) e segue em movimento uniforme até colidir em $D$ com outro carrinho parado, de mesma massa.",
    "Em $B$, partindo do repouso com aceleração $a_0$: $v_B^2 = 2a_0\\ell$.",
    "De $B$ a $C$ só a gravidade trabalha (sem atrito), e a energia mecânica se conserva: $\\tfrac{1}{2}mv_C^2 = \\tfrac{1}{2}mv_B^2 + mg(2R)$, ou seja, $v_C^2 = 2a_0\\ell + 4gR$.",
    "De $C$ a $D$ a velocidade não muda. Na colisão perfeitamente inelástica com um carrinho idêntico parado, a quantidade de movimento se conserva: $mv_C = 2mv'$, logo $v' = v_C/2$.",
    "Portanto $v' = \\dfrac{1}{2}\\sqrt{2a_0\\ell + 4gR}$: **alternativa A**."
  ],
  "2025015": [
    "Entre a fase cheia e a nova, o satélite percorre meia volta em torno do planeta (a geometria Sol–planeta–satélite se inverte). Se isso leva 58 dias, o período orbital é $T = 116$ dias $\\approx 1{,}0\\times 10^7\\ \\text{s}$.",
    "Como a massa do planeta é a da Terra e muito maior que a do satélite, vale a terceira lei de Kepler na forma $T^2 = \\dfrac{4\\pi^2 r^3}{GM_{\\text{Terra}}}$.",
    "Isolando a distância: $r = \\left(\\dfrac{GM_{\\text{Terra}}T^2}{4\\pi^2}\\right)^{1/3}$. Com $GM_{\\text{Terra}} \\approx 4{,}0\\times 10^{14}\\ \\text{m}^3/\\text{s}^2$ e $T^2 \\approx 1{,}0\\times 10^{14}\\ \\text{s}^2$, o interior da raiz cúbica é da ordem de $10^{27}\\ \\text{m}^3$.",
    "A raiz cúbica dá $r \\approx 1{,}0\\times 10^9\\ \\text{m}$ — bem mais longe que a Lua, o que faz sentido para um período quase quatro vezes maior.",
    "A estimativa correta é $1\\times 10^9\\ \\text{m}$: **alternativa B**."
  ],
  "2025016": [
    "Traduzindo os tempos: se o oscilador 1 completa 1 oscilação no mesmo tempo em que o 2 completa 2 e o 3 completa 3, as frequências estão na razão $f_1 : f_2 : f_3 = 1 : 2 : 3$.",
    "Como $f \\propto \\sqrt{k}$ para a mesma massa, as constantes estão na razão dos quadrados: $k_1 : k_2 : k_3 = 1 : 4 : 9$.",
    "Em série, quem soma é o inverso da constante (a mesma força deforma cada mola): $\\dfrac{1}{k_{\\text{eq}}} = \\dfrac{1}{k_1} + \\dfrac{1}{4k_1} + \\dfrac{1}{9k_1} = \\dfrac{36 + 9 + 4}{36k_1} = \\dfrac{49}{36k_1}$, logo $k_{\\text{eq}} = \\dfrac{36}{49}k_1$.",
    "O sistema em série oscila com massa $4m$: $f_{\\text{serie}} = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k_{\\text{eq}}}{4m}} = f_1\\sqrt{\\dfrac{36}{49\\cdot 4}} = \\dfrac{3}{7}f_1$.",
    "A razão pedida é $\\dfrac{f_1}{f_{\\text{serie}}} = \\dfrac{7}{3} \\approx 2{,}3$: **alternativa D**."
  ],
  "2025017": [
    "O equilíbrio é de torques em torno da articulação. Peso e empuxo são verticais, então o ângulo da barra cancela: só importam as distâncias ao longo da barra. Se a fração submersa é $f$, o empuxo atua no centro do trecho mergulhado, a $L\\left(1 - \\tfrac{f}{2}\\right)$ da articulação.",
    "Na figura (a), $f = 0{,}25$ e o torque do peso, aplicado em $L/2$, equilibra o do empuxo: $\\rho_b L A g\\cdot\\dfrac{L}{2} = \\rho_{\\ell}\\,(0{,}25\\,LA)\\,g\\cdot L\\left(1 - \\dfrac{0{,}25}{2}\\right)$. Daí sai a razão de densidades: $\\dfrac{\\rho_b}{\\rho_{\\ell}} = 2f - f^2 = 0{,}50 - 0{,}0625 = \\dfrac{7}{16}$.",
    "Na figura (b), entra o objeto pontual de massa $M/2$ na extremidade livre. O torque gravitacional total passa a ser $Mg\\dfrac{L}{2} + \\dfrac{M}{2}gL = MgL$ — o dobro do caso (a).",
    "Com a nova fração submersa $f'$, o equilíbrio de torques dá $MgL = \\rho_{\\ell} f'LA\\,g\\,L\\left(1 - \\tfrac{f'}{2}\\right)$. Como $M = \\rho_b LA$, dividindo tudo: $\\dfrac{\\rho_b}{\\rho_{\\ell}} = f'\\left(1 - \\dfrac{f'}{2}\\right) = \\dfrac{7}{16}$.",
    "Resolvendo $f'^2 - 2f' + \\tfrac{7}{8} = 0$, a raiz fisicamente aceitável (a outra passa de 1) é $f' = 1 - \\dfrac{\\sqrt{2}}{4}$.",
    "O novo comprimento submerso é $L\\left(1 - \\dfrac{\\sqrt{2}}{4}\\right)$: **alternativa B**."
  ],
  "2025018": [
    "Na forma adaptada do acervo, o trabalho realizado pelo gás é chamado de $Q$. O lado esquerdo tem vácuo, então quem segura o êmbolo é só a mola: no equilíbrio inicial, a força elástica equilibra a força da pressão do gás.",
    "Se $x_0$ é a deformação inicial da mola em relação ao comprimento natural, esse equilíbrio diz $kx_0 = P_0A$, ou seja, $x_0 = \\dfrac{P_0A}{k}$.",
    "A expansão é quase-estática: o êmbolo não ganha energia cinética, e do lado do vácuo não há trabalho contra pressão alguma. Todo o trabalho $Q$ do gás vira energia potencial elástica adicional da mola.",
    "Se $x$ é a deformação final (a diferença pedida entre comprimento natural e comprimento final), então $Q = \\tfrac{1}{2}kx^2 - \\tfrac{1}{2}kx_0^2$.",
    "Isolando: $x^2 = \\dfrac{2Q}{k} + x_0^2 = \\dfrac{2Q}{k} + \\left(\\dfrac{P_0A}{k}\\right)^2$, logo $x = \\sqrt{\\dfrac{2Q}{k} + \\left(\\dfrac{P_0A}{k}\\right)^2}$: **alternativa E**."
  ],
  "2025019": [
    "O pistão maior, de raio $R_1$, capta a energia da onda sobre uma área grande e a entrega integralmente ao pistão menor, de raio $R_2$. A potência é a mesma; o que muda é a área sobre a qual ela se concentra.",
    "Intensidade é potência por área: $I_1 = \\dfrac{P}{\\pi R_1^2}$ na entrada e $I_2 = \\dfrac{P}{\\pi R_2^2}$ na saída. A razão é $\\dfrac{I_2}{I_1} = \\left(\\dfrac{R_1}{R_2}\\right)^2$ — o quadrado vem das áreas.",
    "A amplificação em decibéis para intensidade usa $10\\log$: $\\Delta = 10\\log\\left(\\dfrac{I_2}{I_1}\\right) = 10\\log\\left(\\dfrac{R_1}{R_2}\\right)^2$.",
    "O quadrado sai do logaritmo multiplicando: $\\Delta = 20\\log\\left(\\dfrac{R_1}{R_2}\\right)$ dB. Não é 40: o fator 10 já é o da definição para intensidade.",
    "A amplificação é $20\\log\\left(\\dfrac{R_1}{R_2}\\right)$: **alternativa C**."
  ],
  "2025020": [
    "Afirmação I é falsa: se todos os comprimentos de onda emergissem com o mesmo ângulo, não haveria separação de cores. É justamente a dependência do índice de refração com $\\lambda$ que espalha as cores em ângulos diferentes.",
    "Afirmação II é verdadeira: o raio refrata ao entrar na gotícula, sofre reflexão interna na face posterior e refrata de novo ao sair, voltando em direção ao observador. Sem a reflexão interna, a luz seguiria para a frente e não formaria o arco visto de costas para o Sol.",
    "Afirmação III é verdadeira: a luz solar é policromática e a água é dispersiva no visível, ou seja, $n$ varia com $\\lambda$; cada cor é desviada de um ângulo próprio e o arco aparece colorido.",
    "Corretas apenas II e III: **alternativa D**."
  ],
  "2025021": [
    "Primeiro, onde fica a interface óleo–água no cubo? O cubo flutua com a face superior na superfície do óleo; se uma fração $y$ da sua altura está na água e o resto no óleo, o equilíbrio de flutuação iguala a densidade do cubo à média ponderada: $d_c = d_o(1-y) + d_a y$.",
    "Substituindo: $0{,}92 = 0{,}90(1-y) + 1{,}0\\,y$, donde $y = 0{,}20$. Ou seja, 20% da altura das faces laterais está na água e 80% no óleo.",
    "Agora a geometria do capacitor: o cubo de lado $L$ está centrado horizontalmente no tanque de lado $L+a$, então a folga lateral é $a/2$ de cada lado; já embaixo, com o topo alinhado ao tanque, a folga é $a$. A face superior, exposta, não forma capacitor.",
    "Cada face lateral é um capacitor de placas de área $L^2$ separadas por $a/2$, dividido entre óleo (80%) e água (20%): as 4 faces contribuem com $4\\cdot\\dfrac{\\varepsilon_0 L^2}{a/2}\\left(0{,}8\\kappa_o + 0{,}2\\kappa_a\\right) = \\dfrac{\\varepsilon_0 L^2}{a}\\left(6{,}4\\kappa_o + 1{,}6\\kappa_a\\right)$.",
    "A face inferior, toda na água e separada por $a$, contribui com $\\dfrac{\\varepsilon_0\\kappa_a L^2}{a}$. Somando tudo em paralelo: $C = \\left(\\varepsilon_0\\dfrac{L^2}{a}\\right)\\left(6{,}4\\kappa_o + 2{,}6\\kappa_a\\right)$: **alternativa A**."
  ],
  "2025022": [
    "O circuito da figura é uma ponte de Wheatstone: a fonte de $12{,}0\\ \\text{V}$ alimenta os nós $A$ e $D$; o ramo de cima tem $R_x$ e $R_3$ com o nó $C$ no meio, e o de baixo tem $R_1$ e o reostato $R_2$ com o nó $B$ no meio. O voltímetro mede entre $C$ e $B$.",
    "Quando a ponte está equilibrada, $C$ e $B$ estão no mesmo potencial e o voltímetro marca zero. Isso acontece quando os divisores de tensão dos dois ramos dão a mesma fração: $\\dfrac{R_x}{R_x + R_3} = \\dfrac{R_1}{R_1 + R_2}$, o que se simplifica para $R_xR_2 = R_1R_3$.",
    "No gráfico, a voltagem cruza o zero em $R_2 \\approx 60\\ \\Omega$ (o ponto medido em $60\\ \\Omega$ está sobre o eixo).",
    "Logo $R_x = \\dfrac{R_1R_3}{R_2} = \\dfrac{20\\cdot 30}{60} = 10\\ \\Omega$.",
    "O valor aproximado é $10\\ \\Omega$: **alternativa B**."
  ],
  "2025023": [
    "Primeiro descubra a circunferência: ela passa pela origem, por $(4, 0, 0)$ e por $(2, 2, 0)$, todos no plano $xy$. O centro é $(2, 0, 0)$ e o raio é $2\\ \\text{m}$, pois os três pontos distam $2\\ \\text{m}$ desse centro.",
    "A área do círculo é $\\pi r^2 = 4\\pi\\ \\text{m}^2$. Como o plano do circuito é o $xy$, só a componente $z$ do campo atravessa a superfície — as componentes em $\\hat{i}$ e $\\hat{j}$ são tangentes ao plano e não produzem fluxo.",
    "A taxa de variação do fluxo é, em módulo, área vezes a taxa da componente $z$: $\\left|\\dfrac{d\\Phi}{dt}\\right| = 4\\pi\\cdot 12 = 48\\pi\\ \\text{V}$, que pela lei de Faraday é a força eletromotriz induzida.",
    "A resistência do fio é o comprimento da circunferência, $2\\pi r = 4\\pi\\ \\text{m}$, vezes $3\\ \\Omega/\\text{m}$: $R = 12\\pi\\ \\Omega$.",
    "A corrente é $I = \\dfrac{48\\pi}{12\\pi} = 4{,}0\\ \\text{A}$: **alternativa C**."
  ],
  "2025024": [
    "No espalhamento Raman, o fóton troca um quantum de energia vibracional com o cristal. Aqui o fóton saiu com comprimento de onda menor ($590\\ \\text{nm}$) que o incidente ($620\\ \\text{nm}$): ele ganhou energia — é o processo anti-Stokes, possível à temperatura ambiente porque há modos vibracionais excitados para 'roubar' energia.",
    "O quantum trocado é a diferença de energias: $\\Delta E = hc\\left(\\dfrac{1}{590} - \\dfrac{1}{620}\\right)$ (com $\\lambda$ em nm).",
    "Perto do zero absoluto, o cristal está no estado vibracional fundamental: não há energia vibracional para ceder ao fóton. O único processo possível é o Stokes, em que o fóton perde o mesmo quantum $\\Delta E$ para excitar o modo.",
    "Então $\\dfrac{hc}{\\lambda'} = \\dfrac{hc}{620} - \\Delta E$, ou seja, $\\dfrac{1}{\\lambda'} = \\dfrac{2}{620} - \\dfrac{1}{590}$ em $\\text{nm}^{-1}$.",
    "Calculando: $\\lambda' \\approx 653\\ \\text{nm}$: **alternativa E**."
  ],
  "2024001": [
    "A ideia é traduzir cada leitura pela sua curva de calibração antes de montar a energia: contagem não é a grandeza, é só o ponteiro do aparelho.",
    "No tempo, a reta passa por $5$ contagens em $10\\ \\mathrm{s}$; logo cada contagem vale $2\\ \\mathrm{s}$ e o intervalo de $0$ a $1$ contagem é $\\Delta t=2\\ \\mathrm{s}$.",
    "No comprimento, a reta desce de $10$ contagens em $0\\ \\mathrm{cm}$ até $0$ em $10\\ \\mathrm{cm}$: a contagem $6$ marca $4\\ \\mathrm{cm}$ e a contagem $2$ marca $8\\ \\mathrm{cm}$, ou seja, o deslocamento é $\\Delta x=4\\ \\mathrm{cm}=0{,}04\\ \\mathrm{m}$.",
    "A velocidade do movimento uniforme é o deslocamento repartido pelo tempo: $v=\\dfrac{\\Delta x}{\\Delta t}=\\dfrac{0{,}04}{2}=0{,}02\\ \\mathrm{m/s}$.",
    "Na massa, a curva é uma parábola que passa por $1$ contagem em $3\\ \\mathrm{g}$ e por $4$ contagens em $6\\ \\mathrm{g}$; dobrar a massa quadruplica a leitura, $E_m=(m/3\\ \\mathrm{g})^2$. Para $E_m=3$, vem $m=3\\sqrt{3}\\ \\mathrm{g}\\approx5{,}2\\ \\mathrm{g}=5{,}2\\times10^{-3}\\ \\mathrm{kg}$.",
    "Juntando massa e velocidade na energia cinética, $E_c=\\dfrac{1}{2}mv^2=\\dfrac{1}{2}(5{,}2\\times10^{-3})(0{,}02)^2\\approx1{,}0\\times10^{-6}\\ \\mathrm{J}$.",
    "Portanto, $E_c\\approx1{,}0\\ \\mu\\mathrm{J}$: **alternativa D**."
  ],
  "2024002": [
    "Desenhe mentalmente o raio que sai da lâmpada, raspa o topo do objeto de altura $h$ e continua até a parede da esquerda: é a ponta dessa reta que desenha a sombra.",
    "Pela figura, o objeto está a $2a$ da parede e a lâmpada cai a $3a$ da parede, isto é, a $a$ do objeto. Se a lâmpada está à altura $y$ e a sombra na parede à altura $y_s$, os triângulos semelhantes dão a mesma inclinação dos dois lados do topo do objeto: $\\dfrac{y-h}{a}=\\dfrac{h-y_s}{2a}$.",
    "Daí $y_s=3h-2y$: quando a lâmpada desce um tanto, a sombra sobe o dobro desse tanto. A sombra só começa a aparecer na parede quando $y_s=0$, ou seja, quando a lâmpada já desceu até $y=3h/2$ (possível porque $h<H/2$).",
    "Até esse instante a lâmpada caiu $H-3h/2$ em queda livre, ganhando a velocidade $v=\\sqrt{2g(H-3h/2)}$, como em qualquer queda a partir do repouso.",
    "Como a sombra se move o dobro, o módulo da velocidade dela nesse instante é $v_s=2v=2\\sqrt{2g(H-3h/2)}$.",
    "Logo, a expressão correta é $2\\sqrt{2g(H-3h/2)}$: **alternativa D**."
  ],
  "2024003": [
    "A cavidade tira massa da parte de cima, então o centro de massa fica um pouco abaixo do centro geométrico da esfera. A conta é a de uma esfera cheia menos uma esferinha vazia.",
    "A cavidade tem raio $R/2$, logo $1/8$ do volume, e seu centro está $R/2$ acima do centro da esfera. O deslocamento do centro de massa é $\\dfrac{(1/8)(R/2)}{1-1/8}=\\dfrac{R}{14}$ para baixo do centro geométrico.",
    "No início o ápice $A$ está a $15R$, o centro geométrico a $14R$ e o centro de massa a $14R-R/14$. No contato com o solo o centro geométrico está a $R$ e o centro de massa a $R-R/14$: ele caiu exatamente $13R$.",
    "A velocidade de chegada é a de uma queda de $13R$, $v=\\sqrt{2g\\cdot13R}$, e a colisão devolve a fração dada pelo coeficiente de restituição: $v'=0{,}80\\,v$.",
    "Subindo, o centro de massa recupera a altura proporcional ao quadrado da velocidade: sobe $(0{,}80)^2\\times13R=8{,}32R$ a partir da altura do contato, $13R/14\\approx0{,}93R$.",
    "A altura máxima do centro de massa é $8{,}32R+0{,}93R\\approx9{,}3R$: **alternativa C**."
  ],
  "2024004": [
    "A Terra já carrega o foguete para o leste: lançar no sentido da rotação é aproveitar essa velocidade inicial de graça, e o impulso precisa fornecer só o que falta para escapar.",
    "A velocidade de escape é $v_e=\\sqrt{\\dfrac{2GM_{Terra}}{R_{Terra}}}\\approx11{,}2\\ \\mathrm{km/s}$, com as constantes do cabeçalho da prova.",
    "No equador, a superfície gira a $v_{rot}=\\dfrac{2\\pi R_{Terra}}{24\\ \\mathrm{h}}\\approx0{,}47\\ \\mathrm{km/s}$. Na latitude $60^\\circ$ o círculo percorrido é menor pelo fator $\\cos60^\\circ=1/2$, e a ajuda cai para $\\approx0{,}23\\ \\mathrm{km/s}$.",
    "O impulso é proporcional ao acréscimo de velocidade que falta: no equador, $11{,}2-0{,}47$; na latitude $60^\\circ$, $11{,}2-0{,}23$, em $\\mathrm{km/s}$.",
    "A razão pedida é $\\dfrac{11{,}2-0{,}47}{11{,}2-0{,}23}\\approx\\dfrac{10{,}73}{10{,}97}\\approx0{,}98$: a base equatorial precisa de um impulso um pouco menor.",
    "Portanto, a melhor estimativa é $0{,}98$: **alternativa B**."
  ],
  "2024005": [
    "Quando Marte está perto, ele parece maior; quando está longe, menor. A área aparente cresce com o quadrado do tamanho aparente, que por sua vez é inversamente proporcional à distância.",
    "Se a área aparente varia $60$ vezes, o diâmetro aparente varia $\\sqrt{60}\\approx7{,}7$ vezes, e a razão entre a maior e a menor distância Terra–Marte também é $7{,}7$.",
    "Chamando de $r$ o raio da órbita de Marte em unidades da órbita da Terra, na oposição a distância é $r-1$ e na conjunção é $r+1$. Logo $\\dfrac{r+1}{r-1}=7{,}7$, o que dá $r=\\dfrac{8{,}7}{6{,}7}\\approx1{,}30$.",
    "Pela terceira lei de Kepler, período ao quadrado acompanha o cubo do raio: $T=r^{3/2}$ anos terrestres, ou seja, $T\\approx(1{,}30)^{3/2}\\approx1{,}48$ ano.",
    "Convertendo, $1{,}48\\times12\\approx18$ meses terrestres.",
    "Logo, o período estimado é de $18$ meses: **alternativa B**."
  ],
  "2024006": [
    "Os dois pêndulos começam juntos, mas o fio que dilata mais fica mais comprido no dia quente e passa a oscilar um pouco mais devagar: a defasagem nasce desse atraso acumulado, ciclo após ciclo.",
    "O período cresce com a raiz do comprimento, $T=2\\pi\\sqrt{L/g}$; para variações pequenas, a variação relativa do período é metade da variação relativa do comprimento: $\\dfrac{\\Delta T}{T}\\approx\\dfrac{1}{2}\\alpha\\,\\Delta\\theta$.",
    "A temperatura subiu $20\\ ^\\circ\\mathrm{C}$ e os coeficientes diferem de $5\\times10^{-5}\\ ^\\circ\\mathrm{C}^{-1}$, então os períodos diferem relativamente de $\\dfrac{1}{2}(5\\times10^{-5})(20)=5\\times10^{-4}$.",
    "Com $T=2\\ \\mathrm{s}$, cada pêndulo faz $0{,}5$ ciclo por segundo; a diferença de ritmo é $0{,}5\\times5\\times10^{-4}=2{,}5\\times10^{-4}$ ciclo por segundo.",
    "Para acumular meio ciclo de defasagem, o tempo é $t=\\dfrac{0{,}5}{2{,}5\\times10^{-4}}=2000\\ \\mathrm{s}\\approx33\\ \\mathrm{min}$.",
    "Portanto, a defasagem de meio ciclo aparece após cerca de $33\\ \\mathrm{min}$: **alternativa B**."
  ],
  "2024007": [
    "O microscópio amplia em duas etapas: a objetiva forma uma imagem real ampliada da amostra, e a ocular amplia de novo essa imagem. O aumento total é o produto dos dois.",
    "Para a objetiva, a amostra está a $p=5{,}2\\ \\mathrm{mm}$, logo além do foco de $5\\ \\mathrm{mm}$ por bem pouco; a imagem vai para longe: $\\dfrac{1}{p'}=\\dfrac{1}{5}-\\dfrac{1}{5{,}2}$ dá $p'=130\\ \\mathrm{mm}$, e o aumento é $p'/p=130/5{,}2=25$ em módulo.",
    "Essa imagem fica a $130\\ \\mathrm{mm}$ da objetiva e, como as lentes distam $190\\ \\mathrm{mm}$, ela está a $190-130=60\\ \\mathrm{mm}$ da ocular, dentro da distância focal dela ($70\\ \\mathrm{mm}$): a ocular funciona como lupa, com imagem virtual.",
    "Para a ocular, $\\dfrac{1}{p'}=\\dfrac{1}{70}-\\dfrac{1}{60}$ dá $p'=-420\\ \\mathrm{mm}$ (o sinal indica imagem virtual, do mesmo lado do objeto), e o aumento é $420/60=7$ em módulo.",
    "Multiplicando as duas ampliações, $25\\times7=175$.",
    "Logo, o módulo do aumento linear é $175$: **alternativa E**."
  ],
  "2024008": [
    "O semicírculo está centrado exatamente na fenda superior, e isso é a chave: qualquer raio que sai da fenda atravessa o material ao longo de um raio do semicírculo, percorrendo sempre o mesmo caminho geométrico $R$ dentro dele.",
    "Nesse trecho, o caminho óptico é $nR$ em vez de $R$ no ar; a onda da fenda superior sai atrasada de um caminho óptico extra $(n-1)R$ em relação à da fenda inferior.",
    "No anteparo, subir um tanto $x$ aproxima o ponto da fenda superior e encurta o caminho geométrico dela de aproximadamente $a x/L$, com $a$ a separação entre as fendas. O máximo central, onde os dois caminhos ópticos se igualam, é empurrado para cima até $a x/L=(n-1)R$.",
    "Os demais picos ficam espaçados como no Young comum, de $\\lambda L/a$ em $\\lambda L/a$, a partir desse máximo central deslocado. Como $\\lambda>R$ e $n<2$, o atraso $(n-1)R$ é menor que um comprimento de onda e não há troca de ordem.",
    "Assim, o $m$-ésimo pico acima do máximo central está em $x_m=\\left(\\lambda m+(n-1)R\\right)\\dfrac{L}{a}$.",
    "Portanto, a expressão correta é a da **alternativa A**."
  ],
  "2024009": [
    "Pense na casca aterrada como uma fronteira mantida em potencial zero: ela reorganiza as cargas induzidas de modo a blindar completamente o exterior.",
    "I é verdadeira: fora da casca, o potencial é zero na casca e zero no infinito, sem cargas na região externa; logo o potencial é zero em todo o exterior e o campo elétrico também. Equivalentemente, a carga total vista de fora é nula.",
    "II é verdadeira: para o exterior não sentir nada, a carga induzida na casca tem de cancelar a carga interna, $Q_{ind}=-Q$, distribuída na superfície interna, mais concentrada no lado próximo de $Q$.",
    "III compara dois pontos à mesma distância $R/4$ de $Q$, um acima e outro abaixo dela: só com $Q$, os campos teriam o mesmo módulo. Quem desempata é a carga induzida, concentrada na parte superior da casca, perto do ponto $(0,3R/4)$.",
    "Pelo método das imagens, o efeito da casca equivale a uma carga imagem $-2Q$ em $(0,2R)$. No ponto superior, os campos de $Q$ e da imagem apontam ambos para cima e se somam: $\\dfrac{kQ}{(R/4)^2}+\\dfrac{k(2Q)}{(5R/4)^2}=17{,}28\\,\\dfrac{kQ}{R^2}$. No ponto inferior, a imagem puxa para cima contra o campo de $Q$: $\\dfrac{kQ}{(R/4)^2}-\\dfrac{k(2Q)}{(7R/4)^2}\\approx15{,}35\\,\\dfrac{kQ}{R^2}$.",
    "O campo em $(0,3R/4)$ é, portanto, mais intenso: III também é verdadeira.",
    "Estão corretas I, II e III: **alternativa E**."
  ],
  "2024010": [
    "Na forma adaptada do acervo, o próton entra subindo pelo ponto $x=R$ da borda da região com campo entrando no plano do papel, como mostram os símbolos da figura.",
    "A força magnética sobre uma carga positiva que sobe num campo que entra no papel aponta para a esquerda, perpendicular à velocidade: o próton descreve um arco de circunferência de raio $R$, com centro deslocado de $R$ para a esquerda do ponto de entrada, ou seja, na origem.",
    "A trajetória é, então, o arco $x^2+y^2=R^2$ no primeiro quadrante; como $R>L/2$, o próton de fato alcança a altura do detetor, $y=L/2$.",
    "Nesse cruzamento, $x^2=R^2-(L/2)^2$, com $x>0$. Escrevendo o triângulo retângulo de hipotenusa $R$ e cateto oposto $L/2$, o cateto adjacente é $x=R\\cos\\left(\\operatorname{arcsen}\\dfrac{L}{2R}\\right)$.",
    "Logo, o detetor deve estar em $x=R\\cos\\left(\\operatorname{arcsen}\\dfrac{L}{2R}\\right)$: **alternativa D**."
  ],
  "2024011": [
    "A cadeia é: a tensão da fonte cresce com o tempo, a corrente no solenoide acompanha, o campo dentro dele cresce junto, e a sonda sente esse fluxo variando.",
    "Como a resistência $R$ domina o circuito, a corrente é simplesmente a da lei de Ohm, $I=U/R=\\dfrac{U_0}{t_0 R}\\,t$, crescendo a uma taxa constante $\\dfrac{dI}{dt}=\\dfrac{U_0}{t_0 R}$.",
    "Dentro de um solenoide longo de $n$ espiras e comprimento $L$, o campo é uniforme e vale $B=\\mu_0\\dfrac{n}{L}I$; ele cresce à taxa $\\dfrac{dB}{dt}=\\mu_0\\dfrac{n}{L}\\dfrac{U_0}{t_0 R}$.",
    "A sonda tem $m$ espiras de raio $r$ alinhadas com o campo, de modo que o fluxo total através dela é $m$ vezes a área de uma espira vezes o campo: $\\Phi=m\\pi r^2 B$.",
    "Pela lei de Faraday, a tensão induzida é a taxa de variação desse fluxo: $|\\varepsilon|=m\\pi r^2\\dfrac{dB}{dt}=\\dfrac{mn\\mu_0}{L}\\left(\\pi\\dfrac{r^2}{R}\\right)\\left(\\dfrac{U_0}{t_0}\\right)$.",
    "Portanto, a magnitude medida pelo voltímetro é a da **alternativa C**."
  ],
  "2024012": [
    "Simultaneidade depende do referencial: dois pulsos emitidos ao mesmo tempo nas pontas do foguete não são simultâneos para a estação, porque os relógios das duas pontas estão dessincronizados no referencial dela.",
    "No referencial do foguete, os eventos têm $\\Delta t'=0$ e separação $\\Delta x'=700\\ \\mathrm{m}$. A transformação de Lorentz mistura espaço e tempo: $\\Delta t=\\gamma\\left(\\Delta t'+\\dfrac{v\\,\\Delta x'}{c^2}\\right)$.",
    "A velocidade é $v=3\\times10^3\\ \\mathrm{km/s}=3\\times10^6\\ \\mathrm{m/s}$, apenas $0{,}01c$, de modo que $\\gamma\\approx1$ e sobra o termo de simultaneidade: $\\Delta t\\approx\\dfrac{vL}{c^2}$.",
    "Substituindo, $\\Delta t\\approx\\dfrac{(3\\times10^6)(700)}{(3\\times10^8)^2}\\approx2{,}3\\times10^{-8}\\ \\mathrm{s}\\approx20\\ \\mathrm{ns}$.",
    "Logo, o astronauta da estação mede cerca de $20\\ \\mathrm{ns}$ entre as emissões: **alternativa C**."
  ],
  "2023001": [
    "Com ar, duas coisas acontecem ao mesmo tempo: o arrasto dissipa energia e freia a componente horizontal, mas a gravidade continua puxando para baixo. As curvas possíveis têm de respeitar isso.",
    "Logo no início, a velocidade é horizontal e o arrasto aponta contra ela, enquanto a gravidade é perpendicular ao movimento: o módulo da velocidade começa diminuindo. Uma curva que já nasce subindo acima da do vácuo, como a I, não pode descrever o arrasto.",
    "A energia também decide: ao chegar ao solo, a partícula caiu a mesma altura, mas perdeu energia para o ar, então a velocidade final é menor que a do vácuo. A curva I termina com a mesma velocidade final do vácuo, o que a elimina de novo.",
    "O alcance também encolhe: para cada avanço horizontal $x$, a inclinação da trajetória $dy/dx$ cresce mais rápido com ar, porque a componente horizontal só diminui; a partícula atinge a altura do solo com $x$ menor que no vácuo. A curva III, que termina no mesmo $x$ do vácuo, está fora.",
    "Sobram a II, de arrasto fraco, com pequena queda inicial da velocidade, alcance e velocidade final menores que no vácuo, e a IV, de arrasto forte, em que a velocidade despenca e a partícula cai quase na vertical, com alcance bem pequeno.",
    "Podem descrever o lançamento no ar apenas as curvas II e IV: **alternativa D**."
  ],
  "2023002": [
    "O disco gira e a extremidade da mola passeia pela borda; o que manda no equilíbrio é a energia potencial elástica, $U=\\dfrac{1}{2}k(d-L)^2$, onde $d$ é a distância entre a parede e o ponto de fixação na borda.",
    "Essa distância varia entre $L-R$, no ponto $A$, e $L+R$, no ponto $B$. Nos dois, a força da mola passa pelo centro $O$ e o torque é nulo: são equilíbrios, mas com a mola deformada de $R$, nos topos da energia, logo instáveis.",
    "Há ainda os pontos em que $d=L$, com a mola no comprimento natural: neles $U=0$, o mínimo possível, e são equilíbrios estáveis. A afirmação 1, que só enxerga $A$ e $B$, é falsa.",
    "Partindo de $A$, a energia já é $\\dfrac{1}{2}kR^2$, exatamente a altura da barreira em $B$; qualquer pequeno torque impulsivo acrescenta energia cinética e o disco passa a ter energia acima do máximo de $U$, completando voltas indefinidamente sem dissipação. A afirmação 2 é verdadeira e a 4, que culpa a massa grande ou o $k$ pequeno, é falsa: a comparação de energias não depende deles.",
    "Nos equilíbrios estáveis, $d=L$ impõe, pela lei dos cossenos no triângulo parede–$O$–fixação, um ângulo $\\angle AOC$ com $\\cos\\angle AOC=\\dfrac{R}{2L}<\\dfrac{1}{2}$, ou seja, maior que $60^\\circ$. Dentro de $30^\\circ$ de $A$ nunca há equilíbrio estável: a afirmação 8 é verdadeira.",
    "Somando as verdadeiras, $2+8=10$: **alternativa E**."
  ],
  "2023003": [
    "Acelerar o conjunto para cima é como aumentar a gravidade que o êmbolo sente: no referencial da plataforma, tudo pesa como se $g$ virasse $g+g/10$.",
    "No equilíbrio inicial, a pressão do gás sustenta a atmosfera mais o peso do êmbolo: $P_i=P_{atm}+\\dfrac{mg}{A}$.",
    "Na nova posição, com aceleração $g/10$ para cima, o êmbolo exige mais pressão: $P_f=P_{atm}+\\dfrac{m(g+g/10)}{A}=P_{atm}+\\dfrac{1{,}1\\,mg}{A}$. O gás é comprimido e o êmbolo desce.",
    "A transformação é isentrópica, isto é, adiabática reversível: para o gás monoatômico, $\\gamma=5/3$ e vale $P_iV_i^{\\gamma}=P_fV_f^{\\gamma}$, de modo que $V_f=V_i\\left(\\dfrac{P_i}{P_f}\\right)^{3/5}$.",
    "O deslocamento do êmbolo é a redução de volume repartida pela área: $\\Delta x=\\dfrac{V_i-V_f}{A}=\\dfrac{V_i}{A}\\left[1-\\left(\\dfrac{AP_{atm}+mg}{AP_{atm}+1{,}1\\,mg}\\right)^{3/5}\\right]$.",
    "Portanto, o módulo do deslocamento é o da **alternativa E**."
  ],
  "2023004": [
    "A força $F$ que o tubo exerce logo na entrada do trecho circular carrega a informação da velocidade inicial: no ponto mais baixo do círculo, o tubo precisa sustentar o peso e ainda fornecer a força centrípeta para cima.",
    "Assim, $F-mg=\\dfrac{mv_0^2}{R}$, e a energia cinética inicial é $\\dfrac{1}{2}mv_0^2=\\dfrac{R(F-mg)}{2}$.",
    "Pela figura, depois da meia-volta o corpo está $2R$ acima da entrada, segue na horizontal e sobe mais $h$ até sair do tubo e entrar no fluido. Sem atrito no tubo, a energia cinética na entrada do fluido é $E=\\dfrac{R(F-mg)}{2}-mg(2R+h)=\\dfrac{FR}{2}-\\dfrac{5}{2}mgR-mgh$.",
    "Dentro do fluido, o corpo sobe de $h$ até $H$ (alturas medidas da linha do trecho horizontal), perdendo $mg(H-h)$ para a gravidade e um terço de $E$ para o atrito viscoso, até parar: $E=mg(H-h)+\\dfrac{E}{3}$, ou seja, $\\dfrac{2}{3}E=mg(H-h)$.",
    "Substituindo $E$ e isolando $H$, obtém-se $H=\\dfrac{1}{3}\\left(h-5R+\\dfrac{FR}{mg}\\right)$.",
    "Logo, a expressão de $H$ é a da **alternativa C**."
  ],
  "2023005": [
    "Acelerar o recipiente para a direita inclina a gravidade efetiva para a esquerda: a pressão passa a crescer também na horizontal, e é isso que rebaixa a coluna do líquido $A$.",
    "Em repouso, na linha de separação dos líquidos, a coluna de $B$ equilibra a coluna de $A$ de $80\\ \\mathrm{cm}$: $\\rho_B g h_B=\\rho_A g(0{,}80\\ \\mathrm{m})$, onde $h_B$ é a altura da coluna de $B$, que não muda, pois o volume de $B$ e a seção do tubo são constantes.",
    "Acelerando, no mesmo nível horizontal dentro do líquido $A$, o lado esquerdo fica com pressão maior que o direito de $\\rho_A a L$, com $L=0{,}20\\ \\mathrm{m}$ a distância entre as hastes: é o preço de acelerar a coluna horizontal de $A$.",
    "Igualando as pressões na linha de separação, $\\rho_B g h_B=\\rho_A g H+\\rho_A a L$, com $H=0{,}76\\ \\mathrm{m}$. Comparando com o repouso, as densidades se cancelam e sobra $a=\\dfrac{g(0{,}80-0{,}76)}{0{,}20}=0{,}2g=2{,}0\\ \\mathrm{m/s^2}$.",
    "Partindo do repouso com essa aceleração constante por $3{,}0\\ \\mathrm{s}$, a distância é $\\Delta s=\\dfrac{1}{2}at^2=\\dfrac{1}{2}(2{,}0)(3{,}0)^2=9{,}0\\ \\mathrm{m}$.",
    "Portanto, o recipiente percorre $9{,}0\\ \\mathrm{m}$: **alternativa C**."
  ],
  "2023006": [
    "Na forma adaptada do acervo, o ciclo é o de Stirling sem regenerador: o calor que aquece o gás a volume constante não é reaproveitado, precisa ser fornecido de fora e entra na conta do rendimento.",
    "O trabalho líquido vem só das isotermas: na expansão a $T_q$, ganha-se $nRT_q\\ln r$; na compressão a $T_f$, gasta-se $nRT_f\\ln r$. Logo $W=nR(T_q-T_f)\\ln r$.",
    "O calor absorvido tem duas parcelas: o da expansão isotérmica, $nRT_q\\ln r$, e o do aquecimento isocórico, $nC_V(T_q-T_f)$. O rendimento é $\\eta=\\dfrac{R(T_q-T_f)\\ln r}{RT_q\\ln r+C_V(T_q-T_f)}$.",
    "I é verdadeira: aumentar $r$ faz o termo com $\\ln r$ dominar e o rendimento cresce em direção ao limite de Carnot $(T_q-T_f)/T_q$. II também: o gás nobre monoatômico tem $C_V=3R/2$, menor que os $5R/2$ do ar diatômico, o denominador diminui e o rendimento aumenta.",
    "III é falsa: com $r=10$, $T_f=300\\ \\mathrm{K}$, $T_q=900\\ \\mathrm{K}$ e $C_V=5R/2$, $\\eta=\\dfrac{600\\ln10}{900\\ln10+1500}\\approx\\dfrac{1380}{3570}\\approx0{,}39$, abaixo de $50\\%$ (sem regenerador, fica bem longe dos $67\\%$ de Carnot).",
    "Apenas a afirmação III está incorreta: **alternativa D**."
  ],
  "2023007": [
    "Três ideias diferentes estão misturadas: escala logarítmica do som, direção da oscilação numa onda e velocidade de propagação de um padrão.",
    "I é verdadeira: dobrar o número de pessoas dobra a intensidade sonora, e em decibéis isso soma $10\\log_{10}2\\approx3\\ \\mathrm{dB}$; de $90\\ \\mathrm{dB}$ vai-se a aproximadamente $93\\ \\mathrm{dB}$.",
    "II é falsa: a onda da ola se propaga horizontalmente pelas fileiras, mas cada pessoa se move na vertical, subindo e descendo os braços. Oscilação perpendicular à propagação é onda transversal, não longitudinal.",
    "III é falsa: cada fileira espera o tempo $\\tau$ e está a uma distância $D$ da seguinte, de modo que o padrão avança $D$ a cada $\\tau$, com velocidade $v=D/\\tau$ — diretamente proporcional a $D$ e inversamente a $\\tau$, o contrário do afirmado.",
    "Apenas a afirmação I está correta: **alternativa B**."
  ],
  "2023008": [
    "A luz nasce polarizada em $z$ e atravessa dois polarizadores em sequência: primeiro o do pêndulo, cuja direção gira junto com ele, depois o fixo, polarizado em $x$. A chapa escurece onde a luz chega; região clara é onde nada passou.",
    "Se o pêndulo está deslocado de um ângulo $\\varphi$ da vertical, o eixo do seu polarizador, que em repouso é $x$, gira de $\\varphi$. Pela lei de Malus, o primeiro filtro transmite a fração $\\sin^2\\varphi$ da luz polarizada em $z$, e o filtro fixo em $x$ transmite a fração $\\cos^2\\varphi$ do que restou.",
    "A intensidade na chapa é proporcional a $\\sin^2\\varphi\\cos^2\\varphi=\\dfrac{1}{4}\\sin^2(2\\varphi)$: máxima nas posições intermediárias, em torno de $45^\\circ$, e nula nos extremos do balanço e no ponto mais baixo.",
    "A ponta do pêndulo desenha um arco em U na chapa, escurecido nas laterais intermediárias e claro nas duas extremidades superiores e no ponto mais baixo, onde a transmissão se anula.",
    "Esse é o traço em U com regiões claras nas extremidades superiores e no ponto mais baixo: **alternativa C**."
  ],
  "2023009": [
    "Traduza cada característica biológica para o elemento de circuito que faz o mesmo papel elétrico entre o interior e o exterior da membrana.",
    "A bicamada de lipídeos é uma camada isolante fina entre dois meios condutores: duas superfícies condutoras separadas por um dielétrico formam um capacitor, que acumula carga de um lado e do outro.",
    "As proteínas que atravessam a membrana são poros por onde íons passam: um caminho condutor entre os mesmos dois lados, que se comporta como um resistor.",
    "Como capacitor e canais ligam exatamente os mesmos dois pontos, interior e exterior, eles estão em paralelo; nada nas características dadas pede uma fonte de corrente.",
    "O modelo é, portanto, resistores e capacitores conectados em paralelo: **alternativa E**."
  ],
  "2023010": [
    "A força magnética nunca realiza trabalho; quem pode mudar a energia cinética é só a gravidade, e ela só trabalha se a partícula mudar de altura. Conservar a energia cinética o tempo todo obriga a partícula a manter a altura constante.",
    "Com $\\vec{v}=v\\operatorname{sen}\\theta\\,\\hat{j}-v\\cos\\theta\\,\\hat{k}$, a componente vertical é $-v\\cos\\theta$; para ela ser nula sempre, é preciso $\\cos\\theta=0$, e a velocidade fica toda na direção $y$, perpendicular ao campo $\\vec{B}=B\\hat{i}$ e à gravidade.",
    "Nessa configuração, a força magnética aponta na vertical: é ela que pode segurar a partícula contra o peso, como uma força de sustentação. Para a altura não mudar, os módulos se igualam: $qvB=mg$.",
    "Daí $v=\\dfrac{mg}{qB}$, e a energia cinética, constante, vale $E_c=\\dfrac{1}{2}mv^2=\\dfrac{1}{2}m\\left(\\dfrac{mg}{qB}\\right)^2=\\dfrac{1}{2}\\dfrac{m^3g^2}{q^2B^2}$.",
    "Portanto, a energia cinética é $\\dfrac{1}{2}\\dfrac{m^3g^2}{q^2B^2}$: **alternativa E**."
  ],
  "2023011": [
    "O ímã atravessando a espira faz o fluxo magnético através dela primeiro crescer, atingir um máximo e depois diminuir; a corrente induzida responde à taxa dessa variação, com sinal dado pela lei de Lenz.",
    "I é falsa: de $A$ para $P$, o polo norte aponta para $A$, o fluxo através da espira no sentido de $A$ está aumentando, e a corrente induzida cria fluxo contrário, no sentido de $B$. Vista de $A$, essa corrente é horária, ou seja, positiva pela convenção dada, e não negativa.",
    "II é verdadeira: quando o centro do ímã passa por $P$, o fluxo é máximo e momentaneamente estacionário, $d\\Phi/dt=0$, e a corrente induzida se anula.",
    "III é verdadeira: na ida de $A$ a $P$ o fluxo cresce e na saída de $P$ a $B$ ele diminui; a corrente tem um pico de um sinal antes de $P$ e outro, de sinal oposto, depois de $P$ — dois picos na passagem completa.",
    "IV é falsa: pela reta inclinada $A'B'$, só a componente do campo perpendicular à espira contribui para o fluxo, reduzida pelo cosseno do ângulo de inclinação; a variação de fluxo e a corrente máxima são menores que na passagem frontal por $AB$, e não maiores.",
    "Estão corretas apenas II e III: **alternativa B**."
  ],
  "2023012": [
    "Sem relatividade, o múon viveria $2{,}2\\ \\mu\\mathrm{s}$ e percorreria só $c\\times2{,}2\\ \\mu\\mathrm{s}\\approx0{,}66\\ \\mathrm{km}$: nunca chegaria perto do solo. A dilatação do tempo é o que estica a vida dele no referencial da Terra.",
    "Com $v=0{,}9999c$, o fator de Lorentz é $\\gamma=\\dfrac{1}{\\sqrt{1-(0{,}9999)^2}}\\approx\\dfrac{1}{\\sqrt{2\\times10^{-4}}}\\approx71$.",
    "No referencial da Terra, o tempo de vida vira $\\gamma\\times2{,}2\\ \\mu\\mathrm{s}\\approx156\\ \\mu\\mathrm{s}$, e nesse tempo, a praticamente $c$, o múon desce cerca de $3\\times10^8\\times156\\times10^{-6}\\approx47\\ \\mathrm{km}$.",
    "Criado a $100\\ \\mathrm{km}$ de altitude, ele atinge no mínimo $100-47\\approx53\\ \\mathrm{km}$ antes de decair. Note que $46\\ \\mathrm{km}$ é a distância percorrida, não a altitude restante.",
    "Logo, a mínima altitude é de aproximadamente $53\\ \\mathrm{km}$: **alternativa D**."
  ],
  "2022015": [
      "Primeiro, a potência total do Sol. A cada segundo, $4{,}3$ milhões de toneladas viram radiação: $\\Delta m = 4{,}3\\times 10^9\\ \\text{kg/s}$. Por $E = mc^2$, a potência irradiada é $P = \\Delta m\\,c^2 = 4{,}3\\times 10^9\\cdot (3{,}0\\times 10^8)^2 \\approx 3{,}9\\times 10^{26}\\ \\text{W}$.",
      "Essa potência se espalha pela esfera de raio igual à distância Terra–Sol, $1\\ \\text{UA} = 1{,}5\\times 10^{11}\\ \\text{m}$. A intensidade que chega aqui é $I = \\dfrac{P}{4\\pi d^2} \\approx \\dfrac{3{,}9\\times 10^{26}}{4\\pi(1{,}5\\times 10^{11})^2} \\approx 1{,}4\\times 10^3\\ \\text{W/m}^2$.",
      "Mas o consumo de $54\\ \\text{GW}$ é uma potência média, dia e noite, enquanto o painel só recebe Sol durante metade do tempo. Em média, a intensidade aproveitável cai pela metade, para cerca de $0{,}7\\times 10^3\\ \\text{W/m}^2$, e com rendimento de $25\\%$ cada metro quadrado de painel entrega em média $\\approx 170\\ \\text{W}$ elétricos.",
      "A área necessária é a potência pedida dividida pelo que cada metro quadrado entrega: $A \\approx \\dfrac{54\\times 10^9\\ \\text{W}}{170\\ \\text{W/m}^2} \\approx 3{,}2\\times 10^8\\ \\text{m}^2$.",
      "Convertendo, $3{,}2\\times 10^8\\ \\text{m}^2 = 320\\ \\text{km}^2$: **alternativa B**."
  ],
  "2022014": [
      "Dentro do solenoide interno longo, o campo é uniforme, $B = \\mu_0 n_1 I$, e fora dele é aproximadamente nulo. Como a corrente cresce linearmente, $I = I_0 t$, o campo cresce à taxa $\\dfrac{dB}{dt} = \\mu_0 n_1 I_0$.",
      "O fluxo através de cada volta do solenoide externo é só o do campo interno, que ocupa a área $\\pi a^2$ — e não $\\pi b^2$, pois fora do raio $a$ não há campo. Com $N_2 = n_2 L$ voltas, a força eletromotriz induzida total é $|\\varepsilon| = n_2 L\\,\\pi a^2\\,\\mu_0 n_1 I_0$.",
      "Agora a resistência do fio externo: o comprimento total do fio é o número de voltas vezes o perímetro de cada uma, $n_2 L\\cdot 2\\pi b$. Metade tem resistividade $\\rho_1$ e metade $\\rho_2$, em série, logo $R = \\dfrac{n_2 L\\,\\pi b\\,(\\rho_1 + \\rho_2)}{A}$, com $A$ a área transversal do fio.",
      "A corrente induzida é $i = \\dfrac{|\\varepsilon|}{R} = \\dfrac{n_1 n_2 L\\,\\pi a^2\\,\\mu_0 I_0}{n_2 L\\,\\pi b\\,(\\rho_1 + \\rho_2)/A}$. Repare nos cancelamentos: $n_2$, $L$ e $\\pi$ somem — mais voltas aumentam a fem e a resistência na mesma proporção.",
      "Resta $i = \\dfrac{n_1\\mu_0 I_0 a^2 A}{b(\\rho_1 + \\rho_2)}$: **alternativa A**."
  ],
  "2022013": [
      "São 6 vértices e cada par está ligado por um capacitor $C$ — inclusive os pares opostos, que não são vizinhos no sólido. Para a rede elétrica, o que importa é essa ligação completa entre todos os vértices.",
      "Aplique uma tensão $V$ entre os dois vértices vizinhos $A$ e $B$. Os outros quatro vértices são todos equivalentes entre si: cada um se liga a $A$, a $B$ e aos demais exatamente do mesmo jeito. Por simetria, os quatro ficam no mesmo potencial, e pela simetria entre $A$ e $B$ esse potencial é $V/2$.",
      "Como os quatro estão no mesmo potencial, os capacitores entre eles não carregam carga e podem ser ignorados. Cada um deles forma um caminho de $A$ até $B$ com dois capacitores $C$ em série, valendo $C/2$.",
      "São quatro caminhos desses em paralelo, somando $4\\cdot\\dfrac{C}{2} = 2C$, mais o capacitor direto entre $A$ e $B$, de capacitância $C$, também em paralelo.",
      "A capacitância equivalente é $2C + C = 3C$: **alternativa C**."
  ],
  "2022012": [
      "Só interessa o movimento vertical, ao longo de $z$. A força magnética é sempre perpendicular a $\\vec{B}$, que aponta em $z$, logo ela nunca tem componente vertical; a componente perpendicular do campo elétrico também não empurra em $z$. Quem decide a subida são apenas a componente $E_z$ e o peso.",
      "A força elétrica vertical é $qE_z = 20{,}0\\times 10^{-6}\\cdot 800 = 1{,}6\\times 10^{-2}\\ \\text{N}$ para cima, e o peso é $mg = 1{,}0\\times 10^{-3}\\cdot 10 = 1{,}0\\times 10^{-2}\\ \\text{N}$ para baixo. Sobram $0{,}6\\times 10^{-2}\\ \\text{N}$ para cima sobre $1{,}0\\ \\text{g}$: aceleração vertical $a_z = 6{,}0\\ \\text{m/s}^2$.",
      "A partícula parte da origem com velocidade vertical $v_{\\parallel} = 2{,}0\\ \\text{m/s}$, então $z(t) = 2{,}0\\,t + \\tfrac{1}{2}\\cdot 6{,}0\\,t^2 = 2t + 3t^2$ (em metros e segundos).",
      "Para atingir $z = 1{,}0\\ \\text{m}$: $3t^2 + 2t - 1 = 0$, cuja raiz positiva é $t = \\dfrac{-2 + \\sqrt{4 + 12}}{6} = \\dfrac{1}{3}\\ \\text{s} \\approx 0{,}33\\ \\text{s}$.",
      "O tempo necessário é de aproximadamente $0{,}33\\ \\text{s}$: **alternativa A**."
  ],
  "2022011": [
      "A armadilha é pensar na mistura de tintas: azul com amarelo dá verde no papel, mas aqui são luzes se somando, e somar luz não cria um comprimento de onda novo. Os fótons continuam sendo azuis ($480\\ \\text{nm}$) e amarelos ($600\\ \\text{nm}$); nenhum fóton verde é produzido pelo arranjo.",
      "Cada cor forma seu próprio padrão de franjas, com espaçamento $\\Delta y = \\dfrac{\\lambda L}{d}$: para o azul, $\\dfrac{480\\ \\text{nm}\\cdot 5{,}0\\ \\text{m}}{2{,}0\\ \\text{mm}} = 1{,}2\\ \\text{mm}$; para o amarelo, $1{,}5\\ \\text{mm}$.",
      "Os máximos das duas cores coincidem pela primeira vez em $6{,}0\\ \\text{mm}$ (5 franjas azuis e 4 amarelas), mas ali o que se vê é a soma das duas luzes, não uma franja verde.",
      "Como não há luz verde no experimento, não é possível observar uma franja verde nesse arranjo: **alternativa E**."
  ],
  "2022010": [
      "A luz do objeto pode seguir dois caminhos: direto para a lente, à direita, ou primeiro para o espelho, à esquerda, e depois de refletida atravessar a lente. Para nenhuma imagem se formar em $x > 8\\ \\text{cm}$, os dois caminhos precisam ser controlados.",
      "No caminho direto, o objeto está a $p = 8 - x$ da lente convergente de foco $5\\ \\text{cm}$. Se $p > 5\\ \\text{cm}$, a lente forma imagem real do outro lado, em $x > 8\\ \\text{cm}$; se $p = 5\\ \\text{cm}$, a imagem vai para o infinito; se $p < 5\\ \\text{cm}$, a imagem é virtual, do mesmo lado do objeto. Para evitar imagem à direita, é preciso $8 - x \\le 5$, ou seja, $x \\ge 3\\ \\text{cm}$.",
      "No caminho do espelho, o objeto está a $x$ do espelho côncavo de foco $2\\ \\text{cm}$, que forma imagem em $x_m = \\dfrac{2x}{x - 2}$ (para $x \\ge 3\\ \\text{cm}$, imagem real entre os elementos ou além da lente). Essa imagem funciona como objeto para a lente.",
      "A lente só não forma imagem real à direita se esse objeto estiver a no máximo $5\\ \\text{cm}$ dela e não além dela: $3\\ \\text{cm} \\le x_m \\le 8\\ \\text{cm}$. Se $x_m > 8\\ \\text{cm}$, os raios chegam à lente convergindo para um ponto atrás dela, e a lente convergente só aumenta essa convergência, formando imagem real em $x > 8\\ \\text{cm}$; se $x_m < 3\\ \\text{cm}$, o objeto está a mais de $5\\ \\text{cm}$ da lente, com o mesmo problema.",
      "A condição $x_m \\le 8\\ \\text{cm}$ dá $x \\ge \\dfrac{8}{3}\\ \\text{cm}$, já garantida por $x \\ge 3\\ \\text{cm}$. A condição $x_m \\ge 3\\ \\text{cm}$, isto é, $\\dfrac{2x}{x-2} \\ge 3$, dá $x \\le 6\\ \\text{cm}$. Nos extremos, uma das imagens vai para o infinito, sem se formar na região proibida.",
      "Portanto, as posições permitidas são $3\\ \\text{cm} \\le x \\le 6\\ \\text{cm}$: **alternativa B**."
  ],
  "2022009": [
      "Os cinco picos do gráfico são os parciais (harmônicos) de uma única corda: ao ser percutida, ela vibra ao mesmo tempo no modo fundamental e nos modos superiores, e é essa mistura que dá o timbre do piano. Não é preciso acionar 5 teclas — a sentença I é falsa.",
      "A sentença II também é falsa: no ar, a velocidade do som depende do meio (e da temperatura), não da frequência da nota. Notas mais agudas têm comprimento de onda menor, pois $\\lambda = v/f$, mas propagam-se com a mesma velocidade.",
      "Para a sentença III, lembre a frequência fundamental da corda fixa nas duas extremidades: $f_1 = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}$, onde $\\mu$ é a densidade linear de massa. Ela é inversamente proporcional à raiz quadrada de $\\mu$, não a $\\mu$ — falsa também.",
      "As sentenças I, II e III são todas falsas: **alternativa A**."
  ],
  "2022008": [
      "Na forma adaptada do acervo, use $d = 20{,}0\\ \\text{cm}$ para a distância da lâmina à parede. O laser chega horizontalmente e volta inclinado, atingindo a parede $L = 11{,}4\\ \\text{cm}$ acima do ponto de entrada: o raio refletido faz um ângulo $2\\theta$ com a horizontal, com $\\tan(2\\theta) = \\dfrac{L}{d} = \\dfrac{11{,}4}{20{,}0} = 0{,}57$.",
      "Daí $2\\theta \\approx 29{,}7^{\\circ}$ e $\\theta \\approx 14{,}9^{\\circ} \\approx 0{,}26\\ \\text{rad}$. Esse $\\theta$ é a inclinação da extremidade superior da lâmina: como a base fica vertical, a lâmina se curvou de um ângulo total $\\theta$ ao longo dos seus $5\\ \\text{cm}$ de comprimento.",
      "Por que ela curva? O latão dilata mais que o ferro. Se a lâmina se curva com raio $R$, a face externa fica mais longa que a interna numa fração aproximadamente $e/R$, onde $e = 0{,}3\\ \\text{mm}$ é a espessura total. Essa diferença de comprimento relativo é justamente a diferença de dilatação: $(\\alpha_1 - \\alpha_2)\\Delta T \\approx \\dfrac{e}{R}$.",
      "Como o ângulo de curvatura é $\\theta = \\dfrac{\\ell}{R}$, com $\\ell = 5\\ \\text{cm}$, temos $\\dfrac{e}{R} = \\dfrac{e\\theta}{\\ell}$ e portanto $\\Delta T \\approx \\dfrac{e\\theta}{\\ell(\\alpha_1 - \\alpha_2)} = \\dfrac{0{,}3\\ \\text{mm}\\cdot 0{,}26}{50\\ \\text{mm}\\cdot 16\\times 10^{-6}\\ \\text{K}^{-1}} \\approx 97\\ \\text{K}$.",
      "Somando aos $20\\ ^{\\circ}\\text{C}$ em que a lâmina era plana, $T \\approx 20 + 97 \\approx 117\\ ^{\\circ}\\text{C}$, dentro do intervalo de $80\\ ^{\\circ}\\text{C}$ a $130\\ ^{\\circ}\\text{C}$: **alternativa B**."
  ],
  "2022007": [
      "Separe o movimento em duas fases. Na primeira, a mola comprimida empurra o carrinho $2M$ contra a parede, então ele fica parado e só o carrinho $M$ se move, como se a mola estivesse presa numa extremidade fixa.",
      "Essa fase termina quando a mola volta ao comprimento natural: toda a energia elástica $\\tfrac{1}{2}k\\ell^2$ virou energia cinética do carrinho $M$, que sai com $v_M = \\ell\\sqrt{k/M}$, enquanto o $2M$ ainda está parado e só então se descola da parede.",
      "Daí em diante não há força externa horizontal, e a velocidade do centro de massa fica constante, igual à desse instante: $V_{\\text{CM}} = \\dfrac{M v_M + 2M\\cdot 0}{3M} = \\dfrac{\\ell}{3}\\sqrt{\\dfrac{k}{M}}$. Antes disso ela só crescia, pois $v_M$ estava aumentando; logo esse é o máximo.",
      "Falta trocar $k$ pelo período $T$ da oscilação livre dos dois carrinhos. Nesse movimento, quem oscila é a massa reduzida $\\mu = \\dfrac{M\\cdot 2M}{3M} = \\dfrac{2M}{3}$, e $T = 2\\pi\\sqrt{\\mu/k}$ dá $\\sqrt{\\dfrac{k}{M}} = \\dfrac{2\\pi}{T}\\sqrt{\\dfrac{2}{3}}$.",
      "Substituindo: $V_{\\text{CM,máx}} = \\dfrac{\\ell}{3}\\cdot\\dfrac{2\\pi}{T}\\sqrt{\\dfrac{2}{3}} = \\sqrt{\\dfrac{8}{27}}\\,\\pi\\dfrac{\\ell}{T}$: **alternativa E**."
  ],
  "2022006": [
      "O tubo é horizontal, então não há diferença de altura entre entrada e saída; a diferença de pressão vem só da mudança de velocidade do fluido ao passar pelo estreitamento.",
      "Como o fluido é incompressível, a vazão se conserva: o que entra por segundo sai por segundo, $A_1 v_1 = A_2 v_2$. Com $A_2 = kA_1$, a velocidade na saída é $v_2 = \\dfrac{v_1}{k}$ — maior que $v_1$, pois $k < 1$ e a seção diminuiu.",
      "Por Bernoulli ao longo de uma linha de corrente, pressão e energia cinética por volume se compensam: $p_1 + \\tfrac{1}{2}\\rho v_1^2 = p_2 + \\tfrac{1}{2}\\rho v_2^2$. Onde o fluido corre mais rápido, a pressão é menor.",
      "Logo $p_1 - p_2 = \\tfrac{1}{2}\\rho\\left(v_2^2 - v_1^2\\right) = \\dfrac{\\rho v_1^2}{2}\\left(\\dfrac{1}{k^2} - 1\\right)$.",
      "Escrevendo de forma compacta, a diferença de pressão entre entrada e saída é $\\dfrac{\\rho v_1^2}{2}\\left(\\dfrac{1 - k^2}{k^2}\\right)$: **alternativa C**."
  ],
  "2022005": [
      "No equilíbrio da balança, o torque gravitacional que gira a haste é equilibrado pelo torque restaurador do fio torcido, de módulo $k\\,\\Delta\\phi$. Basta igualar os dois.",
      "Cada massa $m$ é atraída pela massa $M$ vizinha, a uma distância $b$, com força $F = \\dfrac{GMm}{b^2}$ (a atração da massa $M$ distante é desprezada nesta aproximação).",
      "Cada força atua numa extremidade da haste, a $L/2$ do fio central, e aproximadamente perpendicular à haste, pois a deflexão $\\Delta\\phi$ é pequena. O torque de cada uma é $F\\cdot\\dfrac{L}{2}$, e as duas giram no mesmo sentido: torque total $= 2\\cdot\\dfrac{GMm}{b^2}\\cdot\\dfrac{L}{2} = \\dfrac{GMmL}{b^2}$.",
      "Igualando ao torque do fio: $\\dfrac{GMmL}{b^2} = k\\,\\Delta\\phi$.",
      "Isolando $G$, vem $G = \\dfrac{b^2 k\\,\\Delta\\phi}{LMm}$: **alternativa C**."
  ],
  "2022004": [
      "A rampa é lisa, então a energia mecânica se conserva: descendo a altura $H$ a partir do repouso, o garoto chega embaixo com $mgH = \\tfrac{1}{2}mv^2$, isto é, $v^2 = 2gH$.",
      "No instante final, o movimento é aproximadamente horizontal e a trajetória curva para cima com raio $R$: o centro de curvatura está acima dele, e a resultante vertical precisa apontar para cima, fornecendo a força centrípeta $mv^2/R$.",
      "Quem empurra para cima é a normal $N$; quem puxa para baixo é o peso $mg$. Logo $N - mg = \\dfrac{mv^2}{R}$.",
      "Substituindo $v^2 = 2gH$: $N = mg + \\dfrac{2mgH}{R} = mg\\left(1 + \\dfrac{2H}{R}\\right)$ — a rampa precisa sustentar o peso e ainda 'segurar' a curva, por isso a normal passa de $mg$.",
      "Portanto, a reação normal é $mg\\left(1 + \\dfrac{2H}{R}\\right)$: **alternativa A**."
  ],
  "2022003": [
      "Na forma adaptada do acervo, o equilíbrio é de torques em torno da articulação $A$. Todas as forças são verticais (peso da ponte, peso do homem e tensão da corda), então o que importa é a distância horizontal de cada uma até $A$ — e o fator $\\cos\\theta$ aparece em todos os torques e cancela.",
      "O peso $P$ da ponte uniforme atua no seu centro, a $L/2$ de $A$ ao longo da ponte; o homem, de peso $P_h$, está a uma distância $x$ de $A$; a tensão $T$ atua na extremidade $B$, a $L$ de $A$.",
      "Igualando o torque da tensão aos torques dos pesos: $T\\,L\\cos\\theta = P\\,\\dfrac{L}{2}\\cos\\theta + P_h\\,x\\cos\\theta$, donde $T = \\dfrac{P}{2} + \\dfrac{P_h x}{L}$. Repare que, sem o homem, a corda já sustenta metade do peso da ponte.",
      "A corda rompe quando a tensão atinge o máximo, $T = 1{,}5P$: $1{,}5P = \\dfrac{P}{2} + \\dfrac{P_h x}{L}$, ou seja, $\\dfrac{P_h x}{L} = P$.",
      "Isolando a distância percorrida, $x = \\dfrac{PL}{P_h}$: **alternativa A**."
  ],
  "2022002": [
      "Escolha o sentido para cima como positivo e chame de $v$ a velocidade de B no instante do choque. Como A tem o dobro da velocidade e sentido oposto, $v_B = v$ e $v_A = -2v$.",
      "No choque curto, o impulso do peso é desprezível e a quantidade de movimento se conserva: $m v_A' + 3m v_B' = m(-2v) + 3m(v) = mv$, ou seja, $v_A' + 3v_B' = v$.",
      "O coeficiente de restituição compara a velocidade de afastamento com a de aproximação. Antes, elas se aproximam a $3v$; depois, afastam-se a $e\\cdot 3v = 0{,}5\\cdot 3v = 1{,}5v$, isto é, $v_A' - v_B' = 1{,}5v$.",
      "Resolvendo as duas equações: subtraindo a segunda da primeira, $4v_B' = -0{,}5v$, logo $v_B' = -v/8$ (B passa a descer devagar) e $v_A' = 1{,}5v + v_B' = 11v/8$ (A rebate para cima).",
      "A razão dos módulos é $\\left|\\dfrac{v_A'}{v_B'}\\right| = \\dfrac{11v/8}{v/8} = 11$: **alternativa D**."
  ],
  "2022001": [
      "A redefinição de 2019 trocou os padrões materiais por constantes com valores exatos fixados por definição. São sete constantes definidoras: $\\Delta\\nu_{\\text{Cs}}$, $c$, $h$, $e$, $k_B$, $N_A$ e $K_{\\text{cd}}$.",
      "Na afirmação 1, a lista está completa e a frequência associada a $K_{\\text{cd}}$ é mesmo $540\\ \\text{THz}$: verdadeira. Na 2, falta a frequência do césio e o número $683$ foi colocado no lugar errado — $683\\ \\text{lm/W}$ é o valor da eficácia luminosa, não uma frequência em THz: falsa.",
      "A afirmação 4 é verdadeira: o protótipo de platina e irídio deixou de definir o quilograma, que passou a ser definido a partir de constantes exatas, em particular a constante de Planck $h$.",
      "A afirmação 8 é falsa porque troca uma unidade básica: as sete são segundo, metro, quilograma, ampère, mol, kelvin e candela. O coulomb é unidade derivada ($1\\ \\text{C} = 1\\ \\text{A}\\cdot\\text{s}$), não básica.",
      "Somando os números das afirmações verdadeiras, $1 + 4 = 5$: **alternativa B**."
  ],
  "2021015": [
      "Pense no fluxo magnético através da bobina. No início, o plano da espira é paralelo ao campo, ou seja, a normal à espira é perpendicular a $\\vec{B}$ e o fluxo é zero.",
      "Após um quarto de volta, o plano da espira fica perpendicular ao campo e o fluxo por volta é máximo: $\\Phi = B\\cdot\\pi r^2$. Com as 200 voltas, a variação total de fluxo é $\\Delta\\Phi = 200\\cdot1{,}25\\cdot\\pi\\cdot(0{,}050)^2 \\approx 1{,}96\\ \\text{Wb}$ (contando as voltas).",
      "Pela lei de Faraday, a força eletromotriz média é a variação de fluxo dividida pelo tempo do giro: $\\varepsilon_{\\text{méd}} = \\dfrac{\\Delta\\Phi}{\\Delta t} = \\dfrac{1{,}96}{0{,}015} \\approx 130\\ \\text{V}$.",
      "Portanto a fem média induzida é de aproximadamente $130\\ \\text{V}$: **alternativa E**."
  ],
  "2021014": [
      "Use a lei de Ampère com uma circunferência de raio $r$ em torno do eixo: pela simetria, $B$ é tangencial e constante sobre ela, e $B\\cdot2\\pi r = \\mu_0 I_{\\text{int}}$, onde $I_{\\text{int}}$ é a corrente que atravessa a circunferência.",
      "Na cavidade, $r < R/2$: nenhuma corrente é abraçada, $I_{\\text{int}} = 0$, e o campo é nulo. Isso já elimina os gráficos com campo não nulo perto do eixo.",
      "Dentro do material, $R/2 < r < R$: a corrente abraçada cresce com a área da coroa, $I_{\\text{int}} = J\\pi\\left(r^2 - \\tfrac{R^2}{4}\\right)$, e $B = \\dfrac{\\mu_0 J}{2}\\left(r - \\dfrac{R^2}{4r}\\right)$, que cresce de zero em $r = R/2$ até o máximo em $r = R$ — crescendo de forma curva, não em linha reta nem em patamar.",
      "Fora do cilindro, $r > R$: a corrente abraçada é a total, constante, e $B = \\dfrac{\\mu_0 I_{\\text{total}}}{2\\pi r}$ decai com $1/r$.",
      "O gráfico com campo nulo até $R/2$, crescente e curvo entre $R/2$ e $R$ e decrescente depois é o da **alternativa A**."
  ],
  "2021013": [
      "A duração do flash precisa ser da ordem do tempo que o projétil leva para atravessar a maçã. Uma maçã tem uns $8\\ \\text{cm}$ de diâmetro, então $\\Delta t \\approx \\dfrac{0{,}08\\ \\text{m}}{500\\ \\text{m/s}} \\approx 1{,}6\\times10^{-4}\\ \\text{s}$.",
      "Numa descarga de capacitor por um resistor, a intensidade cai com a constante de tempo $\\tau = RC$: é ela que fixa a duração efetiva do flash. Logo, queremos $RC \\approx \\Delta t$.",
      "Isolando a capacitância: $C \\approx \\dfrac{\\Delta t}{R} = \\dfrac{1{,}6\\times10^{-4}}{10} \\approx 1{,}6\\times10^{-5}\\ \\text{F} = 16\\ \\mu\\text{F}$.",
      "Como as alternativas estão espaçadas por fatores grandes, a estimativa do tamanho da maçã não precisa ser precisa: o valor adequado é $15\\ \\mu\\text{F}$: **alternativa D**."
  ],
  "2021012": [
      "Num gráfico corrente × tensão, a inclinação de cada reta é $\\dfrac{I}{V} = \\dfrac{1}{R}$: reta mais inclinada, resistência menor. Contando os quadradinhos da grade, para uma mesma tensão as correntes de A, B, C e D estão na razão $8:4:3:2$.",
      "Como $R = V/I$, as resistências estão na razão inversa: $R_A : R_B : R_C : R_D = \\dfrac{1}{8} : \\dfrac{1}{4} : \\dfrac{1}{3} : \\dfrac{1}{2} = 3 : 6 : 8 : 12$ (numa unidade comum).",
      "Agora é só testar as relações com esses números. O paralelo de $R_C$ e $R_D$ vale $\\dfrac{8\\cdot12}{8+12} = 4{,}8$, que não é nem $R_B = 6$ (alternativa A) nem $R_A = 3$ (alternativa C).",
      "A série de $R_A$ e $R_B$ vale $3 + 6 = 9 \\neq R_D = 12$ (alternativa B), e a série de $R_B$ e $R_C$ vale $6 + 8 = 14 \\neq R_A = 3$ (alternativa D).",
      "Sobra a relação $R_D = 12 = 2\\cdot6 = 2R_B$: **alternativa E**."
  ],
  "2021011": [
      "Quando duas esferas condutoras são ligadas, as cargas se repartem até os potenciais se igualarem. O potencial de uma esfera é $V = \\dfrac{KQ}{R}$, então, com o mesmo $V$, a carga de cada uma é proporcional ao seu raio: $Q \\propto R$.",
      "Chame de $Q$ a carga inicial de $E_1$. No contato $E_1$–$E_2$, ela se divide na razão dos raios: $E_1$ fica com $Q\\dfrac{R_1}{R_1+R_2}$ e $E_2$ com $Q\\dfrac{R_2}{R_1+R_2}$.",
      "No contato seguinte, é a carga de $E_2$ que se reparte entre $E_2$ e $E_3$, também na razão dos raios. Como no final $E_2$ e $E_3$ têm cargas iguais, os raios são iguais: $R_2 = R_3$, e cada uma fica com metade do que $E_2$ tinha.",
      "Impondo que $E_1$ termine com a mesma carga que $E_3$: $Q\\dfrac{R_1}{R_1+R_2} = \\dfrac{1}{2}Q\\dfrac{R_2}{R_1+R_2}$, donde $R_1 = \\dfrac{R_2}{2}$. Os raios estão na razão $1:2:2$.",
      "Como as esferas são maciças e do mesmo material, a massa vai com o cubo do raio: $1^3 : 2^3 : 2^3 = 1:8:8$: **alternativa E**."
  ],
  "2021010": [
      "No padrão de Young, há máximo de interferência quando a diferença de caminho entre as duas fendas é um número inteiro de comprimentos de onda: $d\\,\\operatorname{sen}\\theta = m\\lambda$, com $m = 0, \\pm1, \\pm2, \\dots$",
      "A faixa vai até $\\theta = 30^{\\circ}$, onde $\\operatorname{sen}30^{\\circ} = 0{,}5$. A maior ordem possível é $|m|_{\\text{máx}} = \\dfrac{d\\,\\operatorname{sen}30^{\\circ}}{\\lambda} = \\dfrac{16\\ \\mu\\text{m}\\cdot0{,}5}{500\\ \\text{nm}} = \\dfrac{8\\ \\mu\\text{m}}{0{,}5\\ \\mu\\text{m}} = 16$.",
      "Ou seja, cabem as ordens $m = -16, -15, \\dots, 0, \\dots, +15, +16$ — não esqueça o máximo central ($m = 0$) nem os dois extremos, que estão incluídos na faixa.",
      "Contando: $16 + 1 + 16 = 33$ máximos: **alternativa E**."
  ],
  "2021009": [
      "O ponto decisivo: a lente está imersa num meio mais refringente que ela ($n_{\\text{água}} = 1{,}3 > n_{\\text{lente}} = 1{,}2$). Uma lente biconvexa, que no ar convergiria, dentro da água passa a divergir — o comportamento se inverte.",
      "Pela equação dos fabricantes de lentes, $\\dfrac{1}{f} = \\left(\\dfrac{n_{\\text{lente}}}{n_{\\text{água}}} - 1\\right)\\left(\\dfrac{1}{R_1} + \\dfrac{1}{R_2}\\right) = \\left(\\dfrac{1{,}2}{1{,}3} - 1\\right)\\left(\\dfrac{1}{5{,}0} + \\dfrac{1}{2{,}0}\\right)\\ \\text{cm}^{-1} \\approx -0{,}054\\ \\text{cm}^{-1}$, ou seja, $f \\approx -19\\ \\text{cm}$: foco negativo, lente divergente.",
      "Com objeto a $p = 100\\ \\text{cm}$, a equação de Gauss dá $\\dfrac{1}{p'} = \\dfrac{1}{f} - \\dfrac{1}{p} \\approx -0{,}054 - 0{,}010 = -0{,}064\\ \\text{cm}^{-1}$, logo $p' \\approx -16\\ \\text{cm}$: imagem virtual, do mesmo lado do objeto.",
      "O aumento é $-\\dfrac{p'}{p} \\approx \\dfrac{16}{100} = 0{,}16$, e a altura da imagem é $0{,}16\\cdot80 \\approx 13\\ \\text{cm}$ — não 31 cm de distância nem 25 cm de altura.",
      "Portanto I é falsa, II é verdadeira e III é falsa (F, V, F): **alternativa B**."
  ],
  "2021008": [
      "Tudo sai da frequência fundamental da corda fixa nas duas pontas: $f = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}$, onde $L$ é o comprimento, $T$ a tensão e $\\mu$ a massa por unidade de comprimento.",
      "I é verdadeira: corda mais fina tem $\\mu$ menor; com $L$ e $T$ iguais, $\\sqrt{T/\\mu}$ cresce e a nota fica mais aguda.",
      "II é falsa: a frequência depende da raiz quadrada da tensão, $f \\propto \\sqrt{T}$. Aumentar $T$ de $1{,}00\\%$ aumenta $f$ de apenas cerca de $0{,}50\\%$.",
      "III é verdadeira: o timbre é a 'assinatura' dos harmônicos que acompanham a fundamental; nylon e aço têm rigidez e amortecimento diferentes, logo misturas de harmônicos diferentes, mesmo com a mesma nota.",
      "IV é verdadeira: pressionar a corda encurta o comprimento efetivo $L$; como $f \\propto 1/L$, a frequência sobe, e o comprimento de onda fundamental na corda, $\\lambda = 2L$, diminui. Sequência V, F, V, V: **alternativa C**."
  ],
  "2021007": [
      "A frequência de um oscilador massa–mola é $f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{M}}$. Ao fixar a massa extra $m$, a nova frequência é $f - \\Delta f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{M+m}}$: a mola é a mesma, só a massa aumentou.",
      "Dividindo uma pela outra, $k$ e $2\\pi$ somem: $\\dfrac{f - \\Delta f}{f} = \\sqrt{\\dfrac{M}{M+m}} = \\left(1 + \\dfrac{m}{M}\\right)^{-1/2}$.",
      "Como $\\Delta f \\ll f$, a massa acrescentada é pequena diante de $M$, e vale a aproximação dada: $\\left(1 + \\dfrac{m}{M}\\right)^{-1/2} \\approx 1 - \\dfrac{1}{2}\\dfrac{m}{M}$. Ou seja, a frequência cai da fração $\\dfrac{m}{2M}$ de si mesma.",
      "Então $\\dfrac{\\Delta f}{f} = \\dfrac{m}{2M}$, e isolando $f$: $f = \\dfrac{2M\\Delta f}{m}$.",
      "Portanto $f = \\dfrac{2M\\Delta f}{m}$: **alternativa E**."
  ],
  "2021006": [
      "É a expansão livre: o gás se espalha para o vácuo dentro de um recipiente rígido e isolado. Pense no que pode mudar a energia interna dele: calor trocado e trabalho realizado.",
      "Não há troca de calor, pois o recipiente é isolado: $Q = 0$. E não há trabalho, porque o gás expande contra o vácuo — não empurra pistão nenhum, e o volume total do recipiente é fixo: $W = 0$.",
      "Pela primeira lei, $\\Delta U = Q - W = 0$: a energia interna não muda. Para um gás ideal, a energia interna só depende da temperatura.",
      "Logo a temperatura final é a mesma do início, $T_A$ (o que cai é a pressão, para um terço, já que o volume triplica): **alternativa C**."
  ],
  "2021005": [
      "O pistão pesado funciona como uma 'tampa' que aperta o líquido: sobre a superfície, além da pressão atmosférica, há a pressão extra $\\dfrac{Mg}{A}$ do peso do pistão.",
      "Aplique Bernoulli entre a superfície do líquido (altura $H$, velocidade praticamente nula) e o furo (altura $h$, velocidade $v$ do jato, pressão atmosférica): $\\dfrac{Mg}{A} + \\rho gH = \\rho gh + \\tfrac{1}{2}\\rho v^2$.",
      "Isolando a velocidade de saída: $v = \\sqrt{2g\\left(H - h + \\dfrac{M}{\\rho A}\\right)}$. Repare que $\\dfrac{M}{\\rho A}$ é uma altura equivalente: é como se a coluna de líquido fosse mais alta por causa do pistão.",
      "O jato sai na horizontal de uma altura $h$, então o tempo de queda é $t = \\sqrt{\\dfrac{2h}{g}}$ e o alcance é $D = vt$.",
      "Multiplicando, o $g$ cancela: $D = 2\\sqrt{h\\left(H - h + \\dfrac{M}{\\rho A}\\right)}$ (nas alternativas, a massa do pistão aparece escrita como $m$): **alternativa C**."
  ],
  "2021004": [
      "Cada satélite é atraído pelos outros dois. Cada atração vale $\\dfrac{Gm^2}{d^2}$ e aponta ao longo de um lado do triângulo; somando as duas, as componentes tangenciais se cancelam e sobra a componente radial, com fator $\\cos 30^{\\circ} = \\tfrac{\\sqrt{3}}{2}$ de cada uma.",
      "A força resultante sobre um satélite, apontando para o centro do triângulo, é $F = 2\\cdot\\dfrac{Gm^2}{d^2}\\cdot\\dfrac{\\sqrt{3}}{2} = \\sqrt{3}\\,\\dfrac{Gm^2}{d^2}$.",
      "Para o triângulo girar sem deformar, essa resultante faz o papel de força centrípeta. O raio da órbita é a distância do vértice ao centro do triângulo equilátero: $r = \\dfrac{d}{\\sqrt{3}}$.",
      "Igualando: $\\dfrac{mv^2}{r} = F$, isto é, $\\dfrac{mv^2}{d/\\sqrt{3}} = \\sqrt{3}\\,\\dfrac{Gm^2}{d^2}$. Os fatores $\\sqrt{3}$ se cancelam e sobra $v^2 = \\dfrac{Gm}{d}$.",
      "Logo $v = \\sqrt{\\dfrac{Gm}{d}}$: **alternativa B**."
  ],
  "2021003": [
      "Leia a figura: a bola de basquete está encostada na parede e a de gude, encostada nela, as duas chegando com velocidade $v$ em direção à parede. A sequência é: primeiro a de basquete bate na parede e volta com velocidade $v$; em seguida ela colide com a de gude, que ainda vem com velocidade $v$ em sentido contrário.",
      "Na colisão entre as bolas, a de basquete é muito mais massiva que a de gude, então ela praticamente não muda de velocidade — funciona como uma 'parede móvel' andando a $v$. No referencial dela, a bolinha chega a $2v$ e, sem perda de energia, sai a $2v$ no sentido oposto.",
      "Voltando ao referencial do solo, some a velocidade da 'parede móvel': a bolinha sai com $v + 2v = 3v$ na horizontal. É o famoso efeito de estilingue da bola grande com a pequena.",
      "Agora é só o lançamento horizontal: o centro da bolinha cai de $h$ até $r$ (quando ela toca o solo), uma queda de $h - r$. O tempo de queda é $t = \\sqrt{\\dfrac{2(h-r)}{g}}$.",
      "O deslocamento horizontal é velocidade vezes tempo: $\\Delta S = 3v\\sqrt{\\dfrac{2(h-r)}{g}}$: **alternativa B**."
  ],
  "2021002": [
      "Primeiro converta a velocidade: $72\\ \\text{km/h} = 20\\ \\text{m/s}$. Como a aceleração é constante, a distância até atingi-la sai de $v^2 = 2a\\,\\Delta S$, ou seja, $\\Delta S = \\dfrac{20^2}{2\\cdot0{,}50} = 400\\ \\text{m}$.",
      "A energia cinética ganha por $1{,}0$ tonelada ($1000\\ \\text{kg}$) é $\\Delta K = \\tfrac{1}{2}mv^2 = \\tfrac{1}{2}\\cdot1000\\cdot20^2 = 2{,}0\\times10^5\\ \\text{J}$.",
      "Cuidado com os 5,0%: eles são 5,0% da energia fornecida, não da energia útil. Se $W$ é o trabalho da locomotiva, só $0{,}95\\,W$ vira energia cinética: $0{,}95\\,W = 2{,}0\\times10^5\\ \\text{J}$, logo $W \\approx 2{,}1\\times10^5\\ \\text{J}$.",
      "O esforço médio é o trabalho dividido pela distância: $F = \\dfrac{W}{\\Delta S} = \\dfrac{2{,}1\\times10^5}{400} \\approx 5{,}3\\times10^2\\ \\text{N}$.",
      "Portanto o esforço médio é $5{,}3\\times10^2\\ \\text{N}$: **alternativa D**."
  ],
  "2021001": [
      "A ideia é montar, com as constantes que valem 1, a unidade de velocidade do sistema. A combinação $v_0 = \\dfrac{K_0e^2}{\\hbar}$ tem dimensão de velocidade: $K_0e^2$ é energia vezes comprimento, e dividindo por $\\hbar$ (energia vezes tempo) sobra comprimento por tempo. É a velocidade típica do elétron no átomo de Bohr.",
      "Com os valores do cabeçalho da prova: $v_0 = \\dfrac{9{,}0\\times10^9\\cdot(1{,}6\\times10^{-19})^2}{1{,}05\\times10^{-34}} \\approx 2{,}2\\times10^6\\ \\text{m/s}$.",
      "Nas unidades atômicas, $K_0 = e = \\hbar = 1$, ou seja, essa velocidade $v_0$ vale numericamente 1. Então o valor numérico de qualquer velocidade é ela dividida por $v_0$.",
      "Para a luz: $c_{\\text{at}} = \\dfrac{c}{v_0} = \\dfrac{3{,}0\\times10^8}{2{,}2\\times10^6} \\approx 137$ (é o inverso da constante de estrutura fina, $1/\\alpha$).",
      "137 está na ordem de grandeza de $10^2$: **alternativa B**."
  ],
  "2020015": [
      "Faça primeiro a contabilidade de energia da cadeia. A máquina $M_1$ recebe $800\\ \\text{kJ}$ e rejeita $600\\ \\text{kJ}$, logo realiza $W_1=200\\ \\text{kJ}$ de trabalho, com rendimento de $200/800=25\\%$.",
      "Dos $600\\ \\text{kJ}$ rejeitados por $M_1$ e aproveitados por $M_2$, $150\\ \\text{kJ}$ viram trabalho, $W_2=150\\ \\text{kJ}$, e $M_2$ rejeita $600-150=450\\ \\text{kJ}$ para $M_3$. Esta descarta $360\\ \\text{kJ}$ na fonte fria, de modo que $W_3=450-360=90\\ \\text{kJ}$.",
      "O trabalho total é $200+150+90=440\\ \\text{kJ}$ para $800\\ \\text{kJ}$ de calor fornecido: o rendimento do sistema é $440/800=55\\%$. A afirmação II está correta.",
      "Para a afirmação I, compare $M_1$ com a máquina de Carnot entre $300\\ \\text{K}$ e a temperatura $T_f$ da sua fonte fria: nenhum rendimento pode passar de $1-\\dfrac{T_f}{300}$. Como o rendimento de $M_1$ é $25\\%$, vale $0{,}25\\leq1-\\dfrac{T_f}{300}$, ou seja, $T_f\\leq225\\ \\text{K}$. O limite é $225\\ \\text{K}$, atingido se $M_1$ for reversível; afirmar que $T_f$ é inferior a $225\\ \\text{K}$ vai além do que os dados garantem, e a afirmação I está incorreta.",
      "Para a afirmação III, uma máquina de Carnot entre as temperaturas extremas do sistema, $300\\ \\text{K}$ e $6\\ \\text{K}$, teria rendimento $1-\\dfrac{6}{300}=98\\%$. O rendimento de $55\\%$ corresponde a cerca de $56\\%$ desse valor, e não a $80\\%$ dele (que seriam $78{,}4\\%$). A afirmação III também está incorreta.",
      "Estão incorretas as afirmações I e III: **alternativa E**."
  ],
  "2020014": [
      "Os dois raios chegam paralelos ao eixo, cada um a $1\\ \\text{mm}$ dele. A lente de distância focal $1\\ \\text{mm}$ os desvia em direção ao foco: cada raio sai fazendo com o eixo um ângulo cuja tangente é $\\dfrac{1\\ \\text{mm}}{1\\ \\text{mm}}=1$, ou seja, $45^{\\circ}$. Aqui não vale aproximação paraxial; é geometria exata.",
      "Viajando a $45^{\\circ}$, o raio desce em direção ao eixo na mesma proporção em que avança. Ao atingir a superfície do bloco, a uma distância $L$ da lente, sua altura em relação ao eixo é $h=1-L$, em milímetros.",
      "Na superfície plana do bloco o raio refrata: $\\operatorname{sen}45^{\\circ}=n\\operatorname{sen}\\theta_2$, com $n=\\sqrt{2}$. Logo $\\operatorname{sen}\\theta_2=\\dfrac{\\sqrt{2}/2}{\\sqrt{2}}=\\dfrac{1}{2}$ e $\\theta_2=30^{\\circ}$ — dentro do bloco o raio se aproxima da normal e desce mais devagar em direção ao eixo.",
      "Para acertar o ponto $P$, que está sobre o eixo a $1\\ \\text{mm}$ de profundidade, o raio precisa vencer a altura $h$ nesse $1\\ \\text{mm}$ de avanço: $\\operatorname{tg}30^{\\circ}=\\dfrac{h}{1\\ \\text{mm}}$, ou seja, $h=\\dfrac{1}{\\sqrt{3}}\\ \\text{mm}=\\dfrac{\\sqrt{3}}{3}\\ \\text{mm}$.",
      "Igualando $1-L=\\dfrac{\\sqrt{3}}{3}$, obtém-se $L=\\left(1-\\dfrac{\\sqrt{3}}{3}\\right)\\ \\text{mm}$: **alternativa E**."
  ],
  "2020013": [
      "Por simetria, as três esferas ficam à mesma altura, formando um triângulo equilátero horizontal, com cada fio fazendo ângulo $\\theta$ com a vertical. A distância de cada esfera ao eixo vertical é $l\\operatorname{sen}\\theta$, que é o raio da circunferência que passa pelas três.",
      "Num triângulo equilátero, o lado vale $\\sqrt{3}$ vezes o raio da circunferência circunscrita, então a distância entre duas esferas quaisquer é $s=\\sqrt{3}\\,l\\operatorname{sen}\\theta$. Cada esfera é repelida pelas outras duas com força $F_e=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q^2}{s^2}$.",
      "As duas repulsões sobre uma esfera se somam na direção horizontal, para fora do eixo: as componentes tangenciais se cancelam e sobra $F_h=2F_e\\cos30^{\\circ}=\\sqrt{3}\\,F_e$.",
      "No equilíbrio, a resultante horizontal e o peso se relacionam pelo ângulo do fio: $\\operatorname{tg}\\theta=\\dfrac{F_h}{mg}$. Substituindo $s$, $mg\\operatorname{tg}\\theta=\\sqrt{3}\\cdot\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q^2}{3l^2\\operatorname{sen}^2\\theta}=\\dfrac{Q^2}{4\\pi\\varepsilon_0\\sqrt{3}\\,l^2\\operatorname{sen}^2\\theta}$.",
      "Isolando $Q^2=4\\pi\\varepsilon_0\\sqrt{3}\\,l^2\\operatorname{sen}^2\\theta\\,mg\\operatorname{tg}\\theta$, vem $Q=l\\operatorname{sen}\\theta\\sqrt{4\\pi\\varepsilon_0mg\\operatorname{tg}\\theta\\sqrt{3}}$: **alternativa C**."
  ],
  "2020012": [
      "Na forma adaptada do acervo, leia o circuito na figura: o capacitor está ligado entre a extremidade superior do reostato e o cursor, ou seja, em paralelo com o trecho de comprimento $x$ do reostato. No regime estacionário não passa corrente pelo ramo do capacitor; a corrente da fonte atravessa o reostato inteiro, e o reostato funciona como um divisor de tensão.",
      "O gráfico mostra a resistência do trecho de comprimento $x$ crescendo linearmente até $60\\ \\Omega$ nos $20\\ \\text{cm}$ totais: são $3\\ \\Omega$ por centímetro, $R(x)=3x\\ \\Omega$ com $x$ em centímetros, e a resistência total do reostato é $60\\ \\Omega$.",
      "A fração da tensão da fonte que cai no trecho em paralelo com o capacitor é a fração da resistência: $V_C=V\\dfrac{R(x)}{R_{\\text{total}}}=1{,}5\\cdot\\dfrac{3x}{60}=0{,}075x\\ \\text{V}$, com $x$ em centímetros.",
      "A carga do capacitor é $Q=CV_C=10\\ \\mu\\text{F}\\cdot0{,}075x\\ \\text{V}=0{,}75x\\ \\mu\\text{C}$, com $x$ medido em centímetros.",
      "Portanto, a carga é $Q=0{,}75x\\ \\mu\\text{C}$ ($x$ em cm): **alternativa C**."
  ],
  "2020011": [
      "O som chega ao microfone por dois caminhos e as duas ondas interferem: há máximo quando a diferença de caminho é um número inteiro de comprimentos de onda, e mínimo quando é um número ímpar de meios comprimentos de onda. Passar de máximo a mínimo significa mudar a diferença de caminho de $\\lambda/2$.",
      "O cuidado está na figura: a seção deslizante é um tubo em U, como o de um trombone. Puxá-la para fora de $0{,}025\\ \\text{m}$ alonga os dois trechos horizontais do caminho $FYM$, então esse caminho aumenta de $2\\cdot0{,}025=0{,}050\\ \\text{m}$, enquanto o caminho $FXM$ fica fixo.",
      "Essa variação é exatamente a que leva do máximo ao mínimo: $\\dfrac{\\lambda}{2}=0{,}050\\ \\text{m}$, logo $\\lambda=0{,}10\\ \\text{m}$.",
      "Com frequência de $10\\ \\text{kHz}$, a velocidade do som é $v=f\\lambda=10\\,000\\cdot0{,}10=1{,}0\\times10^{3}\\ \\text{m/s}$.",
      "O módulo da velocidade do som no tubo é $1{,}0\\times10^{3}\\ \\text{m/s}$: **alternativa C**."
  ],
  "2020010": [
      "Leia a geometria na figura: o cilindro está sobre o plano inclinado de ângulo $\\theta$, com o eixo perpendicular ao plano da página, e as $N$ espiras enroladas longitudinalmente têm seus planos paralelos ao plano inclinado. Cada espira abraça o cilindro ao longo do comprimento $b$ e da largura $2a$, o diâmetro, de modo que sua área é $2ab$.",
      "Um conjunto de espiras com corrente se comporta como um ímã de momento magnético $\\mu=Ni\\cdot(2ab)$, perpendicular ao plano das espiras, ou seja, perpendicular ao plano inclinado. Como o campo $\\vec{B}$ é vertical, o ângulo entre $\\vec{\\mu}$ e $\\vec{B}$ é o próprio $\\theta$, e o torque magnético sobre o conjunto vale $\\tau_{\\text{mag}}=\\mu B\\operatorname{sen}\\theta=2abNiB\\operatorname{sen}\\theta$, no sentido de segurar o cilindro contra a descida, conforme o sentido da corrente na figura.",
      "Sem esse torque, o cilindro rolaria plano abaixo. Em torno do ponto de contato com o plano, atrito e normal não produzem torque, e quem tenta girar o cilindro é a componente do peso ao longo do plano, $mg\\operatorname{sen}\\theta$, aplicada a uma distância $a$ do contato: $\\tau_{\\text{peso}}=mga\\operatorname{sen}\\theta$.",
      "No equilíbrio, os torques se igualam: $2abNiB\\operatorname{sen}\\theta=mga\\operatorname{sen}\\theta$. O $\\operatorname{sen}\\theta$ e o raio $a$ cancelam — o resultado não depende da inclinação, desde que ela exista.",
      "Isolando a corrente, $i=\\dfrac{mg}{2bBN}$: **alternativa E**."
  ],
  "2020009": [
      "Nos dois aquecimentos o fio de platina entrega a mesma quantidade de calor $Q$ ao gás, pois a corrente e o intervalo $\\Delta t$ são os mesmos. O que muda é como o gás responde: a volume constante ele só esquenta; a pressão constante ele esquenta e ainda se expande, fazendo trabalho.",
      "A volume constante, todo o calor vira energia interna: $Q=C_V\\Delta T_V$. Como o volume não muda, a pressão acompanha a temperatura, $\\dfrac{\\Delta T_V}{T_0}=\\dfrac{P_1}{P_0}-1$, e portanto $Q=C_VT_0\\left(\\dfrac{P_1}{P_0}-1\\right)$.",
      "A pressão constante, o calor fornecido é $Q=C_P\\Delta T_P$, e agora é o volume que acompanha a temperatura: $\\dfrac{\\Delta T_P}{T_0}=\\dfrac{V_1}{V_0}-1$, logo $Q=C_PT_0\\left(\\dfrac{V_1}{V_0}-1\\right)$.",
      "Igualando as duas expressões do mesmo $Q$ e cancelando $T_0$: $C_V\\left(\\dfrac{P_1}{P_0}-1\\right)=C_P\\left(\\dfrac{V_1}{V_0}-1\\right)$.",
      "Isolando a razão pedida, $\\dfrac{C_P}{C_V}=\\dfrac{\\dfrac{P_1}{P_0}-1}{\\dfrac{V_1}{V_0}-1}$: **alternativa B**."
  ],
  "2020008": [
      "O período do pêndulo simples é $T=2\\pi\\sqrt{\\dfrac{L}{g}}$: ele cresce com a raiz quadrada do comprimento do fio. Aquecer o fio o alonga, então o período aumenta — a pergunta é de quanto.",
      "Com $\\alpha=2\\times10^{-4}\\ ^{\\circ}\\text{C}^{-1}$ e aumento de $10\\ ^{\\circ}\\text{C}$, o comprimento cresce da fração $\\alpha\\Delta T=2\\times10^{-4}\\cdot10=2\\times10^{-3}$, isto é, $L'=L(1+0{,}002)$.",
      "O período novo é $T'=T\\sqrt{1+0{,}002}$. Pela aproximação binomial, $\\sqrt{1+x}=(1+x)^{1/2}\\approx1+\\dfrac{x}{2}$, logo $T'\\approx T(1+0{,}001)$: a variação relativa do período é metade da variação relativa do comprimento.",
      "Portanto, o período aumenta de $0{,}1\\%$: **alternativa A**."
  ],
  "2020007": [
      "Pela figura, a fonte $F$ fica acima da placa $B$, do lado esquerdo da plataforma, e a placa $A$, positiva, fica do lado direito. O intervalo $\\Delta t$ reúne a viagem da luz de $F$ até $A$ e a viagem dos elétrons de $A$ até $B$, tudo medido pelo observador externo.",
      "Diminuir $\\lambda$ aumenta a energia de cada fóton, $E=hc/\\lambda$, e os elétrons saem de $A$ com energia cinética maior, $E_c=hc/\\lambda-\\phi$. Elétrons mais rápidos atravessam até $B$ em menos tempo: diminuir $\\lambda$ encurta $\\Delta t$.",
      "No caminho de $A$ para $B$ os elétrons são desacelerados pela diferença de potencial, perdendo energia $eV_{AB}$. Diminuir $V_{AB}$ freia menos, mantém os elétrons mais rápidos durante a travessia e também encurta $\\Delta t$.",
      "Já a velocidade $v$ da plataforma entra pela dilatação do tempo: o processo interno, que no referencial da plataforma dura um certo $\\Delta t'$, é visto de fora durando mais, pelo fator $\\gamma=1/\\sqrt{1-v^2/c^2}$ — note que a emissão em $F$ e a chegada em $B$ ocorrem no mesmo ponto da plataforma, uma acima da outra. Diminuir $v$ aproxima $\\gamma$ de 1 e encurta o $\\Delta t$ medido.",
      "As três variações que, independentemente, diminuem $\\Delta t$ são: diminuição de $\\lambda$, diminuição de $V_{AB}$ e diminuição de $v$: **alternativa B**."
  ],
  "2020006": [
      "Pense no balanço de energia do começo ao fim: a esfera parte do solo com energia cinética $\\tfrac{1}{2}mV_0^2$ e, depois de muitas reflexões, termina praticamente em repouso no solo. As reflexões são elásticas, então o solo não rouba energia.",
      "O peso também não rouba no total: a esfera começa e termina na mesma altura, e o trabalho da gravidade nas subidas cancela o das descidas. Quem dissipa toda a energia inicial é só a resistência do ar.",
      "Como essa força tem módulo constante $F$ e sempre se opõe ao movimento, o trabalho dela em módulo é $F$ vezes a distância total percorrida $D$, somando subidas e descidas. Igualando à energia inicial: $FD=\\tfrac{1}{2}mV_0^2$.",
      "O peso é $P=mg$, ou seja, $m=P/g$. Substituindo, $D=\\dfrac{V_0^2P}{2gF}$.",
      "A distância total aproximada é $\\dfrac{V_0^2P}{2gF}$: **alternativa D**."
  ],
  "2020005": [
      "A trajetória parabólica é a fronteira do escape: nela a energia mecânica total do satélite é zero. À distância $d$ do planeta, isso significa $\\tfrac{1}{2}mv_p^2-\\dfrac{GMm}{d}=0$, ou seja, $v_p^2=\\dfrac{2GM}{d}$, com $M$ a massa do planeta.",
      "Na órbita elíptica de semieixo maior $a$, a energia total é $E=-\\dfrac{GMm}{2a}$, um valor que só depende de $a$, não do ponto da órbita. No instante da manobra o satélite continua à distância $d$, então a energia cinética nova satisfaz $\\tfrac{1}{2}mv_e^2-\\dfrac{GMm}{d}=-\\dfrac{GMm}{2a}$.",
      "Daí $v_e^2=GM\\left(\\dfrac{2}{d}-\\dfrac{1}{a}\\right)$: é a velocidade de escape um pouco reduzida, como deve ser para o satélite ficar preso numa elipse.",
      "Dividindo as duas expressões, $GM$ e $d$ se organizam: $\\dfrac{v_e^2}{v_p^2}=\\dfrac{GM\\left(\\dfrac{2}{d}-\\dfrac{1}{a}\\right)}{\\dfrac{2GM}{d}}=1-\\dfrac{d}{2a}$.",
      "Logo, $\\dfrac{v_e}{v_p}=\\sqrt{1-\\dfrac{d}{2a}}$: **alternativa C**."
  ],
  "2020004": [
      "A água que entra tem de sair: a vazão da mangueira principal se reparte igualmente entre as 30 mangueiras menores. Se $v_2$ é a velocidade de saída em cada uma, a continuidade dá $A_1v_1=30A_2v_2$, ou seja, $v_2=\\dfrac{v_1}{30}\\left(\\dfrac{D_1}{D_2}\\right)^2$ — o quadrado vem das áreas, proporcionais aos diâmetros ao quadrado.",
      "A velocidade de entrada é $360\\ \\text{m/min}=6\\ \\text{m/s}$. Falta descobrir que $v_2$ produz alcance horizontal máximo de $40\\ \\text{m}$: no lançamento a $45^{\\circ}$, com saída e chegada no mesmo nível, o alcance máximo é $R_{\\text{max}}=\\dfrac{v_2^2}{g}$.",
      "Com $g=10\\ \\text{m/s}^2$, $40=\\dfrac{v_2^2}{10}$ dá $v_2=20\\ \\text{m/s}$: os jatos precisam sair bem mais rápido do que a água entra, e é o estreitamento que acelera o fluxo.",
      "Substituindo na continuidade: $20=\\dfrac{6}{30}\\left(\\dfrac{D_1}{D_2}\\right)^2=\\dfrac{1}{5}\\left(\\dfrac{D_1}{D_2}\\right)^2$, logo $\\left(\\dfrac{D_1}{D_2}\\right)^2=100$ e $\\dfrac{D_1}{D_2}=10$.",
      "Assim, $\\dfrac{D_2}{D_1}=\\dfrac{1}{10}$: **alternativa A**."
  ],
  "2020003": [
      "Descendo com velocidade constante, o bloco está em equilíbrio: as duas molas em paralelo já estão esticadas o bastante para sustentar o peso. Juntas, elas se comportam como uma única mola de constante $k_{\\text{eq}}=2k$, com esticamento inicial $mg/(2k)$ e tração no cabo igual a $mg$.",
      "Quando o motor trava, o topo das molas fica fixo e o bloco continua descendo com velocidade $v$ a partir da posição de equilíbrio. É como soltar um oscilador do equilíbrio com velocidade inicial: ele desce um tanto extra $A$ até parar por um instante.",
      "Em torno do equilíbrio, peso e força elástica inicial se cancelam, então a energia cinética inicial vira energia elástica extra do deslocamento $A$: $\\tfrac{1}{2}mv^2=\\tfrac{1}{2}k_{\\text{eq}}A^2=\\tfrac{1}{2}(2k)A^2$, donde $A=v\\sqrt{\\dfrac{m}{2k}}$.",
      "No ponto mais baixo, a força das molas — que é a tração no cabo — é o peso mais o acréscimo $k_{\\text{eq}}A$: $T_{\\text{max}}=mg+2k\\cdot v\\sqrt{\\dfrac{m}{2k}}=mg+\\sqrt{2km}\\,v$.",
      "Portanto, $T_{\\text{max}}=mg+\\sqrt{2kmv^2}$: **alternativa C**."
  ],
  "2020002": [
      "Pela figura, no disparo o alvo está na origem e sobe pelo eixo $y$ com velocidade $v_a$, enquanto o míssil parte de $(d,0)$. Chame de $u>v_a$ o módulo comum da velocidade dos mísseis.",
      "O míssil 1 vai em linha reta até o eixo $y$. Para encontrar o alvo, ele precisa acompanhar o alvo na direção $y$ durante todo o voo: a componente $y$ da sua velocidade tem de ser exatamente $v_a$. A afirmação II é verdadeira, e o tempo de voo é o de fechar a distância $d$ com a componente horizontal $\\sqrt{u^2-v_a^2}$: $t_1=\\dfrac{d}{\\sqrt{u^2-v_a^2}}$.",
      "Para o míssil 2, seja $s$ a distância até o alvo e $\\eta$ a separação em $y$ entre alvo e míssil. Se $c$ é a componente $y$ do versor que aponta do míssil para o alvo, a perseguição dá $\\dfrac{ds}{dt}=-u+v_ac$ e $\\dfrac{d\\eta}{dt}=v_a-uc$: o míssil fecha a distância a taxa $u$, mas o alvo foge com a componente dele ao longo da linha de visada.",
      "Combinando as duas taxas com pesos $u$ e $v_a$, o termo em $c$ some: $u\\dfrac{ds}{dt}+v_a\\dfrac{d\\eta}{dt}=-(u^2-v_a^2)$. Integrando do disparo à colisão, $s$ vai de $d$ a $0$ e $\\eta$ começa e termina em $0$, logo $t_2=\\dfrac{ud}{u^2-v_a^2}$.",
      "Comparando, $\\dfrac{t_2}{t_1}=\\dfrac{u}{\\sqrt{u^2-v_a^2}}>1$: o míssil que persegue sempre demora mais, e os tempos nunca são iguais. A afirmação I é falsa.",
      "Na trajetória do míssil 2, a direção da velocidade gira da horizontal, apontando para a esquerda, até ficar cada vez mais alinhada com $+y$. Como curva $y(x)$, a inclinação começa nula em $x=d$ e fica cada vez mais negativa para $x$ menores, ou seja, a inclinação cresce com $x$: concavidade positiva. A afirmação III é verdadeira. Logo, I, II e III são F, V e V: **alternativa E**."
  ],
  "2020001": [
      "A ideia é usar a terceira força como ponte: ela liga o polo $p$ a grandezas conhecidas, e depois as duas primeiras forças entregam $\\kappa$ e $\\mu$. Com massa, comprimento, tempo e corrente como fundamentais, $[F]=MLT^{-2}$ e a carga, sendo corrente vezes tempo, tem $[q]=IT$.",
      "Da força entre cargas, $\\kappa$ fica isolado como $\\kappa=\\dfrac{q_1q_2}{F_e r^{N-1}}$. Dimensionalmente, $[\\kappa]=\\dfrac{(IT)^2}{(MLT^{-2})L^{N-1}}=\\dfrac{I^2T^4}{ML^{N}}$.",
      "Na força entre polo e corrente, $F=\\dfrac{ip}{r^{N-2}}$, logo $p=\\dfrac{Fr^{N-2}}{i}$ e $[p]=\\dfrac{(MLT^{-2})L^{N-2}}{I}=ML^{N-1}T^{-2}I^{-1}$.",
      "Da força entre polos, $\\mu=\\dfrac{p_1p_2}{F_m r^{N-1}}$, donde $[\\mu]=\\dfrac{\\left(ML^{N-1}T^{-2}I^{-1}\\right)^2}{(MLT^{-2})L^{N-1}}=ML^{N-2}T^{-2}I^{-2}$.",
      "Multiplicando, massa, corrente e a dependência em $N$ se cancelam: $[\\kappa\\mu]=\\dfrac{I^2T^4}{ML^{N}}\\cdot ML^{N-2}T^{-2}I^{-2}=L^{-2}T^{2}$, o inverso do quadrado de uma velocidade: **alternativa B**."
  ],
  "2019012": [
      "O campo de um solenoide muito longo fica confinado no seu interior: dentro, $B = \\mu_0 n I$ ao longo do eixo; fora, é praticamente nulo. Por isso, embora a espira tenha raio $a > b$, o fluxo magnético através dela só atravessa a área do solenoide, $\\pi b^2$ — o raio $a$ da espira não entra na conta.",
      "A espira oscila em torno da posição em que seu plano é perpendicular ao eixo, com $\\theta = \\theta_{\\text{max}}\\operatorname{sen}(\\omega t)$. Na aproximação de pequenas oscilações, $\\cos\\theta \\approx 1$ em primeira ordem (a correção é de segunda ordem em $\\theta_{\\text{max}}$), e o fluxo é $\\Phi \\approx B\\cdot\\pi b^2 = \\mu_0 n I\\pi b^2$.",
      "Como a corrente do solenoide cresce linearmente, $I = Kt$, o fluxo também cresce linearmente: $\\Phi = \\mu_0 n K\\pi b^2\\,t$.",
      "Pela lei de Faraday, a força eletromotriz induzida é a taxa de variação do fluxo, que aqui é constante: $|\\varepsilon| = \\dfrac{d\\Phi}{dt} = \\mu_0 n K\\pi b^2$.",
      "Dividindo pela resistência da espira, a corrente induzida é $i = \\dfrac{\\mu_0 n K\\pi b^2}{R}$: **alternativa B**."
  ],
  "2019011": [
      "Entenda o aparelho pela figura: a radiação do filamento $F$ atinge o eletrodo $E_1$, que emite elétrons por efeito fotoelétrico; $E_2$ é o coletor, e o obstáculo $O$ impede que a radiação chegue a ele. Com $V_2 > 0$, $E_2$ fica positivo em relação a $E_1$ e atrai os fotoelétrons.",
      "A I é verdadeira: aumentando $V_2$, cada vez mais dos elétrons emitidos são coletados, até que todos sejam — a corrente satura num valor máximo $I_{\\text{max}}$, determinado pela emissão em $E_1$, e não cresce mais.",
      "A II é falsa: nem toda radiação arranca elétrons. Só fótons com energia $hf$ maior que a função trabalho do metal de $E_1$ causam ejeção; a radiação térmica do filamento tem muita componente infravermelha, de baixa frequência, que não ejeta elétron nenhum por mais intensa que seja.",
      "A III é falsa: com $V_2 < 0$, $E_2$ repele os fotoelétrons e a corrente diminui até zerar no potencial de corte — mas não inverte, porque $E_2$, protegido pelo obstáculo, não emite elétrons que pudessem fazer o caminho contrário.",
      "A IV é verdadeira: mesmo com $V_2 = 0$, parte dos fotoelétrons sai de $E_1$ com energia cinética suficiente para alcançar $E_2$ por conta própria. E essa corrente depende de $V_1$, pois é $V_1$ que aquece o filamento e controla a intensidade e o espectro da radiação emitida.",
      "Estão corretas apenas I e IV: **alternativa C**."
  ],
  "2019010": [
      "Decomponha a velocidade em relação ao campo: a componente paralela, $v\\cos\\theta$, não sente força magnética (força é sempre perpendicular a $\\vec{B}$) e segue constante; a componente perpendicular, $v\\operatorname{sen}\\theta$, descreve um círculo. O resultado é o movimento helicoidal em torno das linhas de campo.",
      "O círculo da componente perpendicular tem raio $\\dfrac{mv\\operatorname{sen}\\theta}{qB}$ e é percorrido com período $T = \\dfrac{2\\pi m}{qB}$ — repare que o período não depende nem de $v$ nem de $\\theta$.",
      "A velocidade só readquire direção e sentido iniciais depois de uma volta completa desse giro, ou seja, após um período $T$ (para $\\theta$ genérico, diferente de $0$ e de $\\pi$).",
      "Cuidado com a armadilha: a distância percorrida não é o comprimento da circunferência projetada, $2\\pi\\dfrac{mv\\operatorname{sen}\\theta}{qB}$, porque a partícula também avança ao longo de $\\vec{B}$. Como a força magnética não realiza trabalho, o módulo da velocidade fica sempre $v$, e a distância é simplesmente velocidade vezes tempo: $vT = v\\cdot\\dfrac{2\\pi m}{qB}$.",
      "A distância mínima percorrida é $2\\pi\\dfrac{mv}{qB}$: **alternativa E**."
  ],
  "2019009": [
      "Leia as posições na figura: $P$ está a leste da origem ($50\\ \\text{V}$), $R$ a oeste ($130\\ \\text{V}$), $Q$ ao norte ($60\\ \\text{V}$) e $S$ ao sul ($120\\ \\text{V}$), todos a $5{,}0\\ \\text{m}$ de $O$. Como o campo é uniforme, o potencial varia linearmente e dá para tirar cada componente do campo de um par de pontos opostos.",
      "Na direção leste–oeste: de $R$ até $P$ são $10\\ \\text{m}$ e o potencial cai de $130$ para $50\\ \\text{V}$, uma queda de $80\\ \\text{V}$. O campo aponta para onde o potencial diminui, com componente $E_x = \\dfrac{80}{10} = 8{,}0\\ \\text{V/m}$ para leste.",
      "Na direção norte–sul: de $S$ até $Q$ são $10\\ \\text{m}$ e o potencial cai de $120$ para $60\\ \\text{V}$, queda de $60\\ \\text{V}$. Logo $E_y = \\dfrac{60}{10} = 6{,}0\\ \\text{V/m}$ para o norte.",
      "As duas componentes são perpendiculares, então a magnitude do campo é a hipotenusa do triângulo $6$–$8$–$10$: $|\\vec{E}| = \\sqrt{8{,}0^2 + 6{,}0^2} = 10{,}0\\ \\text{V/m}$: **alternativa D**."
  ],
  "2019008": [
      "Em equilíbrio térmico, a energia cinética média de translação é a mesma para qualquer gás: $\\tfrac{3}{2}kT$ por partícula. Mas atenção à afirmação I: ela fala da energia cinética total. A molécula de oxigênio, diatômica, também gira, e a rotação guarda em média mais $kT$; o átomo de hélio, monoatômico, não tem esse grau de liberdade. No total, $\\tfrac{5}{2}kT$ para o $\\text{O}_2$ contra $\\tfrac{3}{2}kT$ para o hélio — a I é verdadeira.",
      "A II também é verdadeira: com a mesma energia cinética de translação $\\tfrac{1}{2}mv^2$, quem tem massa menor se move mais rápido. O hélio ($4\\ \\text{u}$) é bem mais leve que o oxigênio ($32\\ \\text{u}$), e a razão entre as velocidades médias é $\\sqrt{32/4} = \\sqrt{8} \\approx 2{,}8$.",
      "É essa diferença que derruba a III. Como o orifício é muito menor que o livre caminho médio, as partículas escapam uma a uma (efusão), e a taxa de escape é proporcional à velocidade média de cada espécie: o hélio vaza cerca de $2{,}8$ vezes mais rápido que o oxigênio.",
      "Portanto o gás que vaza é mais rico em hélio, e o que permanece vai ficando mais pobre em hélio — as frações molares não são as mesmas. A III é falsa.",
      "Apenas a afirmação III é falsa: **alternativa C**."
  ],
  "2019007": [
      "Uma bola girando no ar sofre o efeito Magnus: a rotação arrasta o ar ao redor e cria uma diferença de pressão lateral, gerando uma força perpendicular tanto ao eixo de rotação quanto à velocidade de queda. Já cai a afirmação I — nem todas as forças são verticais.",
      "Para achar o sentido, imagine o escoamento relativo: como a bola cai, o ar sobe em relação a ela. Girando no sentido anti-horário para quem olha do leste, a superfície do lado norte da bola se move para cima, a favor desse escoamento, e a do lado sul se move para baixo, contra ele.",
      "Onde a superfície acompanha o escoamento, o ar passa mais rápido e a pressão é menor; onde vai contra, o ar passa mais devagar e a pressão é maior. Pressão maior no sul e menor no norte empurram a bola para o norte — é a afirmação II, verdadeira (e a III, que fala em leste ou sul, é falsa).",
      "A força de Magnus cresce com a velocidade angular: quanto maior $\\omega$, maior o empurrão lateral e mais a bola se afasta do ponto $C$, logo abaixo do ponto de partida. A afirmação IV também é verdadeira.",
      "Corretas apenas II e IV: **alternativa B**."
  ],
  "2019006": [
      "Desenhe as três forças da figura: o peso $mg$ aplicado no centro de gravidade, a tração $T$ horizontal na extremidade superior e a normal $N$ na quina. Como não há atrito, a normal é perpendicular à barra.",
      "Equilíbrio de forças: na vertical, $N\\cos\\theta = mg$; na horizontal, a componente da normal equilibra a tração, $T = N\\operatorname{sen}\\theta$. Juntando as duas, $T = mg\\operatorname{tg}\\theta$.",
      "Agora o equilíbrio de torques em torno da quina (assim a normal, aplicada nela, não entra). O CG está a uma distância $d$ da quina ao longo da barra, logo a distância horizontal entre eles é $d\\cos\\theta$ e o torque do peso é $mg\\,d\\cos\\theta$.",
      "A extremidade superior está a $\\dfrac{\\ell}{2} - d$ da quina ao longo da barra (o CG é o ponto médio), ou seja, a uma altura $\\left(\\dfrac{\\ell}{2} - d\\right)\\operatorname{sen}\\theta$ acima dela. O torque da tração horizontal é $T\\left(\\dfrac{\\ell}{2} - d\\right)\\operatorname{sen}\\theta$, em sentido oposto ao do peso.",
      "Igualando os torques e usando $T = mg\\operatorname{tg}\\theta$: $d\\cos\\theta = \\operatorname{tg}\\theta\\,\\operatorname{sen}\\theta\\left(\\dfrac{\\ell}{2} - d\\right) = \\dfrac{\\operatorname{sen}^2\\theta}{\\cos\\theta}\\left(\\dfrac{\\ell}{2} - d\\right)$, ou seja, $d\\cos^2\\theta = \\operatorname{sen}^2\\theta\\left(\\dfrac{\\ell}{2} - d\\right)$.",
      "Passando o termo em $d$ para a esquerda, $d\\left(\\cos^2\\theta + \\operatorname{sen}^2\\theta\\right) = \\dfrac{\\ell}{2}\\operatorname{sen}^2\\theta$, donde $\\dfrac{d}{\\ell} = \\dfrac{\\operatorname{sen}^2\\theta}{2}$: **alternativa E**."
  ],
  "2019005": [
      "Carregar a bateria é empurrar corrente 'morro acima': a fonte de $220\\ \\text{V}$ precisa vencer a força eletromotriz das células, que se opõe ao carregamento, e ainda as quedas de tensão nas resistências do circuito.",
      "As 50 células em série somam suas f.e.m.: $50\\cdot 2{,}30 = 115\\ \\text{V}$ contra a fonte. As resistências internas também se somam: $50\\cdot 0{,}100 = 5{,}00\\ \\Omega$, que com a corrente de $6{,}00\\ \\text{A}$ consomem $5{,}00\\cdot 6{,}00 = 30{,}0\\ \\text{V}$.",
      "Sobram para a resistência extra $220 - 115 - 30{,}0 = 75{,}0\\ \\text{V}$, sempre com a mesma corrente de $6{,}00\\ \\text{A}$ (tudo em série).",
      "Pela lei de Ohm, $R = \\dfrac{75{,}0}{6{,}00} = 12{,}5\\ \\Omega$: **alternativa C**."
  ],
  "2019004": [
      "Trabalhe com os módulos do aumento: $|A| = \\dfrac{p'}{p}$, a razão entre a distância da imagem e a do objeto. No início a imagem tem metade do tamanho, logo $p' = \\dfrac{p}{2}$.",
      "Pela equação de Gauss, $\\dfrac{1}{f} = \\dfrac{1}{p} + \\dfrac{1}{p'} = \\dfrac{1}{p} + \\dfrac{2}{p} = \\dfrac{3}{p}$, ou seja, o objeto está a $p = 3f$ do espelho.",
      "Depois de aproximar o objeto de $15\\ \\text{cm}$, a imagem passa a ter o dobro do tamanho: $p'' = 2p_{\\text{novo}}$. Gauss de novo: $\\dfrac{1}{f} = \\dfrac{1}{p_{\\text{novo}}} + \\dfrac{1}{2p_{\\text{novo}}} = \\dfrac{3}{2p_{\\text{novo}}}$, donde $p_{\\text{novo}} = \\dfrac{3f}{2}$.",
      "A diferença entre as duas posições é o deslocamento: $3f - \\dfrac{3f}{2} = 15\\ \\text{cm}$, isto é, $\\dfrac{3f}{2} = 15\\ \\text{cm}$.",
      "Portanto $f = 10\\ \\text{cm}$ (conferindo: objeto a $30\\ \\text{cm}$ gera imagem a $15\\ \\text{cm}$; objeto a $15\\ \\text{cm}$ gera imagem a $30\\ \\text{cm}$): **alternativa D**."
  ],
  "2019003": [
      "Dentro de uma esfera homogênea, a gravidade num ponto a uma distância $r$ do centro só depende da massa interior a esse raio — as camadas externas se cancelam. Como a massa interior cresce com $r^3$, o campo cresce linearmente com $r$: $g(r) = \\dfrac{GM}{R^3}\\,r$, sempre apontando para o centro.",
      "Isso é exatamente a cara de um movimento harmônico simples: uma força restauradora proporcional ao deslocamento, $F = -\\dfrac{GMm}{R^3}\\,r$, como uma mola de constante $GMm/R^3$.",
      "A frequência angular dessa oscilação é $\\omega = \\sqrt{\\dfrac{GM}{R^3}}$, e o período completo (polo a polo e de volta) é $T = 2\\pi\\sqrt{\\dfrac{R^3}{GM}}$.",
      "Sair de um polo e chegar ao outro é meia oscilação — o objeto acelera até o centro, onde a velocidade é máxima, e desacelera até parar no polo oposto. O tempo é metade do período: $\\dfrac{T}{2} = \\pi\\sqrt{\\dfrac{R^3}{GM}}$: **alternativa B**."
  ],
  "2019002": [
      "Leia a figura com calma: a corda tem comprimento $\\ell$, com $r$ sobre a mesa e $\\ell - r$ suspenso, inclinado de $\\theta$ em relação à vertical. A partícula suspensa gira num círculo de raio $(\\ell - r)\\operatorname{sen}\\theta$, e é esse também o comprimento da mola (presa no eixo, com comprimento natural desprezível), que puxa a partícula para o eixo com força $k(\\ell - r)\\operatorname{sen}\\theta$.",
      "Comece pela vertical da partícula suspensa: ela não sobe nem desce, então a componente vertical da tração equilibra o peso, $T\\cos\\theta = mg$, ou seja, $T = \\dfrac{mg}{\\cos\\theta}$.",
      "Sobre a mesa, quem faz o papel de força centrípeta é a própria tração: $T = m\\omega_1^2 r$. Substituindo o $T$ acima, $\\omega_1^2 = \\dfrac{g}{r\\cos\\theta}$.",
      "Na horizontal, a partícula suspensa recebe duas puxadas para o eixo: a componente horizontal da tração, $T\\operatorname{sen}\\theta$, e a força da mola, $k(\\ell - r)\\operatorname{sen}\\theta$. Juntas, elas são a centrípeta: $\\left[T + k(\\ell - r)\\right]\\operatorname{sen}\\theta = m\\omega_2^2(\\ell - r)\\operatorname{sen}\\theta$. O $\\operatorname{sen}\\theta$ cancela dos dois lados.",
      "Logo $\\omega_2^2 = \\dfrac{T + k(\\ell - r)}{m(\\ell - r)} = \\dfrac{mg + k(\\ell - r)\\cos\\theta}{m(\\ell - r)\\cos\\theta}$.",
      "Dividindo por $\\omega_1^2 = \\dfrac{g}{r\\cos\\theta}$, o $\\cos\\theta$ do denominador cancela e sobra $\\left(\\dfrac{\\omega_2}{\\omega_1}\\right)^2 = \\dfrac{r\\left[mg + k(\\ell - r)\\cos\\theta\\right]}{mg(\\ell - r)}$: **alternativa A**."
  ],
  "2019001": [
      "A observação I é verdadeira: a luz solar é uma onda eletromagnética (logo, transversal), mistura muitos comprimentos de onda (policromática) e vibra em todos os planos transversais sem preferência (não polarizada).",
      "A II é falsa, e o motivo é a direção da travessia: reflexão total só acontece quando a luz vai do meio mais refringente para o menos refringente, acima do ângulo limite. A luz do Sol faz o caminho contrário, do ar para a água, então sempre há uma parte refratada que entra no mar — por mais rasante que seja o Sol no fim da tarde.",
      "É verdade que, com o Sol baixo, a fração refletida na superfície aumenta muito (é o brilho no mar no pôr do sol), mas ela nunca chega a ser total.",
      "A III é verdadeira: a areia tem calor específico menor que o da água, aquece mais rápido durante o dia, o ar sobre ela sobe e o ar mais frio do mar vem ocupar o lugar — é a brisa marítima.",
      "Só a observação II é falsa: **alternativa C**."
  ],
  "2018020": [
    "A válvula só deixa o gás passar de um recipiente ao outro: o número total de mols se conserva, com cada recipiente mantido na sua temperatura e no seu volume.",
    "Antes: $n = \\dfrac{P_A V_A}{RT_A} + \\dfrac{P_B V_B}{RT_B}$, com $V_B = \\beta V_A$. Depois: $n = \\dfrac{P_{Af}V_A}{RT_A} + \\dfrac{P_{Bf}V_B}{RT_B}$, e a condição final é $P_{Bf} = P_{Af}/\\alpha$.",
    "Igualando e cancelando $V_A/R$: $\\dfrac{P_A}{T_A} + \\beta\\dfrac{P_B}{T_B} = \\dfrac{P_{Af}}{T_A} + \\dfrac{\\beta}{\\alpha}\\dfrac{P_{Af}}{T_B} = \\dfrac{P_{Af}}{T_A}\\left(1 + \\dfrac{\\beta T_A}{\\alpha T_B}\\right)$.",
    "Isolando $P_{Af}$ e colocando $P_A/T_A$ em evidência no lado esquerdo: $P_{Af} = \\left[\\dfrac{1 + \\beta\\dfrac{P_B T_A}{P_A T_B}}{1 + \\dfrac{\\beta T_A}{\\alpha T_B}}\\right]P_A$: **alternativa C**.",
  ],
  "2018019": [
    "Pela Figura 1, o pêndulo parte da vertical invertida, com a massa $2h$ acima da posição mais baixa, onde atinge a membrana (Figura 2). A energia com que ele chega embaixo é $2mgh$.",
    "Depois do choque ele recua até o ângulo máximo $\\theta$ (Figura 3), subindo $h(1 - \\cos\\theta)$ acima da posição mais baixa; a energia que sobra nele é $mgh(1 - \\cos\\theta)$. A diferença foi para o som: $\\Delta E = 2mgh - mgh(1 - \\cos\\theta) = mgh(1 + \\cos\\theta)$.",
    "O tubo é aberto numa extremidade e fechado pela membrana na outra: a fundamental tem $\\lambda = 4L$, frequência $f = c/(4L)$ e frequência angular $\\omega = 2\\pi f = \\dfrac{\\pi c}{2L}$.",
    "Para uma onda sonora plana de amplitude de oscilação $A$ das partículas do ar, a velocidade máxima das partículas é $\\omega A$ e a intensidade média é $I = \\tfrac{1}{2}\\rho c(\\omega A)^2$. Durante a colisão de duração $\\Delta t$, a energia entregue ao tubo é $\\Delta E = I\\,S\\,\\Delta t = \\tfrac{1}{2}\\rho c S\\,\\Delta t\\,\\omega^2 A^2$.",
    "Igualando à energia perdida pelo pêndulo: $A^2 = \\dfrac{2mgh(1 + \\cos\\theta)}{\\rho S c\\,\\Delta t\\,\\omega^2}$, e substituindo $\\omega = \\pi c/(2L)$, $A = \\dfrac{2L}{\\pi c}\\sqrt{\\dfrac{2mgh(1 + \\cos\\theta)}{\\rho S c\\,\\Delta t}}$: **alternativa A**.",
  ],
  "2018018": [
    "O fio fixo, ao longo de $x$, produz no plano $z = d$ um campo magnético perpendicular a ele; no ponto médio do fio girante, esse campo vale $B = \\dfrac{\\mu_0 I}{2\\pi d}$ e aponta no sentido $-y$ (para corrente em $+x$ e ponto em $z > 0$).",
    "A força sobre o fio girante vem da componente da corrente dele perpendicular a esse campo. Com o fio fazendo ângulo $\\omega t$ com o eixo $x$, a componente útil é $I\\cos\\omega t$, e a força, ao longo de $z$, é $F = -ILB\\cos\\omega t = -K\\cos\\omega t$, com $K = \\mu_0 I^2L/(2\\pi d)$.",
    "Confira os instantes-chave: em $t = 0$ os fios são paralelos com correntes no mesmo sentido e se atraem, $F = -K$; em $\\omega t = \\pi/2$ estão perpendiculares e a força se anula; em $\\omega t = \\pi$ as correntes são antiparalelas e há repulsão máxima, $F = +K$; em $3\\pi/2$ zera de novo e em $2\\pi$ volta a $-K$.",
    "Esse é exatamente o gráfico que parte de $-K$, cruza o zero em $\\pi/2$ e $3\\pi/2$ e tem máximo $+K$ em $\\pi$: **alternativa A**.",
  ],
  "2018017": [
    "O ser de Maxwell separa as moléculas rápidas para um lado e as lentas para o outro, criando uma diferença de temperatura a partir de um recipiente uniforme, sem gastar trabalho.",
    "A energia total não muda — o que um lado ganha em energia cinética média, o outro perde — então a primeira lei, a da conservação da energia, não é violada.",
    "O que é violado é a regra de que o calor não passa espontaneamente do corpo frio para o quente sem trabalho externo, ou seja, a tendência ao equilíbrio e ao aumento da entropia.",
    "É a segunda lei da termodinâmica: **alternativa B**.",
  ],
  "2018016": [
    "Chame de $x_1$, $x_2$, $x_3$ as deformações das molas de cima, do meio e de baixo (positivas se esticadas). Como o vão total é $3\\ell$ e cada mola tem comprimento natural $\\ell$, $x_1 + x_2 + x_3 = 0$.",
    "No equilíbrio inicial, a massa de cima é segurada pela mola superior contra o peso e a mola do meio: $kx_1 = kx_2 + mg$. A de baixo: $kx_2 = kx_3 + mg$. Cada mola, de baixo para cima, carrega um peso a mais.",
    "Resolvendo com a soma nula: $x_3 = -mg/k$ (a de baixo está comprimida), $x_2 = 0$ (a do meio, no comprimento natural) e $x_1 = mg/k$.",
    "Retirada a mola inferior, as duas restantes penduram em série: a do meio sustenta um peso, deformação $mg/k$; a de cima sustenta os dois, $2mg/k$.",
    "A massa superior desce o quanto a mola de cima esticou a mais: $d_1 = 2mg/k - mg/k = mg/k$. A inferior desce isso mais o esticamento extra da mola do meio: $d_2 = mg/k + mg/k = 2mg/k$.",
    "Logo $\\dfrac{d_2}{d_1} = 2$: **alternativa A**.",
  ],
  "2018015": [
    "O máximo do gráfico é difração nas camadas atômicas, tipo Bragg: os raios refletidos em camadas vizinhas interferem construtivamente quando a diferença de caminho, $2d\\cos\\theta$ (com $\\theta$ medido a partir da normal, como na figura), é um múltiplo inteiro do comprimento de onda, $2d\\cos\\theta = n\\lambda$.",
    "Ou seja, o ângulo do máximo só depende da razão $\\lambda/d$: para os raios X, $\\alpha$ é fixado por $\\lambda_{\\text{X}}/d$; para os elétrons, $\\beta$ é fixado por $\\lambda_e/d$, com o comprimento de onda de de Broglie $\\lambda_e = h/\\sqrt{2mK}$. Intensidade e número de partículas só mudam a altura do pico, não a posição.",
    "Isso elimina A (só intensidade e velocidade dos elétrons: $\\alpha$ não muda), B (frequência muda $\\alpha$, mas número de elétrons não muda $\\beta$) e E (só $\\beta$ muda).",
    "Na D há uma armadilha: dobrar $d$ e $\\lambda_{\\text{X}}$ mantém $\\lambda_{\\text{X}}/d$ e $\\alpha$ não muda; e reduzir a velocidade dos elétrons à metade dobra $\\lambda_e$, compensando o $d$ dobrado — $\\beta$ também não muda.",
    "Na C, aumentar $\\lambda_{\\text{X}}$ muda $\\alpha$, e aumentar a energia cinética dos elétrons diminui $\\lambda_e$, mudando $\\beta$: os dois ângulos se alteram, **alternativa C**.",
  ],
  "2018014": [
    "A vela está entre os espelhos, que se encaram: se ela dista $p_1$ do côncavo $E_1$ e $p_2$ do convexo $E_2$, então $p_1 + p_2 = 50\\,\\text{cm}$. O tamanho da imagem é dado pelo aumento linear, $A = \\dfrac{f}{f - p}$.",
    "Para o côncavo, $f = +16\\,\\text{cm}$ e $|A_1| = \\dfrac{16}{|16 - p_1|}$; para o convexo, $f = -16\\,\\text{cm}$ e a imagem é sempre menor, $|A_2| = \\dfrac{16}{16 + p_2}$.",
    "Imagens do mesmo tamanho pedem denominadores iguais. Como $p_1$ deve passar do foco para o aumento do côncavo ser menor que 1 como o do convexo, $p_1 - 16 = 16 + p_2$, isto é, $p_1 - p_2 = 32\\,\\text{cm}$.",
    "Com $p_1 + p_2 = 50\\,\\text{cm}$, resolvendo o sistema: $p_1 = 41\\,\\text{cm}$ e $p_2 = 9\\,\\text{cm}$ (conferindo, os dois aumentos valem $16/25$).",
    "As distâncias são $41\\,\\text{cm}$ de $E_1$ e $9\\,\\text{cm}$ de $E_2$: **alternativa B**.",
  ],
  "2018013": [
    "Olhe para um dos corpos: os dois vizinhos de lado, a distância $L$, atraem com $Gm^2/L^2$ cada um, em direções perpendiculares entre si; a resultante dos dois aponta para o centro do quadrado e vale $\\sqrt{2}\\,Gm^2/L^2$.",
    "O corpo oposto, na diagonal a distância $L\\sqrt{2}$, também puxa para o centro, com $\\dfrac{Gm^2}{(L\\sqrt{2})^2} = \\dfrac{Gm^2}{2L^2}$.",
    "A força total para o centro é $F = \\left(\\sqrt{2} + \\tfrac{1}{2}\\right)\\dfrac{Gm^2}{L^2}$, e ela é a centrípeta do movimento circular de raio $L/\\sqrt{2}$ (metade da diagonal): $F = m\\omega^2\\dfrac{L}{\\sqrt{2}}$.",
    "Igualando, $\\omega^2 = \\dfrac{Gm}{L^3}\\cdot\\dfrac{4 + \\sqrt{2}}{2}$, e o período é $T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{L^3}{Gm}\\cdot\\dfrac{2}{4 + \\sqrt{2}}}$.",
    "Racionalizando, $\\dfrac{2}{4 + \\sqrt{2}} = \\dfrac{4 - \\sqrt{2}}{7}$, de modo que $T = 2\\pi\\sqrt{\\dfrac{L^3}{Gm}\\left(\\dfrac{4 - \\sqrt{2}}{7}\\right)}$: **alternativa D**.",
  ],
  "2018012": [
    "Pela figura, da esquerda para a direita estão $-q_1$, $+q_1$, $-q_2$, $+q_2$, com $r$ medido de $+q_1$ a $-q_2$. A força sobre o sistema 2 é a soma das quatro interações de Coulomb, com sinal positivo para a direita: $F = \\dfrac{q_1q_2}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{(r+a_1)^2} - \\dfrac{1}{r^2} - \\dfrac{1}{(r+a_1+a_2)^2} + \\dfrac{1}{(r+a_2)^2}\\right]$.",
    "Como $r \\gg a_1, a_2$, expanda cada termo: $\\dfrac{1}{(r+a)^2} = \\dfrac{1}{r^2}\\left(1 + \\dfrac{a}{r}\\right)^{-2} \\approx \\dfrac{1}{r^2}\\left[1 - \\dfrac{2a}{r} + \\dfrac{3a^2}{r^2}\\right]$.",
    "Somando os quatro: os termos constantes se cancelam ($1 - 1 - 1 + 1 = 0$, os sistemas são neutros) e os de $1/r$ também ($-2a_1 + 2(a_1 + a_2) - 2a_2 = 0$). É o que se espera de dois dipolos: nada de força de monopolo nem de dipolo-monopolo.",
    "Sobra o termo de $1/r^2$ dentro do colchete: $\\dfrac{3}{r^4}\\left[a_1^2 - (a_1 + a_2)^2 + a_2^2\\right] = \\dfrac{3}{r^4}(-2a_1a_2) = -\\dfrac{6a_1a_2}{r^4}$.",
    "Logo $F = -\\dfrac{6}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2a_1a_2}{r^4}$, com o sinal negativo indicando atração para a esquerda, como convém a dipolos alinhados ponta a ponta: **alternativa D**.",
  ],
  "2018011": [
    "Mesma frequência angular e raios $r_1$ e $r_2 = r_1/2$ significam velocidades proporcionais aos raios: se $m_2$ anda com velocidade $u$, $m_1$ anda com $2u$, em sentidos opostos no choque frontal.",
    "Num choque elástico frontal, a velocidade relativa inverte o sinal: antes, os módulos somam $2u + u = 3u$ de aproximação; depois, a velocidade de afastamento também é $3u$.",
    "Como após o choque os módulos das velocidades são iguais, eles só podem ser opostos entre si, cada um valendo metade do afastamento: $3u/2$, com os dois invertendo o sentido — $m_1$ volta com $-3u/2$ e $m_2$, com $+3u/2$.",
    "Falta o momento linear, que se conserva: $m_1(2u) - m_2(u) = -m_1\\dfrac{3u}{2} + m_2\\dfrac{3u}{2}$, ou seja, $\\dfrac{7}{2}m_1 = \\dfrac{5}{2}m_2$.",
    "Portanto $\\dfrac{m_2}{m_1} = \\dfrac{7}{5}$: **alternativa E**.",
  ],
  "2018010": [
    "O tubo só pode deslizar na horizontal (sem atrito com o chão, e a força que o corpo faz nele é radial, passando pelo centro, sem girá-lo). Chame de $V$ a velocidade do tubo e de $u$ a velocidade do corpo em relação ao tubo quando ele chega embaixo, já andando para a direita no sentido anti-horário da figura.",
    "Na horizontal não há força externa, então o momento se conserva: partindo do repouso, $MV + m(V + u) = 0$, ou seja, o tubo recua para a esquerda com $V = -\\dfrac{mu}{M + m}$.",
    "A energia também se conserva: o corpo desce o diâmetro $2r$, $mg(2r) = \\tfrac{1}{2}MV^2 + \\tfrac{1}{2}m(V + u)^2$.",
    "Substituindo $V$, os dois termos se juntam em $2mgr = \\tfrac{1}{2}\\dfrac{Mm}{M + m}u^2$, donde $u = \\sqrt{4gr\\,\\dfrac{M + m}{M}}$.",
    "Com $g = 1000\\,\\text{cm/s}^2$, $r = 10{,}0\\,\\text{cm}$, $M = 1225\\,\\text{g}$ e $m = 71{,}0\\,\\text{g}$: $u = \\sqrt{4\\cdot 1000\\cdot 10{,}0\\cdot\\dfrac{1296}{1225}} \\approx 206\\,\\text{cm/s}$, no sentido positivo de $x$: **alternativa D**.",
  ],
  "2018009": [
    "Quem faz o papel de força centrípeta é a força magnética: $qvB = \\dfrac{mv^2}{R}$, ou seja, $\\omega = \\dfrac{v}{R} = \\dfrac{qB}{m}$ — a frequência de giro é proporcional ao campo no raio da órbita.",
    "Aqui o campo cai muito rápido com a distância, $B(r) = \\mu/r^3$; logo $\\omega \\propto 1/R^3$ e o período $T = 2\\pi/\\omega$ cresce com $R^3$.",
    "Quadruplicar o raio multiplica o período por $4^3 = 64$: o novo período é $64T$, **alternativa E**.",
  ],
  "2018008": [
    "Leia os pontos do gráfico: até o quilômetro 11 o carro anda a $10\\,\\text{km/h}$; daí em diante a velocidade cresce $10\\,\\text{km/h}$ por quilômetro — $20$ no km 12, $30$ no 13, até $100\\,\\text{km/h}$ no km 20. Entre 11 e 20, $v = 10(x - 10)\\,\\text{km/h}$, com $x$ em km.",
    "Velocidade média não é média das velocidades: é distância dividida pelo tempo, e o tempo se acumula devagar onde o carro anda devagar. O tempo para percorrer um trecho é $\\Delta t = \\Delta x/v$.",
    "No quilômetro 20, os últimos $9\\,\\text{km}$ vão do km 11 ao 20, e o tempo gasto neles é $\\Delta t = \\displaystyle\\int_{11}^{20}\\dfrac{dx}{10(x-10)} = \\dfrac{1}{10}\\ln 10 \\approx 0{,}23\\,\\text{h}$ — repare como o começo lento pesa: só o primeiro quilômetro consome boa parte desse tempo.",
    "A média indicada é então $\\dfrac{9\\,\\text{km}}{0{,}23\\,\\text{h}} \\approx 39\\,\\text{km/h}$, bem abaixo dos $50\\,\\text{km/h}$ e muito abaixo dos $100\\,\\text{km/h}$ instantâneos.",
    "A curva cresce devagar a partir dos $10\\,\\text{km/h}$ do km 11 e termina abaixo de $50\\,\\text{km/h}$: é a cheia que termina abaixo de $50\\,\\text{km/h}$, **alternativa E**.",
  ],
  "2018007": [
    "O ponto-chave é o arrasto: ele depende da velocidade da partícula em relação ao ar, e suas componentes horizontal e vertical atuam de forma independente.",
    "Na vertical, os lançamentos 2 e 3 são idênticos: nos dois, a componente vertical nasce nula e sofre o mesmo freio do ar, enquanto no vácuo (lançamento 1) nada freia a queda. Logo $t_1 < t_2 = t_3$, e a componente vertical final é a mesma em 2 e 3, menor que em 1.",
    "Na horizontal está a diferença: no lançamento 2 o ar parado freia a partícula, que chega com componente horizontal menor que $v_0$; no lançamento 3 o vento anda junto com ela a $v_0$, não há velocidade horizontal relativa nem arrasto horizontal, e ela conserva $v_0$ até o chão.",
    "Juntando as componentes: no vácuo nada se perde, $v_1$ é a maior; entre 2 e 3, mesma vertical, mas o 3 guardou toda a horizontal, então $v_3 > v_2$.",
    "Portanto $t_1 < t_2 = t_3$ e $v_1 > v_3 > v_2$: **alternativa B**.",
  ],
  "2018006": [
    "Ao abrir a base, a água escoa como num Torricelli: a velocidade de saída é $v_{\\text{saída}} = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 5{,}00} = 10\\,\\text{m/s}$, pois a superfície livre, com raio de $100\\,\\text{cm}$, desce cem vezes mais devagar que o jato e pode ser tratada como parada.",
    "Mas no nível de $15{,}0\\,\\text{cm}$ o tanque é mais largo que a base: o raio cresce linearmente de $10{,}0\\,\\text{cm}$ na base a $100\\,\\text{cm}$ no topo ($500\\,\\text{cm}$), logo ali $r = 10{,}0 + 90\\cdot\\dfrac{15}{500} = 12{,}7\\,\\text{cm}$.",
    "Pela continuidade, área maior significa água mais lenta: $v = v_{\\text{saída}}\\left(\\dfrac{10{,}0}{12{,}7}\\right)^2 \\approx 6{,}2\\,\\text{m/s}$ nesse nível.",
    "Agora Bernoulli entre a superfície livre e esse nível: $p_{\\text{atm}} + \\rho g(5{,}00) = p + \\rho g(0{,}15) + \\tfrac{1}{2}\\rho v^2$. A pressão é a hidrostática menos o 'desconto' da energia cinética do escoamento.",
    "Com $p_{\\text{atm}} = 100\\,\\text{kPa}$ e $\\rho = 1000\\,\\text{kg/m}^3$: $p = 100 + 48{,}5 - \\tfrac{1}{2}\\cdot 1000\\cdot 6{,}2^2/1000 \\approx 129\\,\\text{kPa}$: **alternativa C**.",
  ],
  "2018005": [
    "O músico está parado e quem se move é a fonte: na aproximação as frentes de onda chegam 'apertadas' e a frequência ouvida é $\\nu_{\\text{Mi}} = \\nu_0\\dfrac{c}{c - v}$; no afastamento, $\\nu_{\\text{Ré}} = \\nu_0\\dfrac{c}{c + v}$, com $c = 340\\,\\text{m/s}$.",
    "Dividindo uma pela outra, a frequência real da buzina some: $\\dfrac{\\nu_{\\text{Mi}}}{\\nu_{\\text{Ré}}} = \\dfrac{c + v}{c - v} = \\dfrac{10}{9}$.",
    "Resolvendo, $9c + 9v = 10c - 10v$, ou seja, $19v = c$ e $v = \\dfrac{340}{19} \\approx 17{,}9\\,\\text{m/s}$.",
    "Em quilômetros por hora, $17{,}9\\times 3{,}6 \\approx 64\\,\\text{km/h}$: **alternativa A**.",
  ],
  "2018004": [
    "Veja o desenho: a haste gira em torno da articulação $T$ no chão e a massa $m$, na ponta, empurra a face lateral do bloco. Enquanto há contato, o bloco anda junto com a componente horizontal da velocidade de $m$.",
    "Quando a haste faz $\\pi/6$ com a horizontal, ela girou $60^{\\circ}$ desde a vertical: $m$ desceu $L - L\\operatorname{sen}(\\pi/6) = L/2$, e é aí que o contato se perde — é esse o instante final do empurrão.",
    "Nesse instante, se a haste gira com velocidade angular $\\omega$, a velocidade de $m$ vale $\\omega L$ perpendicular à haste; a componente horizontal, que é a velocidade $V$ do bloco, é $V = \\omega L\\operatorname{sen}(\\pi/6) = \\dfrac{\\omega L}{2}$.",
    "Sem atrito, a energia potencial perdida por $m$ vira energia cinética dos dois: $mg\\dfrac{L}{2} = \\tfrac{1}{2}m(\\omega L)^2 + \\tfrac{1}{2}MV^2$.",
    "Substituindo $\\omega L = 2V$: $\\dfrac{mgL}{2} = \\tfrac{1}{2}m(2V)^2 + \\tfrac{1}{2}MV^2 = \\dfrac{(M + 4m)V^2}{2}$, donde $V = \\sqrt{\\dfrac{mgL}{M + 4m}}$: **alternativa B**.",
  ],
  "2018003": [
    "A prancha está apoiada no centro e sem massa: para ela ficar horizontal, os torques dos dois pesos em relação ao apoio precisam se cancelar o tempo todo, $m_A g L_A = m_B g L_B$.",
    "Mas os discos estão andando em direção ao centro, então $L_A$ e $L_B$ diminuem: $L_A(t) = L_A - v_A t$ e $L_B(t) = L_B - v_B t$.",
    "Para o equilíbrio se manter em todo instante, e não só no inicial, os dois lados precisam diminuir no mesmo ritmo: $m_A v_A = m_B v_B$ — quem é mais pesado tem que andar mais devagar, para o torque dele não cair mais rápido.",
    "Portanto $\\dfrac{v_A}{v_B} = \\dfrac{m_B}{m_A}$: **alternativa C**.",
  ],
  "2018002": [
    "Desenhe a trajetória: a bola sai da linha de fundo a $3{,}0\\,\\text{m}$ de altura, a rede está no meio da quadra de $18\\,\\text{m}$, ou seja, a $9\\,\\text{m}$, e a outra linha de fundo, a $18\\,\\text{m}$. Decomponha os $12\\,\\text{m/s}$ a $15^{\\circ}$: $v_x = 12\\cos 15^{\\circ} \\approx 11{,}6\\,\\text{m/s}$ e $v_y = 12\\operatorname{sen}15^{\\circ} \\approx 3{,}1\\,\\text{m/s}$.",
    "Na horizontal não há aceleração, então o tempo até a rede é $t = \\dfrac{9}{11{,}6} \\approx 0{,}78\\,\\text{s}$.",
    "Nesse instante a altura é $y = 3{,}0 + 3{,}1\\cdot 0{,}78 - 5\\cdot 0{,}78^2 \\approx 2{,}40\\,\\text{m}$, acima dos $2{,}24\\,\\text{m}$ da rede: a bola passa, com folga de uns $16\\,\\text{cm}$.",
    "Para saber onde ela cai, faça $y = 0$: $3{,}0 + 3{,}1t - 5t^2 = 0$ dá $t \\approx 1{,}15\\,\\text{s}$, e o alcance é $x = 11{,}6\\cdot 1{,}15 \\approx 13{,}3\\,\\text{m}$.",
    "Como $13{,}3\\,\\text{m} < 18\\,\\text{m}$, ela passa a rede e cai antes da linha de fundo: **alternativa C**.",
  ],
  "2018001": [
    "Análise dimensional é montar a frequência só com $G$, $m$ e $R$: escreva $\\nu \\propto G^a m^b R^c$ e iguale as dimensões dos dois lados.",
    "Como $[G] = \\text{m}^3\\,\\text{kg}^{-1}\\,\\text{s}^{-2}$, o lado direito tem $\\text{s}^{-2a}$; para dar $\\text{s}^{-1}$, precisamos de $a = 1/2$. Cancelar quilogramas pede $b = 1/2$, e cancelar metros pede $3a + c = 0$, ou seja, $c = -3/2$.",
    "Logo $\\nu \\approx \\sqrt{\\dfrac{Gm}{R^3}}$. Repare que $m/R^3$ é, a menos de um número de ordem 1, a densidade média $\\rho$ da estrela: $\\nu \\approx \\sqrt{G\\rho}$.",
    "Convertendo a densidade, $\\rho = 5\\times 10^{14}\\,\\text{g/cm}^3 = 5\\times 10^{17}\\,\\text{kg/m}^3$, e com $G = 7\\times 10^{-11}$ no SI: $\\nu \\approx \\sqrt{7\\times 10^{-11}\\cdot 5\\times 10^{17}} = \\sqrt{3{,}5\\times 10^{7}} \\approx 5{,}9\\times 10^{3}\\,\\text{Hz}$.",
    "Isso é da ordem de $10^{4}\\,\\text{Hz}$: **alternativa E**.",
  ],
  "2017020": [
    "O jato sai do orifício com a velocidade de Torricelli, $v = \\sqrt{2gh}$, e carrega vazão mássica $\\rho S v$. É essa água em movimento que entrega momento ao moinho ao bater nas pás.",
    "No choque totalmente inelástico, a água passa a acompanhar a pá, saindo com velocidade tangencial $wR$. Por segundo, o momento tangencial da água cai de $\\rho S v\\cdot v$ para $\\rho S v\\cdot wR$: a força que a pá exerce sobre a água é $\\rho S v(wR - v)$.",
    "Pela ação e reação, a água empurra a pá com força $\\rho S v(v - wR)$, aplicada no raio $R$. O torque motor é $R\\rho S v(v - wR)$.",
    "Como o moinho gira com $w$ constante, o torque de atrito no eixo equilibra exatamente o torque motor: $\\tau = \\rho SR\\sqrt{2gh}\\left(\\sqrt{2gh} - wR\\right)$.",
    "Fatorando $2\\rho ghRS$: $\\tau = 2\\rho ghRS\\left(1 - \\dfrac{wR}{\\sqrt{2gh}}\\right)$: **alternativa D**.",
  ],
  "2017019": [
    "Das fotos, conte as oscilações: em $24\\ \\text{m}$ cabem $4$ comprimentos de onda, logo $\\lambda = 6\\ \\text{m}$. Entre $t = 0$ e $t = 0{,}5\\ \\text{s}$ o desenho andou para a direita de um quarto de onda, $1{,}5\\ \\text{m}$ — repare que $P$, que estava num vale, foi parar na posição de equilíbrio.",
    "Mas foto só mostra o desenho módulo $\\lambda$: a onda pode ter andado $1{,}5\\ \\text{m}$ mais qualquer número inteiro de comprimentos de onda. A velocidade é $v = \\dfrac{1{,}5 + 6n}{0{,}5} = 3 + 12n\\ \\text{m/s}$, com $n = 0, 1, 2, \\ldots$",
    "I é falsa: $3\\ \\text{m/s}$ é a velocidade mínima da onda, não do ponto $P$. O ponto da corda oscila transversalmente e para instantaneamente nos extremos; sua velocidade mínima é zero.",
    "II é possível: o período de oscilação de $P$ é o da onda, $T = \\dfrac{\\lambda}{v} = \\dfrac{6}{3 + 12n}$. Com $n = 1$, $v = 15\\ \\text{m/s}$ e $T = 0{,}4\\ \\text{s}$.",
    "III é possível: a tensão sai de $v = \\sqrt{F/\\mu}$, com $\\mu = 0{,}4\\ \\text{g/cm} = 0{,}04\\ \\text{kg/m}$. Com $n = 0$, $v = 3\\ \\text{m/s}$ e $F = \\mu v^2 = 0{,}04\\times 9 = 0{,}36\\ \\text{N}$.",
    "Possíveis apenas II e III (cada uma num cenário diferente de $n$): **alternativa E**.",
  ],
  "2017018": [
    "Leia o ciclo no gráfico: $X\\to Y$ é vertical (volume constante $V_Y = 2{,}0\\ \\text{L}$), $Y\\to Z$ é a expansão adiabática e $Z\\to X$ é horizontal (pressão constante), com $V_Z = 4{,}0\\ \\text{L}$.",
    "Na adiabática, $PV^{\\gamma}$ é constante, com $\\gamma = C_P/C_V = 2{,}0$: $P_Z = P_Y\\left(\\dfrac{V_Y}{V_Z}\\right)^2 = 20\\left(\\dfrac{2}{4}\\right)^2 = 5\\ \\text{atm}$. Essa é também a pressão de $X$.",
    "As temperaturas são proporcionais a $PV$: $X$: $5\\times 2 = 10$; $Y$: $20\\times 2 = 40$; $Z$: $5\\times 4 = 20$ (em $\\text{atm}\\cdot\\text{L}$, a menos do fator $nR$). O extremo quente é $Y$ e o frio é $X$.",
    "Trabalho do ciclo: na adiabática, $W_{YZ} = \\dfrac{P_YV_Y - P_ZV_Z}{\\gamma - 1} = \\dfrac{40 - 20}{1} = 20\\ \\text{atm}\\cdot\\text{L}$; na compressão isobárica, $W_{ZX} = P_Z(V_X - V_Z) = 5(2 - 4) = -10\\ \\text{atm}\\cdot\\text{L}$. Total: $W = 10\\ \\text{atm}\\cdot\\text{L}$.",
    "Calor absorvido só entra em $X\\to Y$ (a adiabática não troca calor e $Z\\to X$ é resfriamento). Como $C_P - C_V = R$ e $C_P = 2C_V$, tem-se $C_V = R$; então $Q = C_V\\Delta T$ corresponde a $\\Delta(PV) = 40 - 10 = 30\\ \\text{atm}\\cdot\\text{L}$. Rendimento do ciclo: $\\eta = \\dfrac{10}{30} = \\dfrac{1}{3}$.",
    "A máquina ideal entre os mesmos extremos é a de Carnot: $\\eta_{\\text{Carnot}} = 1 - \\dfrac{T_X}{T_Y} = 1 - \\dfrac{10}{40} = 0{,}75$. A razão pedida é $\\dfrac{1/3}{0{,}75} = \\dfrac{4}{9} \\approx 0{,}44$: **alternativa B**.",
  ],
  "2017017": [
    "Primeiro o comprimento de onda do som: $\\lambda = \\dfrac{v}{f} = \\dfrac{340\\ \\text{m/s}}{34\\ \\text{kHz}} = 0{,}01\\ \\text{m} = 1\\ \\text{cm}$.",
    "Monte o triângulo: $E_1$ na origem, $R$ a $40\\ \\text{cm}$ no eixo $x$ e $E_2$ no eixo $y$. A distância de $E_2$ até $R$ é a hipotenusa $\\sqrt{40^2 + y^2}$, onde $y$ é a distância entre $E_1$ e $E_2$ que queremos.",
    "No primeiro caso, a diferença de distâncias até $R$ é $\\lambda = 1\\ \\text{cm}$: a hipotenusa vale $40 + 1 = 41\\ \\text{cm}$ e $y = \\sqrt{41^2 - 40^2} = \\sqrt{81} = 9\\ \\text{cm}$.",
    "No segundo caso, a diferença é $10\\lambda = 10\\ \\text{cm}$: hipotenusa de $50\\ \\text{cm}$ e $y = \\sqrt{50^2 - 40^2} = \\sqrt{900} = 30\\ \\text{cm}$ — o clássico triângulo $3$-$4$-$5$.",
    "As distâncias são $9\\ \\text{cm}$ e $30\\ \\text{cm}$: **alternativa A**.",
  ],
  "2017016": [
    "Em órbita rasante, a gravidade do planeta faz o papel de força centrípeta: $\\dfrac{GMm}{R^2} = m\\left(\\dfrac{2\\pi}{T}\\right)^2 R$, onde $R$ é o raio do planeta.",
    "Cancelando a massa da nave e isolando: $T^2 = \\dfrac{4\\pi^2 R^3}{GM}$. Repare que só entra a combinação $M/R^3$, que é proporcional à densidade média.",
    "Escrevendo $M = \\tfrac{4}{3}\\pi R^3\\rho$, o raio cancela de vez: $T^2 = \\dfrac{3\\pi}{G\\rho}$, ou seja, $\\rho = \\dfrac{3\\pi}{GT^2}$ — o período da órbita rasante mede diretamente a densidade do planeta.",
    "Com $T = 5400\\ \\text{s}$ e $G = 6{,}7\\times 10^{-11}$ no SI: $\\rho = \\dfrac{3\\pi}{6{,}7\\times 10^{-11}\\times 5400^2} \\approx 4{,}8\\times 10^{3}\\ \\text{kg/m}^3 = 4{,}8\\ \\text{g/cm}^3$.",
    "A massa específica média é $4{,}8\\ \\text{g/cm}^3$: **alternativa D**.",
  ],
  "2017015": [
    "Na figura, as linhas vão de $656{,}3\\ \\text{nm}$ (vermelho, à esquerda) até o limite de $364{,}6\\ \\text{nm}$ (ultravioleta, à direita), ficando cada vez mais juntas ao se aproximar do limite. É a série de Balmer do hidrogênio.",
    "B é falsa: da esquerda para a direita vai-se do vermelho ao violeta, e não o contrário. C também: o espaçamento decresce em direção ao limite no ultravioleta, não no infravermelho.",
    "D é falsa: o modelo de Rutherford, com elétron em órbita clássica qualquer, não prevê linhas discretas. E é falsa na forma da fórmula: a relação de Balmer é $\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{2^2} - \\dfrac{1}{n^2}\\right)$, e não $\\lambda = R\\left(\\dfrac{1}{2^2} - \\dfrac{1}{n^2}\\right)$.",
    "Quem explica as linhas é o modelo de Bohr: o elétron salta entre níveis quantizados e emite fótons com energias bem definidas, reproduzindo os comprimentos de onda observados.",
    "Portanto, o modelo de Bohr explica satisfatoriamente as linhas do espectro visível do hidrogênio: **alternativa A**.",
  ],
  "2017014": [
    "Leia o gráfico por trechos do odômetro: $2\\ \\text{km}$ a $+30\\ \\text{km/h}$, depois $2\\ \\text{km}$ a $-60\\ \\text{km/h}$ (marcha a ré, o sinal negativo indica o sentido), depois $1\\ \\text{km}$ a $+60\\ \\text{km/h}$ e $1\\ \\text{km}$ a $+30\\ \\text{km/h}$. O odômetro marca $6\\ \\text{km}$ rodados no total.",
    "O deslocamento é a soma com sinal dos trechos: $+2 - 2 + 1 + 1 = +2\\ \\text{km}$. Ou seja, o ponto final fica a $2\\ \\text{km}$ do inicial — o trecho de ré cancelou o primeiro avanço.",
    "O tempo sai da velocidade escalar média dada: $36\\ \\text{km/h}$ é a distância total rodada dividida pelo tempo, logo $t = \\dfrac{6\\ \\text{km}}{36\\ \\text{km/h}} = \\dfrac{1}{6}\\ \\text{h} = 10\\ \\text{min}$.",
    "Observação de curadoria: pelo gráfico, os tempos dos trechos seriam $4+2+1+2=9\\ \\text{min}$, média escalar de $40\\ \\text{km/h}$, incompatível com os $36\\ \\text{km/h}$ dados no enunciado. Sem uma correção única e confiável para o gráfico, vale o dado do enunciado, como no gabarito oficial.",
    "Tempo total de $10\\ \\text{min}$ e distância entre início e fim de $2\\ \\text{km}$: **alternativa B**.",
  ],
  "2017013": [
    "Solta do repouso, a carga começa caindo só pela gravidade (sem velocidade, não há força magnética). Ao ganhar velocidade para baixo, a força magnética $qvB$ aparece na horizontal, perpendicular à velocidade e ao campo, e a trajetória curva como uma cicloide.",
    "No ponto mais baixo, a aceleração é igual e oposta à inicial, ou seja, $g$ para cima. Isso significa resultante $mg$ para cima: a força magnética, que nesse ponto aponta para cima, vale $qvB = mg + mg = 2mg$.",
    "Logo a velocidade no ponto mais baixo é $v = \\dfrac{2mg}{qB}$, horizontal.",
    "A força magnética não realiza trabalho, então quem pagou essa energia cinética foi a gravidade: $mgh = \\tfrac{1}{2}mv^2 = \\tfrac{1}{2}m\\left(\\dfrac{2mg}{qB}\\right)^2$.",
    "Cancelando $mg$: $h = 2g\\left(\\dfrac{m}{qB}\\right)^2$: **alternativa C**.",
  ],
  "2017012": [
    "No bétatron, o fluxo magnético variável cria um campo elétrico induzido que acelera os elétrons ao longo da órbita circular. Pela lei de Faraday, a força eletromotriz ao longo de uma volta é a taxa de variação do fluxo: $\\mathcal{E} = \\dfrac{\\Delta\\Phi}{\\Delta t} = 1000\\ \\text{V}$.",
    "Em cada revolução, o elétron atravessa essa 'bateria' de $1000\\ \\text{V}$ e ganha $e\\cdot 1000\\ \\text{V} = 1\\ \\text{keV}$ de energia cinética.",
    "Após $500\\,000$ revoluções, o ganho é $500\\,000\\times 1\\ \\text{keV} = 500\\ \\text{MeV}$.",
    "Somando a energia inicial de $2\\ \\text{MeV}$: $502\\ \\text{MeV}$: **alternativa C**.",
  ],
  "2017011": [
    "Imagine a fila de molas pendurada: cada mola precisa sustentar o peso de todas as partículas que estão abaixo dela, incluindo a sua. É como uma corrente — o elo de cima carrega todo mundo.",
    "A mola $1$ sustenta $N$ massas e estica $Nmg/k$; a mola $2$ sustenta $N-1$ e estica $(N-1)mg/k$; seguindo o padrão, a mola de número $i$ sustenta $N-i+1$ massas.",
    "Para a mola $3$: sustenta $N-2$ massas, deformação $(N-2)mg/k$ e comprimento $\\ell + (N-2)mg/k$.",
    "Confira as outras: a mola $N-1$ sustenta $2$ massas (comprimento $\\ell + 2mg/k$) e a mola $N$ sustenta a própria massa (comprimento $\\ell + mg/k$) — nenhuma bate com o afirmado nelas.",
    "Correta é a mola $3$ com $\\ell + (N-2)mg/k$: **alternativa C**.",
  ],
  "2017010": [
    "Primeiro experimento, $d \\gg \\lambda$: a fenda é larga demais para difratar de forma apreciável; a radiação atravessa praticamente em linha reta, formando uma faixa iluminada da largura da fenda, centrada em $x = 0$.",
    "$F_1$, no centro, está dentro da faixa e detecta. $F_2$ está a $L > 4d$ do centro, muito fora da faixa de largura $d$, na sombra geométrica, e não detecta. Só a afirmativa I é possível; II e III estão fora.",
    "Segundo experimento, $d$ da ordem de $\\lambda$: agora a difração espalha a radiação por ângulos grandes, e o padrão no anteparo dos detectores é o de fenda simples, com máximo central em $F_1$ e intensidade caindo para os lados, com mínimos.",
    "Assim, $F_2$ pode detectar com intensidade menor que $F_1$ (IV, possível) e também pode cair exatamente sobre um mínimo de difração, restando só $F_1$ (V, possível). Já VI é impossível: o centro é sempre máximo, $F_1$ nunca fica no escuro.",
    "Afirmativas possíveis: I, IV e V: **alternativa B**.",
  ],
  "2017009": [
    "É o efeito fotoelétrico: a luz chega em pacotes, os fótons, cada um com energia $h\\nu$. Um único fóton entrega sua energia de uma vez a um único elétron — não há acúmulo gradual de energia, e a ejeção pode ser instantânea.",
    "Como a função trabalho satisfaz $W < h\\nu$ para frequências do visível presentes na luz do Sol, há fótons com energia suficiente para arrancar elétrons da placa.",
    "A energia cinética de saída é o que sobra depois de pagar o custo de escapar do metal: $E_c = h\\nu - W$ no máximo. Elétrons mais ligados ou mais internos perdem mais energia no caminho e saem com menos — por isso nem todos têm a mesma energia, e ela depende da frequência da radiação absorvida.",
    "Portanto os elétrons podem ser ejetados instantaneamente, com energia que depende da frequência e da energia do elétron no metal: **alternativa D**.",
  ],
  "2017008": [
    "A placa descarrega pelo resistor: a corrente é $I = V/R$ e a carga coletada é a integral da corrente no tempo. Logo $Q = \\dfrac{1}{R}\\int V\\,dt$ — a área sob a curva $V\\times t$ é proporcional à carga. Isso já torna I verdadeira, com o sinal de cada lobo indicando o sinal da carga.",
    "Quem chega primeiro são os elétrons, muito mais leves e rápidos: eles produzem o lobo negativo $M$ (antes de $1\\ \\mu\\text{s}$). As cargas positivas, pesadas, chegam depois e produzem o lobo positivo $N$.",
    "Conte os quadradinhos: cada um vale $0{,}05\\ \\text{V}\\times 0{,}1\\ \\mu\\text{s} = 5\\times 10^{-9}\\ \\text{V}\\cdot\\text{s}$, que dividido por $R = 50\\ \\Omega$ dá $10^{-10}\\ \\text{C} = 0{,}1\\ \\text{nC}$. Cada lobo tem cerca de $10$ quadradinhos, ou seja, aproximadamente $1\\ \\text{nC}$ — e as áreas de $M$ e $N$ são praticamente iguais. II é verdadeira.",
    "III é falsa: se as densidades fossem iguais a todo instante, os fluxos se cancelariam e a tensão seria sempre nula. O gráfico mostra justamente o contrário: primeiro domina um sinal, depois o outro.",
    "Corretas apenas I e II: **alternativa D**.",
  ],
  "2017007": [
    "Sem atrito no contato com a massa $M$, a haste só pode empurrá-la perpendicularmente a si mesma. Chame essa força de $N$: sobre $M$ ela aponta perpendicular à haste, para fora; sobre a haste, a reação aponta no sentido oposto.",
    "Na haste, tome o torque em relação ao ponto de apoio no piso — assim normal e atrito do piso não entram. O peso $mg$, aplicado no meio da haste, tende a tombá-la com torque $mg\\cdot\\dfrac{\\ell}{2}\\operatorname{sen}\\phi$, e $N$, aplicada na extremidade com braço $\\ell$, segura: $N\\ell = \\dfrac{mg\\ell}{2}\\operatorname{sen}\\phi$, ou seja, $N = \\dfrac{mg}{2}\\operatorname{sen}\\phi$.",
    "Agora o equilíbrio da massa $M$ do pêndulo: atuam o peso $Mg$, a tração ao longo do fio (inclinado de $\\theta$ da vertical) e o empurrão $N$ da haste.",
    "Eliminando a tração entre as componentes horizontal e vertical, sobra $N\\left(\\cos\\phi\\cot\\theta - \\operatorname{sen}\\phi\\right) = Mg$: é o empurrão da haste que mantém o pêndulo desviado contra o próprio peso.",
    "Substituindo $N = \\dfrac{mg}{2}\\operatorname{sen}\\phi$: $\\dfrac{M}{m} = \\dfrac{\\operatorname{sen}\\phi\\cos\\phi\\cot\\theta - \\operatorname{sen}^2\\phi}{2} = \\dfrac{\\operatorname{sen}2\\phi\\cot\\theta - 2\\operatorname{sen}^2\\phi}{4}$: **alternativa C**.",
  ],
  "2017006": [
    "O período do pêndulo simples, $T = 2\\pi\\sqrt{L_{\\text{CM}}/g}$, depende da distância do ponto de suspensão ao centro de massa da água. Conforme a água pinga, esse centro de massa se desloca.",
    "A água que resta ocupa a parte de baixo do tubo, junto à base. Se já vazou uma massa $rt$, a coluna de água encurtou de $\\dfrac{rt}{\\rho S}$ (massa perdida dividida por massa por comprimento).",
    "O centro da coluna restante desce metade desse encurtamento em relação à posição inicial: $L_{\\text{CM}} = L + \\dfrac{rt}{2\\rho S}$.",
    "Logo $T(t) = 2\\pi\\sqrt{\\dfrac{L + rt/(2\\rho S)}{g}}$. Multiplicando numerador e denominador dentro da raiz por $2\\rho S$ para comparar com as alternativas: $T(t) = 2\\pi\\,\\dfrac{\\sqrt{2\\rho LS + rt}}{\\sqrt{2\\rho Sg}}$.",
    "O período cresce com o tempo, pois o centro de massa se afasta da suspensão: **alternativa E**.",
  ],
  "2017005": [
    "Pense em quem empurra o carro: só há força externa horizontal do chão sobre os pneus. Na tração dianteira, o motor gira as rodas da frente tentando empurrar o asfalto para trás; pela ação e reação, o asfalto empurra os pneus dianteiros para a frente. Atrito dianteiro: para a frente.",
    "As rodas traseiras não são motrizes: são arrastadas pelo eixo. Para começarem a girar cada vez mais rápido acompanhando o carro, precisam de um torque no sentido do rolamento.",
    "Quem fornece esse torque é o atrito no contato com o chão, e ele só gira a roda no sentido certo se apontar para trás (segurando o ponto de contato enquanto o eixo avança).",
    "Portanto, rodas dianteiras sofrem atrito para a frente e as traseiras, para trás: **alternativa B**.",
  ],
  "2017004": [
    "A bolha estoura, mas a carga não some: ela fica toda na gotinha. O que muda é a capacitância, que é proporcional ao raio — gota menor, capacitância menor, e com a mesma carga o potencial $V = Q/C$ sobe.",
    "Primeiro ache o raio da gota conservando o volume do sabão. A película é uma casca fina: volume $\\approx 4\\pi R^2 e$, com $R = 10\\ \\text{cm}$ e $e = 3{,}3\\times 10^{-6}\\ \\text{cm}$.",
    "Igualando ao volume da esfera maciça, $\\tfrac{4}{3}\\pi r^3 = 4\\pi R^2 e$, ou seja, $r^3 = 3R^2e = 3\\cdot 100\\cdot 3{,}3\\times 10^{-6} \\approx 10^{-3}\\ \\text{cm}^3$, donde $r \\approx 0{,}1\\ \\text{cm}$.",
    "O raio caiu de $10\\ \\text{cm}$ para $0{,}1\\ \\text{cm}$, um fator $100$. Como $V \\propto 1/r$ com carga fixa, o potencial multiplica por $100$: $100\\ \\text{V}\\times 100 = 10\\,000\\ \\text{V}$.",
    "O potencial da gota é $10\\ \\text{kV}$: **alternativa E**.",
  ],
  "2017003": [
    "Olhe de fora do vagão: na horizontal, a única força sobre o bloco é o atrito cinético com o piso, $\\mu mg$, apontando para a frente (é ele que arrasta o bloco junto). Logo o bloco acelera a $\\mu g$ no referencial externo.",
    "Mas o vagão acelera mais rápido, a $a > \\mu g$; em relação ao vagão, o bloco escorrega para trás com aceleração relativa $a - \\mu g$.",
    "O tempo para escorregar a distância $L$ em relação ao vagão sai de $L = \\tfrac{1}{2}(a - \\mu g)t^2$, ou seja, $t = \\sqrt{\\dfrac{2L}{a - \\mu g}}$.",
    "Nesse mesmo tempo, visto de fora, o bloco ganhou velocidade $v = \\mu g\\,t$, partindo do repouso.",
    "Substituindo: $v = \\mu g\\sqrt{\\dfrac{2L}{a - \\mu g}}$: **alternativa D**.",
  ],
  "2017002": [
    "Desenhe os pinos: $P$ está por cima da extremidade inferior do bastão e $Q$ está por baixo, a uma distância $a$ ao longo dele. As normais são perpendiculares ao bastão, em sentidos opostos, formando um binário que segura o bastão inclinado.",
    "Decomponha o peso nas direções do bastão: perpendicular a ele, $mg\\cos\\alpha$; ao longo dele, $mg\\operatorname{sen}\\alpha$ puxando para baixo. É essa componente que o atrito dos dois pinos precisa vencer.",
    "Torque em relação ao contato em $P$: só a normal de $Q$ e o peso têm braço. $N_Q\\cdot a = mg\\cdot\\dfrac{L}{2}\\cos\\alpha$, logo $N_Q = \\dfrac{mgL\\cos\\alpha}{2a}$ — quanto mais longo o bastão, mais $Q$ é esmagado.",
    "Na direção perpendicular, $N_Q - N_P = mg\\cos\\alpha$, donde $N_P = mg\\cos\\alpha\\left(\\dfrac{L}{2a} - 1\\right)$. Repare que $P$ só é pressionado se $L > 2a$.",
    "O atrito máximo total é $\\mu(N_P + N_Q) = \\mu mg\\cos\\alpha\\left(\\dfrac{L}{a} - 1\\right)$. Para equilibrar a componente ao longo do bastão, $\\mu mg\\cos\\alpha\\left(\\dfrac{L}{a} - 1\\right) \\ge mg\\operatorname{sen}\\alpha$.",
    "Cancelando $mg\\cos\\alpha$: $\\dfrac{L}{a} - 1 \\ge \\dfrac{\\tan\\alpha}{\\mu}$, isto é, $L \\ge a\\left(1 + \\dfrac{\\tan\\alpha}{\\mu}\\right)$: **alternativa A**.",
  ],
  "2017001": [
    "Análise dimensional é contabilidade de unidades: os dois lados precisam ter as mesmas dimensões de massa, comprimento e tempo. Potência é energia por tempo: $[P] = \\text{kg}\\,\\text{m}^2/\\text{s}^3$.",
    "Escreva as dimensões de cada fator: $[G] = \\text{m}^3/(\\text{kg}\\,\\text{s}^2)$, $[c] = \\text{m/s}$, $[Q] = \\text{kg}\\,\\text{m}^2$ e $[w] = 1/\\text{s}$ (ângulo não tem dimensão).",
    "Na massa: $G$ traz $\\text{kg}^{-1}$ e $Q^{\\gamma}$ traz $\\text{kg}^{\\gamma}$; para sobrar $\\text{kg}^1$, $-1 + \\gamma = 1$, ou seja, $\\gamma = 2$.",
    "No comprimento: $G$ traz $\\text{m}^3$, $c^{\\beta}$ traz $\\text{m}^{\\beta}$ e $Q^2$ traz $\\text{m}^4$; para sobrar $\\text{m}^2$, $3 + \\beta + 4 = 2$, ou seja, $\\beta = -5$.",
    "No tempo: $G$ traz $\\text{s}^{-2}$, $c^{-5}$ traz $\\text{s}^{5}$ e $w^{\\delta}$ traz $\\text{s}^{-\\delta}$; para sobrar $\\text{s}^{-3}$, $-2 + 5 - \\delta = -3$, ou seja, $\\delta = 6$.",
    "Portanto $\\beta = -5$, $\\gamma = 2$ e $\\delta = 6$: **alternativa A**.",
  ],
  "2016020": [
    "Aqui não vale o Doppler comum: a nave se move a uma fração apreciável da velocidade da luz, e o efeito é o Doppler relativístico. Aproximando-se da estrela, a luz sofre desvio para o azul, com $\\lambda_{\\text{obs}} = \\lambda_{\\text{emit}}\\sqrt{\\dfrac{1-\\beta}{1+\\beta}}$, onde $\\beta = v/c$.",
    "Substituindo os comprimentos de onda, $\\dfrac{400}{600} = \\dfrac{2}{3} = \\sqrt{\\dfrac{1-\\beta}{1+\\beta}}$. Elevando ao quadrado, $\\dfrac{4}{9} = \\dfrac{1-\\beta}{1+\\beta}$.",
    "Resolvendo: $4(1+\\beta) = 9(1-\\beta)$, ou seja, $4 + 4\\beta = 9 - 9\\beta$, donde $13\\beta = 5$.",
    "A razão entre a velocidade da nave e a da luz é $\\beta = \\dfrac{5}{13}$: **alternativa E**.",
  ],
  "2016019": [
    "O campo $B$ atravessa a bobina e o fluxo por espira é $\\Phi = B\\pi r^2$. Ao aumentar o raio de $\\Delta r \\ll r$, a área cresce de uma faixa fina ao redor da borda: $\\Delta A \\approx 2\\pi r\\,\\Delta r$, o comprimento da circunferência vezes a largura da faixa.",
    "Com $N$ espiras, a variação total de fluxo é $\\Delta\\Phi = NB\\cdot 2\\pi r\\,\\Delta r$. Pela lei de Faraday, a força eletromotriz induzida é $\\varepsilon = \\dfrac{\\Delta\\Phi}{\\Delta t} = \\dfrac{2\\pi NBr\\,\\Delta r}{\\Delta t}$.",
    "A corrente é essa fem dividida pela resistência da bobina: $i = \\dfrac{\\varepsilon}{R} = \\dfrac{2\\pi NBr\\,\\Delta r}{R\\,\\Delta t}$, máxima quando $B$ é perpendicular ao plano da bobina.",
    "A máxima corrente induzida é $\\dfrac{2\\pi NBr\\,\\Delta r}{R\\,\\Delta t}$: **alternativa A**.",
  ],
  "2016018": [
    "Leia o circuito em duas fotos. Na carga, com as chaves (1) fechadas, os dois capacitores desenhados ficam em paralelo com a fonte: cada um carrega com a tensão da fonte, que chamaremos de $V_0$.",
    "Na descarga, com as chaves (2) fechadas, os capacitores são religados em série, somando as tensões, e descarregam sobre o resistor $R$. É por isso que o gráfico da tensão em $R$ começa em $24\\ \\text{V}$: $2V_0 = 24\\ \\text{V}$, donde $V_0 = 12\\ \\text{V}$.",
    "A carga de cada capacitor carregado é $Q = CV_0 = 1000\\ \\mu\\text{F}\\times 12\\ \\text{V} = 1{,}2\\times 10^{-2}\\ \\text{C}$.",
    "Na descarga em série, a carga que atravessa o resistor é a carga de um capacitor (a mesma carga que sai de um entra no outro), e não o dobro. Portanto, a carga transferida em cada descarga é $1{,}2\\times 10^{-2}\\ \\text{C}$.",
    "A carga transferida pelos capacitores em cada descarga é $1{,}2\\times 10^{-2}\\ \\text{C}$: **alternativa C**.",
  ],
  "2016017": [
    "Imagine o raio mais perigoso do feixe: o que entra colado à parede interna da curva. Ele segue reto e atinge a parede externa; é esse raio que tem o menor ângulo de incidência e, portanto, o primeiro a escapar quando a curvatura aumenta.",
    "Na geometria da curva, seja $O$ o centro de curvatura. A reta do raio passa a uma distância $R$ de $O$ (ele tangencia o círculo interno de raio $R$) e cruza a parede externa, de raio $R+d$, num ponto onde a normal é a direção radial. O seno do ângulo de incidência é $\\operatorname{sen}\\theta = \\dfrac{R}{R+d}$.",
    "Para haver reflexão total na interface fibra–ar, é preciso $\\operatorname{sen}\\theta \\ge \\dfrac{1}{n}$, o seno do ângulo limite. Logo, $\\dfrac{R}{R+d} \\ge \\dfrac{1}{n}$, ou seja, $nR \\ge R + d$.",
    "Isolando, $R(n-1) \\ge d$, e o menor raio de curvatura interno é $R = \\dfrac{d}{n-1}$.",
    "O menor valor de $R$ é $\\dfrac{d}{n-1}$: **alternativa C**.",
  ],
  "2016016": [
    "No modo fundamental, a corda vibra com meia onda no comprimento: $f = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}$, onde $\\mu$ é a massa por unidade de comprimento. Como as duas cordas têm o mesmo $L$ e emitem a mesma frequência, a velocidade da onda $\\sqrt{T/\\mu}$ é a mesma nas duas.",
    "A massa linear de uma corda maciça é $\\mu = \\rho\\pi r^2$. Igualando $\\dfrac{T}{\\mu}$ do cobre e do ferro: $\\dfrac{T}{\\rho_C r_C^2} = \\dfrac{T/3}{\\rho_F r_F^2}$, pois a tensão do ferro é $T/3$.",
    "Isolando a razão dos raios, $\\left(\\dfrac{r_C}{r_F}\\right)^2 = 3\\,\\dfrac{\\rho_F}{\\rho_C} = \\dfrac{3}{1{,}15} \\approx 2{,}61$. Repare no sentido: o cobre, mais tensionado e mais denso, precisa ser mais grosso para vibrar na mesma frequência.",
    "Tirando a raiz quadrada, $\\dfrac{r_C}{r_F} \\approx \\sqrt{2{,}61} \\approx 1{,}6$.",
    "A razão $r_C/r_F$ é aproximadamente $1{,}6$: **alternativa D**.",
  ],
  "2016015": [
    "Pela figura, cada aba da placa tem comprimento $2a$ (a horizontal cobre o diâmetro da esfera), e a placa foi dobrada ao meio. Os centros das abas ficam sobre o topo e à esquerda da esfera, de modo que o centro de massa do conjunto fica $a/2$ à esquerda do centro da esfera.",
    "Há dois contatos: no topo, normal $N_1$ para cima e atrito $f_1$ horizontal; na lateral esquerda, normal $N_2$ para a esquerda e atrito $f_2$ para cima. No equilíbrio horizontal, $f_1 = N_2$; no vertical, $N_1 + f_2 = P$.",
    "Agora o torque em relação ao centro da esfera, que é o truque da questão: as normais passam pelo centro e não geram torque. Os atritos, com braço $a$, precisam equilibrar o torque do peso, com braço $a/2$: $a(f_1 + f_2) = P\\dfrac{a}{2}$, ou seja, $f_1 + f_2 = \\dfrac{P}{2}$.",
    "No limite de escorregamento, os dois atritos estão no máximo: $f_1 = \\mu N_1$ e $f_2 = \\mu N_2 = \\mu f_1$. Do torque, $f_1(1+\\mu) = \\dfrac{P}{2}$; do equilíbrio vertical, $f_1 = \\mu(P - f_2) = \\mu(P - \\mu f_1)$, isto é, $f_1(1+\\mu^2) = \\mu P$.",
    "Dividindo as duas expressões, $\\dfrac{1+\\mu^2}{1+\\mu} = 2\\mu$, donde $\\mu^2 + 2\\mu - 1 = 0$. A raiz positiva é $\\mu = \\sqrt{2} - 1$.",
    "O coeficiente de atrito mínimo é $\\sqrt{2} - 1$: **alternativa C**.",
  ],
  "2016014": [
    "Desenhe o corpo em três faixas iguais: o terço de baixo está no líquido denso ($2\\rho$), o do meio no líquido leve ($\\rho$) e o de cima no ar, que não empuxa nada.",
    "No equilíbrio, o empuxo total iguala o peso: $\\rho_{\\text{corpo}} V g = 2\\rho\\cdot\\dfrac{V}{3}g + \\rho\\cdot\\dfrac{V}{3}g = \\rho V g$. Logo, a densidade do corpo é exatamente $\\rho$, a do líquido leve.",
    "Retirado o líquido leve, sobra flutuar só no líquido denso, de densidade $2\\rho$. A fração submersa de um corpo flutuante é a razão das densidades: $\\dfrac{\\rho_{\\text{corpo}}}{2\\rho} = \\dfrac{\\rho}{2\\rho} = \\dfrac{1}{2}$.",
    "Permanece imerso $\\dfrac{1}{2}$ do volume do corpo: **alternativa A**.",
  ],
  "2016013": [
    "O empuxo é o peso do ar deslocado, $E = \\rho_{\\text{ar}} V g$. Na subida, duas coisas mudam ao mesmo tempo: o ar fica rarefeito, mas o balão infla. É preciso ver quem ganha.",
    "A densidade do ar é proporcional a $p/T$: de $1{,}0\\ \\text{atm}$ e $300\\ \\text{K}$ para $0{,}33\\ \\text{atm}$ e $250\\ \\text{K}$, ela cai pelo fator $0{,}33\\cdot\\dfrac{300}{250} \\approx 0{,}40$.",
    "Já o volume do balão, com a mesma quantidade de hélio e pressão e temperatura iguais às do ar externo, é proporcional a $T/p$: ele cresce pelo fator $\\dfrac{250}{300}\\cdot\\dfrac{1}{0{,}33} \\approx 2{,}5$.",
    "Um fator é o inverso do outro ($0{,}40\\times 2{,}5 \\approx 1{,}0$): a massa de ar deslocada não muda, e o empuxo também não.",
    "A razão entre os empuxos nas duas posições é $1{,}0$: **alternativa C**.",
  ],
  "2016012": [
    "No tubo de Pitot, a boca voltada para o escoamento para o ar (ponto de estagnação), enquanto a outra tomada sente a pressão estática. Por Bernoulli, a diferença de pressão é a pressão dinâmica: $\\Delta p = \\tfrac{1}{2}\\rho_{\\text{ar}} v^2$.",
    "Quem mede essa diferença é a coluna de líquido do manômetro: $\\Delta p = \\rho_{\\text{líq}} g h$, desprezando a densidade do ar diante da do líquido.",
    "Igualando, $v = \\sqrt{\\dfrac{2\\rho_{\\text{líq}} g h}{\\rho_{\\text{ar}}}}$. Repare que a razão das densidades é $10^{4}$: é ela que faz a velocidade sair grande.",
    "Com $\\rho_{\\text{líq}} = 1{,}2\\times 10^{4}\\ \\text{kg/m}^3$, $\\rho_{\\text{ar}} = 1{,}2\\ \\text{kg/m}^3$, $g = 10\\ \\text{m/s}^2$ e $h = 0{,}10\\ \\text{m}$: $v = \\sqrt{2\\cdot 10^{4}\\cdot 10\\cdot 0{,}10} = \\sqrt{2{,}0\\times 10^{4}} \\approx 1{,}4\\times 10^{2}\\ \\text{m/s}$.",
    "A velocidade do ar é aproximadamente $1{,}4\\times 10^{2}\\ \\text{m/s}$: **alternativa C**.",
  ],
  "2016011": [
    "É um gerador MHD em miniatura: as cargas do metal fundido, arrastadas com velocidade $v$ perpendicularmente ao campo $B$, sofrem força magnética $qvB$ e se acumulam numa das chapas.",
    "O acúmulo cria um campo elétrico entre as chapas que empurra as cargas de volta com $qE$. O equilíbrio chega quando $qE = qvB$, isto é, $E = vB$.",
    "A diferença de potencial entre chapas separadas de $d$ é $\\Delta V = Ed = vBd$. Isolando a velocidade, $v = \\dfrac{\\Delta V}{Bd}$.",
    "Substituindo $\\Delta V = 0{,}40\\ \\text{mV} = 4{,}0\\times 10^{-4}\\ \\text{V}$, $B = 0{,}01\\ \\text{T}$ e $d = 2{,}0\\ \\text{cm} = 0{,}020\\ \\text{m}$: $v = \\dfrac{4{,}0\\times 10^{-4}}{0{,}01\\cdot 0{,}020} = 2\\ \\text{m/s}$.",
    "O módulo da velocidade do escoamento é $2\\ \\text{m/s}$: **alternativa D**.",
  ],
  "2016010": [
    "No ponto de amplitude máxima o pêndulo está instantaneamente parado, então não há força centrípeta: ao longo do fio, a tensão apenas equilibra a componente do peso, $T = mg\\cos 60^{\\circ} = \\dfrac{mg}{2}$.",
    "Como essa tensão vale $10\\ \\text{N}$, o peso é $mg = 20\\ \\text{N}$.",
    "Descendo até o ponto mais baixo, o pêndulo cai $\\ell(1-\\cos 60^{\\circ}) = \\ell/2$ e ganha $\\tfrac{1}{2}mv_{\\text{max}}^2 = mg\\ell/2$, ou seja, $\\dfrac{mv_{\\text{max}}^2}{\\ell} = mg = 20\\ \\text{N}$.",
    "No ponto mais baixo, a tensão precisa sustentar o peso e ainda fornecer a centrípeta: $T = mg + \\dfrac{mv_{\\text{max}}^2}{\\ell} = 20 + 20 = 40\\ \\text{N}$.",
    "A tensão na velocidade máxima é $40\\ \\text{N}$: **alternativa D**.",
  ],
  "2016009": [
    "Leia o gráfico com calma: $T$ é o tempo de $10$ oscilações. Na madrugada ele vale $80{,}0\\ \\text{s}$ e no período mais quente do dia chega a $80{,}5\\ \\text{s}$; a variação total é $\\Delta T = 0{,}5\\ \\text{s}$ sobre $80\\ \\text{s}$.",
    "O período do pêndulo é $T \\propto \\sqrt{\\ell}$, então uma variação relativa no período é metade da variação relativa no comprimento: $\\dfrac{\\Delta T}{T} = \\tfrac{1}{2}\\dfrac{\\Delta \\ell}{\\ell}$. Daí, $\\dfrac{\\Delta \\ell}{\\ell} = 2\\cdot\\dfrac{0{,}5}{80} = 0{,}0125$.",
    "Essa dilatação relativa ocorreu com a variação térmica total de $20\\ ^\\circ\\text{C}$. Como $\\dfrac{\\Delta \\ell}{\\ell} = \\alpha\\,\\Delta\\theta$, vem $\\alpha = \\dfrac{0{,}0125}{20} = 6{,}25\\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$.",
    "O valor mais próximo é $6\\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$: **alternativa C**.",
  ],
  "2016008": [
    "O peso aparente conta a história do volume total: imerso, o cubo perde $P_1 - P_2$, que é exatamente o empuxo $\\rho_2 V_{\\text{total}} g$. Logo, $V_{\\text{total}} = \\dfrac{P_1 - P_2}{g\\rho_2}$.",
    "O volume ocupado pelo material sai da massa do cubo: a massa é $P_1/g$ e, dividida pela densidade $\\rho_1$ do material, dá $V_{\\text{material}} = \\dfrac{P_1}{g\\rho_1}$.",
    "O vazio é o que sobra do volume total depois de tirar o material: $V_{\\text{vazio}} = V_{\\text{total}} - V_{\\text{material}}$.",
    "Portanto, $V_{\\text{vazio}} = \\dfrac{P_1 - P_2}{g\\rho_2} - \\dfrac{P_1}{g\\rho_1}$: **alternativa A**.",
  ],
  "2016007": [
    "As duas estrelas ficam sempre em lados opostos do centro de massa comum, como os dois extremos de uma mesma haste girando: quando uma completa a volta, a outra também. A afirmação I é verdadeira, com o mesmo período e a mesma velocidade angular $\\omega$ para as duas.",
    "Para o período, some as duas equações do movimento circular: a atração mútua fornece a centrípeta de cada uma, e o resultado é a terceira lei de Kepler para a separação $a$ entre elas, $T^2 = \\dfrac{4\\pi^2 a^3}{G(m_1+m_2)}$. Só entram $G$, a massa total e a distância entre as estrelas: a afirmação II é verdadeira.",
    "Já a área varrida por unidade de tempo é $\\tfrac{1}{2}R^2\\omega$. Como $\\omega$ é o mesmo, mas $R_1 \\ne R_2$ em geral (a estrela mais leve orbita mais longe do centro de massa), as áreas varridas são diferentes. A afirmação III é falsa.",
    "São verdadeiras apenas I e II: **alternativa D**.",
  ],
  "2016006": [
    "Sem coeficiente de atrito no enunciado, o limite é o tombamento: na curva, a normal das rodas vai se deslocando para o lado de fora até o caminhão apoiar-se só nas rodas externas.",
    "No referencial do caminhão, imagine uma força centrífuga $m\\dfrac{v^2}{R}$ aplicada no centro de gravidade, a $3{,}00\\ \\text{m}$ do chão, tentando tombar o veículo em torno das rodas externas. O peso $mg$ segura, com braço de metade da largura, $1{,}00\\ \\text{m}$.",
    "No limite do tombamento os torques se igualam: $m\\dfrac{v^2}{R}\\cdot 3{,}00 = mg\\cdot 1{,}00$, ou seja, $v^2 = \\dfrac{gR}{3}$.",
    "Substituindo $g = 10\\ \\text{m/s}^2$ e $R = 76{,}8\\ \\text{m}$: $v^2 = \\dfrac{10\\cdot 76{,}8}{3} = 256$, logo $v = 16{,}0\\ \\text{m/s}$.",
    "A velocidade não deve exceder $16{,}0\\ \\text{m/s}$: **alternativa C**.",
  ],
  "2016005": [
    "Separe o voo em duas fases: com o motor ligado o foguete acelera para cima; desligado, ele vira um projétil comum sob a gravidade, com $g = 10\\ \\text{m/s}^2$.",
    "Nos $10{,}0\\ \\text{s}$ de aceleração de $5{,}00\\ \\text{m/s}^2$, ele ganha $v = 5{,}00\\cdot 10{,}0 = 50{,}0\\ \\text{m/s}$ e sobe $\\tfrac{1}{2}\\cdot 5{,}00\\cdot 10{,}0^2 = 250\\ \\text{m}$.",
    "Depois, a gravidade freia essa velocidade: ele ainda sobe $\\dfrac{v^2}{2g} = \\dfrac{50{,}0^2}{20} = 125\\ \\text{m}$, levando $t = \\dfrac{50{,}0}{10} = 5{,}0\\ \\text{s}$. A altura máxima é $250 + 125 = 375\\ \\text{m}$, atingida aos $15{,}0\\ \\text{s}$.",
    "A queda dos $375\\ \\text{m}$ a partir do repouso leva $t = \\sqrt{\\dfrac{2\\cdot 375}{10}} = \\sqrt{75} \\approx 8{,}7\\ \\text{s}$.",
    "Tempo total no ar: $15{,}0 + 8{,}7 \\approx 23{,}7\\ \\text{s}$, com altura máxima de $375\\ \\text{m}$: **alternativa A**.",
  ],
  "2016004": [
    "Primeiro traduza o deslocamento $d$: no início a mola já sustenta o bloco $m$; quando a pessoa sobe segurando o bloco, o peso do bloco continua chegando à plataforma (agora pelas mãos dela), e o acréscimo de carga é só o peso da pessoa. Portanto $kd = Mg$, isto é, $k = \\dfrac{Mg}{d}$.",
    "Ao soltar o bloco, quem oscila é só a pessoa, de massa $M$. O equilíbrio dela sozinha fica $mg/k$ acima da posição de soltura, pois é o peso do bloco que deixou de comprimir a mola. Como o sistema parte do repouso, essa é a primeira amplitude: $A_1 = \\dfrac{mg}{k}$.",
    "Ao fim da primeira oscilação completa, a plataforma volta exatamente à posição de soltura, com velocidade nula. Nesse intervalo o bloco caiu a altura $h$ em queda livre, chegando com $v = \\sqrt{2gh}$ para baixo.",
    "No choque totalmente inelástico, só a quantidade de movimento se conserva: $mv = (M+m)v'$, logo o conjunto sai com $v' = \\dfrac{m\\sqrt{2gh}}{M+m}$.",
    "Repare onde o choque acontece: na posição em que a mola sustenta $M+m$, ou seja, exatamente o novo equilíbrio. A nova amplitude é então só o efeito da velocidade: $A_2 = \\dfrac{v'}{\\omega_2}$, com $\\omega_2 = \\sqrt{\\dfrac{k}{M+m}}$, o que dá $A_2 = \\dfrac{m\\sqrt{2gh}}{\\sqrt{k(M+m)}}$.",
    "Dividindo, $\\dfrac{A_1}{A_2} = \\dfrac{g\\sqrt{M+m}}{\\sqrt{2ghk}}$; substituindo $k = Mg/d$, o $g$ cancela e sobra $\\dfrac{A_1}{A_2} = \\dfrac{\\sqrt{(M+m)d}}{\\sqrt{2hM}}$: **alternativa E**.",
  ],
  "2016003": [
    "Pense no painel como um aviso de limiar: a indicação muda quando a velocidade anterior deixa de bastar para chegar ainda no verde. Assim, a troca de $45$ para $50\\ \\text{km/h}$ marca o instante em que o tempo restante é o de percorrer a distância $d$ a $45\\ \\text{km/h}$, e a troca seguinte, o instante em que o tempo restante é o de percorrê-la a $50\\ \\text{km/h}$.",
    "Entre essas duas trocas passam os $8{,}0\\ \\text{s}$ em que o painel mostra $50\\ \\text{km/h}$. Logo, $8{,}0\\ \\text{s}$ é a diferença entre os tempos de viagem nas duas velocidades: $\\dfrac{d}{45} - \\dfrac{d}{50} = 8{,}0\\ \\text{s}$, com $d$ em km e as velocidades em km/h.",
    "Convertendo $8{,}0\\ \\text{s} = \\dfrac{8{,}0}{3600}\\ \\text{h}$ e calculando $\\dfrac{1}{45} - \\dfrac{1}{50} = \\dfrac{1}{450}\\ \\text{h/km}$, vem $\\dfrac{d}{450} = \\dfrac{8{,}0}{3600}$, donde $d = 1{,}0\\ \\text{km}$.",
    "A distância entre os semáforos é $1{,}0\\ \\text{km}$: **alternativa D**.",
  ],
  "2016002": [
    "Desenhe a treliça: $Q$ é o topo, no meio da base de $6{,}0\\ \\text{m}$, e a altura é $4{,}0\\ \\text{m}$. Cada barra inclinada é a hipotenusa de um triângulo $3$-$4$-$5$, portanto faz com a horizontal um ângulo cujo seno é $4/5$ e cujo cosseno é $3/5$.",
    "No pino $Q$, o peso $Mg$ é sustentado pelas componentes verticais das duas barras inclinadas, que trabalham comprimidas empurrando o pino para cima. Se $F_c$ é a compressão em cada uma, $2F_c\\cdot\\dfrac{4}{5} = Mg$, ou seja, $F_c = \\dfrac{5Mg}{8}$.",
    "No pino $R$, a componente horizontal da barra inclinada empurra para fora com $F_c\\cdot\\dfrac{3}{5} = \\dfrac{3Mg}{8}$; quem segura esse empurrão é a barra da base, tracionada com $F_t = \\dfrac{3Mg}{8}$.",
    "Teste os dois limites com $g = 10\\ \\text{m/s}^2$. Compressão: $\\dfrac{5Mg}{8} \\le 5{,}0\\times 10^{3}\\ \\text{N}$ dá $M \\le 8{,}0\\times 10^{2}\\ \\text{kg}$. Tração: $\\dfrac{3Mg}{8} \\le 1{,}5\\times 10^{4}\\ \\text{N}$ daria $M \\le 4{,}0\\times 10^{3}\\ \\text{kg}$, bem mais folgado.",
    "Quem manda é a compressão das barras inclinadas: o maior valor possível é $8{,}0\\times 10^{2}\\ \\text{kg}$: **alternativa C**.",
  ],
  "2016001": [
    "Issole a viscosidade na lei de Stokes: de $F = 6\\pi r\\eta v$, vem $\\eta = \\dfrac{F}{6\\pi r v}$. O $6\\pi$ é só número, não carrega unidade.",
    "Agora monte as unidades como peças: força é $\\text{kg}\\cdot\\text{m/s}^2$, o raio é $\\text{m}$ e a velocidade é $\\text{m/s}$.",
    "Dividindo, $\\text{kg}\\cdot\\text{m/s}^2$ por $\\text{m}\\cdot\\text{m/s}$: um metro cancela no numerador e sobra $\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$.",
    "Logo, a dimensão de $\\eta$ é $\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$: **alternativa E**.",
  ],
  "2015001": [
    "Um pulso numa corda esticada viaja mais rápido quanto maior a tração e mais devagar quanto mais pesada a corda por unidade de comprimento.",
    "A velocidade da onda transversal no fio é $v = \\sqrt{F/\\mu}$, em que $F$ é a força que o mantém esticado e $\\mu$ a massa específica linear.",
    "Para percorrer o comprimento $L$ com essa velocidade, o tempo é distância dividida por velocidade: $\\Delta t = \\dfrac{L}{v}$.",
    "Substituindo $v$, vem $\\Delta t = L\\sqrt{\\mu/F}$: **alternativa C**.",
  ],
  "2015002": [
    "Na subida, duas forças freiam a esfera: o peso $mg$ e a força elétrica $qE$, pois a carga é positiva e o campo aponta para baixo, no mesmo sentido da gravidade.",
    "A desaceleração total é, portanto, $a = \\dfrac{mg + qE}{m}$, como se a gravidade fosse reforçada pelo campo elétrico.",
    "Na altura máxima a velocidade se anula; por Torricelli, $0 = v_0^2 - 2a\\,h_{\\text{max}}$, ou seja, $h_{\\text{max}} = \\dfrac{v_0^2}{2a}$.",
    "Trocando $a$ pelo seu valor, $h_{\\text{max}} = \\dfrac{mv_0^2}{2(qE + mg)}$: **alternativa D**.",
  ],
  "2015003": [
    "O descolamento acontece quando a normal se anula: na direção radial, $mg\\cos\\theta - N = \\dfrac{mv^2}{R}$, e a massa sai da superfície quando $\\dfrac{mv^2}{R}$ alcança $mg\\cos\\theta$.",
    "Em II, o atrito dissipa energia, então, para o mesmo ângulo, a velocidade é menor que em I; o termo $mv^2/R$ demora mais a alcançar $mg\\cos\\theta$ e o descolamento ocorre mais tarde: $\\theta_{II} > \\theta_I$.",
    "Em III, o hemisfério recua para o lado oposto ao da massa. Conservando energia e quantidade de movimento horizontal, a velocidade da massa em relação à superfície, para o mesmo $\\theta$, é maior que no caso fixo: $u^2 = 2gR(1-\\cos\\theta)\\,\\dfrac{M+m}{M+m\\operatorname{sen}^2\\theta}$.",
    "Com $u$ maior, o termo centrípeto $mu^2/R$ iguala $mg\\cos\\theta$ mais cedo, isto é, com ângulo menor: $\\theta_{III} < \\theta_I$.",
    "Logo $\\theta_{II} > \\theta_I$ e $\\theta_{III} < \\theta_I$: **alternativa C**.",
  ],
  "2015004": [
    "Pense no que acontece ao deslocar um pouquinho a esfera do equilíbrio: estável é quando a força resultante empurra de volta.",
    "I. Dentro do tubo, o movimento só pode ser ao longo da geratriz. Aproximando-se de uma das cargas positivas, a repulsão dela cresce e a da outra diminui, gerando força de retorno: equilíbrio estável, sim.",
    "II. Sem o tubo, um deslocamento transversal faz as duas repulsões ganharem componentes que afastam a esfera ainda mais do eixo: equilíbrio instável, não.",
    "III. Com a esfera negativa e sem tubo, ao longo do eixo ela é atraída pelas duas cargas; aproximando-se de uma, a atração dessa aumenta e a puxa ainda mais: instável também, não.",
    "As respostas são Sim, Não, Não: **alternativa C**.",
  ],
  "2015005": [
    "I. O campo de uma carga em movimento é $B = \\dfrac{\\mu_0}{4\\pi}\\,\\dfrac{qv\\operatorname{sen}\\theta}{r^2}$, em que $r$ é a distância até a carga e $\\theta$ o ângulo entre a velocidade e a linha que liga a carga ao ponto $P$. Conhecer só a distância de $P$ à reta não basta: importa também onde a carga está ao longo da reta. Falsa.",
    "II. A força magnética sobre cada carga é sempre perpendicular à sua velocidade, logo não realiza trabalho. A limalha se move porque o sistema ímã–campo cede energia ao se magnetizar e se orientar no campo não uniforme, não porque a força magnética trabalhe sobre as cargas. Falsa.",
    "III. Cada fio cria, no lugar do outro, um campo que, pela regra da mão direita, faz a força $F = iLB$ apontar para o fio vizinho quando as correntes têm o mesmo sentido: fios paralelos com correntes no mesmo sentido se atraem. Verdadeira.",
    "Só a proposição III é correta: **alternativa C**.",
  ],
  "2015006": [
    "A chapa quadrada tem $100\\ \\text{cm}^2$, ou seja, lado de $10\\ \\text{cm}$; sem o furo, seu centro de massa estaria em $(5{,}00;\\ 5{,}00)\\ \\text{cm}$.",
    "O truque é tratar o pedaço retirado como uma massa negativa: o círculo de diâmetro $5{,}00\\ \\text{cm}$ tem área $\\pi(2{,}50)^2 \\approx 19{,}6\\ \\text{cm}^2$ e centro em $(2{,}50;\\ 5{,}00)\\ \\text{cm}$.",
    "Na direção $y$ nada muda, pois o centro do furo está na mesma altura do centro da chapa: $y_c = 5{,}00\\ \\text{cm}$. Na direção $x$, $x_c = \\dfrac{100\\cdot 5{,}00 - 19{,}6\\cdot 2{,}50}{100 - 19{,}6}$.",
    "Calculando, $x_c \\approx \\dfrac{500 - 49{,}1}{80{,}4} \\approx 5{,}61\\ \\text{cm}$: o centro de massa foge para a direita, para longe do furo.",
    "Portanto $(x_c, y_c) = (5{,}61;\\ 5{,}00)\\ \\text{cm}$: **alternativa B**.",
  ],
  "2015007": [
    "A luz empurra a placa ao refletir e ao ser absorvida; o que fixa a quantidade de movimento transferida é a energia total incidente, e essa energia é amarrada pelo calor necessário para derreter o gelo.",
    "Por grama de gelo, o calor absorvido é aquecer de $-10\\ ^\\circ\\text{C}$ até $0\\ ^\\circ\\text{C}$ mais derreter $10\\%$: $0{,}5\\cdot 10 + 0{,}10\\cdot 80 = 13\\ \\text{cal/g}$, ou seja, $13\\cdot 4\\times 10^7\\ \\text{erg/g} = 52\\ \\text{J/g}$.",
    "Isso é só $1\\%$ da energia incidente, logo a energia que chegou foi $100$ vezes maior: $5200\\ \\text{J/g}$. Na reflexão de $99\\%$, o momento transferido é o dobro do da luz refletida, e na absorção de $1\\%$ é o da luz absorvida; somando, $\\Delta p = \\dfrac{2\\cdot 0{,}99 + 0{,}01}{c}\\,E_{\\text{inc}} \\approx \\dfrac{2E_{\\text{inc}}}{c}$.",
    "Por unidade de massa, $v = \\dfrac{\\Delta p}{m} \\approx \\dfrac{2\\cdot 5{,}2\\times 10^6\\ \\text{J/kg}}{3\\times 10^8\\ \\text{m/s}} \\approx 3{,}4\\times 10^{-2}\\ \\text{m/s}$.",
    "Ou seja, cerca de $3\\ \\text{cm/s}$: **alternativa B**.",
  ],
  "2015008": [
    "Tombar é girar em torno do ponto da borda da base: no limiar do tombamento, a normal e o atrito atuam nesse ponto e não fazem torque em relação a ele.",
    "A força horizontal $F$ aplicada no vértice, a uma altura $h$ da base, produz torque de tombamento $Fh$ em relação à borda.",
    "O peso $Mg$ atua no eixo do cone, a uma distância horizontal $R$ da borda, e produz o torque restaurador $MgR$.",
    "No valor mínimo de $F$, os torques se igualam: $Fh = MgR$, donde $\\dfrac{h}{R} = \\dfrac{Mg}{F}$: **alternativa A**.",
  ],
  "2015009": [
    "Na cunha, a luz reflete nas duas faces; a reflexão na face superior inverte a fase, de modo que a interferência é destrutiva quando a diferença de caminho óptico $2nt$ é um múltiplo inteiro do comprimento de onda: $2nt = m\\lambda$.",
    "Como há dois comprimentos de onda, as linhas destrutivas comuns às duas componentes aparecem onde $2nt$ é múltiplo de $480\\ \\text{nm}$ e de $600\\ \\text{nm}$ ao mesmo tempo; o menor múltiplo comum é $2400\\ \\text{nm}$ ($5\\times 480 = 4\\times 600$).",
    "Entre duas linhas vizinhas, a espessura da cunha cresce de $\\Delta t = \\alpha\\,\\Delta x$, com $\\alpha = 3{,}00^\\circ \\approx 5{,}0\\times 10^{-2}\\ \\text{rad}$, e $2n\\,\\Delta t = 2400\\ \\text{nm}$.",
    "Logo $\\Delta x = \\dfrac{2400\\ \\text{nm}}{2\\cdot 1{,}50\\cdot 5{,}0\\times 10^{-2}} = 1{,}60\\times 10^4\\ \\text{nm} = 16{,}0\\ \\mu\\text{m}$: **alternativa C**.",
  ],
  "2015010": [
    "No referencial do veículo acelerado, além da gravidade aparece uma força fictícia horizontal, como se a gravidade efetiva ficasse inclinada; a superfície do líquido se ajusta perpendicular a ela.",
    "A inclinação dessa superfície é dada pela diferença de altura $z$ entre os braços separados por $L$: $\\tan\\varphi = \\dfrac{z}{L}$.",
    "Mas a mesma inclinação mede a razão entre a aceleração e a gravidade: $\\tan\\varphi = \\dfrac{a}{g}$.",
    "Igualando, $\\dfrac{a}{g} = \\dfrac{z}{L}$, ou seja, $a = \\dfrac{zg}{L}$: **alternativa E**.",
  ],
  "2015011": [
    "O ponteiro amplia o alongamento do fio: ele gira junto com a polia, e um arco de $10\\ \\text{mm}$ na ponta do ponteiro de raio $R = 10r$ corresponde a um arco dez vezes menor na borda da polia.",
    "Portanto o fio se alongou de $\\Delta L = \\dfrac{10\\ \\text{mm}}{10} = 1{,}0\\ \\text{mm}$, e o alongamento relativo é $\\dfrac{\\Delta L}{L} = \\dfrac{10^{-3}\\ \\text{m}}{1{,}0\\ \\text{m}} = 10^{-3}$.",
    "Quem estica o fio é o peso da massa de $1\\ \\text{kg}$, ou seja, $F = 10\\ \\text{N}$, aplicado sobre a seção de diâmetro $0{,}2\\ \\text{mm}$: $A = \\pi(0{,}1\\times 10^{-3})^2 = \\pi\\times 10^{-8}\\ \\text{m}^2$.",
    "O módulo de Young é tensão dividida pelo alongamento relativo: $Y = \\dfrac{F/A}{\\Delta L/L} = \\dfrac{10/(\\pi\\times 10^{-8})}{10^{-3}} = \\dfrac{10^{12}}{\\pi}\\ \\text{N/m}^2$.",
    "Logo o módulo de elasticidade é $10^{12}/\\pi\\ \\text{N/m}^2$: **alternativa A**.",
  ],
  "2015012": [
    "A ferramenta aqui é a simetria: num ponto sobre um eixo de simetria do corpo, o campo gravitacional só pode apontar ao longo desse eixo, senão a simetria seria quebrada.",
    "É isso que garante A (diagonal do cubo a partir do vértice) e E (eixo do tetraedro regular pelo vértice, normal à face oposta). Em C, sobre o eixo do hemisfério o campo passa pelo centro da base, mas fora do eixo, em geral, não passa. Em D, por exemplo no plano equatorial do toro, fora dele, o campo é não nulo e normal à superfície.",
    "A proposição B exagera: os eixos de simetria da chapa quadrada vazada incluem os eixos contidos no próprio plano da chapa. Num ponto de um desses eixos, no plano e fora da chapa, o campo tem componente no plano, apontando para a chapa — não é normal a ela.",
    "Só é normal ao plano nos pontos do eixo perpendicular pelo centro. Portanto a alternativa incorreta é a **alternativa B**.",
  ],
  "2015013": [
    "Chame de $y$ a metade da distância entre $X$ e a massa $M$ e de $\\rho$ a distância das massas $m$ ao eixo. Como as barras têm $L = 1\\ \\text{m}$, vale $y^2 + \\rho^2 = 1$, e a distensão da mola é $z = 2 - 2y$, pois $O$ está $2\\ \\text{m}$ abaixo de $X$.",
    "No equilíbrio girante, quem manda é a energia potencial efetiva: gravitacional das três massas, elástica da mola e o termo centrífugo $-\\tfrac{1}{2}(2m)\\omega^2\\rho^2$, que premia afastar as massas $m$ do eixo.",
    "Escrevendo tudo em função de $y$ (com $\\rho^2 = 1 - y^2$) e derivando, o equilíbrio $dU/dy = 0$ dá $-(2m + 2M)g - 2kz + 2m\\omega^2 y = 0$, com $z = 2 - 2y$.",
    "Substituindo $m = 1\\ \\text{kg}$, $M = 2\\ \\text{kg}$, $g = 10\\ \\text{m/s}^2$, $k = 100\\ \\text{N/m}$ e $\\omega = 10\\ \\text{rad/s}$: $-60 - 200(2 - 2y) + 200y = 0$, ou seja, $600y = 460$ e $y \\approx 0{,}77\\ \\text{m}$.",
    "A distensão é $z = 2 - 2y \\approx 0{,}47\\ \\text{m}$, aproximadamente $0{,}5\\ \\text{m}$: **alternativa B**.",
  ],
  "2015014": [
    "I. Isótopos têm o mesmo número de prótons e diferem nos nêutrons; de $^{16}\\text{O}$ para $^{18}\\text{O}$ são dois nêutrons a mais. Verdadeira.",
    "II. Em $72000$ anos passam $72000/24000 = 3$ meias-vidas, e a massa cai a $600/2^3 = 75\\ \\text{g}$, não a $200\\ \\text{g}$. Falsa.",
    "III. Na emissão beta, um nêutron vira próton e o número de massa não muda: $^{27}\\text{Mg}$ viraria $^{27}\\text{Al}$, e não $^{28}\\text{Al}$. Falsa.",
    "IV. No efeito fotoelétrico, um fóton entrega sua energia a um único elétron; luz azul só faz o elétron sair com mais energia cinética, não arranca dois elétrons. Falsa.",
    "Apenas uma proposição é correta: **alternativa A**.",
  ],
  "2015015": [
    "No MHS, posição, velocidade e aceleração são senoides de mesmo período, mas defasadas: a velocidade está um quarto de período adiantada em relação à posição, e a aceleração, $a = -\\omega^2 x$, está em oposição de fase com a posição.",
    "No gráfico, a linha cheia e a pontilhada estão em oposição de fase (máximo de uma com mínimo da outra), logo são o par posição–aceleração; a tracejada, defasada de um quarto de período, é a velocidade.",
    "Para decidir quem é quem no par, compare as amplitudes: o período é $T \\approx 4$, logo $\\omega = 2\\pi/T \\approx \\pi/2$ e $\\omega^2 \\approx 2{,}5$. A amplitude da cheia é cerca de $2{,}5$ vezes a da pontilhada, como manda $a_{\\text{max}} = \\omega^2 x_{\\text{max}}$: a cheia é a aceleração e a pontilhada, a posição.",
    "Assim, I é falsa (cheia não é posição), II é falsa (pontilhada não é velocidade) e III é falsa (cheia é aceleração, não velocidade).",
    "Todas as proposições são incorretas: **alternativa D**.",
  ],
  "2015016": [
    "Primeiro arrume o numerador: $W_{12} = \\dfrac{P_1V_1^\\gamma}{1-\\gamma}\\left(V_2^{1-\\gamma} - V_1^{1-\\gamma}\\right) = \\dfrac{P_1\\left[V_1 - V_1^\\gamma V_2^{1-\\gamma}\\right]}{\\gamma - 1}$, e note que $V_1^\\gamma V_2^{1-\\gamma} = V_2\\left(\\dfrac{V_1}{V_2}\\right)^\\gamma$.",
    "Na adiabática, $PV^\\gamma$ constante junto com $PV \\propto T$ dá $TV^{\\gamma-1}$ constante, ou seja, $\\dfrac{T_2}{T_1} = \\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1}$.",
    "Elevando essa relação a $\\gamma/(\\gamma-1)$, obtemos $\\left(\\dfrac{T_2}{T_1}\\right)^{\\gamma/(\\gamma-1)} = \\left(\\dfrac{V_1}{V_2}\\right)^\\gamma$, que é exatamente o fator que multiplica $V_2$ no numerador.",
    "Para o denominador, tome o logaritmo da relação entre temperaturas: $\\ln(T_2/T_1) = (\\gamma-1)\\ln(V_1/V_2)$, logo $\\gamma - 1 = \\dfrac{\\ln(T_2/T_1)}{\\ln(V_1/V_2)}$.",
    "Juntando tudo, $W_{12} = \\dfrac{P_1\\left[V_1 - V_2(T_2/T_1)^{\\gamma/(\\gamma-1)}\\right]}{\\ln(T_2/T_1)/\\ln(V_1/V_2)}$: **alternativa A**.",
  ],
  "2015017": [
    "O trabalho para montar o sistema é a energia potencial eletrostática total, somada par a par: são $6$ pares de cargas $q$.",
    "No retângulo de altura $a$ e base $2a\\sqrt{2}$, os pares são: dois lados de altura $a$, duas bases de $2a\\sqrt{2}$ e duas diagonais de $\\sqrt{a^2 + (2a\\sqrt{2})^2} = 3a$.",
    "Somando $kq^2$ dividido por cada distância: $W = kq^2\\left(\\dfrac{2}{a} + \\dfrac{2}{2a\\sqrt{2}} + \\dfrac{2}{3a}\\right) = \\dfrac{kq^2}{a}\\left(\\dfrac{8}{3} + \\dfrac{\\sqrt{2}}{2}\\right)$.",
    "Colocando sobre o denominador comum $6a$: $W = k(16 + 3\\sqrt{2})\\,\\dfrac{q^2}{6a}$: **alternativa C**.",
  ],
  "2015018": [
    "Ao cair, a espira atravessa um campo que muda de lugar para lugar: $B_z = (B_0/L)z$ varia com a altura e $B_x = -(B_0/L)x$ varia com $x$. Se o fluxo magnético através dela mudar, surge corrente induzida, e essa corrente, imersa no campo, sofre torque $\\vec{\\mu}\\times\\vec{B}$.",
    "Se $\\beta = 0^\\circ$ (alternativas A e B), o plano da espira é vertical e contém a direção $z$; o fluxo só poderia vir de $B_x$, que depende apenas de $x$ e não muda durante a queda vertical. Sem variação de fluxo, não há corrente nem torque: a espira não gira.",
    "Se $\\alpha = 0^\\circ$ e $\\beta = 45^\\circ$ (alternativa D), o momento magnético induzido e o campo médio estão no plano $xz$, logo o torque $\\vec{\\mu}\\times\\vec{B}$ aponta ao longo de $y$: a espira gira mudando $\\beta$, e não $\\alpha$.",
    "Se $\\beta = 90^\\circ$, o plano é horizontal e a queda faz $B_z$ variar através da espira, induzindo corrente com momento magnético vertical; como $B_x$ médio não é nulo, há torque horizontal e o plano se inclina, ou seja, $\\beta$ diminui de $90^\\circ$ — o que também derruba a alternativa E, que afirma não haver giro.",
    "Portanto a espira tende a girar para $\\beta < 90^\\circ$ se $\\alpha = 0^\\circ$ e $\\beta = 90^\\circ$: **alternativa C**.",
  ],
  "2015019": [
    "Sem relatividade, em $1{,}5\\ \\mu\\text{s}$ o múon percorreria no máximo $c\\cdot 1{,}5\\times 10^{-6} \\approx 450\\ \\text{m}$, menos que o $1\\ \\text{km}$ até o chão; é a dilatação do tempo que o salva.",
    "Ter $50\\%$ de probabilidade de chegar significa gastar exatamente uma meia-vida dilatada no trajeto: $\\gamma\\cdot 1{,}5\\ \\mu\\text{s} = \\dfrac{1000\\ \\text{m}}{v}$.",
    "Reescrevendo com $v = \\beta c$: $\\beta\\gamma = \\dfrac{1000}{c\\cdot 1{,}5\\times 10^{-6}} = \\dfrac{1000}{450} \\approx 2{,}22$.",
    "De $\\beta\\gamma = 2{,}22$ sai $\\beta = \\dfrac{\\beta\\gamma}{\\sqrt{1 + (\\beta\\gamma)^2}} \\approx \\dfrac{2{,}22}{2{,}44} \\approx 0{,}91$, ou seja, $v \\approx 0{,}91c \\approx 2{,}7\\times 10^8\\ \\text{m/s}$.",
    "A velocidade mínima é $2{,}7\\times 10^8\\ \\text{m/s}$: **alternativa E**.",
  ],
  "2015020": [
    "Os dois feixes percorrem o mesmo comprimento $L$ de líquido; o que muda é o tempo de travessia, porque no tubo superior o líquido em movimento arrasta a luz.",
    "Pela adição relativística de velocidades, a luz no líquido que se move a $u$ no mesmo sentido viaja a $v = \\dfrac{c/n + u}{1 + u/(nc)}$ no laboratório, enquanto no líquido em repouso viaja a $c/n$.",
    "A diferença de tempos é $\\Delta t = \\dfrac{Ln}{c} - \\dfrac{L}{v} = \\dfrac{Lu(n^2-1)}{c(c+nu)}$: repare que, para $u$ pequeno, ela é proporcional a $n^2-1$, o famoso arrasto parcial de Fresnel.",
    "Interferência destrutiva mínima pede defasagem de meio período: $f\\,\\Delta t = \\dfrac{1}{2}$, ou seja, $\\dfrac{fLu(n^2-1)}{c(c+nu)} = \\dfrac{1}{2}$.",
    "Isolando $u$: $2fL(n^2-1)u = c^2 + cnu$, donde $u = \\dfrac{c^2}{2Lf(n^2-1) - cn}$: **alternativa D**.",
  ],
  "2014001": [
    "Pela figura, $a$ é o comprimento livre (na horizontal), $h$ a espessura vertical e $b$ a largura. A ideia é a de uma viga engastada carregada pelo próprio peso: quanto maior $a$, muito maior a flexão; quanto maior $h$, muito mais rígida ela fica.",
    "O peso por unidade de comprimento é $q=\\rho g(bh)$: dobrar a largura $b$ dobra o peso, mas também dobra a rigidez à flexão, de modo que $b$ deve cancelar — isso já elimina as alternativas com $b$.",
    "Na teoria de vigas, a deflexão da ponta sob carga uniforme é $\\delta=\\dfrac{qa^{4}}{8\\mathcal{E}I}$, com momento de inércia da seção $I=\\dfrac{bh^{3}}{12}$. Repare nos expoentes: $a^{4}$ no numerador (viga longa flexiona muito) e $h^{3}$ no denominador (viga espessa é bem mais rígida).",
    "Substituindo: $\\delta=\\dfrac{\\rho gbh\\,a^{4}}{8\\mathcal{E}\\,(bh^{3}/12)}=\\dfrac{3\\rho ga^{4}}{2\\mathcal{E}h^{2}}$, com $b$ cancelando como previsto: **alternativa D**.",
  ],
  "2014002": [
    "A chave é que as leis de Kepler falam do semieixo maior, não da forma da órbita: pela terceira lei, $T^{2}=\\dfrac{4\\pi^{2}}{GM}a^{3}$, onde $a$ é o semieixo maior da elipse (e o raio, no caso circular).",
    "Como $S$ e $T$ têm o mesmo $a$, os períodos são iguais, mesmo com excentricidades diferentes.",
    "As outras afirmações falham: a velocidade areolar depende do momento angular, que é menor na órbita elíptica, e a energia mecânica $E=-\\dfrac{GMm}{2a}$ também só depende de $a$ — seria igual para massas iguais, não maior.",
    "Logo, o período de translação de $S$ é igual ao de $T$: **alternativa C**.",
  ],
  "2014003": [
    "Pela figura, a esfera se encaixa no orifício de raio $r$ e sua parte inferior fica para fora do recipiente; o topo está a uma altura $a$ do fundo. O que segura a esfera é a pressão da água sobre a parte submersa; ao baixar o nível, essa força diminui até o peso vencer.",
    "Um truque elegante: feche mentalmente a superfície molhada com o disco do orifício. Para esse volume fechado (a parte da esfera acima do fundo, de volume $V_{acima}$), o empuxo seria $\\rho gV_{acima}$ para cima. Descontando a força de pressão sobre o disco imaginário, $\\rho gh\\,\\pi r^{2}$, a força real da água sobre a esfera é $F=\\rho g\\left(V_{acima}-h\\pi r^{2}\\right)$ para cima.",
    "No instante do desprendimento, o contato com a borda não exerce mais força, então o peso equilibra essa força: $mg=\\rho g\\left(V_{acima}-h\\pi r^{2}\\right)$, ou seja, $h=\\dfrac{V_{acima}}{\\pi r^{2}}-\\dfrac{m}{\\rho\\pi r^{2}}$.",
    "Falta a geometria: o raio $R$ da esfera satisfaz $r^{2}=R^{2}-(a-R)^{2}$, donde $R=\\dfrac{r^{2}+a^{2}}{2a}$. Calculando o volume da esfera acima do fundo (esfera menos a calota que fica para fora), obtém-se $\\dfrac{V_{acima}}{\\pi r^{2}}=\\dfrac{a(3r^{2}+a^{2})}{6r^{2}}$.",
    "Portanto $h=\\dfrac{a(3r^{2}+a^{2})}{6r^{2}}-\\dfrac{m}{\\rho\\pi r^{2}}$: **alternativa E**.",
  ],
  "2014004": [
    "O filme de ar entre a lente côncava e a placa funciona como nos anéis de Newton: a luz reflete nas duas faces do filme, e uma das reflexões sofre inversão de fase. Por isso, onde a espessura $t$ do filme é nula (na borda, onde a lente toca a placa), a interferência já é destrutiva: anel escuro.",
    "De modo geral, há anel escuro quando $2t=m\\lambda$, com $m=0,1,2,\\ldots$ Contando da borda ($m=0$) até o centro, são 50 anéis escuros mais o ponto escuro central, ou seja, no centro $m=50$.",
    "Assim, $t_{centro}=\\dfrac{50\\lambda}{2}=25\\cdot 589\\ \\text{nm}=14\\,725\\ \\text{nm}\\approx 14{,}7\\ \\mu\\text{m}$.",
    "Para a distância focal, a lente é plano-côncava: uma face plana e outra de raio $8{,}00\\ \\text{m}$, divergente. Pela equação dos fabricantes, $\\dfrac{1}{f}=(n-1)\\left(-\\dfrac{1}{R}\\right)=(0{,}50)\\left(-\\dfrac{1}{8{,}00}\\right)$, donde $f=-16{,}0\\ \\text{m}$ (negativo, como convém a uma lente divergente).",
    "Espessura de $14{,}7\\ \\mu\\text{m}$ e distância focal de $-16{,}0\\ \\text{m}$: **alternativa B**.",
  ],
  "2014005": [
    "Primeiro, a mola: com massa $m$ sobre a placa, $T=2\\pi\\sqrt{\\dfrac{m+m_{placa}}{k}}$, logo $T^{2}=\\dfrac{4\\pi^{2}}{k}m+\\text{constante}$. O coeficiente angular do gráfico é $\\alpha=\\dfrac{4\\pi^{2}}{k}$, ou seja, $k=\\dfrac{4\\pi^{2}}{\\alpha}$.",
    "Com tensão $V$ aplicada, as placas se atraem com força $F=\\dfrac{\\varepsilon AV^{2}}{2r^{2}}$ (metade da carga de uma placa vezes o campo da outra). No equilíbrio, a mola, esticada de $r_{0}-r$ em relação à posição sem tensão, segura essa atração: $k(r_{0}-r)=\\dfrac{\\varepsilon AV^{2}}{2r^{2}}$.",
    "Isolando $V^{2}=\\dfrac{2k}{\\varepsilon A}r^{2}(r_{0}-r)$: se $V$ for grande demais, não há equilíbrio e a placa desaba sobre a outra. O gráfico da figura 3 mostra justamente o máximo $V_{m}$ em $r=2r_{0}/3$ — confira derivando $r^{2}(r_{0}-r)$: o máximo ocorre em $r=2r_{0}/3$.",
    "Substituindo esse $r$ e $V=V_{m}$: $V_{m}^{2}=\\dfrac{2k}{\\varepsilon A}\\cdot\\dfrac{4r_{0}^{2}}{9}\\cdot\\dfrac{r_{0}}{3}=\\dfrac{8kr_{0}^{3}}{27\\varepsilon A}$, donde $\\varepsilon=\\dfrac{8kr_{0}^{3}}{27AV_{m}^{2}}$.",
    "Com $k=4\\pi^{2}/\\alpha$, vem $\\varepsilon=\\dfrac{32\\pi^{2}r_{0}^{3}}{27\\alpha AV_{m}^{2}}$: **alternativa A**.",
  ],
  "2014006": [
    "No interferômetro de Michelson, o feixe que vai ao espelho 1 atravessa a cápsula duas vezes: na ida e na volta. É esse caminho duplo que costuma derrubar quem esquece o fator 2.",
    "Com ar na cápsula, o caminho óptico desse trecho é $2nd$; no vácuo, passa a $2d$. A variação do caminho óptico é, portanto, $2(n-1)d$.",
    "Cada franja que se desloca corresponde a uma variação de um comprimento de onda no caminho óptico. Se o padrão se desloca de $N$ franjas, $2(n-1)d=N\\lambda$.",
    "Isolando o índice: $n=1+\\dfrac{N\\lambda}{2d}$: **alternativa D**.",
  ],
  "2014007": [
    "No modelo de Bohr, a energia de ligação do elétron é $E\\propto\\dfrac{m\\,e^{4}}{\\varepsilon^{2}\\hbar^{2}}$: ela cresce com a massa do elétron (órbita menor, mais preso) e cai com o quadrado da permissividade (o meio enfraquece a atração coulombiana).",
    "Na impureza, a massa efetiva é $m_{r}m_{0}$ e a permissividade é $\\varepsilon_{r}\\varepsilon_{0}$, enquanto no hidrogênio valem $m_{0}$ e $\\varepsilon_{0}$, com a mesma carga $e$.",
    "Na razão, tudo o que é comum cancela e sobra $\\dfrac{E_{imp}}{E_{H}}=\\dfrac{m_{r}}{\\varepsilon_{r}^{2}}$ — é por isso que impurezas em semicondutores (com $\\varepsilon_{r}$ grande e $m_{r}$ pequeno) são tão fáceis de ionizar.",
    "A razão pedida é $m_{r}/\\varepsilon_{r}^{2}$: **alternativa B**.",
  ],
  "2014008": [
    "As placas são paralelas ao plano $yz$, logo o campo entre elas aponta na direção $x$: $\\vec{E}=E\\,\\hat{x}$, e não há campo magnético no referencial do capacitor.",
    "Na transformação relativística dos campos, a componente do campo elétrico paralela à velocidade relativa não muda, enquanto a componente perpendicular é multiplicada por $\\gamma$ (quando não há campo magnético para misturar).",
    "$S'$ move-se na direção $x$, paralela a $\\vec{E}$: logo $E'=E$. Já $S''$ move-se na direção $y$, perpendicular a $\\vec{E}$: logo $E''=\\gamma E$. Intuitivamente, para $S''$ as placas sofrem contração na direção $y$, a densidade superficial de carga aumenta de $\\gamma$ e o campo acompanha.",
    "Portanto $E'/E=1$ e $E''/E=\\gamma$: **alternativa C**.",
  ],
  "2014009": [
    "I é verdadeira: em equilíbrio eletrostático, se houvesse diferença de potencial ao longo da superfície metálica, as cargas livres se moveriam; logo, a superfície é equipotencial.",
    "II é falsa: a carga induzida se concentra mais perto do objeto carregado, onde o campo é mais intenso — a distribuição não é uniforme.",
    "III é falsa: uma carga negativa se desloca espontaneamente para onde sua energia potencial $U=qV$ diminui; como $q<0$, isso significa ir para potencial maior, não menor.",
    "IV é verdadeira: no ponto médio entre $+q$ e $-q$, os potenciais se cancelam, $V=0$, igual ao do infinito; o trabalho $W=q_{teste}\\Delta V$ é nulo.",
    "São corretas somente I e IV: **alternativa D**.",
  ],
  "2014010": [
    "Pelo gráfico, os estados são $L=(p,V)$, $M=(p,4V)$ e $N=(4p,4V)$. Para o gás monoatômico, $\\Delta U=\\dfrac{3}{2}\\Delta(pV)$ em qualquer trecho, e o calor recebido é $Q=\\Delta U+W$.",
    "Em $LM$ (expansão isobárica): $W=p(4V-V)=3pV$ e $\\Delta U=\\dfrac{3}{2}p(3V)=\\dfrac{9pV}{2}$, logo o gás absorve $Q_{LM}=\\dfrac{15pV}{2}$.",
    "Em $MN$ (aquecimento isocórico): $W=0$ e $\\Delta U=\\dfrac{3}{2}(3p)(4V)=18pV$, todo absorvido como calor: $Q_{MN}=18pV$.",
    "Em $NL$, o gás volta pela diagonal comprimindo e esfriando (a temperatura cai monotonicamente, pois a reta passa pela origem, $p\\propto V$): aí ele só cede calor. Assim, o total absorvido é $Q_{1}=\\dfrac{15pV}{2}+18pV=\\dfrac{51pV}{2}$: **alternativa B**.",
  ],
  "2014011": [
    "Pense no fluxo magnético para cima através do anel (positivo, pela regra da mão direita, corresponde à corrente anti-horária vista de cima). Longe do ímã o fluxo é pequeno; ele cresce à medida que o anel desce em direção ao plano médio do ímã, onde é máximo, e volta a diminuir quando o anel passa para baixo, até o valor inicial na posição simétrica.",
    "Pela lei de Lenz, a corrente induzida tenta compensar a variação do fluxo: na descida, primeiro o fluxo para cima aumenta, gerando corrente horária (negativa); depois do plano médio, o fluxo diminui, gerando corrente anti-horária (positiva).",
    "Na subida de volta acontece o mesmo filme: o fluxo primeiro aumenta (corrente negativa) e depois diminui (corrente positiva), até zerar no repouso final. A sequência de sinais é, portanto, $-,+,-,+$, com a corrente nula no início, no plano médio e no fim.",
    "O gráfico com dois lobos negativos e dois positivos nessa ordem é o da **alternativa C**.",
  ],
  "2014012": [
    "Na alternativa D, o circuito é um $\\pi$: resistor de $8\\ \\Omega$ em derivação na entrada, $4\\ \\Omega$ em série no topo e $4\\ \\Omega$ em derivação na saída. Vamos testar os elementos da matriz um a um, sempre com a outra porta aberta.",
    "$z_{11}$ é a resistência vista da entrada com a saída aberta: os $8\\ \\Omega$ em paralelo com $4+4=8\\ \\Omega$ dão $z_{11}=4\\ \\Omega$. E $z_{22}$, vista da saída com a entrada aberta: $4\\ \\Omega$ em paralelo com $4+8=12\\ \\Omega$ dão $z_{22}=3\\ \\Omega$.",
    "Para $z_{21}=v_{2}/i_{1}$ com a saída aberta: a corrente que entra se divide igualmente entre os dois ramos de $8\\ \\Omega$, e a metade que vai pelo ramo série produz $v_{2}=4\\cdot(i_{1}/2)=2i_{1}$, ou seja, $z_{21}=2\\ \\Omega$ (e, por reciprocidade, $z_{12}=2\\ \\Omega$).",
    "Obtemos exatamente $\\begin{pmatrix}4\\ \\Omega & 2\\ \\Omega\\\\ 2\\ \\Omega & 3\\ \\Omega\\end{pmatrix}$: **alternativa D**.",
  ],
  "2014013": [
    "Primeiro, a velocidade da estrela de massa $m$: ela orbita o centro de massa a uma distância $r_{m}=\\dfrac{M}{M+m}d$, e a gravidade da companheira faz o papel de força centrípeta, $\\dfrac{GmM}{d^{2}}=\\dfrac{mv^{2}}{r_{m}}$.",
    "Substituindo $r_{m}$: $v^{2}=\\dfrac{GM}{d^{2}}\\cdot\\dfrac{Md}{M+m}=\\dfrac{GM^{2}}{d(M+m)}$. Repare que aparece $M^{2}$: estrela leve orbitando uma pesada anda rápido.",
    "Só a componente da velocidade ao longo da linha de visada produz efeito Doppler. Na posição da figura, a velocidade de $m$ é tangente à órbita (vertical, perpendicular ao raio), e a linha até a Terra faz ângulo $\\alpha$ com essa direção; a componente radial é $v\\cos\\alpha$.",
    "Para $v\\ll c$, $\\dfrac{|f-f_{0}|}{f_{0}}=\\dfrac{v\\cos\\alpha}{c}=\\sqrt{\\dfrac{GM^{2}\\cos^{2}\\alpha}{d(M+m)c^{2}}}$: **alternativa E**.",
  ],
  "2014014": [
    "Em $P$, equidistante dos três orifícios, as três ondas chegam em fase: é o máximo de intensidade. Se cada orifício contribui com amplitude $A_{0}$, a amplitude total é $3A_{0}$ e a intensidade, proporcional ao quadrado da amplitude, é $I\\propto 9A_{0}^{2}$.",
    "Tampando um orifício, restam duas amplitudes em fase: amplitude $2A_{0}$, intensidade proporcional a $4A_{0}^{2}$, ou seja, $\\dfrac{4}{9}$ da original.",
    "Tampando dois, sobra um só orifício: amplitude $A_{0}$, intensidade $\\dfrac{1}{9}$ da original. O ponto é que amplitudes se somam, mas intensidades vão com o quadrado — por isso as frações são quadrados perfeitos.",
    "As intensidades caem para $4/9$ e $1/9$ do valor inicial: **alternativa A**.",
  ],
  "2014015": [
    "'Degradação' aqui não significa perda de energia — a energia se conserva sempre (primeira lei). Significa perda de qualidade: energia organizada, como trabalho mecânico, pode virar calor integralmente, mas o caminho inverso é impossível.",
    "É exatamente o enunciado de Kelvin da segunda lei: nenhuma máquina operando em ciclo converte todo o calor absorvido em trabalho; sempre sobra calor rejeitado para a fonte fria.",
    "As demais ou são falsas (o calor flui espontaneamente do quente para o frio, não o contrário) ou apenas enunciam a conservação, sem falar dessa irreversibilidade.",
    "A justificativa é a impossibilidade de converter calor totalmente em trabalho: **alternativa E**.",
  ],
  "2014016": [
    "No referencial que gira com o cilindro, a superfície da água é uma equipotencial da soma do potencial gravitacional $gz$ com o potencial centrífugo $-\\dfrac{1}{2}\\omega^{2}r^{2}$: a superfície sobe para as bordas formando um paraboloide.",
    "Entre o centro ($r=0$) e a borda ($r=a$), a diferença de altura da superfície é $\\Delta z=\\dfrac{\\omega^{2}a^{2}}{2g}$: é o quanto a borda está acima do centro.",
    "No limite de transbordamento, a água na borda atinge o topo do cilindro, e a figura chama de $z$ exatamente essa diferença entre a borda e o centro. Logo, $z=\\dfrac{\\omega^{2}a^{2}}{2g}$.",
    "Igualando ao valor dado, $\\dfrac{\\omega^{2}a^{2}}{2g}=\\dfrac{h}{3}+\\dfrac{\\omega^{2}a^{2}}{4g}$, vem $\\dfrac{\\omega^{2}a^{2}}{4g}=\\dfrac{h}{3}$, ou seja, $\\omega=\\sqrt{\\dfrac{4gh}{3a^{2}}}$: **alternativa D**.",
  ],
  "2014017": [
    "I é falsa: durante a colisão, a articulação $P$ exerce um impulso externo sobre o disco (é ela que impede o disco de simplesmente transladar), então a quantidade de movimento total não se conserva. O que se conservaria, em torno de $P$, é o momento angular.",
    "II é falsa: o projétil se incrusta no disco — colisão perfeitamente inelástica — e parte da energia cinética vira deformação e calor, mesmo com $m\\ll M$.",
    "III é verdadeira: depois da colisão, só a gravidade realiza trabalho (a força em $P$ atua num ponto fixo), de modo que a energia mecânica do conjunto se conserva durante a oscilação, valendo o mesmo logo após a colisão, em $\\theta/2$ e no ângulo máximo $\\theta$.",
    "É verdadeira apenas a assertiva III: **alternativa E**.",
  ],
  "2014018": [
    "O campo no centro de uma espira é $B=\\dfrac{\\mu_{0}I}{2R}$: quanto menor o raio, maior a contribuição. Com correntes iguais, a espira interna manda no resultado, seguida da intermediária e depois da externa; os sentidos, lidos pelas setas à direita de cada figura (para cima = anti-horário), dizem se cada contribuição soma ou subtrai.",
    "Na figura (2), as três correntes têm o mesmo sentido: tudo soma, e $B_{2}$ é o maior. Na (1), justamente a espira interna, a de maior peso, está invertida contra as outras duas: o cancelamento é o mais forte e $B_{1}$ é o menor em magnitude.",
    "Entre (3) e (4): em (3) só a externa (menor contribuição) está invertida; em (4) é a intermediária que está invertida, subtraindo mais. Logo $B_{3}>B_{4}$.",
    "Juntando tudo: $B_{2}>B_{3}>B_{4}>B_{1}$: **alternativa C**.",
  ],
  "2014019": [
    "Do gráfico, a corrente satura em $10\\ \\mu\\text{A}$ e se anula na tensão de corte de $-2{,}5\\ \\text{V}$. Esse potencial de corte mede a energia cinética máxima dos fotoelétrons: $K_{max}=2{,}5\\ \\text{eV}$.",
    "Pela equação de Einstein, a energia de cada fóton é $hf=\\phi+K_{max}=4{,}1+2{,}5=6{,}6\\ \\text{eV}$.",
    "Na saturação, todo fóton gera um elétron coletado: o número de fótons por segundo é $I/e$, e a potência da radiação é $P=\\dfrac{I}{e}\\cdot hf=I\\cdot 6{,}6\\ \\text{V}=10\\ \\mu\\text{A}\\cdot 6{,}6\\ \\text{V}=66\\ \\mu\\text{W}$.",
    "Dividindo pela área da placa, $5{,}0\\ \\text{cm}^{2}$: intensidade $=66/5{,}0\\approx 13\\ \\mu\\text{W/cm}^{2}$: **alternativa A**.",
  ],
  "2014020": [
    "Ao descer a altura $d$, o fóton ganha energia potencial gravitacional como se tivesse massa $E/c^{2}$: $\\Delta E=\\dfrac{E}{c^{2}}gd$. Em termos relativos, $\\dfrac{\\Delta f}{f}=\\dfrac{\\Delta E}{E}=\\dfrac{gd}{c^{2}}$ — é o desvio para o azul gravitacional, pequeno demais para ressoar com os núcleos de baixo.",
    "Para compensar, a fonte se afasta, produzindo um desvio Doppler para o vermelho: com $v\\ll c$, a frequência emitida chega reduzida pelo fator $\\left(1-\\dfrac{v}{c}\\right)$, ou seja, $\\dfrac{\\Delta f}{f}=-\\dfrac{v}{c}$.",
    "A ressonância volta quando os dois desvios se cancelam: $\\dfrac{v}{c}=\\dfrac{gd}{c^{2}}$, donde $v=\\dfrac{gd}{c}$.",
    "A velocidade necessária é $v=gd/c$: **alternativa B**.",
  ],
  "2013001": [
    "Coloque a origem em $O$: o helicóptero está em $(0,vt)$ (subindo para o norte) e o avião em $(\\delta-ut,0)$ (vindo do leste para o oeste). A distância entre eles ao quadrado é $d^2=(\\delta-ut)^2+(vt)^2$.",
    "A ideia é achar o instante em que $d^2$ para de diminuir: derivando e igualando a zero, $-u(\\delta-ut)+v^2t=0$, ou seja, $t=\\dfrac{u\\delta}{u^2+v^2}$.",
    "Nesse instante, o avião já percorreu $ut=\\dfrac{u^2\\delta}{u^2+v^2}$ dos $\\delta$ iniciais, então sua distância até $O$ é $\\delta-ut=\\delta\\left(1-\\dfrac{u^2}{u^2+v^2}\\right)=\\dfrac{\\delta v^2}{u^2+v^2}$.",
    "As demais alternativas trocam $u$ e $v$ nessa conta (por exemplo, a distância mínima é $d=\\dfrac{\\delta v}{\\sqrt{u^2+v^2}}$, e não com $u$ no numerador). Logo, a distância do avião a $O$ no instante $t$ é $\\dfrac{\\delta v^2}{v^2+u^2}$: **alternativa C**.",
  ],
  "2013002": [
    "Antes do rompimento, o fio puxa o corpo para baixo e estica a mola de $b$. Cortado o fio, o corpo passa a oscilar em torno da posição de equilíbrio, onde o esticamento seria só o do peso, $mg/k$.",
    "A amplitude da oscilação é o quanto ele parte afastado desse equilíbrio: $A=b-\\dfrac{mg}{k}$. No ponto mais alto, ele sobe essa amplitude além do equilíbrio, e o esticamento da mola vira $\\dfrac{mg}{k}-A=\\dfrac{2mg}{k}-b$.",
    "Se $b$ for grande, esse valor fica negativo: a mola, fixada nas duas pontas, passa a estar comprimida e empurra o teto da caixa para cima com força $k\\left(b-\\dfrac{2mg}{k}\\right)=kb-2mg$.",
    "A caixa descola do piso quando esse empurrão para cima supera o peso dela: $kb-2mg>Mg$, isto é, $b>\\dfrac{(M+2m)g}{k}$: **alternativa B**.",
  ],
  "2013003": [
    "No experimento de Young, a franja brilhante de ordem $m$ fica a uma distância $y_m=\\dfrac{m\\lambda D}{d}$ do centro da tela: cada ordem a mais anda um espaçamento $\\lambda D/d$.",
    "No primeiro experimento (no ar), $y_m=\\dfrac{m\\lambda_1 D}{d}$. No segundo, a luz está na água: o comprimento de onda encurta pelo índice de refração, $\\lambda=\\lambda_2/n$, e a franja de ordem $M$ fica em $y_M=\\dfrac{M(\\lambda_2/n)D}{d}$.",
    "A distância entre as duas franjas é o módulo da diferença das posições: $|y_M-y_m|=\\left|\\dfrac{D}{d}\\left(\\dfrac{M\\lambda_2}{n}-m\\lambda_1\\right)\\right|$.",
    "Colocando tudo sobre o denominador $nd$, vem $\\left|D\\,\\dfrac{M\\lambda_2-mn\\lambda_1}{nd}\\right|$: **alternativa A**.",
  ],
  "2013004": [
    "Pela figura, os centros dos três cilindros formam um triângulo equilátero: as linhas que ligam o centro do cilindro de cima aos de baixo fazem $60^{\\circ}$ com a horizontal, e é nessas direções que agem os contatos $N_1$ (esquerda) e $N_2$ (direita) sobre ele.",
    "Para os três se moverem juntos com aceleração horizontal $a$, o cilindro de cima precisa de resultante $ma$ na horizontal e zero na vertical: $(N_1-N_2)\\cos 60^{\\circ}=ma$ e $(N_1+N_2)\\operatorname{sen}60^{\\circ}=mg$. Daí $N_1-N_2=2ma$ e $N_1+N_2=\\dfrac{2mg}{\\sqrt{3}}$, donde $N_2=\\dfrac{mg}{\\sqrt{3}}-ma$.",
    "O contato com o cilindro de baixo da direita só existe se $N_2\\ge 0$, o que dá o teto $a\\le \\dfrac{g}{\\sqrt{3}}$: acelerando demais, o cilindro de cima 'fica para trás' e perde esse apoio.",
    "Falta o contato entre os dois cilindros de baixo, $N_3$. No da direita, empurram para a direita $N_3$ e a componente horizontal do contato de cima, $N_2\\cos 60^{\\circ}=N_2/2$; logo $N_3+\\dfrac{N_2}{2}=ma$ e $N_3=\\dfrac{3ma}{2}-\\dfrac{mg}{2\\sqrt{3}}$. Exigir $N_3\\ge 0$ dá o piso $a\\ge\\dfrac{g}{3\\sqrt{3}}$: acelerando de menos, o cilindro de cima espreme os de baixo e os separa.",
    "Juntando piso e teto, $\\dfrac{g}{3\\sqrt{3}}\\le a\\le\\dfrac{g}{\\sqrt{3}}$: **alternativa A**.",
  ],
  "2013005": [
    "O truque é tomar os torques em relação ao centro $O$ da casca: as normais de contato são radiais, passam por $O$ e não produzem torque. Só os pesos podem girar o sistema, e no equilíbrio os torques deles se cancelam.",
    "A massa $m$ está na borda $P$, a uma distância horizontal $r$ à esquerda de $O$; seu peso produz torque de módulo $mgr$ num sentido. A massa $M$, em $Q$, produz torque oposto de módulo $Mg\\,x_Q$, sendo $x_Q$ a distância horizontal de $Q$ ao centro. O equilíbrio pede $mr=Mx_Q$.",
    "Falta achar $x_Q$ pela geometria da corda: $P$ e $Q$ estão sobre o círculo de raio $r$ e distam $L$, logo a barra faz um ângulo $\\alpha$ com a horizontal tal que $\\cos\\alpha=\\dfrac{L}{2r}$ (metade da corda sobre o raio). Assim, $Q$ está $L\\cos\\alpha=\\dfrac{L^2}{2r}$ à direita de $P$, ou seja, $x_Q=-r+\\dfrac{L^2}{2r}$.",
    "Substituindo em $m/M=x_Q/r$: $\\dfrac{m}{M}=\\dfrac{L^2-2r^2}{2r^2}$: **alternativa A**.",
  ],
  "2013006": [
    "Chame de $\\theta$ o ângulo de $F$ com a vertical (o ápice $P$). Como a corda abraça $90^{\\circ}$, $G$ está a $90^{\\circ}-\\theta$ da vertical, do outro lado. As alturas em relação ao centro $O$ são $r\\cos\\theta$ para $F$ e $r\\operatorname{sen}\\theta$ para $G$.",
    "As duas massas têm a mesma velocidade $v$ (corda inextensível). Conservando a energia desde o repouso em $\\theta=45^{\\circ}$, onde as duas alturas valem $r/\\sqrt{2}$: $mv^2+mgr(\\cos\\theta+\\operatorname{sen}\\theta)=mgr\\sqrt{2}$, ou seja, $v^2=gr\\left(\\sqrt{2}-\\cos\\theta-\\operatorname{sen}\\theta\\right)$.",
    "Para $F$, quem aponta para o centro é a componente radial do peso menos a normal (a tração é tangencial): $\\dfrac{mv^2}{r}=mg\\cos\\theta-N$. Perder o contato é $N=0$, isto é, $v^2=gr\\cos\\theta$.",
    "Igualando as duas expressões de $v^2$: $\\cos\\theta=\\sqrt{2}-\\cos\\theta-\\operatorname{sen}\\theta$, donde $2\\cos\\theta+\\operatorname{sen}\\theta=\\sqrt{2}$: **alternativa D**.",
  ],
  "2013007": [
    "A parede é lisa, então ela só mexe na componente horizontal da velocidade: a vertical continua sendo a de um lançamento comum, e o tempo total até a bola voltar à altura do lançamento é $T=\\dfrac{2v_0\\operatorname{sen}\\alpha}{g}$.",
    "Na ida, a bola cobre a distância $d$ até a parede com velocidade horizontal $v_0\\cos\\alpha$, levando $t_1=\\dfrac{d}{v_0\\cos\\alpha}$. Na volta, a velocidade horizontal é $e\\,v_0\\cos\\alpha$ (restituição $e$), e o retorno leva $t_2=\\dfrac{d}{e\\,v_0\\cos\\alpha}$.",
    "Somando os dois trechos e igualando ao tempo total: $\\dfrac{d}{v_0\\cos\\alpha}\\left(1+\\dfrac{1}{e}\\right)=\\dfrac{2v_0\\operatorname{sen}\\alpha}{g}$, ou seja, $1+\\dfrac{1}{e}=\\dfrac{v_0^2\\operatorname{sen}2\\alpha}{gd}$.",
    "Isolando $e$: $\\dfrac{1}{e}=\\dfrac{v_0^2\\operatorname{sen}2\\alpha-gd}{gd}$, logo $e=\\dfrac{gd}{v_0^2\\operatorname{sen}2\\alpha-gd}$: **alternativa A**.",
  ],
  "2013008": [
    "Não há força externa, então o momento total continua zero: cilindro e êmbolo recuam em sentidos opostos com $m_c v_c=m_e v_e$, ou seja, $v_e=\\dfrac{m_c}{m_e}v_c$.",
    "A expansão é adiabática ($Q=0$), então, pela primeira lei, a energia interna que o gás perde é exatamente o trabalho que ele realiza — e esse trabalho vira energia cinética do cilindro e do êmbolo (a do gás é desprezível, pois $m_g$ é muito menor).",
    "Somando as energias cinéticas: $K=\\tfrac{1}{2}m_c v_c^2+\\tfrac{1}{2}m_e v_e^2=\\tfrac{1}{2}m_c v_c^2\\left(1+\\dfrac{m_c}{m_e}\\right)=\\dfrac{m_c(m_e+m_c)v_c^2}{2m_e}$.",
    "Portanto $\\Delta U=-K=-\\dfrac{m_c(m_e+m_c)v_c^2}{2m_e}$ (o sinal negativo é o gás esfriando ao expandir; $P$, $V$ e $\\gamma$ são distrações): **alternativa C**.",
  ],
  "2013009": [
    "Com $\\tan\\theta=3/4$, temos $\\operatorname{sen}\\theta=3/5$ e $\\cos\\theta=4/5$. Ao percorrer $15\\ \\text{m}$ sobre a rampa, o corpo desce $15\\cdot\\tfrac{3}{5}=9\\ \\text{m}$ de altura.",
    "Chame de $u$ a velocidade do corpo em relação à rampa e de $V$ a velocidade de recuo da rampa. Na horizontal não há força externa, então o momento se conserva: $m\\,u\\cos\\theta=(M+m)V$, isto é, $80\\cdot u\\cdot\\tfrac{4}{5}=200V$, donde $V=0{,}32\\,u$.",
    "Em relação ao piso, o corpo tem componentes $u\\cos\\theta-V=0{,}48\\,u$ na horizontal e $u\\operatorname{sen}\\theta=0{,}60\\,u$ na vertical. A energia potencial perdida, $mgh=80\\cdot 10\\cdot 9=7200\\ \\text{J}$, vira energia cinética dos dois: $7200=\\tfrac{1}{2}\\cdot 120\\,V^2+\\tfrac{1}{2}\\cdot 80\\left[(0{,}48u)^2+(0{,}60u)^2\\right]$.",
    "Substituindo $V=0{,}32u$, a conta fecha em $u\\approx 15{,}6\\ \\text{m/s}$ e $V=0{,}32\\cdot 15{,}6\\approx 5{,}0\\ \\text{m/s}$: **alternativa C**.",
  ],
  "2013010": [
    "O óleo que vaza é substituído por ar na parte de cima da embalagem. Como óleo (embaixo) e ar (em cima) ficam lado a lado entre as placas, eles formam dois capacitores em paralelo, cada um com sua fração da área $L^2$.",
    "Se vazou uma fração $f$ do volume, o ar ocupa a fração $f$ da área e o óleo, $1-f$. A capacitância fica $C=\\dfrac{\\varepsilon_0 L^2}{d}\\left[\\kappa_{\\text{óleo}}(1-f)+\\kappa_{\\text{ar}}f\\right]$, enquanto a embalagem cheia daria $C_0=\\dfrac{\\varepsilon_0 L^2}{d}\\kappa_{\\text{óleo}}$.",
    "Dividindo uma pela outra, com $\\kappa_{\\text{óleo}}=2$ e $\\kappa_{\\text{ar}}=1$: $\\dfrac{C}{C_0}=\\dfrac{2(1-f)+f}{2}=1-\\dfrac{f}{2}$.",
    "Como a medida é $C=\\tfrac{3}{4}C_0$, temos $1-\\dfrac{f}{2}=\\dfrac{3}{4}$, donde $f=\\dfrac{1}{2}$, ou seja, vazaram $50\\%$ do óleo: **alternativa B**.",
  ],
  "2013011": [
    "Mesmo sem um indutor desenhado, qualquer circuito fechado tem autoindutância: a corrente cria um fluxo magnético através da própria espira do circuito, e variar a corrente varia esse fluxo.",
    "Ao fechar a chave, a corrente sai do zero e cresce; essa variação induz uma f.e.m. autoinduzida que se opõe ao crescimento — a afirmação I é correta, e é o caso particular da III: há autoindução sempre que a corrente varia no tempo.",
    "Depois de muito tempo, a corrente estabiliza em $\\varepsilon/R$, a variação cessa ($di/dt=0$) e com ela a f.e.m. autoinduzida — a afirmação II também é correta.",
    "As três afirmações são corretas: **alternativa E**.",
  ],
  "2013012": [
    "Um prisma de ângulo pequeno desvia o raio de $\\delta\\approx(n-1)A$, sempre em direção à base. Aqui, $\\delta=(1{,}5-1)\\cdot 4^{\\circ}=2^{\\circ}$: o raio chega ao espelho descendo $2^{\\circ}$ abaixo da horizontal, como mostra a figura.",
    "No espelho vertical, ele reflete simetricamente, saindo para a esquerda também $2^{\\circ}$ abaixo da horizontal. Para o raio refletido voltar paralelo ao incidente no prisma, ele precisa ficar exatamente horizontal: é preciso girar o raio refletido de $2^{\\circ}$.",
    "Girar o espelho de um ângulo $\\varphi$ gira o raio refletido de $2\\varphi$, no mesmo sentido. Logo, basta $\\varphi=1^{\\circ}$, e o sentido que levanta o raio refletido até a horizontal é o horário.",
    "Portanto, $1^{\\circ}$ no sentido horário: **alternativa D**.",
  ],
  "2013013": [
    "É interferência em filme fino: parte da micro-onda reflete na face da frente do prato e parte atravessa, reflete na face de trás e volta. Para a reflexão total ser máxima, as duas ondas refletidas precisam chegar em fase.",
    "Na primeira reflexão (ar para plástico, índice maior) há inversão de fase de meio comprimento de onda; na segunda (plástico para ar), não. Por isso, a condição de máximo já é satisfeita com a menor espessura de um quarto de onda no material: $t=\\dfrac{\\lambda}{4n}$.",
    "No ar, $\\lambda=\\dfrac{c}{f}=\\dfrac{3\\times 10^{8}}{2{,}5\\times 10^{9}}=0{,}12\\ \\text{m}=12\\ \\text{cm}$. Então $t=\\dfrac{12}{4\\cdot 1{,}5}=2{,}0\\ \\text{cm}$.",
    "A mínima espessura de máxima reflexão é $2{,}0\\ \\text{cm}$: **alternativa B**.",
  ],
  "2013014": [
    "O caminho mais curto é dar nome aos potenciais. Tome como zero o nó inferior central (embaixo de $\\varepsilon_2$). Como $\\varepsilon_2=10\\ \\text{V}$ com o polo positivo para cima, o nó central (acima de $\\varepsilon_2$) está a $10\\ \\text{V}$; e $\\varepsilon_1=30\\ \\text{V}$, com o polo positivo à esquerda, põe toda a lateral esquerda a $10+30=40\\ \\text{V}$.",
    "Chame de $V$ o potencial da lateral direita. As correntes indicadas saem dele ou chegam nele pelos três resistores ligados a esse lado: $i_1=\\dfrac{40-V}{R}$ (chegando pelo resistor de cima), $i_2=\\dfrac{V-10}{R}$ (saindo pelo resistor do meio) e $i_3=\\dfrac{V-0}{R}$ (saindo pelo resistor de baixo).",
    "Pela lei dos nós, o que chega é o que sai: $i_1=i_2+i_3$, ou seja, $40-V=(V-10)+V$, donde $V=\\dfrac{50}{3}\\ \\text{V}$. Com $R=10\\ \\Omega$: $i_1=\\dfrac{40-50/3}{10}=\\dfrac{7}{3}\\ \\text{A}$, $i_2=\\dfrac{50/3-10}{10}=\\dfrac{2}{3}\\ \\text{A}$ e $i_3=\\dfrac{50/3}{10}=\\dfrac{5}{3}\\ \\text{A}$.",
    "A corrente $i_4$ desce pela lateral esquerda e atravessa o resistor inferior esquerdo, entre $40\\ \\text{V}$ e $0\\ \\text{V}$: $i_4=\\dfrac{40}{10}=4\\ \\text{A}$. Logo, $i_1,i_2,i_3,i_4$ valem $\\dfrac{7}{3},\\ \\dfrac{2}{3},\\ \\dfrac{5}{3}$ e $4$ ampères: **alternativa B**.",
  ],
  "2013015": [
    "A carga central negativa, de módulo $q$, induz carga $+q$ na superfície interna da primeira casca (raio $a$) e, como ela estava descarregada, $-q$ na sua superfície externa (raio $b$). O mesmo se repete na segunda casca: $+q$ em $c$ e $-q$ em $d$ — a carga na superfície de raio $d$ é negativa.",
    "Entre as cascas ($b<r<c$), a carga envolvida por uma superfície gaussiana é $-q$ (a central mais a primeira casca, que é neutra), então o campo aponta para dentro, em direção ao centro.",
    "Andar para fora, de $b$ até $c$, é andar contra o campo, e isso aumenta o potencial: $V(c)>V(b)$. Como cada casca condutora é equipotencial, $V(d)=V(c)$, logo $V(b)<V(d)$.",
    "Portanto, $V(b)<V(d)$ e a carga em $d$ é negativa: **alternativa E**.",
  ],
  "2013016": [
    "A esfera está metade no líquido $A$ (em cima, $\\rho_A=4\\rho$) e metade no $B$ (embaixo, $\\rho_B=6\\rho$), conforme a figura. O empuxo total é a soma dos dois meios empuxos: $E=\\dfrac{V}{2}(4\\rho)g+\\dfrac{V}{2}(6\\rho)g=5\\rho Vg$.",
    "Como a massa da esfera é $m=\\rho V$, o empuxo vale $E=5mg$, cinco vezes o peso. Sem a mola, a esfera subiria com força resultante $4mg$ para cima.",
    "No equilíbrio, a mola — presa embaixo da esfera e no fundo do recipiente — precisa segurar a esfera puxando-a para baixo com $4mg$: $kx=4mg$.",
    "Com $m=5\\ \\text{kg}$ e $k=800\\ \\text{N/m}$: $x=\\dfrac{4\\cdot 5\\cdot 10}{800}=\\dfrac{200}{800}=\\dfrac{1}{4}\\ \\text{m}$: **alternativa D**.",
  ],
  "2013017": [
    "O exemplo do texto é um processo que só anda num sentido: o corpo quente e o frio igualam a temperatura, mas o corpo uniforme nunca se separa sozinho em parte quente e parte fria, embora isso não violasse a conservação da energia.",
    "Essa irreversibilidade é a marca da segunda lei da termodinâmica: nos processos macroscópicos espontâneos, a entropia do sistema isolado nunca diminui — é ela que define a 'seta do tempo' de Eddington.",
    "As leis de Newton e as conservações de energia e de momento valem igualmente para o filme rodado ao contrário, e a lei zero só define o equilíbrio térmico. Quem traduz a direcionalidade do tempo é a segunda lei da termodinâmica: **alternativa C**.",
  ],
  "2013018": [
    "Cuidado com o sinal: $E_1$ é negativo. A energia de ionização do hidrogênio é $-E_1$, então a função trabalho, metade dela, é $\\phi=-\\dfrac{E_1}{2}$ — a afirmação II é correta.",
    "O fóton emitido na transição de $n$ para o fundamental carrega $h\\nu=E_n-E_1=\\dfrac{E_1}{n^2}-E_1$. Pela equação de Einstein, a energia cinética máxima do elétron ejetado é $E_C=h\\nu-\\phi=\\dfrac{E_1}{n^2}-E_1+\\dfrac{E_1}{2}=\\dfrac{E_1}{n^2}-\\dfrac{E_1}{2}$ — a afirmação I também é correta.",
    "E, como $E_C=h\\nu-\\phi$, aumentar a frequência da luz (acima da mínima de emissão) aumenta na mesma medida a energia cinética máxima — a afirmação III é a própria leitura da equação de Einstein.",
    "Todas as afirmações são corretas: **alternativa E**.",
  ],
  "2013019": [
    "Pela figura, os fios são horizontais, um acima e outro abaixo da espira. No centro, o fio de cima (corrente $i_1$ para a direita) produz campo entrando no papel, e o de baixo (corrente $i_2$ para a esquerda) também produz campo entrando no papel: os dois se somam.",
    "Cada fio está a $2R$ do centro, então o campo dos dois juntos é $B_{\\text{fios}}=\\dfrac{\\mu_0 i_1}{2\\pi(2R)}+\\dfrac{\\mu_0 i_2}{2\\pi(2R)}=\\dfrac{\\mu_0(i_1+i_2)}{4\\pi R}$, entrando no papel. O campo da espira no centro vale $B_{\\text{espira}}=\\dfrac{\\mu_0 i}{2R}$, no sentido dado pela regra da mão direita.",
    "Para o módulo do resultante continuar o mesmo de antes (só a espira), o campo dos fios precisa ser o dobro do da espira e oposto a ele: o resultante fica com o mesmo módulo, mas invertido. Ou seja, $\\dfrac{\\mu_0(i_1+i_2)}{4\\pi R}=2\\cdot\\dfrac{\\mu_0 i}{2R}$, donde $i=\\dfrac{i_1+i_2}{4\\pi}$.",
    "E, para o campo da espira apontar para fora do papel, contrário ao dos fios, a corrente nela deve ser anti-horária. Logo, $i=\\dfrac{i_1+i_2}{4\\pi}$, sentido anti-horário: **alternativa D**.",
  ],
  "2013020": [
    "No apogeu a lua está a $a+e$ do planeta e no perigeu, a $a-e$. A energia mecânica é a mesma nos dois pontos: $\\tfrac{1}{2}mv^2-\\dfrac{GMm}{a+e}=\\tfrac{1}{2}mv'^2-\\dfrac{GMm}{a-e}$.",
    "A lei das áreas amarra as velocidades: $v'(a-e)=v(a+e)$. Substituindo $v'=v\\dfrac{a+e}{a-e}$ na igualdade das energias e simplificando, sai $v^2=\\dfrac{GM(a-e)}{a(a+e)}$.",
    "Agora calcule a energia no apogeu: $E=\\tfrac{1}{2}m\\cdot\\dfrac{GM(a-e)}{a(a+e)}-\\dfrac{GMm}{a+e}=\\dfrac{GMm}{a+e}\\left(\\dfrac{a-e}{2a}-1\\right)=-\\dfrac{GMm}{2a}$.",
    "A energia da órbita elíptica só depende do semieixo maior: $E=-\\dfrac{GMm}{2a}$: **alternativa A**.",
  ],
  "2012001": [
    "Isole $E$ na relação dada: de $v=\\sqrt{Ea/\\rho}$ vem $v^2=Ea/\\rho$, ou seja, $E=\\rho v^2/a$. Como $a$ é adimensional, ele não altera a dimensão.",
    "Agora monte as unidades: massa específica é $\\mathrm{kg/m^3}$ e $v^2$ é $\\mathrm{m^2/s^2}$; multiplicando, sobra $\\mathrm{kg/(m\\cdot s^2)}$.",
    "Reconheça essa unidade: $\\mathrm{N=kg\\cdot m/s^2}$, logo $\\mathrm{kg/(m\\cdot s^2)=N/m^2}$, unidade de pressão — faz sentido para um módulo de elasticidade: **alternativa B**",
  ],
  "2012002": [
    "Na subida, o atrito ajuda o peso a frear: ao longo da rampa, a desaceleração é $a_s=g(\\operatorname{sen}\\theta+\\mu\\cos\\theta)$. Na descida, o atrito passa a segurar o carrinho, e a aceleração é $a_d=g(\\operatorname{sen}\\theta-\\mu\\cos\\theta)$.",
    "A distância percorrida é a mesma nos dois trechos. Na subida ela é $\\tfrac12 a_s t_s^2$; na descida, partindo do repouso no topo, é $\\tfrac12 a_d t_d^2$. Igualando, $a_s t_s^2=a_d t_d^2$.",
    "Daí $\\dfrac{t_d}{t_s}=\\sqrt{\\dfrac{a_s}{a_d}}=\\sqrt{\\dfrac{\\operatorname{sen}\\theta+\\mu\\cos\\theta}{\\operatorname{sen}\\theta-\\mu\\cos\\theta}}$; dividindo numerador e denominador por $\\cos\\theta$, aparece $\\tan\\theta$.",
    "O tempo total é $t=t_s+t_d$, então $\\dfrac{t}{t_s}=1+\\dfrac{t_d}{t_s}=1+\\sqrt{\\dfrac{\\tan\\theta+\\mu}{|\\tan\\theta-\\mu|}}$: **alternativa B**",
  ],
  "2012003": [
    "No referencial do elevador que acelera para cima, tudo fica 'mais pesado': é como se a gravidade fosse $g+a$. É esse o peso aparente que estica as molas.",
    "Pela figura, a mola de baixo ($k_2$) sustenta só $m_2$: $k_2x=m_2(g+a)$, logo $x=\\dfrac{m_2(g+a)}{k_2}$.",
    "A mola de cima ($k_1$) sustenta as duas massas: $k_1y=(m_1+m_2)(g+a)$, logo $y=\\dfrac{(m_1+m_2)(g+a)}{k_1}$. O comprimento natural $\\ell$ não entra, pois $x$ e $y$ já são as deformações.",
    "Subtraindo e colocando no denominador comum: $y-x=(g+a)\\left[\\dfrac{m_1+m_2}{k_1}-\\dfrac{m_2}{k_2}\\right]=\\dfrac{[(k_2-k_1)m_2+k_2m_1](g+a)}{k_1k_2}$: **alternativa C**",
  ],
  "2012004": [
    "Sem atrito, a quantidade de movimento horizontal se conserva. Antes do disparo tudo está parado; depois, o projétil segue com velocidade $v$ e o atirador, de massa $M-m$, recua com velocidade $u$: $mv=(M-m)u$, ou seja, $u=\\dfrac{mv}{M-m}$.",
    "O projétil leva $d/v$ para atingir o alvo. Nesse tempo o atirador se afastou $u\\cdot d/v$, de modo que o som do impacto precisa vencer a distância $d+ud/v$.",
    "Mas o atirador continua fugindo do som: a velocidade de aproximação entre a frente sonora e ele é $v_s-u$. O tempo do retorno é $\\dfrac{d+ud/v}{v_s-u}$, e o tempo total é $\\dfrac{d}{v}+\\dfrac{d+ud/v}{v_s-u}=\\dfrac{d}{v}\\cdot\\dfrac{v_s+v}{v_s-u}$.",
    "Substituindo $u=\\dfrac{mv}{M-m}$, tem-se $v_s-u=\\dfrac{Mv_s-m(v_s+v)}{M-m}$, e o tempo total fica $\\dfrac{d(v_s+v)(M-m)}{v[Mv_s-m(v_s+v)]}$: **alternativa A**",
  ],
  "2012005": [
    "Pense no gerador como uma fonte ideal em série com sua resistência interna $r$. A potência útil entregue à carga $R$ é máxima quando $R=r$ — é o casamento de impedâncias.",
    "O enunciado diz que isso ocorre com a resistência mínima, $R=50\\ \\Omega$. Logo a resistência interna do gerador é $r=50\\ \\Omega$.",
    "Rendimento é a fração da potência total que vai para a carga: $\\eta=\\dfrac{R}{R+r}$. Com a resistência máxima, $R=150\\ \\Omega$: $\\eta=\\dfrac{150}{150+50}=\\dfrac{150}{200}=0{,}75$: **alternativa D**",
  ],
  "2012006": [
    "A esfera descreve um círculo horizontal de raio $d$. Sobre ela atuam o peso, vertical, e a normal da superfície cônica, perpendicular a ela — como a superfície faz ângulo $\\theta$ com a horizontal, a normal faz ângulo $\\theta$ com a vertical.",
    "Na vertical não há aceleração: a componente vertical da normal equilibra o peso, $N\\cos\\theta=mg$.",
    "Na horizontal, a componente da normal aponta para o eixo e faz o papel de força centrípeta: $N\\operatorname{sen}\\theta=m\\omega^2d$.",
    "Dividindo as duas equações, $N$ e $m$ cancelam: $\\tan\\theta=\\dfrac{\\omega^2d}{g}$, ou seja, $\\omega=\\sqrt{\\dfrac{g\\tan\\theta}{d}}$. Como $T=2\\pi/\\omega$, vem $T=2\\pi\\sqrt{\\dfrac{d}{g\\tan\\theta}}$: **alternativa C**",
  ],
  "2012007": [
    "No instante em que o sistema é solto, a mola comprimida de $x$ empurra o bloco para um lado e o carrinho para o outro, com força $kx$ em cada um — ação e reação.",
    "Em relação ao solo, o bloco acelera com $kx/m$ e o carrinho com $kx/M$, em sentidos opostos.",
    "A aceleração do bloco em relação ao carrinho soma os dois módulos, pois eles se afastam um do outro: $a_{\\text{rel}}=\\dfrac{kx}{m}+\\dfrac{kx}{M}=kx\\dfrac{M+m}{mM}$: **alternativa E**",
  ],
  "2012008": [
    "Potência constante significa energia entregue em ritmo constante: em um tempo $t$, o dispositivo fornece $Pt$, e tudo vira energia cinética do corpo, que partiu do repouso.",
    "Logo $Pt=\\tfrac12mv^2$, isto é, $v^2=\\dfrac{2P}{m}t$: o quadrado da velocidade é proporcional ao tempo.",
    "Confira as outras: a aceleração $a=P/(mv)$ diminui com o tempo, a força também, e a taxa de variação da energia cinética é a própria potência, constante. Portanto: **alternativa C**",
  ],
  "2012009": [
    "A energia do impacto é a energia potencial gravitacional que o asteroide perde caindo do infinito até a superfície: $E=\\dfrac{GMm}{R}$. Como $g=GM/R^2$, isso é o mesmo que $E=mgR$, com $g=10\\ \\mathrm{m/s^2}$ e $R=6{,}4\\times10^6\\ \\mathrm{m}$.",
    "A massa do asteroide: raio de $1\\ \\mathrm{km}$, volume $\\tfrac43\\pi(10^3)^3\\approx4{,}2\\times10^9\\ \\mathrm{m^3}$; com a massa específica do ferro, $8000\\ \\mathrm{kg/m^3}$, vem $m\\approx3{,}4\\times10^{13}\\ \\mathrm{kg}$.",
    "Então $E\\approx3{,}4\\times10^{13}\\cdot10\\cdot6{,}4\\times10^6\\approx2{,}1\\times10^{21}\\ \\mathrm{J}$.",
    "Uma bomba de $10$ megatons libera $10^7$ toneladas de TNT, ou seja, $10^7\\cdot4{,}0\\times10^9=4{,}0\\times10^{16}\\ \\mathrm{J}$. Dividindo, $\\dfrac{2{,}1\\times10^{21}}{4{,}0\\times10^{16}}\\approx5\\times10^4$ bombas: **alternativa D**",
  ],
  "2012010": [
    "As duas estrelas estão sempre em lados opostos do centro de massa, ligadas pela mesma reta que gira: por isso completam a volta juntas, com o mesmo período. Para a estrela 1, a gravidade da outra fornece a centrípeta: $\\dfrac{Gm_1m_2}{d^2}=m_1\\omega^2r_1$, com $r_1=\\dfrac{m_2}{m_1+m_2}d$.",
    "Substituindo $r_1$, as massas individuais se combinam e sobra $\\omega^2=\\dfrac{G(m_1+m_2)}{d^3}$: o período depende só da distância $d$, da massa total e de $G$. A afirmação I é verdadeira.",
    "Já a área varrida por unidade de tempo por cada raio vetor é $\\tfrac12r^2\\omega$. Como $r_1\\ne r_2$ quando as massas são diferentes (a estrela mais leve fica mais longe do CM), as áreas varridas no mesmo $\\Delta t$ não são iguais em geral. A afirmação II é falsa.",
    "Apenas a I é verdadeira: **alternativa B**",
  ],
  "2012011": [
    "A esfera pendurada é um pêndulo simples de comprimento $L=40\\ \\mathrm{cm}=0{,}40\\ \\mathrm{m}$, e o cilindro oscilando na horizontal funciona como um excitador periódico desse pêndulo.",
    "A amplitude das oscilações da esfera é máxima na ressonância, quando a frequência do excitador iguala a frequência natural do pêndulo.",
    "A frequência natural é $f=\\dfrac{1}{2\\pi}\\sqrt{\\dfrac{g}{L}}=\\dfrac{1}{2\\pi}\\sqrt{\\dfrac{10}{0{,}40}}=\\dfrac{5}{2\\pi}\\approx0{,}80\\ \\mathrm{Hz}$: **alternativa B**",
  ],
  "2012012": [
    "Pela figura, um braço do tubo está sob vácuo e o outro ligado ao recipiente com ar: quem sustenta a coluna de altura $h$ é a pressão do ar, $p=\\rho gh$ com o elevador em repouso.",
    "Com o elevador acelerando para cima, no referencial dele a gravidade efetiva vira $g+a$, e o equilíbrio passa a ser $p=\\rho(g+a)h'$. Como o tubo é fino e o recipiente tem volume $V$ bem maior, a pressão do ar praticamente não muda (temperatura constante).",
    "Cada nível se desloca $1{,}0\\ \\mathrm{cm}$ — um sobe e o outro desce —, de modo que a diferença de altura cai de $10\\ \\mathrm{cm}$ para $h'=8\\ \\mathrm{cm}$.",
    "Igualando as pressões: $gh=(g+a)h'$, ou seja, $10\\cdot10=(10+a)\\cdot8$, donde $80+8a=100$ e $a=2{,}5\\ \\mathrm{m/s^2}$: **alternativa E**",
  ],
  "2012013": [
    "Pela figura, os dois resistores de $0{,}50\\ \\Omega$ estão em série com a fonte de $100\\ \\mathrm{V}$: a resistência total é $1{,}0\\ \\Omega$ e a corrente é $i=100/1{,}0=100\\ \\mathrm{A}$.",
    "Só o resistor imerso aquece a água. A potência que ele dissipa é $P=i^2R=100^2\\cdot0{,}50=5000\\ \\mathrm{W}=5{,}0\\ \\mathrm{kJ/s}$.",
    "O calor necessário tem duas etapas: aquecer os $2{,}0\\ \\mathrm{kg}$ de $20^\\circ\\mathrm{C}$ a $100^\\circ\\mathrm{C}$, $Q_1=2{,}0\\cdot4{,}18\\cdot80\\approx669\\ \\mathrm{kJ}$, e vaporizar $1{,}0\\ \\mathrm{kg}$, $Q_2=1{,}0\\cdot2230=2230\\ \\mathrm{kJ}$. Total: $\\approx2899\\ \\mathrm{kJ}$.",
    "O tempo é $t=\\dfrac{2899\\ \\mathrm{kJ}}{5{,}0\\ \\mathrm{kJ/s}}\\approx580\\ \\mathrm{s}$: **alternativa E**",
  ],
  "2012014": [
    "As duas ondas têm o mesmo $\\lambda$ e a mesma frequência; o que decide a fase num ponto $P=(x_P,y_P)$ é a diferença de caminho: a onda circular percorreu $r=\\sqrt{x_P^2+y_P^2}$ desde a origem, e a plana, $x_P$. A diferença de fase é $\\Delta\\varphi=2\\pi\\dfrac{r-x_P}{\\lambda}$.",
    "Oposição de fase significa diferença de caminho igual a um número ímpar de meios comprimentos de onda: $r-x_P=\\left(n+\\tfrac12\\right)\\lambda$, com $n$ inteiro não negativo na região considerada.",
    "Chamando essa diferença de $\\delta=\\left(n+\\tfrac12\\right)\\lambda$, tem-se $r=x_P+\\delta$. Elevando ao quadrado: $x_P^2+y_P^2=x_P^2+2\\delta x_P+\\delta^2$, logo $x_P=\\dfrac{y_P^2-\\delta^2}{2\\delta}=\\dfrac{y_P^2}{2\\delta}-\\dfrac{\\delta}{2}$.",
    "Substituindo $\\delta$: $x_P=\\dfrac{y_P^2}{(2n+1)\\lambda}-\\dfrac{(n+1/2)\\lambda}{2}$, que é a posição indicada: **alternativa D**",
  ],
  "2012015": [
    "Sem as placas metálicas, a capacitância seria $C_0=\\dfrac{\\varepsilon_0A}{3h}$, com separação $3h$ entre as armaduras.",
    "Dentro de um metal em equilíbrio eletrostático o campo é nulo: as duas placas inseridas, cada uma de espessura $h$, são regiões 'mortas' onde não há queda de potencial. Pela figura, elas ocupam $2h$ dos $3h$ de separação.",
    "Sobra apenas $3h-2h=h$ de espaço com campo entre as armaduras, como se a distância efetiva fosse $h$: $C=\\dfrac{\\varepsilon_0A}{h}=3\\cdot\\dfrac{\\varepsilon_0A}{3h}=3C_0$.",
    "Como $2C_0<3C_0<4C_0$, vale $2C_0<C<4C_0$: **alternativa E**",
  ],
  "2012016": [
    "Pela figura, o campo $\\vec E$ aponta para baixo e a carga $Q$ é positiva, logo a força coulombiana é para baixo e a força $\\vec F$, igual e contrária, aponta para cima, com módulo $F=QE=4\\cdot20=80\\ \\mathrm{N}$.",
    "Calcule o trabalho lado a lado do quadrado de lado $L=1\\ \\mathrm{m}$: de 1 para 2 o deslocamento é horizontal, perpendicular a $\\vec F$, trabalho nulo; de 2 para 3 é para cima, a favor de $\\vec F$: $W_{23}=+80\\cdot1=+80\\ \\mathrm{J}$; de 3 para 4, nulo; de 4 para 1, para baixo, contra $\\vec F$: $W_{41}=-80\\ \\mathrm{J}$.",
    "Confira as afirmações: I — $W_{12}=0$ e o trabalho no caminho fechado também é $0+80+0-80=0$, iguais; II — $W_{23}=80\\ \\mathrm{J}$ é maior que $W_{12}=0$; III — $W_{23}+W_{41}=80-80=0$. As três são corretas: **alternativa A**",
  ],
  "2012017": [
    "O fluxo energético total que atravessa a base do cone é iluminamento vezes área: $\\Phi=H_AA$. Como a fonte está no vértice, esse mesmo fluxo atravessa qualquer seção que corte o cone por inteiro, inclusive a seção inclinada.",
    "A seção forma $30^\\circ$ com a base e sua projeção vertical sobre a base tem área $S$. Projetar encolhe a área pelo cosseno do ângulo, $S=A_{\\text{seção}}\\cos30^\\circ$, logo a área real da seção é $A_{\\text{seção}}=\\dfrac{S}{\\cos30^\\circ}=\\dfrac{2S}{\\sqrt3}$.",
    "O iluminamento na seção é o fluxo dividido pela área real: $H=\\dfrac{\\Phi}{A_{\\text{seção}}}=\\dfrac{H_AA}{2S/\\sqrt3}=\\dfrac{\\sqrt3\\,AH_A}{2S}$: **alternativa D**",
  ],
  "2012018": [
    "Numa ponte de Wheatstone balanceada, o galvanômetro não é percorrido por corrente e vale a igualdade dos produtos dos resistores opostos. Pela figura, $R_1$ é oposto a $R_x$ e $R_3$ é oposto a $R_2$, logo $R_1R_x=R_2R_3$, ou seja, $R_1=\\dfrac{R_2R_3}{R_x}=\\dfrac{20\\cdot15}{R_x}=\\dfrac{300}{R_x}$.",
    "Agora a faixa do piezorresistor: com $1\\ \\mathrm{atm}=10^5\\ \\mathrm{Pa}$, a pressão vai de $0{,}10\\ \\mathrm{atm}=10^4\\ \\mathrm{Pa}$ a $1{,}0\\ \\mathrm{atm}=10^5\\ \\mathrm{Pa}$. Então $R_x=kp+10$ vai de $2{,}0\\times10^{-4}\\cdot10^4+10=12\\ \\Omega$ a $2{,}0\\times10^{-4}\\cdot10^5+10=30\\ \\Omega$.",
    "Como $R_1=300/R_x$, o maior $R_1$ corresponde ao menor $R_x$: $R_{1,\\text{máx}}=300/12=25\\ \\Omega$; e o menor, ao maior $R_x$: $R_{1,\\text{mín}}=300/30=10\\ \\Omega$.",
    "A faixa de balanceamento é de $R_{1,\\text{mín}}=10\\ \\Omega$ a $R_{1,\\text{máx}}=25\\ \\Omega$: **alternativa C**",
  ],
  "2012019": [
    "Pela regra da mão direita, o campo magnético em torno de um fio retilíneo percorrido por corrente 'gira' em torno do fio: as linhas de campo são circunferências centradas no fio, em planos perpendiculares a ele.",
    "Nas outras situações não é assim: fora de um toroide o campo é praticamente nulo; dentro de um solenoide as linhas são aproximadamente retas e paralelas ao eixo; perto de um ímã esférico e dentro de uma espira circular as linhas se curvam, mas não fecham circunferências.",
    "Portanto, as linhas formam circunferências ao redor do fio retilíneo com corrente: **alternativa D**",
  ],
  "2012020": [
    "I é correta: no estado fundamental, $E_1=-13{,}6\\ \\mathrm{eV}$; para saltar ao nível $n=2$, de energia $-13{,}6/4=-3{,}4\\ \\mathrm{eV}$, basta absorver $13{,}6-3{,}4=10{,}2\\ \\mathrm{eV}$, menos que $13{,}6\\ \\mathrm{eV}$ (que seria a energia de ionização).",
    "II é incorreta: no efeito fotoelétrico existe sim uma frequência limiar — abaixo dela, nenhum elétron é ejetado, por mais intensa que seja a radiação; é a assinatura da quantização $E=hf$.",
    "III é correta no sentido do modelo: em Bohr o elétron descreve órbitas bem definidas, com posição e quantidade de movimento simultaneamente determinadas, o que é incompatível com o princípio da incerteza de Heisenberg.",
    "Logo, apenas a II é incorreta: **alternativa A**",
  ],
  "2011001": [
    "Por simetria, os seis objetos formam sempre um hexágono regular que encolhe girando, até todos se encontrarem no centro. Basta acompanhar o lado do hexágono: quanto ele encurta por segundo?",
    "Um objeto corre ao longo do lado com velocidade $v = 2{,}00\\ \\text{m/s}$ em direção ao vizinho, mas o vizinho também se move, numa direção que faz $60^{\\circ}$ com o lado; a componente dele 'fugindo' ao longo do lado é $v\\cos 60^{\\circ} = v/2$.",
    "Logo o lado encurta à taxa $v - v/2 = v/2 = 1{,}00\\ \\text{m/s}$. Para zerar os $10{,}0\\ \\text{m}$ iniciais, levam-se $t = \\dfrac{10{,}0}{1{,}00} = 10{,}0\\ \\text{s}$.",
    "Nesse tempo, cada objeto anda com velocidade constante de $2{,}00\\ \\text{m/s}$: distância $= vt = 2{,}00\\cdot 10{,}0 = 20{,}0\\ \\text{m}$, em trajetória espiral. Encontro em $10{,}0\\ \\text{s}$, após percorrer $20{,}0\\ \\text{m}$: **alternativa C**",
  ],
  "2011002": [
    "Primeiro traduza os $70\\%$ de superfície em contato com a água. A área total do cubo de aresta $4{,}0\\ \\text{cm}$ é $6\\cdot 4{,}0^2 = 96\\ \\text{cm}^2$, e $70\\%$ disso são $67{,}2\\ \\text{cm}^2$ molhados.",
    "Se a altura submersa é $h$, a parte molhada é a face inferior inteira mais as quatro faces laterais até a linha d'água: $16 + 4\\cdot(4{,}0\\,h) = 67{,}2$, donde $16h = 51{,}2$ e $h = 3{,}2\\ \\text{cm}$, ou seja, $80\\%$ da aresta está submersa.",
    "Num corpo flutuando, a fração submersa do volume é a razão entre as densidades: $\\dfrac{\\rho_{\\text{cubo}}}{\\rho_{\\text{água}}} = 0{,}80$, logo $\\rho_{\\text{cubo}} \\approx 0{,}80\\ \\text{g/cm}^3$.",
    "Com a rã, o cubo afunda mais $0{,}50\\ \\text{cm}$: o empuxo extra é o peso da água deslocada a mais, $\\rho_{\\text{água}}\\cdot(16\\ \\text{cm}^2\\cdot 0{,}50\\ \\text{cm}) = 8{,}0\\ \\text{g}$ de água. É esse o peso que a rã acrescenta, ou seja, massa de $8{,}0\\ \\text{g}$: **alternativa E**",
  ],
  "2011003": [
    "A frequência percebida, $225\\ \\text{Hz}$, é menor que a emitida, $235\\ \\text{Hz}$: a fonte está se afastando do observador na ponte, ou seja, a pessoa está descendo. Pelo efeito Doppler com observador parado, $225 = 235\\cdot\\dfrac{340}{340 + u}$, donde a velocidade de descida é $u \\approx 15{,}1\\ \\text{m/s}$.",
    "Na primeira parte a corda ainda está frouxa (até $16{,}0\\ \\text{m}$) e a queda é livre: a pessoa atinge $15{,}1\\ \\text{m/s}$ após cair $\\dfrac{u^2}{2g} = \\dfrac{15{,}1^2}{20} \\approx 11{,}4\\ \\text{m}$. Essa é a primeira distância.",
    "Depois a corda estica e freia a descida, de modo que a velocidade volta a ser $15{,}1\\ \\text{m/s}$ descendo, agora com a corda esticada. Para achar onde, use a energia: a corda estica no máximo até $20{,}0\\ \\text{m}$ (deformação de $4{,}0\\ \\text{m}$), quando a pessoa para; então $mg\\cdot 20{,}0 = \\tfrac{1}{2}k(4{,}0)^2$, ou seja, $k = 2000\\ \\text{N/m}$.",
    "Com esse $k$, a posição de equilíbrio fica $\\dfrac{mg}{k} = 0{,}40\\ \\text{m}$ além dos $16{,}0\\ \\text{m}$, e o movimento com a corda esticada é um MHS de amplitude $20{,}0 - 16{,}4 = 3{,}6\\ \\text{m}$ e $\\omega = \\sqrt{k/m} = 5{,}0\\ \\text{rad/s}$.",
    "No MHS, $v^2 = \\omega^2(A^2 - y^2)$, com $y$ medido do equilíbrio: $15{,}1^2 = 25\\,(3{,}6^2 - y^2)$ dá $y \\approx 1{,}96\\ \\text{m}$. A solução $16{,}4 - 1{,}96 \\approx 14{,}4\\ \\text{m}$ é falsa, pois ali a corda ainda estaria frouxa; vale $16{,}4 + 1{,}96 \\approx 18{,}4\\ \\text{m}$. As distâncias são $11{,}4\\ \\text{m}$ e $18{,}4\\ \\text{m}$: **alternativa C**",
  ],
  "2011004": [
    "São duas órbitas diferentes, mas a mesma lei: a terceira lei de Kepler, $T^2 \\propto r^3$ — órbita menor, período menor.",
    "A Terra fica mais perto do Sol, logo seu período orbital diminui: o ano fica mais curto.",
    "Já o ciclo lunar aumenta para $80$ dias, cerca de três vezes os aproximadamente $27$–$30$ dias atuais. Pela lei de Kepler, $\\dfrac{r_{\\text{novo}}}{r_{\\text{atual}}} = \\left(\\dfrac{80}{\\approx 28}\\right)^{2/3} \\approx 2$.",
    "Portanto o ano fica mais curto e a distância Terra–Lua passa a ser aproximadamente o dobro da atual: **alternativa B**",
  ],
  "2011005": [
    "Deslocada de $x$ na perpendicular, cada mola passa a ter comprimento $\\sqrt{\\ell_0^2 + x^2} = \\ell_0\\sqrt{1 + (x/\\ell_0)^2}$. Com a aproximação dada (válida para $x \\ll \\ell_0$), isso é $\\approx \\ell_0\\left(1 + \\dfrac{x^2}{2\\ell_0^2}\\right)$, ou seja, cada mola estica só $\\Delta\\ell \\approx \\dfrac{x^2}{2\\ell_0}$ — um efeito de segunda ordem, porque o deslocamento é perpendicular às molas.",
    "A força de cada mola é então $k\\Delta\\ell = \\dfrac{kx^2}{2\\ell_0}$, dirigida ao longo da mola inclinada.",
    "Só a componente perpendicular à linha inicial restaura a bola (as componentes ao longo da linha se cancelam entre as duas molas). Essa componente traz o fator $\\operatorname{sen}\\theta \\approx \\dfrac{x}{\\ell_0}$, com $\\theta$ o ângulo de inclinação da mola.",
    "Somando as duas molas: $F = -2\\cdot\\dfrac{kx^2}{2\\ell_0}\\cdot\\dfrac{x}{\\ell_0} = -\\dfrac{kx^3}{\\ell_0^2}$. Repare no $x^3$: é uma restauração bem mais fraca que a de uma mola comum para pequenos $x$. A aceleração é $a = \\dfrac{F}{M} = -\\dfrac{kx^3}{M\\ell_0^2}$: **alternativa E**",
  ],
  "2011006": [
    "Para subir no menor tempo, acelere o máximo que a corda permite e depois freie o máximo possível. Na aceleração, a tração máxima é $nMg$, logo $nMg - Mg = Ma_1$, ou seja, $a_1 = (n-1)g$ para cima.",
    "Na frenagem, a corda não pode empurrar: a menor tração é zero, e quem freia é só o peso, com desaceleração $g$ (queda livre momentânea). É esse detalhe que decide a questão.",
    "Se a velocidade máxima atingida é $v$, os tempos das duas fases são $t_1 = \\dfrac{v}{(n-1)g}$ e $t_2 = \\dfrac{v}{g}$. A altura é a área do gráfico $v\\times t$ (um triângulo): $H = \\tfrac{1}{2}v(t_1 + t_2)$.",
    "Substituindo os tempos, $H = \\dfrac{v^2}{2g}\\cdot\\dfrac{n}{n-1}$, e o tempo total é $t = t_1 + t_2 = \\dfrac{v}{g}\\cdot\\dfrac{n}{n-1}$. Eliminando $v$ entre as duas, $t^2 = \\dfrac{2nH}{(n-1)g}$.",
    "O menor tempo possível é $t = \\sqrt{\\dfrac{2nH}{(n-1)g}}$: **alternativa B**",
  ],
  "2011007": [
    "Partindo do extremo, a posição no MHS é $x(t) = x_0\\cos\\omega t$, com $\\omega$ em radianos por segundo. No primeiro segundo a partícula anda $a$: $a = x_0 - x_0\\cos\\omega = x_0(1 - \\cos\\omega)$.",
    "No segundo seguinte ela anda $b$: $b = x_0\\cos\\omega - x_0\\cos 2\\omega$. Usando $\\cos 2\\omega = 2\\cos^2\\omega - 1$, isso vira $b = x_0(1 + \\cos\\omega - 2\\cos^2\\omega) = x_0(1 - \\cos\\omega)(1 + 2\\cos\\omega)$.",
    "Dividindo as duas expressões, o fator $x_0(1 - \\cos\\omega)$ cancela: $\\dfrac{b}{a} = 1 + 2\\cos\\omega$, ou seja, $\\cos\\omega = \\dfrac{b - a}{2a}$. Nem precisamos conhecer $\\omega$.",
    "Voltando à primeira equação: $x_0 = \\dfrac{a}{1 - \\cos\\omega} = \\dfrac{a}{1 - \\dfrac{b-a}{2a}} = \\dfrac{2a^2}{3a - b}$. A amplitude é $x_0 = \\dfrac{2a^2}{3a - b}$: **alternativa C**",
  ],
  "2011008": [
    "As duas trajetórias se cruzam num ponto comum (além da origem). Escrevendo cada trajetória como $y(x) = x\\operatorname{tg}\\theta - \\dfrac{gx^2}{2v_0^2\\cos^2\\theta}$ e igualando as duas, os termos lineares e quadráticos precisam se compensar.",
    "Isso dá $x(\\operatorname{tg}\\alpha - \\operatorname{tg}\\beta) = \\dfrac{gx^2}{2v_0^2}\\left(\\dfrac{1}{\\cos^2\\alpha} - \\dfrac{1}{\\cos^2\\beta}\\right)$. Como $\\dfrac{1}{\\cos^2\\theta} = 1 + \\operatorname{tg}^2\\theta$, o parêntese vira $\\operatorname{tg}^2\\alpha - \\operatorname{tg}^2\\beta = (\\operatorname{tg}\\alpha - \\operatorname{tg}\\beta)(\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta)$, e cancelando $(\\operatorname{tg}\\alpha - \\operatorname{tg}\\beta)$ sobra a abscissa do cruzamento: $x = \\dfrac{2v_0^2}{g(\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta)}$.",
    "Agora monte cada produto. O tempo para chegar ao cruzamento é $t_1 = \\dfrac{x}{v_0\\cos\\alpha}$ e o tempo até o ponto mais alto é $T_1 = \\dfrac{v_0\\operatorname{sen}\\alpha}{g}$; multiplicando, $t_1T_1 = \\dfrac{x\\operatorname{tg}\\alpha}{g}$. Do mesmo modo, $t_2T_2 = \\dfrac{x\\operatorname{tg}\\beta}{g}$.",
    "Somando: $t_1T_1 + t_2T_2 = \\dfrac{x(\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta)}{g}$, e substituindo o $x$ do cruzamento os ângulos cancelam por completo: $t_1T_1 + t_2T_2 = \\dfrac{2v_0^2}{g^2}$: **alternativa B**",
  ],
  "2011009": [
    "O teste é dimensional: confira se os dois lados de cada expressão têm a mesma unidade. Na aceleração, $r$ e $a^3/r^2$ são ambos comprimentos, então $[\\mu]\\cdot\\text{comprimento} = \\text{comprimento}/\\text{tempo}^2$, ou seja, $[\\mu] = 1/\\text{tempo}^2$.",
    "Com isso, $\\sqrt{\\mu a}$ tem dimensão $\\sqrt{\\text{comprimento}/\\text{tempo}^2}$, que não é velocidade ($\\text{comprimento}/\\text{tempo}$). O enunciado está mesmo errado.",
    "Para montar uma velocidade a partir de $\\mu$ e do comprimento $a$, é preciso $a\\sqrt{\\mu}$, pois $[a\\sqrt{\\mu}] = \\text{comprimento}/\\text{tempo}$.",
    "Mantendo o fator $2$, a velocidade inicial correta seria $2a\\sqrt{\\mu}$: **alternativa E**",
  ],
  "2011010": [
    "Pela figura, a base superior é o hexágono $MNPQRS$ (nessa ordem) e o apoio está sob o vértice da base inferior correspondente a $R$. Como todas as forças são verticais, o equilíbrio de torques se lê na projeção horizontal: tome $R$ como origem do plano da base.",
    "Com aresta de $2{,}0\\ \\text{m}$, coloque coordenadas no plano: $R = (0,0)$, $Q = (2,0)$, $P = (3,\\sqrt{3})$, $N = (2,2\\sqrt{3})$, $M = (0,2\\sqrt{3})$ e $S = (-1,\\sqrt{3})$. O centro do hexágono, onde atua o peso de $15\\ \\text{N}$, é $O = (1,\\sqrt{3})$.",
    "A reação do apoio atua em $R$ (origem), então não faz torque em torno de $R$. Para o torque total se anular, a força de suspensão de $10\\ \\text{N}$, aplicada no ponto $X$, precisa compensar o torque do peso: $10\\,X = 15\\,O$, ou seja, $X = 1{,}5\\,O = (1{,}5;\\ 1{,}5\\sqrt{3})$.",
    "Esse ponto está sobre a diagonal $RN$: de fato, $N = (2,2\\sqrt{3})$ e $X$ é $3/4$ do caminho de $R$ até $N$. Como $RN = \\sqrt{2^2 + (2\\sqrt{3})^2} = 4{,}0\\ \\text{m}$, tem-se $RX = \\tfrac{3}{4}\\cdot 4{,}0 = 3{,}0\\ \\text{m}$.",
    "O ponto de aplicação fica sobre o segmento $RN$, a $3{,}0\\ \\text{m}$ de $R$: **alternativa C**",
  ],
  "2011011": [
    "Atrasar $1$ minuto por dia significa que o período do pêndulo está longo demais na fração $\\dfrac{60}{86400} \\approx 6{,}9\\times 10^{-4}$: cada oscilação demora um pouquinho mais que o devido, e o atraso acumula.",
    "Como $T = 2\\pi\\sqrt{L/g}$, uma variação fracionária do comprimento produz metade dela no período: $\\dfrac{\\Delta T}{T} = \\tfrac{1}{2}\\dfrac{\\Delta L}{L}$. Para corrigir, é preciso $\\dfrac{\\Delta L}{L} \\approx -1{,}39\\times 10^{-3}$ (encurtar).",
    "Com $L = 35\\ \\text{cm} = 350\\ \\text{mm}$, o encurtamento necessário é $350\\cdot 1{,}39\\times 10^{-3} \\approx 0{,}49\\ \\text{mm}$, praticamente $0{,}5\\ \\text{mm}$.",
    "Como cada rotação completa à direita encurta $1\\ \\text{mm}$, basta meia rotação à direita: **alternativa C**",
  ],
  "2011012": [
    "O feixe é estreito ($1\\ \\text{cm}$) e centrado no eixo, então cada raio atinge a face esférica perto do eixo, com ângulo de incidência pequeno. Para o raio da borda do feixe, a $0{,}5\\ \\text{cm}$ do eixo, a normal à esfera faz com o eixo o ângulo $\\theta \\approx \\dfrac{0{,}5}{10} = 0{,}05\\ \\text{rad}$, que é o ângulo de incidência.",
    "Ao entrar no vidro ($n = 3/2$), o raio se aproxima da normal: pela lei de Snell com ângulos pequenos, o ângulo refratado é $\\theta/n = \\tfrac{2}{3}\\theta$. Em relação ao eixo, o raio passa a convergir com ângulo $\\theta - \\tfrac{2}{3}\\theta = \\tfrac{1}{3}\\theta$.",
    "Da face esférica até a parede são cerca de $10\\ \\text{cm}$ (o raio do hemisfério), e nesse percurso o raio da borda se aproxima do eixo de $10\\cdot\\tfrac{1}{3}\\theta = 10\\cdot\\tfrac{1}{3}\\cdot 0{,}05 \\approx 0{,}17\\ \\text{cm}$.",
    "Ele sai de $0{,}50\\ \\text{cm}$ do eixo e chega a $0{,}50 - 0{,}17 \\approx 0{,}33\\ \\text{cm}$: o círculo na parede tem raio $\\tfrac{1}{3}\\ \\text{cm}$, ou seja, diâmetro de $\\dfrac{2}{3}\\ \\text{cm}$: **alternativa B**",
  ],
  "2011013": [
    "Inverter o tempo de um processo só é fisicamente possível se ele for reversível, sem produção de entropia. A segunda lei proíbe justamente os processos invertidos que exigiriam a entropia total diminuir.",
    "A queda com parada no chão, a freiada brusca e o esfriamento no banho frio dissipam energia ordenada em calor: invertidos, exigiriam calor se reconvertendo espontaneamente em movimento ou fluindo do frio para o quente. A troca de matéria entre estrelas também é um processo irreversível, com dissipação.",
    "Já o satélite em órbita (idealizada, sem atrito) obedece só à gravidade, força conservativa: o filme ao contrário mostra o satélite orbitando no sentido oposto, uma órbita perfeitamente possível, sem variação de entropia.",
    "O único processo cuja inversão temporal não viola a segunda lei é o movimento do satélite ao redor da Terra: **alternativa B**",
  ],
  "2011014": [
    "Os faróis, separados de $2\\ \\text{m}$ a uma distância $L$, são vistos sob o ângulo $\\alpha \\approx \\dfrac{2}{L}$ (ângulo pequeno). Eles só se distinguem se esse ângulo superar o limite de difração da pupila, $\\alpha > \\dfrac{1{,}22\\lambda}{D}$.",
    "Com o comprimento de onda médio da luz, $\\lambda = 570\\ \\text{nm}$, e a pupila de $D = 5\\ \\text{mm}$, o ângulo mínimo é $\\alpha_{\\text{min}} = \\dfrac{1{,}22\\cdot 570\\times 10^{-9}}{5\\times 10^{-3}} \\approx 1{,}4\\times 10^{-4}\\ \\text{rad}$.",
    "A distância máxima sai de $\\dfrac{2}{L} = \\alpha_{\\text{min}}$, ou seja, $L = \\dfrac{2}{1{,}4\\times 10^{-4}} \\approx 1{,}4\\times 10^{4}\\ \\text{m}$.",
    "São cerca de $14\\ \\text{km}$, cuja ordem de grandeza entre as opções é $10\\ \\text{km}$: **alternativa D**",
  ],
  "2011015": [
    "Pela figura, $M$ e $Q$ são vértices opostos do cubo (extremos de uma diagonal espacial), e cada aresta é um capacitor idêntico. A simetria do cubo organiza os demais vértices em camadas conforme a distância (em arestas) até $M$: os $3$ vizinhos de $M$ estão todos no mesmo potencial, e os $3$ vizinhos de $Q$ também.",
    "Contando as arestas entre camadas: de $M$ à primeira camada são $3$ capacitores em paralelo; da primeira à segunda camada, $6$; da segunda camada a $Q$, $3$. Como capacitores em paralelo somam, as quedas de potencial em cada trecho são inversamente proporcionais a esses números: $\\tfrac{1}{3} : \\tfrac{1}{6} : \\tfrac{1}{3} = 2 : 1 : 2$.",
    "A tensão total $V$ se reparte em $2 + 1 + 2 = 5$ partes: caem $\\tfrac{2V}{5}$ de $M$ à primeira camada, $\\tfrac{V}{5}$ entre as camadas e $\\tfrac{2V}{5}$ da segunda camada a $Q$.",
    "Na figura, $N$ é vizinho de $M$ (primeira camada) e $P$ é vizinho de $Q$ (segunda camada), de modo que entre $N$ e $P$ está justamente a queda do trecho do meio: $\\dfrac{V}{5}$: **alternativa D**",
  ],
  "2011016": [
    "No limiar da fusão, o calor gerado por efeito Joule iguala o calor perdido pela superfície. O gerado é $I^2R$, com $R = \\dfrac{\\rho L}{\\pi r^2}$; o perdido é proporcional à área lateral do fio, $2\\pi rL$ (desprezando as extremidades e a condução pelos contatos).",
    "Igualando: $I^2\\cdot\\dfrac{\\rho L}{\\pi r^2} \\propto rL$. O comprimento $L$ cancela dos dois lados — fio mais longo gera mais calor, mas também tem mais superfície para perdê-lo.",
    "Sobra $I^2 \\propto r^3$, ou seja, $I \\propto r^{3/2}$. O novo fio tem raio $4$ vezes maior, logo a corrente mínima é $4^{3/2} = 8$ vezes maior.",
    "De $1\\ \\text{A}$ passa-se a $8\\ \\text{A}$: **alternativa E**",
  ],
  "2011017": [
    "Num campo magnético perpendicular à velocidade, a força magnética faz o papel de centrípeta: $qvB = \\dfrac{mv^2}{r}$. O período da órbita, $T = \\dfrac{2\\pi r}{v}$, fica $T = \\dfrac{2\\pi m}{|q|B}$ — depende só da razão massa/carga, não da velocidade nem do raio.",
    "Para o dêuteron, a massa dobra e a carga é a mesma do próton: $\\dfrac{T_d}{T_p} = \\dfrac{2m_p/e}{m_p/e} = 2$.",
    "Para a partícula alfa, a massa quadruplica, mas a carga também dobra: $\\dfrac{T_a}{T_p} = \\dfrac{4m_p/(2e)}{m_p/e} = 2$.",
    "As razões são $2$ e $2$: **alternativa E**",
  ],
  "2011018": [
    "Inicialmente o plano da bobina é perpendicular ao campo, então o fluxo por espira é máximo: $\\Phi = BA$. Ao virar a bobina de $180^{\\circ}$, o fluxo passa a $-BA$; a variação total é $\\Delta\\Phi = 2BA$ por espira — é esse fator $2$ que costuma escapar.",
    "Com $B = 7{,}0\\times 10^{-4}\\ \\text{T}$ e $A = 400\\ \\text{cm}^2 = 4{,}0\\times 10^{-2}\\ \\text{m}^2$, tem-se $\\Delta\\Phi = 2\\cdot 7{,}0\\times 10^{-4}\\cdot 4{,}0\\times 10^{-2} = 5{,}6\\times 10^{-5}\\ \\text{Wb}$ por espira.",
    "A carga que flui não depende da rapidez da virada: integrando a fem induzida, $Q = \\dfrac{N\\,\\Delta\\Phi}{R}$, com $N = 100$ espiras e $R = 20\\ \\Omega$.",
    "Logo $Q = \\dfrac{100\\cdot 5{,}6\\times 10^{-5}}{20} = 2{,}8\\times 10^{-4}\\ \\text{C}$: **alternativa B**",
  ],
  "2011019": [
    "Ao fechar o circuito, os dois capacitores ficam em paralelo e terminam com a mesma diferença de potencial. O que se conserva não é a energia (parte se dissipa no resistor $R$), e sim a carga total.",
    "Inicialmente, $C_X$ guarda a carga $Q_0$ e a energia $E = \\dfrac{Q_0^2}{2C_X}$. No equilíbrio final, essa carga se reparte entre $C_X$ e $C_Y = 2C_X$, com tensão comum $V' = \\dfrac{Q_0}{C_X + C_Y} = \\dfrac{Q_0}{3C_X}$.",
    "A energia final total é a do capacitor equivalente $C_X + C_Y = 3C_X$ sob tensão $V'$: $E' = \\tfrac{1}{2}(3C_X)\\left(\\dfrac{Q_0}{3C_X}\\right)^2 = \\dfrac{Q_0^2}{6C_X}$.",
    "Comparando com $E = \\dfrac{Q_0^2}{2C_X}$, resulta $E' = \\dfrac{E}{3}$ — os outros $2E/3$ viraram calor no resistor: **alternativa C**",
  ],
  "2011020": [
    "Nas duas situações a luz é a mesma (monocromática, mesmo comprimento de onda); muda só a intensidade, que em $a$ é o dobro da de $b$. Intensidade maior significa mais fótons por segundo, logo mais elétrons emitidos por segundo: a corrente de saturação em $a$ é o dobro da de $b$, $i_a = 2i_b$.",
    "Já a energia máxima de cada elétron depende só da frequência da luz, $eV_0 = hf - \\phi$, e não da intensidade. Portanto o potencial de corte é o mesmo nas duas curvas: ambas zeram em $-V_0$.",
    "Isso elimina os gráficos em que o corte muda com a intensidade ($-2V_0$), os de saturação igual, os sem potencial de corte negativo e o de curvas trocadas.",
    "Sobra o gráfico em que as duas curvas partem de $-V_0$ e os patamares satisfazem $i_a = 2i_b$, que é o gráfico C: **alternativa C**",
  ],
  "2010001": [
    "A ideia é casar as dimensões: o termo de correção $A/r^2$ tem a mesma dimensão do potencial, $[V]=L^2T^{-2}$, logo $[A]=L^4T^{-2}$.",
    "Teste a combinação $G^2M^2/c^2$: como $[GM]=L^3T^{-2}$ e $[c]=LT^{-1}$, vem $[G^2M^2/c^2]=L^6T^{-4}/(L^2T^{-2})=L^4T^{-2}$. Fecha, e portanto $A=kG^2M^2/c^2$.",
    "A razão pedida simplifica bonito: $\\dfrac{A/r^2}{GM/r}=\\dfrac{A}{GMr}=\\dfrac{GM}{c^2r}$ (com $k=1$). É o tamanho relativo da correção relativística.",
    "Com os dados da prova, $GM\\approx6{,}67\\times10^{-11}\\cdot1{,}99\\times10^{30}\\approx1{,}33\\times10^{20}$ e $c^2r\\approx(3\\times10^8)^2\\cdot1{,}5\\times10^{11}\\approx1{,}35\\times10^{28}$, a razão vale $\\approx9{,}8\\times10^{-9}$, ou seja, ordem de $10^{-8}$: **alternativa E**",
  ],
  "2010002": [
    "Quem gira junto com a Terra descreve um círculo em torno do eixo Norte–Sul, de raio $R\\cos\\lambda$ (a distância ao eixo na latitude $\\lambda$). A aceleração centrípeta, apontando para o eixo, vale $\\omega^2R\\cos\\lambda$.",
    "O peso aparente é o que o dinamômetro mede: a diferença vetorial entre a gravidade $mg$, apontando para o centro, e a parcela $m\\omega^2R\\cos\\lambda$ 'gasta' como centrípeta, apontando para o eixo.",
    "Entre a direção do centro e a direção do eixo há o ângulo $\\lambda$, então, pela lei dos cossenos, $|\\vec P_{ap}|^2=(mg)^2+(m\\omega^2R\\cos\\lambda)^2-2(mg)(m\\omega^2R\\cos\\lambda)\\cos\\lambda$.",
    "Fatorando $(mg)^2$: $|\\vec P_{ap}|=mg\\sqrt{1-\\left[\\dfrac{2\\omega^2R}{g}-\\left(\\dfrac{\\omega^2R}{g}\\right)^2\\right]\\cos^2\\lambda}$. Confira nos extremos: no polo ($\\lambda=90^\\circ$) não há redução, e no equador a redução é máxima: **alternativa D**",
  ],
  "2010003": [
    "Sem gravitação, não há força alguma sobre o planeta: ele segue em linha reta, com velocidade constante, tangente à órbita no instante em que a gravidade 'desliga'. A órbita deixa de ser elíptica.",
    "Mas a lei das áreas é, no fundo, conservação do momento angular: $\\dfrac{dA}{dt}=\\dfrac{L}{2m}$. Sem força, o torque em relação ao Sol é nulo e $L$ se conserva.",
    "Logo o segmento Sol–planeta continua varrendo áreas iguais em tempos iguais, mesmo com o planeta fugindo em linha reta. A 2ª lei de Kepler vale para qualquer força central — e até para força nenhuma: **alternativa A**",
  ],
  "2010004": [
    "A velocidade associada à energia cinética média é a velocidade quadrática média: $\\tfrac12mv_{rms}^2=\\tfrac32k_BT$, ou seja, $v_{rms}^2=3RT/M$ por mol.",
    "Iguale à velocidade de escape, $v_{esc}^2=2gR_{Terra}\\approx2\\cdot9{,}8\\cdot6{,}38\\times10^6\\approx1{,}25\\times10^8\\ \\text{m}^2/\\text{s}^2$ (uns $11\\ \\text{km/s}$).",
    "Para o $N_2$, $M=28\\ \\text{g/mol}=0{,}028\\ \\text{kg/mol}$. Isolando $T=\\dfrac{Mv_{esc}^2}{3R}=\\dfrac{0{,}028\\cdot1{,}25\\times10^8}{3\\cdot8{,}31}\\approx1{,}4\\times10^5\\ \\text{K}$: **alternativa A**",
  ],
  "2010005": [
    "Enquanto há contato, o corpo é obrigado a descer com a aceleração $a$ do anteparo. Ao longo do plano, $mg\\operatorname{sen}\\alpha-kx-N=ma$, onde $N$ é o empurrão do anteparo e $x$ a deformação da mola.",
    "A separação acontece quando o anteparo para de empurrar, $N=0$: nesse instante $kx_1=m(g\\operatorname{sen}\\alpha-a)$. Como o corpo partiu do repouso acompanhando o anteparo, $x_1=\\tfrac12at^2$ e $v_1=at$, logo $v_1^2=2ax_1$.",
    "Depois da separação, o corpo oscila em torno do equilíbrio $x_{eq}=mg\\operatorname{sen}\\alpha/k$. Na separação ele está $ma/k$ aquém do equilíbrio e com velocidade $v_1$; a amplitude sai de $A^2=(ma/k)^2+v_1^2/(k/m)$.",
    "Substituindo $v_1^2=2am(g\\operatorname{sen}\\alpha-a)/k$, os termos se arrumam em $A=\\dfrac{m}{k}\\sqrt{a(2g\\operatorname{sen}\\alpha-a)}$. A deformação máxima é $x_{eq}+A=\\dfrac{mg\\operatorname{sen}\\alpha+m\\sqrt{a(2g\\operatorname{sen}\\alpha-a)}}{k}$: **alternativa C**",
  ],
  "2010006": [
    "Primeiro, o quadro dilatado: a área cresce com $\\beta$, então o lado cresce com a raiz, $\\ell'=\\ell\\sqrt{1+\\beta\\Delta T}$. É essa largura que a corda precisa vencer.",
    "Na figura, cada metade da corda forma um triângulo: metade do comprimento, $s/2$, é a hipotenusa, e a meia-largura do quadro, $\\ell'/2$, é o cateto horizontal. Se $\\theta$ é o ângulo da corda com a vertical, $\\operatorname{sen}\\theta=\\ell'/s$.",
    "Quem sustenta o peso são as componentes verticais das duas trações: $2T\\cos\\theta=mg$. No limite de segurança, $T=F$, logo $\\cos\\theta=mg/(2F)$ e $\\operatorname{sen}\\theta=\\sqrt{1-m^2g^2/(4F^2)}$.",
    "Juntando: $s=\\dfrac{\\ell'}{\\operatorname{sen}\\theta}=\\dfrac{2\\ell F\\sqrt{1+\\beta\\Delta T}}{\\sqrt{4F^2-m^2g^2}}$, que é o que a alternativa escreve com a raiz cobrindo a fração inteira, $2\\ell F\\sqrt{\\dfrac{1+\\beta\\Delta T}{4F^2-m^2g^2}}$: **alternativa E**",
  ],
  "2010007": [
    "A barra é lisa no contato, então o semicilindro a empurra com uma normal $N$ perpendicular à barra. Tomando torques em relação à articulação $O$, a reação da articulação some: $N\\cdot d=Q\\cdot\\dfrac{L}{2}\\operatorname{sen}\\alpha$, onde $d$ é a distância de $O$ ao ponto de contato ao longo da barra e $\\tfrac{L}{2}\\operatorname{sen}\\alpha$ é o braço horizontal do peso.",
    "A geometria dá $d$: o ponto de contato está a uma altura $R\\operatorname{sen}\\alpha$ do chão (componente vertical do raio até o contato), e descer de $O$, à altura $h$, até ele ao longo da barra, que faz ângulo $\\alpha$ com a vertical, exige $d\\cos\\alpha=h-R\\operatorname{sen}\\alpha$. Logo $N=\\dfrac{QL\\operatorname{sen}\\alpha\\cos\\alpha}{2(h-R\\operatorname{sen}\\alpha)}$.",
    "No semicilindro, a barra empurra de volta com o mesmo $N$, para baixo e para a direita: componente horizontal $N\\cos\\alpha$, que o atrito precisa segurar, e componente vertical $N\\operatorname{sen}\\alpha$, que se soma ao peso $P$ na normal do chão.",
    "No limite do escorregamento, $\\mu_{mín}=\\dfrac{N\\cos\\alpha}{P+N\\operatorname{sen}\\alpha}=\\dfrac{\\cos\\alpha}{\\operatorname{sen}\\alpha+P/N}$. Substituindo $N$ e usando $\\operatorname{sen}\\alpha\\cos\\alpha=\\tfrac12\\operatorname{sen}2\\alpha$, vem $\\mu=\\dfrac{\\cos\\alpha}{\\operatorname{sen}\\alpha+2P\\left(\\dfrac{2h}{LQ\\operatorname{sen}2\\alpha}-\\dfrac{R}{LQ\\cos\\alpha}\\right)}$: **alternativa C**",
  ],
  "2010008": [
    "Acelerados pela mesma diferença de potencial, elétron e próton ganham a mesma energia cinética, $eV=\\tfrac12mv^2$. Como o próton é muito mais pesado, ele sai mais lento, mas com momento $p=\\sqrt{2meV}$ maior.",
    "No campo magnético, o raio da órbita é $R=\\dfrac{p}{eB}=\\dfrac{\\sqrt{2meV}}{eB}$, que cresce com $\\sqrt{m}$: o próton descreve o círculo maior, $R_P>R_E$.",
    "Já o período ciclotrônico, $T=\\dfrac{2\\pi m}{eB}$, cresce direto com a massa: $T_P>T_E$. Raio e período maiores para o próton: **alternativa B**",
  ],
  "2010009": [
    "Na direção radial, duas tendências disputam: a mola puxa para dentro, $-k(R-R_0)$, e a rotação 'joga' a massa para fora, o que na equação radial aparece como $m(R''-R\\omega^2)=-k(R-R_0)$.",
    "Reorganizando, $R''+\\left(\\dfrac{k}{m}-\\omega^2\\right)R=\\dfrac{kR_0}{m}$. É a equação de um oscilador com frequência $\\Omega$ dada por $\\Omega^2=\\dfrac{k}{m}-\\omega^2$ — desde que $\\omega^2<k/m$; girando rápido demais, nem oscilação há, o que derruba a alternativa A.",
    "Daí se lê tudo: a frequência diminui com a rotação (não cresce), o equilíbrio se desloca para fora, $R_{eq}=\\dfrac{kR_0}{k-m\\omega^2}>R_0$, e o quadrado da frequência depende linearmente do quadrado da velocidade angular: **alternativa D**",
  ],
  "2010010": [
    "No diagrama $T$–$S$, o calor trocado num processo é a área sob a curva, $Q=\\int T\\,dS$, e o trabalho do ciclo é a área fechada pelo retângulo $JKLM$.",
    "Essa área é base vezes altura: $W=(T_2-T_1)(S_2-S_1)$. É um ciclo de Carnot disfarçado: duas isotérmicas ($JK$ e $LM$) e duas adiabáticas ($KL$ e $MJ$, entropia constante).",
    "Confira as outras: $JK$ é expansão isotérmica (a entropia aumenta), não compressão; o rendimento é $\\eta=1-T_1/T_2$, o máximo possível entre essas temperaturas; e em $LM$ o calor $T_1(S_2-S_1)$ é cedido, não absorvido. Sobra o trabalho: **alternativa B**",
  ],
  "2010011": [
    "A luz reflete duas vezes: na face inferior da lente e na lâmina de vidro. Só a segunda reflexão (ar $\\to$ vidro) inverte a fase, então no centro, onde a camada de ar tem espessura nula, as ondas se cancelam: o centro é escuro.",
    "A uma distância $r$ do centro, a espessura da camada de ar é $t\\approx\\dfrac{r^2}{2R}$, onde $R$ é o raio da superfície convexa. Com uma inversão de fase, há anel escuro quando $2t=m\\lambda$, isto é, $r^2=m\\lambda R$.",
    "O menor anel escuro é $m=1$, com diâmetro $2\\ \\text{mm}$, ou seja, $r=1\\ \\text{mm}$. Então $R=\\dfrac{r^2}{\\lambda}=\\dfrac{(10^{-3})^2}{500\\times10^{-9}}=2{,}0\\ \\text{m}$: **alternativa C**",
  ],
  "2010012": [
    "A flauta é um tubo aberto nas duas pontas da coluna de ar que vibra: a abertura $A$, junto à boca, e o primeiro orifício aberto (ou a extremidade $D$). No modo fundamental de um tubo aberto–aberto, cabe meia onda no comprimento: $L=\\lambda/2$.",
    "Caso (i): só $C$ está fechado, logo o primeiro orifício aberto é $B$ e a coluna mede $AB$. Como $AB=BD$ e $AD=34{,}00\\ \\text{cm}$, $AB=17{,}00\\ \\text{cm}$, $\\lambda=34{,}00\\ \\text{cm}$ e $f=\\dfrac{340{,}0}{0{,}3400}=1000\\ \\text{Hz}$.",
    "Caso (ii): $B$ e $C$ fechados, a coluna vai até $D$, com $L=34{,}00\\ \\text{cm}$, $\\lambda=68{,}00\\ \\text{cm}$ e $f=\\dfrac{340{,}0}{0{,}6800}=500\\ \\text{Hz}$. Fechar orifícios alonga a coluna e baixa a nota: $1000\\ \\text{Hz}$ e $500\\ \\text{Hz}$: **alternativa C**",
  ],
  "2010013": [
    "Em $t=0$ a jovem está no ponto mais próximo da sirene: sua velocidade é tangencial, perpendicular à direção de onde o som vem. Sem componente de velocidade ao longo da propagação, não há efeito Doppler: $f=f_0$ em $t=0$.",
    "Na primeira meia-volta ela se afasta da sirene, então ouve frequência menor que $f_0$, com afastamento mais rápido — e frequência mínima — em torno de $t=T/4$. Em $t=T/2$, no ponto mais distante, a velocidade volta a ser perpendicular e $f=f_0$.",
    "Na segunda meia-volta ela se aproxima: $f>f_0$, com máximo em torno de $3T/4$, retornando a $f_0$ em $t=T$. Começa em 1, mergulha, volta a 1 na metade, sobe e fecha em 1 — é o gráfico A: **alternativa A**",
  ],
  "2010014": [
    "O potencial é soma escalar: $V=k_0\\left(\\dfrac{1}{r_1}-\\dfrac{2}{r_2}\\right)$, com $r_1$ e $r_2$ as distâncias às cargas de $1\\ \\text{C}$ e $-2\\ \\text{C}$. Potencial nulo pede $r_2=2r_1$: estar sempre duas vezes mais longe da carga maior.",
    "O lugar geométrico dos pontos com razão fixa de distâncias a dois pontos fixos é uma esfera (esfera de Apolônio) — nem plano, nem elipsoide, nem hiperboloide.",
    "Sobre o eixo $x$, $|x+8|=2|x+2|$. Elevando ao quadrado, $x^2+16x+64=4(x^2+4x+4)$, ou seja, $3x^2=48$ e $x=\\pm4\\ \\text{m}$. A esfera corta o eixo em $x=-4\\ \\text{m}$ e $x=4\\ \\text{m}$: **alternativa A**",
  ],
  "2010015": [
    "A carga $Q$ tem massa desprezível, então as forças sobre ela se equilibram: a tração do fio e a força elétrica de $q$ têm o mesmo módulo e direções opostas. Como o fio faz $30^\\circ$ com a vertical, a força elétrica também está inclinada de $30^\\circ$ — e, sendo de atração, $q$ tem sinal oposto ao de $Q$.",
    "A figura marca a distância vertical entre as cargas como $d$; a distância real entre elas é maior, $r=\\dfrac{d}{\\cos30^\\circ}=\\dfrac{2d}{\\sqrt3}$. A força elétrica vale $F=\\dfrac{k_0Q|q|}{r^2}=\\dfrac{3k_0Q|q|}{4d^2}$, e é ela o módulo da tração.",
    "Na balança, o torque do lado esquerdo vem da componente vertical da tração, $F\\cos30^\\circ$, aplicada a $\\ell_1$ do fulcro; ele equilibra o peso $mg$ a $\\ell_2$: $F\\cos30^\\circ\\,\\ell_1=mg\\ell_2$.",
    "Juntando as duas expressões de $F$: $\\dfrac{3k_0Q|q|}{4d^2}=\\dfrac{mg\\ell_2}{\\ell_1\\cos30^\\circ}$, donde $|q|=\\dfrac{8mg\\ell_2d^2}{3\\sqrt3\\,k_0Q\\ell_1}$, com sinal negativo: $q=-\\dfrac{8mg\\ell_2d^2}{3\\sqrt3\\,k_0Q\\ell_1}$: **alternativa E**",
  ],
  "2010016": [
    "A corrente atravessa as três camadas em sequência: são três resistores em série, cada um com $R=\\dfrac{\\text{largura}}{\\sigma A}$.",
    "Somando: $R_{total}=\\dfrac{d/2}{\\sigma_1A}+\\dfrac{d/4}{\\sigma_2A}+\\dfrac{d/4}{\\sigma_1A}=\\dfrac{d}{A}\\left(\\dfrac{3}{4\\sigma_1}+\\dfrac{1}{4\\sigma_2}\\right)=\\dfrac{d(3\\sigma_2+\\sigma_1)}{4A\\sigma_1\\sigma_2}$. Repare que o material 1 ocupa $3d/4$ do caminho, por isso o $3$ multiplica $\\sigma_2$ ao tirar o denominador comum.",
    "A corrente é $I=\\dfrac{V}{R_{total}}=\\dfrac{4VA\\sigma_1\\sigma_2}{d(3\\sigma_2+\\sigma_1)}$: **alternativa D**",
  ],
  "2010017": [
    "Cada cavidade se blinda sozinha: a carga $q_a$ induz $-q_a$ na parede interna da sua cavidade, e o mesmo faz $q_b$ na dele. O campo dentro de uma cavidade depende só da carga que está nela — o condutor em equilíbrio não deixa o campo de uma atravessar para a outra.",
    "Como cada carga está no centro da sua cavidade esférica, a carga induzida se distribui uniformemente e nem ela exerce força resultante sobre a carga central. Resultado: a força entre $q_a$ e $q_b$ é nula, qualquer que seja a geometria $x$, $y$, $\\theta$.",
    "Uma terceira carga $q_c$ fora do condutor só rearranja carga na superfície externa; o interior continua blindado e a força entre $q_a$ e $q_b$ não muda — embora $q_c$ sinta, sim, o campo do conjunto: **alternativa B**",
  ],
  "2010018": [
    "Use o cubo (a) como régua: as quatro arestas formam uma face, e o campo no centro é $(0,B,0)$. Por simetria, cada aresta contribui com $B/4$ na direção $y$, e as componentes transversais se cancelam aos pares.",
    "No cubo (b), a corrente percorre seis arestas — um hexágono enviesado. Agrupe-as em pares de arestas paralelas e opostas: cada par é uma versão girada de um par do cubo (a), contribuindo com $B/2$ em cada uma de duas direções.",
    "Pela regra da mão direita: o par de arestas em $z$ contribui $(-B/2,\\,B/2,\\,0)$; o par em $y$, $(-B/2,\\,0,\\,B/2)$; e o par em $x$, $(0,\\,B/2,\\,B/2)$. Somando os três pares, $(-B,\\,B,\\,B)$: **alternativa B**",
  ],
  "2010019": [
    "Dentro do solenoide o campo é uniforme e paralelo ao eixo, $B=\\mu_0nI$; fora, é praticamente nulo. A pegadinha está na orientação da espira: pela figura, o plano dela é vertical, contém o eixo do solenoide.",
    "Fluxo magnético é campo vezes área projetada perpendicularmente a ele. Como o campo está contido no plano da espira, a componente perpendicular é zero: o fluxo é nulo com a espira dentro, entrando ou saindo.",
    "Sem variação de fluxo, não há fem induzida, não há corrente na espira e não há força magnética de freio. Puxando com velocidade constante, a pessoa só sustenta o peso: força igual a $mg$, independentemente da posição: **alternativa E**",
  ],
  "2010020": [
    "Cada fóton absorvido carrega $E_f=\\dfrac{hc}{\\lambda}=\\dfrac{6{,}62\\times10^{-34}\\cdot3\\times10^8}{6{,}80\\times10^{-7}}\\approx2{,}92\\times10^{-19}\\ \\text{J}$.",
    "Para fazer uma molécula de $CO_2$ reagir são necessários $2{,}34\\times10^{-18}\\ \\text{J}$, ou seja, $\\dfrac{2{,}34\\times10^{-18}}{2{,}92\\times10^{-19}}\\approx8$ fótons por molécula de $CO_2$.",
    "A reação consome $6$ moléculas de $CO_2$ para cada molécula de glicose formada, então são $6\\times8=48$ fótons por molécula de glicose: **alternativa C**",
  ],
  "2009001": [
    "Desenhe mentalmente o momento angular: é o vetor posição $\\vec{r}$ cruzado com o momento linear $\\vec{p} = m\\vec{v}$, ou seja, $\\vec{L} = \\vec{r} \\times m\\vec{v}$.",
    "Dimensão se multiplica como número: a posição contribui com um comprimento, $[r] = L$, e a massa com $[m] = M$.",
    "A velocidade é comprimento por tempo, $[v] = L\\,T^{-1}$; juntando tudo, $[L] = L \\cdot M \\cdot L\\,T^{-1} = L^{2}MT^{-1}$.",
    "Confira pela unidade: $\\text{kg}\\cdot\\text{m}^2/\\text{s}$, que é também a unidade de $\\text{J}\\cdot\\text{s}$. Logo $[L] = L^{2}MT^{-1}$: **alternativa D**.",
  ],
  "2009002": [
    "A carga é negativa e o campo aponta para $+x$: a força $\\vec{F} = q\\vec{E}$ aponta para o sentido contrário, isto é, para $-x$. A partícula entra andando para a direita, mas freando.",
    "Como o campo é uniforme, a aceleração é constante e negativa: é um movimento uniformemente variado, e o gráfico $x(t)$ é uma parábola de concavidade para baixo.",
    "No começo a inclinação da curva (a velocidade) é positiva, vai diminuindo, zera no ponto mais alto — quando a partícula para e inverte o sentido — e depois fica negativa, com $x$ diminuindo cada vez mais rápido.",
    "Isso elimina o gráfico triangular (velocidade mudando de repente), os que já começam descendo e o de concavidade para cima. Sobra a parábola de concavidade para baixo, que sobe, atinge o máximo e volta: **alternativa E**.",
  ],
  "2009003": [
    "Chame de $d$ o trecho, $v$ a velocidade do barco em relação à água e $c$ a velocidade da correnteza. Subindo, a correnteza atrapalha: a velocidade em relação à margem é $v - c$; descendo, ela ajuda: $v + c$.",
    "Então $\\dfrac{d}{v - c} = 10\\ \\text{h}$ e $\\dfrac{d}{v + c} = 4\\ \\text{h}$. Dividindo uma equação pela outra, o $d$ some: $\\dfrac{v + c}{v - c} = \\dfrac{10}{4} = 2{,}5$, donde $v + c = 2{,}5v - 2{,}5c$ e $v = \\dfrac{7}{3}c$.",
    "Com os motores desligados, quem carrega o barco é só a correnteza, com velocidade $c$. Da descida com motor, $d = 4(v + c) = 4\\left(\\dfrac{7}{3}c + c\\right) = \\dfrac{40}{3}c$.",
    "O tempo à deriva é $t = \\dfrac{d}{c} = \\dfrac{40}{3}\\ \\text{h} = 13{,}33\\ldots\\ \\text{h}$, ou seja, 13 horas e 20 minutos — repare que a distância nem precisou ser dada: **alternativa B**.",
  ],
  "2009004": [
    "Separe as duas ideias: velocidade escalar média usa o caminho percorrido; velocidade vetorial média usa só o deslocamento, do ponto de partida ao de chegada.",
    "Na ida e volta completa, o caminho total é $24{,}0\\ \\text{km/h} \\times 1{,}00\\ \\text{h} = 24{,}0\\ \\text{km}$. Como ida e volta têm o mesmo comprimento, $AB + BC = 12{,}0\\ \\text{km}$; com $BC = 3{,}00\\ \\text{km}$, vem $AB = 9{,}0\\ \\text{km}$.",
    "No percurso $ABCB$ ele andou $9{,}0 + 3{,}00 + 3{,}00 = 15{,}0\\ \\text{km}$ com velocidade escalar média de $20{,}0\\ \\text{km/h}$, logo gastou $\\Delta t = \\dfrac{15{,}0}{20{,}0} = 0{,}750\\ \\text{h}$.",
    "Mas o deslocamento nesse percurso é só de $A$ até $B$: os $3{,}00\\ \\text{km}$ de subida e de descida se cancelam, restando $9{,}0\\ \\text{km}$. Portanto $v = \\dfrac{9{,}0}{0{,}750} = 12{,}0\\ \\text{km/h}$.",
    "Os dados têm três algarismos significativos ($3{,}00$; $20{,}0$; $24{,}0$), então a resposta se escreve $12{,}0$, e não $12{,}00$: **alternativa A**.",
  ],
  "2009005": [
    "A conta é de energia: o carrinho parte do repouso a $H = 20\\sqrt{3}\\ \\text{m}$, perde energia para o atrito na rampa e no trecho horizontal, e o que sobra precisa bastar para ele passar pelo topo do loop sem descolar.",
    "Na rampa de $60^{\\circ}$, o comprimento deslizado é $\\dfrac{H}{\\operatorname{sen}60^{\\circ}}$ e a normal é $mg\\cos60^{\\circ}$; com $\\mu = 1/2$, o trabalho do atrito vale $\\mu mg\\cos60^{\\circ}\\cdot\\dfrac{H}{\\operatorname{sen}60^{\\circ}} = \\dfrac{1}{2}mg\\cdot\\dfrac{1}{\\sqrt{3}}\\cdot 20\\sqrt{3} = 10\\,mg$ (em joules, com $mg$ em newtons e o $10$ em metros).",
    "No trecho horizontal de $20\\ \\text{m}$, o atrito rouba $\\mu mg \\cdot 20 = 10\\,mg$. Somando: de $mgH = 20\\sqrt{3}\\,mg$ sobram $mg\\left(20\\sqrt{3} - 20\\right)$ ao pé do loop.",
    "No limite de não descolar, no topo só o peso faz o papel de centrípeta: $\\dfrac{mv_{\\text{topo}}^2}{R} = mg$. A energia no topo é então $mg(2R) + \\dfrac{1}{2}mv_{\\text{topo}}^2 = 2mgR + \\dfrac{1}{2}mgR = \\dfrac{5}{2}mgR$.",
    "Igualando ao que sobrou: $\\dfrac{5}{2}R = 20\\sqrt{3} - 20$, ou seja, $R = 8\\left(\\sqrt{3} - 1\\right)\\ \\text{m} \\approx 5{,}86\\ \\text{m}$: **alternativa C**.",
  ],
  "2009006": [
    "Pense na matéria escura como uma esfera uniforme em volta do centro: pela lei das cascas (o teorema de Gauss gravitacional), só a matéria escura que está dentro da órbita da estrela puxa a estrela; a que está fora, em cascas esféricas, se cancela.",
    "Como a densidade é $\\rho > 0$, há massa extra dentro da órbita, e ela atrai a estrela para o centro, somando-se à atração do buraco negro. A força resultante $\\vec{F}$ continua atrativa, só que mais intensa.",
    "Numa órbita circular de raio fixo, quem segura a estrela na curva é essa força: $\\dfrac{mv^2}{r} = F$. Se $F$ aumenta e $r$ é o mesmo, $v$ tem de aumentar.",
    "Portanto, com matéria escura a força é atrativa e a velocidade orbital é maior do que sem ela: **alternativa C**.",
  ],
  "2009007": [
    "Monte a cadeia de causas do oscilador: a aceleração muda a velocidade, e a velocidade muda a posição. Aumento de $a$ implica aumento de $v$ (seta $+$ de $a$ para $v$), e aumento de $v$ implica aumento de $x$ (seta $+$ de $v$ para $x$).",
    "O que fecha o ciclo é a mola: quanto maior o deslocamento $x$, maior a força restauradora no sentido contrário, ou seja, menor a aceleração — no MHS, $a = -\\omega^2 x$. É uma seta com sinal $-$ de $x$ de volta para $a$.",
    "Esse sinal negativo é o coração do oscilador: é ele que faz o sistema 'voltar' em vez de fugir. O diagrama com $a \\xrightarrow{+} v \\xrightarrow{+} x$ e o retorno $x \\xrightarrow{-} a$ é o correto: **alternativa B**.",
  ],
  "2009008": [
    "A seção submersa da balsa é um triângulo de vértice para baixo e ângulo $\\theta$ no vértice. Se a profundidade submersa é $h$, a meia-largura na linha d'água é $h\\tan\\dfrac{\\theta}{2}$, então a área submersa vale $\\dfrac{1}{2}\\cdot 2h\\tan\\dfrac{\\theta}{2}\\cdot h = h^2\\tan\\dfrac{\\theta}{2}$.",
    "Multiplicando pelo comprimento $L$ do prisma, o volume deslocado é $V = Lh^2\\tan\\dfrac{\\theta}{2}$, e o empuxo, $\\rho gV$ — repare que ele cresce com o quadrado da profundidade, porque a balsa vai alargando para cima.",
    "Sem carga, o empuxo a $h_0$ sustenta só o peso da balsa. Com carga $P$ (peso) e profundidade $h_1$, o empuxo extra é exatamente o que sustenta a carga: $P = \\rho gL\\left(h_1^2 - h_0^2\\right)\\tan\\dfrac{\\theta}{2}$.",
    "Logo $P = \\rho gL\\left(h_1^2 - h_0^2\\right)\\tan\\dfrac{\\theta}{2}$: **alternativa D**.",
  ],
  "2009009": [
    "Primeiro, o relógio da questão: a bola 1 sobe a $30\\ \\text{m/s}$ com $g = 10\\ \\text{m/s}^2$, então leva $t = \\dfrac{30}{10} = 3\\ \\text{s}$ para parar no topo, a $y_1 = 30\\cdot 3 - 5\\cdot 3^2 = 45\\ \\text{m}$ de altura.",
    "Nesse mesmo instante, a bola 2, lançada a $50\\ \\text{m/s}$ a $30^{\\circ}$, andou na horizontal $x_2 = 50\\cos30^{\\circ}\\cdot 3 = 75\\sqrt{3}\\ \\text{m} \\approx 129{,}9\\ \\text{m}$.",
    "Na vertical, a componente inicial dela é $50\\operatorname{sen}30^{\\circ} = 25\\ \\text{m/s}$, então $y_2 = 25\\cdot 3 - 5\\cdot 3^2 = 30\\ \\text{m}$.",
    "A separação é a hipotenusa de catetos $75\\sqrt{3}\\ \\text{m}$ e $45 - 30 = 15\\ \\text{m}$: $d^2 = \\left(75\\sqrt{3}\\right)^2 + 15^2 = 16875 + 225 = 17100$, ou seja, $d = \\sqrt{17100}\\ \\text{m} \\approx 130{,}8\\ \\text{m}$: **alternativa C**.",
  ],
  "2009010": [
    "As duas bolas caem juntas, com a mesma velocidade ao chegar ao chão: $v = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 5} = 10\\ \\text{m/s}$. A de basquete bate no chão e volta para cima a $10\\ \\text{m/s}$, encontrando a de tênis ainda descendo a $10\\ \\text{m/s}$ — é um choque frontal com velocidade relativa de $20\\ \\text{m/s}$.",
    "No choque perfeitamente elástico entre a bola pesada ($M = 600\\ \\text{g}$, subindo a $+10\\ \\text{m/s}$) e a leve ($m = 60\\ \\text{g}$, descendo a $-10\\ \\text{m/s}$), a velocidade final da leve é $v' = \\dfrac{m - M}{m + M}(-10) + \\dfrac{2M}{m + M}(10)$.",
    "Como $M = 10m$: $v' = \\dfrac{-9}{11}(-10) + \\dfrac{20}{11}(10) = \\dfrac{90 + 200}{11} = \\dfrac{290}{11} \\approx 26{,}4\\ \\text{m/s}$ para cima — a bola leve 'pega carona' no ricochete da pesada e sai bem mais rápida do que caiu.",
    "Subindo a $26{,}4\\ \\text{m/s}$, ela alcança $h = \\dfrac{v'^2}{2g} = \\dfrac{(290/11)^2}{20} \\approx 34{,}8\\ \\text{m}$, ou seja, cerca de $35\\ \\text{m}$: **alternativa E**.",
  ],
  "2009011": [
    "Num espelho convexo a imagem é sempre direita, virtual e menor. Se $|f|$ é o módulo da distância focal e $p$ a distância do objeto, a ampliação vale $A = \\dfrac{|f|}{p + |f|}$ — quanto mais longe o objeto, menor a imagem, como num espelho retrovisor.",
    "Com imagem de $3/4$ da altura do objeto a $p_1$: $\\dfrac{|f|}{p_1 + |f|} = \\dfrac{3}{4}$, donde $4|f| = 3p_1 + 3|f|$ e $|f| = 3p_1$. Descobrimos o espelho: sua focal vale três vezes $p_1$.",
    "Para a imagem cair a $1/4$ da altura do objeto: $\\dfrac{3p_1}{p_2 + 3p_1} = \\dfrac{1}{4}$, ou seja, $p_2 + 3p_1 = 12p_1$.",
    "Portanto $p_2 = 9p_1$: **alternativa A**.",
  ],
  "2009012": [
    "Imagine a cunha como uma lâmina cuja espessura cresce devagar a partir do vértice: a uma distância $x$ do vértice, a espessura é $t \\approx \\theta x$ (ângulo pequeno, em radianos).",
    "O raio que reflete na face inferior atravessa a lâmina duas vezes, com caminho óptico extra $2nt$; o que reflete na face superior ainda ganha meia onda de defasagem na reflexão. Franja escura aparece quando $2nt = m\\lambda$, para $m$ inteiro.",
    "Passando de uma franja escura para a vizinha, $m$ aumenta de 1 e a espessura aumenta de $\\Delta t$ com $2n\\,\\Delta t = \\lambda$. Como as franjas distam $e$ uma da outra, $\\Delta t = \\theta e$.",
    "Logo $2n\\theta e = \\lambda$, isto é, $\\theta = \\dfrac{\\lambda}{2ne}$ — os dados $m$ e $x$ são distratores, pois o espaçamento já traz a informação: **alternativa A**.",
  ],
  "2009013": [
    "Num condutor em equilíbrio, a carga mora toda na superfície e o campo dentro do material é nulo — se houvesse campo, as cargas livres se moveriam até cancelá-lo. O ponto a $r = R/3$ está dentro da esfera, então $E = 0$.",
    "Potencial é outra história: sem campo dentro, o potencial não varia de um ponto interno a outro; ele é constante e igual ao da superfície.",
    "Na superfície, a esfera carregada se comporta como uma carga pontual $q$ no centro: $U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R}$.",
    "Portanto $E = 0\\ \\text{V/m}$ e $U = \\dfrac{q}{4\\pi\\varepsilon_0 R}$: **alternativa B**.",
  ],
  "2009014": [
    "A haste desce o plano de $30^{\\circ}$ e a componente do peso ao longo do plano a empurra para baixo: $mg\\operatorname{sen}30^{\\circ} = 5{,}0\\cdot 10\\cdot 0{,}5 = 25\\ \\text{N}$ (com $g = 10\\ \\text{m/s}^2$). Se a velocidade ficou constante, alguma força de $25\\ \\text{N}$ segura a haste para cima do plano.",
    "Quem segura é o freio magnético: ao deslizar, a haste corta o fluxo e induz uma fem $\\mathcal{E} = BLv$, com $L = 1{,}0\\ \\text{m}$ e $v = 2{,}0\\ \\text{m/s}$. A corrente no circuito é $i = \\dfrac{BLv}{R} = \\dfrac{B\\cdot 1{,}0\\cdot 2{,}0}{2{,}0} = B$ (em ampères, com $B$ em teslas).",
    "Essa corrente, dentro do campo, sofre a força magnética $F = BiL = B\\cdot B\\cdot 1{,}0 = B^2$, oposta ao movimento, como manda a lei de Lenz.",
    "No equilíbrio, $B^2 = 25$, ou seja, $B = 5{,}0\\ \\text{T}$: **alternativa E**.",
  ],
  "2009015": [
    "Leia a figura: as linhas de campo entre os dois fios se somam em vez de se cancelarem, o que indica correntes em sentidos opostos — e o fio da direita, com linhas mais densas em volta, conduz a corrente maior.",
    "Correntes paralelas em sentidos opostos se repelem: o fio da esquerda é empurrado para longe do da direita, isto é, para a esquerda.",
    "Quanto às intensidades, não importa que as correntes sejam diferentes: a força que um fio faz no outro e a que o outro faz no um formam um par ação–reação, com a mesma magnitude $F = \\dfrac{\\mu_0 i_1 i_2}{2\\pi d}$ por unidade de comprimento.",
    "Logo, a força no fio da esquerda atua para a esquerda e tem magnitude igual à da força no fio da direita: **alternativa D**.",
  ],
  "2009016": [
    "Com a bateria ligada, o campo entre as placas é uniforme: $E = \\dfrac{V}{d}$. É esse campo que polariza o dielétrico, deslocando suas cargas e fazendo aparecer carga induzida (de polarização) nas suas superfícies, como mostra a figura.",
    "A densidade dessa carga induzida é a polarização $P = (\\varepsilon - \\varepsilon_0)E$: do deslocamento elétrico total $D = \\varepsilon E$, a parte $\\varepsilon_0 E$ corresponde ao vácuo, e só o excedente vem da resposta do material.",
    "Multiplicando pela área $S$ da placa: $q = (\\varepsilon - \\varepsilon_0)\\,E\\,S = (\\varepsilon - \\varepsilon_0)\\dfrac{SV}{d}$.",
    "Repare que a carga livre nas placas seria maior, $\\varepsilon SV/d$; a induzida no dielétrico é só a parcela $(\\varepsilon - \\varepsilon_0)SV/d$: **alternativa D**.",
  ],
  "2009017": [
    "Na difração por fenda única, o máximo central é o dobro de largo que os demais, e o primeiro mínimo aparece onde a diferença de caminho entre as bordas da fenda vale um comprimento de onda: $a\\operatorname{sen}\\theta = \\lambda$, sendo $a$ a largura da fenda.",
    "Na figura, as linhas pontilhadas marcam os mínimos em $1$, $2$ e $3\\ \\text{cm}$ do centro: o primeiro mínimo está a $y = 1\\ \\text{cm}$ do máximo central, num anteparo a $L = 10\\ \\text{cm}$. Logo $\\operatorname{sen}\\theta \\approx \\tan\\theta = \\dfrac{y}{L} = \\dfrac{1}{10} = 0{,}1$.",
    "Então $a = \\dfrac{\\lambda}{\\operatorname{sen}\\theta} = \\dfrac{500\\ \\text{nm}}{0{,}1} = 5000\\ \\text{nm} = 5{,}00\\ \\mu\\text{m}$.",
    "Portanto a largura da fenda é $5{,}00\\ \\mu\\text{m}$: **alternativa C**.",
  ],
  "2009018": [
    "Mude para o referencial do elevador: ele e a bola caem com a mesma aceleração $g$, então, um em relação ao outro, é como se a gravidade tivesse sumido — dentro do elevador em queda livre, tudo flutua.",
    "Nesse referencial, a bola foi jogada para baixo com velocidade $v$ e segue em movimento retilíneo uniforme, sem acelerar nem frear, até o piso.",
    "Para percorrer a altura $h$ com velocidade constante $v$, o tempo é simplesmente $t = \\dfrac{h}{v}$.",
    "Logo $t = h/v$: **alternativa B**.",
  ],
  "2009019": [
    "Empurre o cubo um pouquinho para baixo, de $x$: o volume submerso aumenta de $A\\,x$, onde $A = (1{,}00\\ \\text{m})^2$ é a área da base, e o empuxo cresce de $\\rho g A x$, empurrando o cubo de volta para cima. É uma força restauradora proporcional ao deslocamento, como a de uma mola de constante $k = \\rho g A$.",
    "Numericamente, $k = 1000\\cdot 10\\cdot 1{,}00 = 10000\\ \\text{N/m}$ — cada centímetro a mais de imersão gera $100\\ \\text{N}$ extras de empuxo.",
    "A frequência angular do MHS é $\\omega = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{10000}{81}} = \\dfrac{100}{9}\\ \\text{rad/s} \\approx 11{,}1\\ \\text{rad/s}$.",
    "Portanto $\\omega = 100/9\\ \\text{rad/s}$: **alternativa A**.",
  ],
  "2009020": [
    "O pêndulo é solto da horizontal, então a massa desce uma altura igual ao comprimento $L$ do fio até o ponto mais baixo, ganhando velocidade pela conservação da energia: $mgL = \\dfrac{1}{2}mv^2$, ou seja, $v^2 = 2gL$.",
    "No ponto mais baixo, a tração precisa sustentar o peso e ainda fornecer a força centrípeta que curva a trajetória: $T - mg = \\dfrac{mv^2}{L} = \\dfrac{m\\cdot 2gL}{L} = 2mg$.",
    "Logo $T = mg + 2mg = 3mg$, e é aí, no ponto mais baixo, que a tração é máxima.",
    "O fio deve resistir a pelo menos $3mg$: **alternativa C**.",
  ],
  "2008001": [
    "Desenhe os potenciais antes de fechar a chave: tome o fio inferior como zero. As duas fontes da direita, em série, colocam o ponto médio entre as lâmpadas em $V$ e o topo de $L_1$ em $2V$.",
    "Como $L_1$ e $L_2$ são idênticas e estão em série sob $2V$, cada uma fica com metade: $V$ em $L_2$ (de $V$ até $0$) e $V$ em $L_1$ (de $2V$ até $V$).",
    "Ao fechar a chave, a fonte da esquerda liga o ponto médio das lâmpadas ao seu terminal $+$, com o $-$ no fio inferior: ela impõe exatamente $V$ nesse ponto médio, que já estava em $V$.",
    "Nada muda nos potenciais dos três nós, logo a tensão em cada lâmpada continua $V$ e o brilho das duas permanece o mesmo: **alternativa E**.",
  ],
  "2008002": [
    "Para uma órbita circular, quem segura o planeta é a gravidade da estrela: é a terceira lei de Kepler, $T^2 \\propto \\dfrac{r^3}{M}$, ou seja, a massa central é proporcional a $r^3/T^2$.",
    "Compare com o sistema Sol–Terra dividindo uma relação pela outra, para os fatores $4\\pi^2/G$ cancelarem: $\\dfrac{M_{\\text{Gliese}}}{M_{\\text{Sol}}} = \\left(\\dfrac{r}{r_{\\text{Terra}}}\\right)^3 \\left(\\dfrac{T_{\\text{Terra}}}{T}\\right)^2$.",
    "Substitua $r = r_{\\text{Terra}}/14$ e $T = 13$ dias, com $T_{\\text{Terra}} = 365$ dias: $\\dfrac{M_{\\text{Gliese}}}{M_{\\text{Sol}}} = \\dfrac{1}{14^3}\\left(\\dfrac{365}{13}\\right)^2 = \\dfrac{365^2}{2744 \\cdot 169}$.",
    "Refazendo a conta: $\\dfrac{133225}{463736} \\approx 0{,}29$, ou seja, cerca de $0{,}3$ da massa do Sol: **alternativa D**.",
  ],
  "2008003": [
    "Pela figura, o vão tem $10 + 30 = 40\\ \\text{cm}$ de largura e a barra tem $50\\ \\text{cm}$: é o triângulo $3$-$4$-$5$, com $\\cos\\theta = 40/50 = 0{,}8$ e $\\operatorname{sen}\\theta = 0{,}6$ para a inclinação da barra.",
    "Sem atrito, as paredes só empurram na horizontal. Na vertical só há a tensão da corda para cima e o peso de $3000\\ \\text{N}$ para baixo, logo a tensão é $T = 3000\\ \\text{N}$.",
    "Agora o equilíbrio de torques em torno do ponto $Q$ da corda: o peso está $10\\ \\text{cm}$ à direita de $Q$ (pela figura, $20\\ \\text{cm}$ da parede esquerda) e produz torque horário $3000 \\cdot 0{,}10 = 300\\ \\text{N}\\cdot\\text{m}$.",
    "Quem compensa são as reações horizontais das paredes, iguais entre si (chame de $R$): a de $S$ está $30\\ \\text{cm}$ à direita de $Q$ na horizontal, ou seja, $30 \\cdot \\tfrac{3}{4} = 22{,}5\\ \\text{cm}$ acima; a da esquerda está $7{,}5\\ \\text{cm}$ abaixo de $Q$. Juntas, o torque anti-horário é $R(0{,}225 + 0{,}075) = 0{,}30R$.",
    "Igualando, $0{,}30R = 300$, donde $R = 1000\\ \\text{N}$. A razão pedida é $\\dfrac{T}{R} = \\dfrac{3000}{1000} = 3{,}0$: **alternativa B**.",
  ],
  "2008004": [
    "A balança de mola não mede massa: mede a força com que a plataforma precisa empurrar o objeto, isto é, o peso aparente.",
    "Numa Terra esférica e homogênea, a atração gravitacional é a mesma em toda a superfície; o que muda com a latitude é o efeito da rotação: cada ponto descreve um círculo em torno do eixo, e parte da gravidade é 'gasta' como força centrípeta desse giro.",
    "No Equador esse desconto é máximo; conforme a latitude aumenta, o raio do círculo de rotação diminui, o desconto diminui e a leitura cresce.",
    "Nos polos, latitude $90^\\circ$, o objeto está sobre o eixo, não gira em círculo nenhum e a balança lê o peso cheio: é a maior leitura: **alternativa C**.",
  ],
  "2008005": [
    "Intensidade é potência por área: $[I] = \\dfrac{\\text{W}}{\\text{m}^2} = \\dfrac{\\text{kg}\\cdot\\text{m}^2/\\text{s}^3}{\\text{m}^2} = \\text{kg}\\cdot\\text{s}^{-3}$.",
    "Monte as dimensões do lado direito: $\\rho v$ tem $\\dfrac{\\text{kg}}{\\text{m}^3}\\cdot\\dfrac{\\text{m}}{\\text{s}} = \\text{kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$; a frequência entra como $f^x \\sim \\text{s}^{-x}$ e a amplitude como $a^y \\sim \\text{m}^y$.",
    "Juntando tudo: $[I] = \\text{kg}\\cdot\\text{m}^{y-2}\\cdot\\text{s}^{-1-x}$. Para isso ser $\\text{kg}\\cdot\\text{s}^{-3}$, o expoente de metro tem de sumir, $y - 2 = 0$, e o de segundo tem de dar $-3$, $-1 - x = -3$.",
    "Logo $y = 2$ e $x = 2$, como se espera de uma energia que cresce com o quadrado da amplitude e da frequência: **alternativa A**.",
  ],
  "2008006": [
    "Imagine os dois osciladores como dois relógios de fase: o período é $T = 8/3\\ \\text{s}$, então a fase avança com $\\omega = \\dfrac{2\\pi}{T} = \\dfrac{3\\pi}{4}\\ \\text{rad/s}$.",
    "Conte o tempo a partir do instante em que $P_2$ está no deslocamento máximo: sua posição é $x_2 = a\\cos(\\omega t)$. Após $t = 8/9\\ \\text{s}$, a fase é $\\omega t = \\dfrac{3\\pi}{4}\\cdot\\dfrac{8}{9} = \\dfrac{2\\pi}{3}$, e $x_2 = a\\cos\\dfrac{2\\pi}{3} = -\\dfrac{a}{2}$.",
    "$P_1$ está adiantado de $\\pi/12$ rad em relação a $P_2$ (é $P_2$ que está atrasado), então a fase de $P_1$ nesse instante é $\\dfrac{2\\pi}{3} + \\dfrac{\\pi}{12} = \\dfrac{3\\pi}{4}$, e $x_1 = a\\cos\\dfrac{3\\pi}{4} = -\\dfrac{\\sqrt{2}}{2}a \\approx -0{,}71a$.",
    "A distância entre eles é $|x_1 - x_2| = (0{,}71 - 0{,}50)a \\approx 0{,}21a$: **alternativa D**.",
  ],
  "2008007": [
    "Use a regra da mão direita em cada fio separadamente, lembrando que o campo de um fio longo circula em torno dele.",
    "Fio $L$, corrente para baixo ($-y$): à direita do fio (quadrantes I e IV) o campo sai da página; à esquerda (II e III), entra na página.",
    "Fio $M$, corrente para a esquerda ($-x$): acima do fio (quadrantes I e II) o campo entra na página; abaixo (III e IV), sai da página.",
    "Comparando quadrante a quadrante: em I, $L$ sai e $M$ entra (opostos); em II, ambos entram; em III, $L$ entra e $M$ sai (opostos); em IV, ambos saem. Os sentidos são opostos em I e III: **alternativa E**.",
  ],
  "2008008": [
    "O torque sobre uma espira plana em campo paralelo ao plano é $\\tau = I B A$, com $A$ a área da espira — é o que o enunciado já mostra para o retângulo, $\\tau = IBab$.",
    "Ao mudar a forma da espira sem trocar o fio, o perímetro fica fixo: $2(a+b)$. Para maximizar o torque, basta maximizar a área cercada por esse perímetro.",
    "A figura de maior área para um dado perímetro é o círculo: $2\\pi r = 2(a+b)$ dá $r = \\dfrac{a+b}{\\pi}$ e área $A_{\\text{máx}} = \\pi r^2 = \\dfrac{(a+b)^2}{\\pi}$.",
    "Portanto $\\tau_{\\text{máx}} = IB\\dfrac{(a+b)^2}{\\pi}$: **alternativa A**.",
  ],
  "2008009": [
    "Na aniquilação, toda a energia das duas partículas — cinética mais a de repouso — vira energia dos fótons. Primeiro a energia de repouso de cada uma: $mc^2 = 9{,}11\\times10^{-31}\\cdot(3{,}00\\times10^8)^2 \\approx 8{,}20\\times10^{-14}\\ \\text{J}$, que dividida por $1{,}6\\times10^{-19}\\ \\text{J/eV}$ dá $\\approx 0{,}51\\ \\text{MeV}$.",
    "Cada partícula carrega, então, $1{,}20 + 0{,}51 = 1{,}71\\ \\text{MeV}$, e o total disponível é o dobro disso.",
    "Como as quantidades de movimento são iguais e opostas, o momento total é zero; os dois fótons saem em sentidos opostos com energias iguais, cada um com metade do total: $E = 1{,}71\\ \\text{MeV}$.",
    "O comprimento de onda sai de $E = hc/\\lambda$: $\\lambda = \\dfrac{6{,}63\\times10^{-34}\\cdot3{,}00\\times10^8}{1{,}71\\times10^6\\cdot1{,}6\\times10^{-19}} \\approx 7{,}27\\times10^{-13}\\ \\text{m} = 727\\ \\text{fm}$, ou seja, $E = 1{,}71\\ \\text{MeV}$ e $\\lambda \\approx 726\\ \\text{fm}$: **alternativa C**.",
  ],
  "2008010": [
    "A carga que circula numa bobina é a variação total de fluxo dividida pela resistência, $Q = \\dfrac{N\\,\\Delta\\Phi}{R}$ — o tempo da rotação não importa, só o antes e o depois.",
    "No início o campo é paralelo ao plano da bobina, ou seja, perpendicular à normal: o fluxo é zero. Ao girar o plano de $30^\\circ$, a normal passa a fazer $60^\\circ$ com $\\vec{B}$, como mostra a figura da posição final.",
    "O fluxo final por espira é $\\Phi = BA\\cos 60^\\circ = 4\\cdot0{,}5\\cdot0{,}5 = 1{,}0\\ \\text{Wb}$; com $80$ espiras, a variação total é $80\\ \\text{Wb}$.",
    "Logo $Q = \\dfrac{80}{40} = 2{,}0\\ \\text{C}$: **alternativa B**.",
  ],
  "2008011": [
    "Pela figura, o campo sai da página (os pontinhos) e a corrente sobe pelo lado esquerdo $HG$; fechando o circuito, ela desce pela barra móvel $MN$.",
    "Uma barra com corrente em campo magnético sofre força $\\vec{F} = I\\vec{L}\\times\\vec{B}$: corrente para baixo e campo saindo da página dão força para a esquerda (regra da mão direita: baixo $\\times$ para fora $=$ esquerda).",
    "O gerador é de corrente constante, então $I$ não diminui com o movimento — nem a força induzida pelo deslocamento consegue alterá-la. Sem atrito, a força resultante é constante.",
    "Força constante para a esquerda significa aceleração constante para a esquerda: **alternativa E**.",
  ],
  "2008012": [
    "Na subida, peso e atrito trabalham juntos contra o bloco: ao longo do plano, a desaceleração é $g(\\operatorname{sen}\\theta + \\mu\\cos\\theta)$, pois a componente do peso é $mg\\operatorname{sen}\\theta$ e o atrito é $\\mu mg\\cos\\theta$.",
    "O bloco para após percorrer $d = \\dfrac{V_0^2}{2g(\\operatorname{sen}\\theta + \\mu\\cos\\theta)}$ plano acima.",
    "Na descida o atrito inverte de sentido e passa a segurar o bloco: a aceleração é $g(\\operatorname{sen}\\theta - \\mu\\cos\\theta)$, menor que na subida — é por isso que ele volta mais devagar do que foi.",
    "Descendo a mesma distância $d$ a partir do repouso, $V^2 = 2g(\\operatorname{sen}\\theta - \\mu\\cos\\theta)\\,d = V_0^2\\,\\dfrac{\\operatorname{sen}\\theta - \\mu\\cos\\theta}{\\operatorname{sen}\\theta + \\mu\\cos\\theta}$, ou seja, $V = V_0\\sqrt{\\dfrac{\\operatorname{sen}\\theta - \\mu\\cos\\theta}{\\operatorname{sen}\\theta + \\mu\\cos\\theta}}$: **alternativa B**.",
  ],
  "2008013": [
    "Dois ingredientes: o gato é um projétil e, na horizontal, gato e prancha trocam quantidade de movimento sem forças externas.",
    "Se o gato salta com velocidade $v$ a um ângulo $\\theta$, o tempo de voo é o de subir e descer: $t = \\dfrac{2v\\operatorname{sen}\\theta}{g}$.",
    "Na horizontal, a conservação do momento dá $mv\\cos\\theta = Mu$, com $u$ a velocidade de recuo da prancha. E o afastamento relativo durante o voo é a soma dos deslocamentos: $(v\\cos\\theta + u)t = L$.",
    "De $mv\\cos\\theta = Mu$ vem $v\\cos\\theta = \\dfrac{Mu}{m}$; substituindo no afastamento, $L = u\\left(1 + \\dfrac{M}{m}\\right)\\dfrac{2v\\operatorname{sen}\\theta}{g}$, e usando $v = \\dfrac{Mu}{m\\cos\\theta}$ chega-se a $L = \\dfrac{2M}{g}\\left(1 + \\dfrac{M}{m}\\right)\\dfrac{u^2}{m}\\tan\\theta$ a menos de rearranjo dos fatores de massa.",
    "Isolando $u$: $u = \\sqrt{\\dfrac{gLm}{(1 + M/m)\\,2M\\tan\\theta}}$: **alternativa D**.",
  ],
  "2008014": [
    "Pela figura, o ponto $T$ da barra está $2\\ \\text{m}$ acima de $O$ e o aro parte de $P$, a $2\\ \\text{m}$ de $T$ ao longo da barra. Ou seja, $OP$ é a hipotenusa de um triângulo de catetos $2$ e $2$: $OP = 2\\sqrt{2} \\approx 2{,}83\\ \\text{m}$.",
    "A mola tem comprimento natural $L_0 = 1\\ \\text{m}$, então em $P$ ela está distendida de $x_P = 2\\sqrt{2} - 1 \\approx 1{,}83\\ \\text{m}$; em $T$, a distância a $O$ é $2\\ \\text{m}$ e a distensão é $x_T = 1\\ \\text{m}$.",
    "Sem atrito e com a barra horizontal (a gravidade não trabalha), a energia elástica perdida vira cinética: $\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}k\\left(x_P^2 - x_T^2\\right)$.",
    "Com $m = 1\\ \\text{kg}$ e $k = 10\\ \\text{N/m}$: $v^2 = 10\\left[(2\\sqrt{2}-1)^2 - 1\\right] = 10\\cdot2{,}34 \\approx 23{,}4$, logo $v = \\sqrt{23{,}4}\\ \\text{m/s}$: **alternativa C**.",
  ],
  "2008015": [
    "Primeiro traduza a impedância para o fio: $z = \\mu v$ com $v = \\sqrt{\\tau/\\mu}$ dá $z = \\sqrt{\\mu\\tau}$, ou seja, $z$ cresce com a raiz da densidade linear.",
    "No meio 2 a densidade é $4\\mu$, logo $z_2 = 2z_1$: o trecho mais pesado é 'mais duro' para a onda.",
    "Aplicando as fórmulas dadas: $a_r = \\dfrac{z_1 - z_2}{z_1 + z_2}a_1 = \\dfrac{1-2}{1+2}a_1 = -\\dfrac{a_1}{3}$ e $a_t = \\dfrac{2z_1}{z_1+z_2}a_1 = \\dfrac{2}{3}a_1$.",
    "Leitura física: a refletida volta invertida (sinal negativo) e com um terço da amplitude; a transmitida mantém o sinal, com dois terços — o dobro da refletida em módulo. É exatamente o desenho da figura A, com o pulso $r$ invertido e menor e o $t$ para cima e cerca de duas vezes maior: **alternativa A**.",
  ],
  "2008016": [
    "Leia o gráfico como uma soma de senos: o padrão se repete a cada $\\approx 36\\ \\text{ms}$, com picos de $\\approx +2{,}5\\ \\text{V}$ e vales de $\\approx -2{,}5\\ \\text{V}$, e entre um pico e outro aparecem ondulações menores, de cerca de $0{,}6\\ \\text{V}$.",
    "Essas ondulações são a assinatura de harmônicos somados à fundamental: uma senoide pura seria lisa, sem os 'ombros' que o gráfico mostra.",
    "Teste a soma de fundamental, primeira harmônica ($2f$) e segunda harmônica ($3f$), todas com amplitude $1\\ \\text{V}$: $y = \\operatorname{sen}x + \\operatorname{sen}2x + \\operatorname{sen}3x$. Como os três senos nunca atingem o máximo ao mesmo tempo, o pico da soma não é $3\\ \\text{V}$, e sim $\\approx 2{,}5\\ \\text{V}$ — exatamente o pico do gráfico, com as ondulações intermediárias de $\\approx 0{,}6\\ \\text{V}$.",
    "Se os harmônicos tivessem amplitude metade, ou fossem 5 e 10 vezes menores, os picos e as ondulações seriam bem menores que os do gráfico. Logo é a soma da fundamental com a primeira e a segunda harmônicas, todas de mesma amplitude: **alternativa A**.",
  ],
  "2008017": [
    "O garoto desce como um pêndulo de comprimento $L$: ao chegar ao nível do gato, desceu a altura $H$, então sua velocidade horizontal é $v = \\sqrt{2gH}$.",
    "Ao apanhar o gato, a colisão é inelástica e curtíssima: conserva-se a quantidade de movimento horizontal, $Mv = (M+m)v'$, e o conjunto sai mais devagar, $v' = \\dfrac{M}{M+m}\\sqrt{2gH}$.",
    "Logo após a pegada, o conjunto está no ponto mais baixo do pêndulo, onde a tensão precisa sustentar o peso e ainda fornecer a força centrípeta: $T - (M+m)g = (M+m)\\dfrac{v'^2}{L}$.",
    "Substituindo $v'^2 = \\left(\\dfrac{M}{M+m}\\right)^2 2gH$: $T = (M+m)g\\left[1 + \\left(\\dfrac{M}{M+m}\\right)^2\\dfrac{2H}{L}\\right]$: **alternativa D**.",
  ],
  "2008018": [
    "Na interferência dos dois orifícios, há máximo de um comprimento de onda quando a diferença de caminho $d\\operatorname{sen}\\theta$ é um múltiplo inteiro dele, e mínimo quando é um múltiplo ímpar de meio comprimento de onda.",
    "Queremos uma direção em que um dos comprimentos esteja em máximo e o outro em mínimo, para só um deles ser observado. Como $\\lambda_1$ é $15\\%$ maior que $\\lambda_2$, vale $\\lambda_1 = 1{,}15\\,\\lambda_2$.",
    "Teste $\\operatorname{sen}\\theta = 10\\lambda_1/d$: a diferença de caminho é $10\\lambda_1$, máximo para $\\lambda_1$; mas $10\\lambda_1 = 11{,}5\\,\\lambda_2$, que é múltiplo ímpar de $\\lambda_2/2$, ou seja, mínimo para $\\lambda_2$.",
    "Nessa direção só se observa a luz de comprimento $\\lambda_1$: **alternativa B**.",
  ],
  "2008019": [
    "Com a lâmina dielétrica de espessura $d/4$ encostada numa placa, o espaço entre as placas vira duas camadas em série: uma de vácuo com $3d/4$ e outra de dielétrico com $d/4$.",
    "Capacitores em série somam os inversos. A camada de vácuo, mais fina que o vão original, tem $C_{\\text{vácuo}} = \\dfrac{\\varepsilon_0 A}{3d/4} = \\dfrac{4}{3}C_0$; a camada dielétrica tem $C_{\\text{diel}} = \\dfrac{K\\varepsilon_0 A}{d/4} = 4KC_0$.",
    "Então $\\dfrac{1}{C_1} = \\dfrac{1}{(4/3)C_0} + \\dfrac{1}{4KC_0} = \\dfrac{1}{C_0}\\left(\\dfrac{3}{4} + \\dfrac{1}{4K}\\right) = \\dfrac{3K+1}{4KC_0}$.",
    "Invertendo a leitura, $\\dfrac{C_0}{C_1} = \\dfrac{3K+1}{4K}$: **alternativa A**.",
  ],
  "2008020": [
    "Num processo adiabático não entra nem sai calor, então todo o trabalho feito sobre o gás vira energia interna: $W = \\Delta U = nC_V\\Delta T$.",
    "O oxigênio é diatômico: $C_V = \\tfrac{5}{2}R$ e $\\gamma = \\dfrac{C_p}{C_V} = \\dfrac{7}{5} = 1{,}4$. Na compressão adiabática, $TV^{\\gamma-1}$ é constante, logo $\\dfrac{T_f}{T_i} = \\left(\\dfrac{v_i}{v_f}\\right)^{\\gamma-1} = 2^{0{,}4}$.",
    "Assim, $\\Delta T = T_i\\left(2^{0{,}4} - 1\\right)$ e, usando $nRT_i = p_iv_i$, o trabalho é $W = \\tfrac{5}{2}nR\\,T_i\\left(2^{0{,}4} - 1\\right)$.",
    "Portanto $W = \\dfrac{5}{2}p_iv_i\\left(2^{0{,}4} - 1\\right)$: **alternativa C**.",
  ],
};
