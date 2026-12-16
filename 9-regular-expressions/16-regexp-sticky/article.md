
# Flag sticky "y", buscando numa posição

A flag `pattern:y` permite realizar a busca na posição dada na string de origem.

Para entender o caso de uso da flag `pattern:y`, e compreender melhor as formas de usar regexps, vamos explorar um exemplo prático.

Uma das tarefas comuns para regexps é a "análise léxica": recebemos um texto, por exemplo numa linguagem de programação, e precisamos encontrar seus elementos estruturais. Por exemplo, HTML tem tags e atributos, código JavaScript tem funções, variáveis, e assim por diante.

Escrever analisadores léxicos é uma área especial, com suas próprias ferramentas e algoritmos, então não vamos entrar a fundo nisso, mas há uma tarefa comum: ler algo na posição dada.

Por exemplo, temos uma string de código `subject:let varName = "value"`, e precisamos ler o nome da variável a partir dela, que começa na posição `4`.

Vamos procurar o nome da variável usando a regexp `pattern:\w+`. Na verdade, nomes de variáveis JavaScript precisam de uma regexp um pouco mais complexa para uma correspondência precisa, mas aqui isso não importa.

- Uma chamada a `str.match(/\w+/)` encontrará apenas a primeira palavra na linha (`let`). Não é isso que queremos.
- Podemos adicionar a flag `pattern:g`. Mas então a chamada `str.match(/\w+/g)` procurará todas as palavras no texto, enquanto precisamos de uma palavra na posição `4`. De novo, não é o que precisamos.

**Então, como buscar por uma regexp exatamente na posição dada?**

Vamos tentar usar o método `regexp.exec(str)`.

Para uma `regexp` sem as flags `pattern:g` e `pattern:y`, esse método procura apenas a primeira correspondência, funciona exatamente como `str.match(regexp)`.

...Mas se há a flag `pattern:g`, então ele realiza a busca em `str`, começando a partir da posição armazenada na propriedade `regexp.lastIndex`. E, se encontra uma correspondência, então define `regexp.lastIndex` para o índice imediatamente após a correspondência.

Em outras palavras, `regexp.lastIndex` serve como um ponto de partida para a busca, que cada chamada de `regexp.exec(str)` redefine para o novo valor ("depois da última correspondência"). Isso só acontece se houver a flag `pattern:g`, é claro.

Então, chamadas sucessivas a `regexp.exec(str)` retornam correspondências uma após a outra.

Aqui está um exemplo dessas chamadas:

```js run
let str = 'let varName'; // Vamos encontrar todas as palavras nessa string
let regexp = /\w+/g;

alert(regexp.lastIndex); // 0 (lastIndex=0 inicialmente)

let word1 = regexp.exec(str);
alert(word1[0]); // let (1ª palavra)
alert(regexp.lastIndex); // 3 (posição depois da correspondência)

let word2 = regexp.exec(str);
alert(word2[0]); // varName (2ª palavra)
alert(regexp.lastIndex); // 11 (posição depois da correspondência)

let word3 = regexp.exec(str);
alert(word3); // null (não há mais correspondências)
alert(regexp.lastIndex); // 0 (reinicia ao fim da busca)
```

Podemos obter todas as correspondências num laço:

```js run
let str = 'let varName';
let regexp = /\w+/g;

let result;

while (result = regexp.exec(str)) {
  alert( `Encontrado ${result[0]} na posição ${result.index}` );
  // Encontrado let na posição 0, depois
  // Encontrado varName na posição 4
}
```

Esse uso de `regexp.exec` é uma alternativa ao método `str.matchAll`, com um pouco mais de controle sobre o processo.

Vamos voltar à nossa tarefa.

Podemos definir `lastIndex` manualmente para `4`, para começar a busca a partir da posição dada!

Assim:

```js run
let str = 'let varName = "value"';

let regexp = /\w+/g; // sem a flag "g", a propriedade lastIndex é ignorada

*!*
regexp.lastIndex = 4;
*/!*

let word = regexp.exec(str);
alert(word); // varName
```

Eba! Problema resolvido! 

Realizamos uma busca de `pattern:\w+`, começando da posição `regexp.lastIndex = 4`.

O resultado está correto.

...Mas espera, não tão rápido.

Observe: a chamada de `regexp.exec` começa a busca na posição `lastIndex` e então segue adiante. Se não há uma palavra na posição `lastIndex`, mas ela está em algum lugar depois dela, então ela será encontrada:

```js run
let str = 'let varName = "value"';

let regexp = /\w+/g;

*!*
// começa a busca a partir da posição 3
regexp.lastIndex = 3;
*/!*

let word = regexp.exec(str); 
// encontrou a correspondência na posição 4
alert(word[0]); // varName
alert(word.index); // 4
```

Para algumas tarefas, incluindo a análise léxica, isso simplesmente está errado. Precisamos encontrar uma correspondência exatamente na posição dada do texto, não em algum lugar depois dela. E é para isso que serve a flag `y`.

**A flag `pattern:y` faz `regexp.exec` buscar exatamente na posição `lastIndex`, não "a partir dela".**

Aqui está a mesma busca com a flag `pattern:y`:

```js run
let str = 'let varName = "value"';

let regexp = /\w+/y;

regexp.lastIndex = 3;
alert( regexp.exec(str) ); // null (há um espaço na posição 3, não uma palavra)

regexp.lastIndex = 4;
alert( regexp.exec(str) ); // varName (palavra na posição 4)
```

Como podemos ver, a regexp `pattern:/\w+/y` não corresponde na posição `3` (diferente da flag `pattern:g`), mas corresponde na posição `4`.

Além de ser o que precisamos, há um ganho importante de desempenho ao usar a flag `pattern:y`.

Imagine que temos um texto longo, e não há correspondências nele, de forma alguma. Então uma busca com a flag `pattern:g` irá até o fim do texto e não encontrará nada, e isso levará significativamente mais tempo do que a busca com a flag `pattern:y`, que verifica apenas a posição exata.

Em tarefas como a análise léxica, geralmente há muitas buscas numa posição exata, para verificar o que temos ali. Usar a flag `pattern:y` é a chave para implementações corretas e um bom desempenho.
