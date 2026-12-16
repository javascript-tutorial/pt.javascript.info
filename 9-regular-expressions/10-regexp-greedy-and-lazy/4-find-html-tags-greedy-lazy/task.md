# Encontre tags HTML

Crie uma expressão regular para encontrar todas as tags HTML (de abertura e fechamento) com seus atributos.

Um exemplo de uso:

```js run
let regexp = /sua regexp/g;

let str = '<> <a href="/"> <input type="radio" checked> <b>';

alert( str.match(regexp) ); // '<a href="/">', '<input type="radio" checked>', '<b>'
```

Aqui assumimos que os atributos da tag não podem conter `<` e `>` (mesmo dentro de aspas), isso simplifica um pouco as coisas.
