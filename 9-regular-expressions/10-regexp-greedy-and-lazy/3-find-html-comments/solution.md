Precisamos encontrar o início do comentário `match:<!--`, depois tudo até o fim de `match:-->`.

Uma variante aceitável é `pattern:<!--.*?-->` -- o quantificador lazy faz o ponto parar logo antes de `match:-->`. Também precisamos adicionar a flag `pattern:s` para o ponto incluir quebras de linha.

Caso contrário, comentários de múltiplas linhas não serão encontrados:

```js run
let regexp = /<!--.*?-->/gs;

let str = `... <!-- My -- comment
 test --> ..  <!----> ..
`;

alert( str.match(regexp) ); // '<!-- My -- comment \n test -->', '<!---->'
```
