# Curva Bezier

Curvas Bezier são usadas em computação gráfica para desenhar formas, para animação CSS e em muitos outros lugares.

Elas são uma coisa bem simples, que vale a pena estudar uma vez e depois se sentir confortável no mundo dos gráficos vetoriais e das animações avançadas.

```smart header="Um pouco de teoria, por favor"
Este artigo traz uma visão teórica, mas bastante necessária, do que são as curvas Bezier, enquanto [o próximo](info:css-animations#bezier-curve) mostra como podemos usá-las em animações CSS.

Reserve um tempo para ler e entender o conceito, vai valer a pena.
```

## Pontos de controle

Uma [curva Bezier](https://pt.wikipedia.org/wiki/Curva_de_B%C3%A9zier) é definida por pontos de controle.

Pode haver 2, 3, 4 ou mais.

Por exemplo, uma curva de dois pontos:

![](bezier2.svg)

Curva de três pontos:

![](bezier3.svg)

Curva de quatro pontos:

![](bezier4.svg)

Se você observar essas curvas com atenção, pode notar imediatamente:

1. **Os pontos nem sempre estão sobre a curva.** Isso é perfeitamente normal, mais adiante veremos como a curva é construída.
2. **A ordem da curva é igual ao número de pontos menos um**.
Para dois pontos temos uma curva linear (uma linha reta), para três pontos -- uma curva quadrática (parabólica), para quatro pontos -- uma curva cúbica.
3. **Uma curva está sempre dentro do [invólucro convexo](https://pt.wikipedia.org/wiki/Fecho_convexo) dos pontos de controle:**

    ![](bezier4-e.svg) ![](bezier3-e.svg)

Por causa dessa última propriedade, em computação gráfica é possível otimizar testes de interseção. Se os invólucros convexos não se intersectam, então as curvas também não se intersectam. Então verificar a interseção dos invólucros convexos primeiro pode dar um resultado "sem interseção" bem rápido. Verificar a interseção dos invólucros convexos é muito mais fácil, porque eles são retângulos, triângulos e assim por diante (veja a imagem acima), figuras muito mais simples do que a curva.

**O principal valor das curvas Bezier para desenho -- ao mover os pontos a curva muda *de uma forma intuitivamente óbvia*.**

Tente mover os pontos de controle usando o mouse no exemplo abaixo:

[iframe src="demo.svg?nocpath=1&p=0,0,0.5,0,0.5,1,1,1" height=370]

**Como você pode notar, a curva se estica ao longo das linhas tangentes 1 -> 2 e 3 -> 4.**

Depois de alguma prática fica óbvio como posicionar os pontos para obter a curva desejada. E conectando várias curvas podemos obter praticamente qualquer coisa.

Aqui estão alguns exemplos:

![](bezier-car.svg) ![](bezier-letter.svg) ![](bezier-vase.svg)

## Algoritmo de De Casteljau

Existe uma fórmula matemática para curvas Bezier, mas vamos tratar disso um pouco mais tarde, porque
o [algoritmo de De Casteljau](https://pt.wikipedia.org/wiki/Algoritmo_de_De_Casteljau) é idêntico à definição matemática e mostra visualmente como ela é construída.

Primeiro vamos ver o exemplo de 3 pontos.

Aqui está a demonstração, e a explicação vem a seguir.

Os pontos de controle (1, 2 e 3) podem ser movidos com o mouse. Pressione o botão "play" para executá-la.

[iframe src="demo.svg?p=0,0,0.5,1,1,0&animate=1" height=370]

**Algoritmo de De Casteljau para construir a curva bezier de 3 pontos:**

1. Desenhe os pontos de controle. Na demonstração acima eles estão rotulados: `1`, `2`, `3`.
2. Construa segmentos entre os pontos de controle 1 -> 2 -> 3. Na demonstração acima eles são <span style="color:#825E28">marrons</span>.
3. O parâmetro `t` vai de `0` a `1`. No exemplo acima é usado o passo `0.05`: o laço percorre `0, 0.05, 0.1, 0.15, ... 0.95, 1`.

    Para cada um desses valores de `t`:

    - Em cada segmento <span style="color:#825E28">marrom</span> tomamos um ponto localizado na distância proporcional a `t` a partir do seu início. Como há dois segmentos, temos dois pontos.

        Por exemplo, para `t=0` -- ambos os pontos estarão no início dos segmentos, e para `t=0.25` -- em 25% do tamanho do segmento a partir do início, para `t=0.5` -- 50% (o meio), para `t=1` -- no final dos segmentos.

    - Conecte os pontos. Na imagem abaixo o segmento de conexão é pintado de <span style="color:#167490">azul</span>.


| Para `t=0.25`            | Para `t=0.5`           |
| ------------------------ | ---------------------- |
| ![](bezier3-draw1.svg)   | ![](bezier3-draw2.svg) |

4. Agora, no segmento <span style="color:#167490">azul</span>, tome um ponto na distância proporcional ao mesmo valor de `t`. Ou seja, para `t=0.25` (imagem da esquerda) temos um ponto no final do primeiro quarto do segmento, e para `t=0.5` (imagem da direita) -- no meio do segmento. Nas imagens acima esse ponto é <span style="color:red">vermelho</span>.

5. Conforme `t` vai de `0` a `1`, cada valor de `t` adiciona um ponto à curva. O conjunto desses pontos forma a curva Bezier. Ela é vermelha e parabólica nas imagens acima.

Esse foi o processo para 3 pontos. Mas é o mesmo para 4 pontos.

A demonstração para 4 pontos (os pontos podem ser movidos com o mouse):

[iframe src="demo.svg?p=0,0,0.5,0,0.5,1,1,1&animate=1" height=370]

O algoritmo para 4 pontos:

- Conecte os pontos de controle por segmentos: 1 -> 2, 2 -> 3, 3 -> 4. Haverá 3 segmentos <span style="color:#825E28">marrons</span>.
- Para cada `t` no intervalo de `0` a `1`:
    - Tomamos pontos nesses segmentos na distância proporcional a `t` a partir do início. Esses pontos são conectados, de forma que temos dois <span style="color:#0A0">segmentos verdes</span>.
    - Nesses segmentos tomamos pontos proporcionais a `t`. Obtemos um <span style="color:#167490">segmento azul</span>.
    - No segmento azul tomamos um ponto proporcional a `t`. No exemplo acima ele é <span style="color:red">vermelho</span>.
- Esses pontos juntos formam a curva.

O algoritmo é recursivo e pode ser generalizado para qualquer número de pontos de controle.

Dados N pontos de controle:

1. Nós os conectamos para obter inicialmente N-1 segmentos.
2. Então, para cada `t` de `0` a `1`, tomamos um ponto em cada segmento na distância proporcional a `t` e os conectamos. Haverá N-2 segmentos.
3. Repita o passo 2 até que haja apenas um ponto.

Esses pontos formam a curva.

```online
**Execute e pause os exemplos para ver claramente os segmentos e como a curva é construída.**
```


Uma curva que parece com `y=1/t`:

[iframe src="demo.svg?p=0,0,0,0.75,0.25,1,1,1&animate=1" height=370]

Pontos de controle em zigue-zague também funcionam bem:

[iframe src="demo.svg?p=0,0,1,0.5,0,0.5,1,1&animate=1" height=370]

É possível fazer um laço:

[iframe src="demo.svg?p=0,0,1,0.5,0,1,0.5,0&animate=1" height=370]

Uma curva Bezier não suave (sim, isso também é possível):

[iframe src="demo.svg?p=0,0,1,1,0,1,1,0&animate=1" height=370]

```online
Se algo não estiver claro na descrição do algoritmo, olhe os exemplos ao vivo acima para ver como
a curva é construída.
```

Como o algoritmo é recursivo, podemos construir curvas Bezier de qualquer ordem, ou seja: usando 5, 6 ou mais pontos de controle. Mas na prática muitos pontos são pouco úteis. Normalmente tomamos 2-3 pontos, e para linhas complexas colamos várias curvas juntas. Isso é mais simples de desenvolver e calcular.

```smart header="Como desenhar uma curva *através* de pontos dados?"
Para especificar uma curva Bezier, usam-se pontos de controle. Como podemos ver, eles não estão sobre a curva, exceto o primeiro e o último.

Às vezes temos outra tarefa: desenhar uma curva *através de vários pontos*, de forma que todos eles fiquem numa única curva suave. Essa tarefa é chamada de [interpolação](https://pt.wikipedia.org/wiki/Interpola%C3%A7%C3%A3o), e aqui não vamos tratar disso.

Existem fórmulas matemáticas para esse tipo de curva, por exemplo os [polinômios de Lagrange](https://pt.wikipedia.org/wiki/Polin%C3%B4mios_de_Lagrange). Em computação gráfica, a [interpolação por spline](https://pt.wikipedia.org/wiki/Spline) é frequentemente usada para construir curvas suaves que conectam muitos pontos.
```


## Matemática

Uma curva Bezier pode ser descrita usando uma fórmula matemática.

Como vimos -- na verdade não há necessidade de saber isso, a maioria das pessoas simplesmente desenha a curva movendo pontos com o mouse. Mas se você gosta de matemática -- aqui está ela.

Dadas as coordenadas dos pontos de controle <code>P<sub>i</sub></code>: o primeiro ponto de controle tem coordenadas <code>P<sub>1</sub> = (x<sub>1</sub>, y<sub>1</sub>)</code>, o segundo: <code>P<sub>2</sub> = (x<sub>2</sub>, y<sub>2</sub>)</code>, e assim por diante, as coordenadas da curva são descritas pela equação que depende do parâmetro `t` do intervalo `[0,1]`.

- A fórmula para uma curva de 2 pontos:

    <code>P = (1-t)P<sub>1</sub> + tP<sub>2</sub></code>
- Para 3 pontos de controle:

    <code>P = (1−t)<sup>2</sup>P<sub>1</sub> + 2(1−t)tP<sub>2</sub> + t<sup>2</sup>P<sub>3</sub></code>
- Para 4 pontos de controle:

    <code>P = (1−t)<sup>3</sup>P<sub>1</sub> + 3(1−t)<sup>2</sup>tP<sub>2</sub>  +3(1−t)t<sup>2</sup>P<sub>3</sub> + t<sup>3</sup>P<sub>4</sub></code>


Essas são equações vetoriais. Em outras palavras, podemos colocar `x` e `y` no lugar de `P` para obter as coordenadas correspondentes.

Por exemplo, a curva de 3 pontos é formada pelos pontos `(x,y)` calculados como:

- <code>x = (1−t)<sup>2</sup>x<sub>1</sub> + 2(1−t)tx<sub>2</sub> + t<sup>2</sup>x<sub>3</sub></code>
- <code>y = (1−t)<sup>2</sup>y<sub>1</sub> + 2(1−t)ty<sub>2</sub> + t<sup>2</sup>y<sub>3</sub></code>

No lugar de <code>x<sub>1</sub>, y<sub>1</sub>, x<sub>2</sub>, y<sub>2</sub>, x<sub>3</sub>, y<sub>3</sub></code> devemos colocar as coordenadas dos 3 pontos de controle, e então, conforme `t` vai de `0` a `1`, para cada valor de `t` teremos o `(x,y)` da curva.

Por exemplo, se os pontos de controle são `(0,0)`, `(0.5, 1)` e `(1, 0)`, as equações ficam:

- <code>x = (1−t)<sup>2</sup> * 0 + 2(1−t)t * 0.5 + t<sup>2</sup> * 1 = (1-t)t + t<sup>2</sup> = t</code>
- <code>y = (1−t)<sup>2</sup> * 0 + 2(1−t)t * 1 + t<sup>2</sup> * 0 = 2(1-t)t = –2t<sup>2</sup> + 2t</code>

Agora, conforme `t` vai de `0` a `1`, o conjunto de valores `(x,y)` para cada `t` forma a curva para esses pontos de controle.

## Resumo

As curvas Bezier são definidas por seus pontos de controle.

Vimos duas definições de curvas Bezier:

1. Usando um processo de desenho: o algoritmo de De Casteljau.
2. Usando fórmulas matemáticas.

Boas propriedades das curvas Bezier:

- Podemos desenhar linhas suaves com o mouse movendo pontos de controle.
- Formas complexas podem ser feitas a partir de várias curvas Bezier.

Uso:

- Em computação gráfica, modelagem, editores de gráficos vetoriais. Fontes são descritas por curvas Bezier.
- Em desenvolvimento web -- para gráficos no Canvas e no formato SVG. A propósito, os exemplos "ao vivo" acima são escritos em SVG. Eles são, na verdade, um único documento SVG que recebe pontos diferentes como parâmetros. Você pode abri-lo numa janela separada e ver o código-fonte: [demo.svg](demo.svg?p=0,0,1,0.5,0,0.5,1,1&animate=1).
- Em animação CSS para descrever o caminho e a velocidade da animação.
