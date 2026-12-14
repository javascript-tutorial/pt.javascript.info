# Encontre números inteiros não negativos

Há uma string de números inteiros.

Crie uma regexp que procure apenas pelos não negativos (zero é permitido).

Um exemplo de uso:
```js
let regexp = /sua regexp/g;

let str = "0 12 -5 123 -18";

alert( str.match(regexp) ); // 0, 12, 123
```
