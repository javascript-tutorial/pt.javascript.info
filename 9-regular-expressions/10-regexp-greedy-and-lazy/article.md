# Quantificadores greedy e lazy

Quantificadores são bem simples à primeira vista, mas na verdade podem ser complicados.

Devemos entender muito bem como a busca funciona se planejamos procurar por algo mais complexo que `pattern:/\d+/`.

Vamos tomar a seguinte tarefa como exemplo.

Temos um texto e precisamos substituir todas as aspas `"..."` por aspas angulares: `«...»`. Elas são preferidas na tipografia de muitos países.

Por exemplo: `"Hello, world"` deve se tornar `«Hello, world»`. Existem outras aspas, como `„Witaj, świecie!”` (polonês) ou `「你好，世界」` (chinês), mas para nossa tarefa vamos escolher `«...»`.

A primeira coisa a fazer é localizar as strings entre aspas, e então podemos substituí-las.

Uma expressão regular como `pattern:/".+"/g` (uma aspa, depois algo, depois a outra aspa) pode parecer uma boa opção, mas não é!

Vamos tentar:

```js run
let regexp = /".+"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch" and her "broom"
```

...Podemos ver que isso não funciona como esperado!

Em vez de encontrar duas correspondências `match:"witch"` e `match:"broom"`, ele encontra uma: `match:"witch" and her "broom"`.

Isso pode ser descrito como "a ganância é a causa de todo mal".

## Busca greedy

Para encontrar uma correspondência, o motor de expressão regular usa o seguinte algoritmo:

- Para cada posição na string
    - Tenta corresponder o padrão naquela posição.
    - Se não houver correspondência, vai para a próxima posição.

Essas palavras comuns não deixam óbvio por que a regexp falha, então vamos detalhar como a busca funciona para o padrão `pattern:".+"`.

1. O primeiro caractere do padrão é uma aspa `pattern:"`.

    O motor de expressão regular tenta encontrá-la na posição zero da string de origem `subject:a "witch" and her "broom" is one`, mas há `subject:a` ali, então imediatamente não há correspondência.

    Então ele avança: vai para as próximas posições na string de origem e tenta encontrar o primeiro caractere do padrão ali, falha de novo, e finalmente encontra a aspa na 3ª posição:

    ![](witch_greedy1.svg)

2. A aspa é detectada, e então o motor tenta encontrar uma correspondência para o resto do padrão. Ele tenta ver se o resto da string sujeita está de acordo com `pattern:.+"`.

    No nosso caso, o próximo caractere do padrão é `pattern:.` (um ponto). Ele denota "qualquer caractere exceto uma quebra de linha", então a próxima letra da string `match:'w'` se encaixa:

    ![](witch_greedy2.svg)

3. Então o ponto se repete por causa do quantificador `pattern:.+`. O motor de expressão regular adiciona à correspondência um caractere após o outro.

    ...Até quando? Todos os caracteres correspondem ao ponto, então ele só para quando chega ao fim da string:

    ![](witch_greedy3.svg)

4. Agora o motor terminou de repetir `pattern:.+` e tenta encontrar o próximo caractere do padrão. É a aspa `pattern:"`. Mas há um problema: a string terminou, não há mais caracteres!

    O motor de expressão regular entende que pegou `pattern:.+` demais e começa a *retroceder* (backtrack).

    Em outras palavras, ele encurta a correspondência do quantificador em um caractere:

    ![](witch_greedy4.svg)

    Agora ele assume que `pattern:.+` termina um caractere antes do fim da string e tenta corresponder o resto do padrão a partir dessa posição.

    Se houvesse uma aspa ali, a busca terminaria, mas o último caractere é `subject:'e'`, então não há correspondência.

5. ...Então o motor diminui o número de repetições de `pattern:.+` em mais um caractere:

    ![](witch_greedy5.svg)

    A aspa `pattern:'"'` não corresponde a `subject:'n'`.

6. O motor continua retrocedendo: diminui a contagem de repetição de `pattern:'.'` até que o resto do padrão (no nosso caso `pattern:'"'`) corresponda:

    ![](witch_greedy6.svg)

7. A correspondência está completa.

8. Então a primeira correspondência é `match:"witch" and her "broom"`. Se a expressão regular tiver a flag `pattern:g`, então a busca continuará de onde a primeira correspondência termina. Não há mais aspas no resto da string `subject:is one`, então não há mais resultados.

Isso provavelmente não é o que esperávamos, mas é assim que funciona.

