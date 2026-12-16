// Resoluções textuais do ITA: 2026-2023 (48 de 325 questões; levas por ano,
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
  ]
};
