
A tag de abertura é `pattern:\[(b|url|quote)]`.

Então, para encontrar tudo até a tag de fechamento -- vamos usar o padrão `pattern:.*?` com a flag `pattern:s` para corresponder a qualquer caractere, incluindo quebra de linha, e depois adicionar uma retrorreferência à tag de fechamento.

O padrão completo: `pattern:\[(b|url|quote)\].*?\[/\1]`.

Em ação:

```js run
let regexp = /\[(b|url|quote)].*?\[\/\1]/gs;

let str = `
  [b]hello![/b]
  [quote]
    [url]http://google.com[/url]
  [/quote]
`;

alert( str.match(regexp) ); // [b]hello![/b],[quote][url]http://google.com[/url][/quote]
```

Note que, além de escapar `pattern:[`, tivemos que escapar uma barra para a tag de fechamento `pattern:[\/\1]`, porque normalmente a barra fecha o padrão.