**No modo greedy (por padrão), um caractere quantificado é repetido o máximo de vezes possível.**

O motor de regexp adiciona à correspondência o máximo de caracteres que pode para `pattern:.+`, e então encurta isso um por um, se o resto do padrão não corresponder.

Para a nossa tarefa, queremos outra coisa. É aí que o modo lazy pode ajudar.

## Modo lazy

O modo lazy dos quantificadores é o oposto do modo greedy. Significa: "repita o número mínimo de vezes".

Podemos habilitá-lo colocando uma interrogação `pattern:'?'` depois do quantificador, de forma que ele se torne `pattern:*?` ou `pattern:+?` ou até `pattern:??` para `pattern:'?'`.

Para deixar as coisas claras: geralmente uma interrogação `pattern:?` é um quantificador por si só (zero ou um), mas se adicionada *depois de outro quantificador (ou até depois de si mesma)*, ela ganha outro significado -- ela muda o modo de correspondência de greedy para lazy.

A regexp `pattern:/".+?"/g` funciona como esperado: ela encontra `match:"witch"` e `match:"broom"`:

```js run
let regexp = /".+?"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch", "broom"
```

Para entender claramente a mudança, vamos rastrear a busca passo a passo.

1. O primeiro passo é o mesmo: encontra o início do padrão `pattern:'"'` na 3ª posição:

    ![](witch_greedy1.svg)

2. O próximo passo também é similar: o motor encontra uma correspondência para o ponto `pattern:'.'`:

    ![](witch_greedy2.svg)

3. E agora a busca vai diferente. Porque temos um modo lazy para `pattern:+?`, o motor não tenta corresponder um ponto mais uma vez, mas para e tenta corresponder o resto do padrão `pattern:'"'` imediatamente:

    ![](witch_lazy3.svg)

    Se houvesse uma aspa ali, a busca terminaria, mas há `'i'`, então não há correspondência.
4. Então o motor de expressão regular aumenta o número de repetições do ponto e tenta mais uma vez:

    ![](witch_lazy4.svg)

    Falha de novo. Então o número de repetições é aumentado de novo e de novo...
5. ...Até que a correspondência para o resto do padrão seja encontrada:

    ![](witch_lazy5.svg)

6. A próxima busca começa do fim da correspondência atual e gera mais um resultado:

    ![](witch_lazy6.svg)

Neste exemplo vimos como o modo lazy funciona para `pattern:+?`. Os quantificadores `pattern:*?` e `pattern:??` funcionam de forma similar -- o motor de regexp aumenta o número de repetições só se o resto do padrão não puder corresponder na posição dada.

**A preguiça só é habilitada para o quantificador com `?`.**

Outros quantificadores permanecem greedy.

Por exemplo:

```js run
alert( "123 456".match(/\d+ \d+?/) ); // 123 4
```

1. O padrão `pattern:\d+` tenta corresponder o máximo de dígitos que pode (modo greedy), então encontra `match:123` e para, porque o próximo caractere é um espaço `pattern:' '`.
2. Então há um espaço no padrão, ele corresponde.
3. Então há `pattern:\d+?`. O quantificador está no modo lazy, então ele encontra um dígito `match:4` e tenta verificar se o resto do padrão corresponde a partir dali.

    ...Mas não há nada no padrão depois de `pattern:\d+?`.

    O modo lazy não repete nada sem necessidade. O padrão terminou, então terminamos. Temos uma correspondência `match:123 4`.

```smart header="Otimizações"
Motores de expressão regular modernos podem otimizar algoritmos internos para trabalhar mais rápido. Então eles podem funcionar um pouco diferente do algoritmo descrito.

Mas para entender como expressões regulares funcionam e para construir expressões regulares, não precisamos saber sobre isso. Elas são usadas apenas internamente para otimizar coisas.

Expressões regulares complexas são difíceis de otimizar, então a busca pode funcionar exatamente como descrito também.
```

## Abordagem alternativa

Com regexps, geralmente há mais de uma forma de fazer a mesma coisa.

No nosso caso, podemos encontrar strings entre aspas sem o modo lazy usando a regexp `pattern:"[^"]+"`:

```js run
let regexp = /"[^"]+"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch", "broom"
```

A regexp `pattern:"[^"]+"` dá resultados corretos, porque procura por uma aspa `pattern:'"'` seguida de uma ou mais não-aspas `pattern:[^"]`, e então a aspa de fechamento.

