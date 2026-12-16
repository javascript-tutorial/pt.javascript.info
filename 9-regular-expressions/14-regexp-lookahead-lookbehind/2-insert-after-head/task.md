# Insira Depois do Head

Temos uma string com um Documento HTML.

Escreva uma expressão regular que insere `<h1>Hello</h1>` imediatamente depois da tag `<body>`. A tag pode ter atributos.

Por exemplo:

```js
let regexp = /sua expressão regular/;

let str = `
<html>
  <body style="height: 200px">
  ...
  </body>
</html>
`;

str = str.replace(regexp, `<h1>Hello</h1>`);
```

Depois disso, o valor de `str` deve ser:

```html
<html>
  <body style="height: 200px"><h1>Hello</h1>
  ...
  </body>
</html>
```
