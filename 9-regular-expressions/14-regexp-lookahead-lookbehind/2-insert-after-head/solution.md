Para inserir depois da tag `<body>`, precisamos primeiro encontrá-la. Podemos usar o padrão de expressão regular `pattern:<body.*?>` para isso.

Nesta tarefa, não precisamos modificar a tag `<body>`. Só precisamos adicionar o texto depois dela.

Veja como podemos fazer isso:

```js run
let str = '...<body style="...">...';
str = str.replace(/<body.*?>/, '$&<h1>Hello</h1>');

alert(str); // ...<body style="..."><h1>Hello</h1>...
```

Na string de substituição, `$&` significa a própria correspondência, isto é, a parte do texto de origem que corresponde a `pattern:<body.*?>`. Ela é substituída por ela mesma mais `<h1>Hello</h1>`.

Uma alternativa é usar lookbehind:

```js run
let str = '...<body style="...">...';
str = str.replace(/(?<=<body.*?>)/, `<h1>Hello</h1>`);

alert(str); // ...<body style="..."><h1>Hello</h1>...
```

Como você pode ver, há apenas a parte de lookbehind nessa regexp.

Funciona assim:
- Em cada posição no texto.
- Verifica se é precedida por `pattern:<body.*?>`.
- Se for, então temos a correspondência.

A tag `pattern:<body.*?>` não será retornada. O resultado dessa regexp é literalmente uma string vazia, mas ela corresponde apenas em posições precedidas por `pattern:<body.*?>`.

Então ela substitui a "linha vazia", precedida por `pattern:<body.*?>`, por `<h1>Hello</h1>`. Essa é a inserção depois de `<body>`.

P.S. Flags de regexp, como `pattern:s` e `pattern:i`, também podem ser úteis: `pattern:/<body.*?>/si`. A flag `pattern:s` faz o ponto `pattern:.` corresponder a um caractere de quebra de linha, e a flag `pattern:i` faz `pattern:<body>` corresponder também a `match:<BODY>`, sem diferenciar maiúsculas de minúsculas.