Quando o motor de regexp procura por `pattern:[^"]+` ele para as repetições quando encontra a aspa de fechamento, e terminamos.

Observe que essa lógica não substitui os quantificadores lazy!

É só diferente. Há momentos em que precisamos de um ou de outro.

**Vamos ver um exemplo onde os quantificadores lazy falham e essa variante funciona corretamente.**

Por exemplo, queremos encontrar links da forma `<a href="..." class="doc">`, com qualquer `href`.

Qual expressão regular usar?

A primeira ideia pode ser: `pattern:/<a href=".*" class="doc">/g`.

Vamos verificar:
```js run
let str = '...<a href="link" class="doc">...';
let regexp = /<a href=".*" class="doc">/g;

// Funciona!
alert( str.match(regexp) ); // <a href="link" class="doc">
```

Funcionou. Mas vamos ver o que acontece se houver muitos links no texto?

```js run
let str = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href=".*" class="doc">/g;

// Opa! Dois links numa só correspondência!
alert( str.match(regexp) ); // <a href="link1" class="doc">... <a href="link2" class="doc">
```

Agora o resultado está errado pela mesma razão que no nosso exemplo das "bruxas". O quantificador `pattern:.*` pegou caracteres demais.

A correspondência fica assim:

```html
<a href="....................................." class="doc">
<a href="link1" class="doc">... <a href="link2" class="doc">
```

Vamos modificar o padrão tornando o quantificador `pattern:.*?` lazy:

```js run
let str = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href=".*?" class="doc">/g;

// Funciona!
alert( str.match(regexp) ); // <a href="link1" class="doc">, <a href="link2" class="doc">
```

Agora parece funcionar, há duas correspondências:

```html
<a href="....." class="doc">    <a href="....." class="doc">
<a href="link1" class="doc">... <a href="link2" class="doc">
```

...Mas vamos testar com mais uma entrada de texto:

```js run
let str = '...<a href="link1" class="wrong">... <p style="" class="doc">...';
let regexp = /<a href=".*?" class="doc">/g;

// Correspondência errada!
alert( str.match(regexp) ); // <a href="link1" class="wrong">... <p style="" class="doc">
```

Agora falha. A correspondência inclui não só um link, mas também muito texto depois dele, incluindo `<p...>`.

Por quê?

Isso é o que está acontecendo:

1. Primeiro a regexp encontra o início de um link `match:<a href="`.
2. Então ela procura por `pattern:.*?`: pega um caractere (lazily!), verifica se há uma correspondência para `pattern:" class="doc">` (nenhuma).
3. Então pega outro caractere em `pattern:.*?`, e assim por diante... até finalmente alcançar `match:" class="doc">`.

Mas o problema é: isso já está além do link `<a...>`, em outra tag `<p>`. Não é o que queremos.

Aqui está a imagem da correspondência alinhada com o texto:

```html
<a href="..................................." class="doc">
<a href="link1" class="wrong">... <p style="" class="doc">
```

Então, precisamos que o padrão procure por `<a href="...algo..." class="doc">`, mas tanto a variante greedy quanto a lazy têm problemas.

A variante correta pode ser: `pattern:href="[^"]*"`. Ela vai pegar todos os caracteres dentro do atributo `href` até a aspa mais próxima, exatamente o que precisamos.

Um exemplo funcionando:

```js run
let str1 = '...<a href="link1" class="wrong">... <p style="" class="doc">...';
let str2 = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href="[^"]*" class="doc">/g;

// Funciona!
alert( str1.match(regexp) ); // null, nenhuma correspondência, isso está correto
alert( str2.match(regexp) ); // <a href="link1" class="doc">, <a href="link2" class="doc">
```

## Resumo

Quantificadores têm dois modos de funcionamento:

Greedy
: Por padrão, o motor de expressão regular tenta repetir o caractere quantificado o máximo de vezes possível. Por exemplo, `pattern:\d+` consome todos os dígitos possíveis. Quando se torna impossível consumir mais (sem mais dígitos ou fim da string), então ele continua a corresponder o resto do padrão. Se não houver correspondência, ele diminui o número de repetições (retrocede/backtracks) e tenta de novo.

Lazy
: Habilitado pela interrogação `pattern:?` depois do quantificador. O motor de regexp tenta corresponder o resto do padrão antes de cada repetição do caractere quantificado.

Como vimos, o modo lazy não é uma "panaceia" contra a busca greedy. Uma alternativa é uma busca greedy "ajustada", com exclusões, como no padrão `pattern:"[^"]+"`.
