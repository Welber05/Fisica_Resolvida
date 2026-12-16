// Resoluções textuais do ITA: 2026-2019 (105 de 325 questões; levas por ano,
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
  ]
};
