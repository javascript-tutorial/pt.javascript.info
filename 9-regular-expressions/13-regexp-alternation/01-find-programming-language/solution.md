
A primeira ideia pode ser listar as linguagens com `|` entre elas.

Mas isso não funciona direito:

```js run
let regexp = /Java|JavaScript|PHP|C|C\+\+/g;

let str = "Java, JavaScript, PHP, C, C++";

alert( str.match(regexp) ); // Java,Java,PHP,C,C
```

O motor de expressão regular procura as alternações uma por uma. Ou seja: primeiro verifica se temos `match:Java`, caso contrário -- procura por `match:JavaScript` e assim por diante.

Como resultado, `match:JavaScript` nunca pode ser encontrada, simplesmente porque `match:Java` é verificada primeiro.

O mesmo acontece com `match:C` e `match:C++`.

Há duas soluções para esse problema:

1. Mudar a ordem para verificar a correspondência mais longa primeiro: `pattern:JavaScript|Java|C\+\+|C|PHP`.
2. Mesclar variantes com o mesmo início: `pattern:Java(Script)?|C(\+\+)?|PHP`.

Em ação:

```js run
let regexp = /Java(Script)?|C(\+\+)?|PHP/g;

let str = "Java, JavaScript, PHP, C, C++";

alert( str.match(regexp) ); // Java,JavaScript,PHP,C,C++
```
