# Encontre pares de bbtag

Uma "bb-tag" se parece com `[tag]...[/tag]`, onde `tag` é uma de: `b`, `url` ou `quote`.

Por exemplo:
```
[b]text[/b]
[url]http://google.com[/url]
```

BB-tags podem ser aninhadas. Mas uma tag não pode ser aninhada dentro dela mesma, por exemplo:

```
Normal:
[url] [b]http://google.com[/b] [/url]
[quote] [b]text[/b] [/quote]

Não pode acontecer:
[b][b]text[/b][/b]
```

Tags podem conter quebras de linha, isso é normal:

```
[quote]
  [b]text[/b]
[/quote]
```

Crie uma regexp para encontrar todas as BB-tags com seu conteúdo.

Por exemplo:

```js
let regexp = /sua regexp/flags;

let str = "..[url]http://google.com[/url]..";
alert( str.match(regexp) ); // [url]http://google.com[/url]
```

Se as tags estiverem aninhadas, então precisamos da tag mais externa (se quisermos, podemos continuar a busca dentro do seu conteúdo):

```js
let regexp = /sua regexp/flags;

let str = "..[url][b]http://google.com[/b][/url]..";
alert( str.match(regexp) ); // [url][b]http://google.com[/b][/url]
```
