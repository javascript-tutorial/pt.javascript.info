# Encontre comentários HTML

Encontre todos os comentários HTML no texto:

```js
let regexp = /sua regexp/g;

let str = `... <!-- My -- comment
 test --> ..  <!----> .. 
`;

alert( str.match(regexp) ); // '<!-- My -- comment \n test -->', '<!---->'
```
