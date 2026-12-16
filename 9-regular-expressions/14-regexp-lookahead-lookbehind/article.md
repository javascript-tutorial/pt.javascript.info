# Lookahead e lookbehind

Às vezes precisamos encontrar apenas as correspondências de um padrão que são seguidas ou precedidas por outro padrão.

Há uma sintaxe especial para isso, chamada "lookahead" e "lookbehind", chamadas juntas de "lookaround".

Para começar, vamos encontrar o preço na string `subject:1 turkey costs 30€`. Ou seja: um número, seguido pelo sinal `subject:€`.

## Lookahead

A sintaxe é: `pattern:X(?=Y)`, significa "procure por `pattern:X`, mas corresponda apenas se seguido por `pattern:Y`". Pode haver qualquer padrão no lugar de `pattern:X` e `pattern:Y`.

Para um número inteiro seguido por `subject:€`, a regexp será `pattern:\d+(?=€)`:

```js run
let str = "1 turkey costs 30€";

alert( str.match(/\d+(?=€)/) ); // 30, the number 1 is ignored, as it's not followed by €
```

Observe: o lookahead é apenas um teste, o conteúdo dos parênteses `pattern:(?=...)` não é incluído no resultado `match:30`.

Quando procuramos por `pattern:X(?=Y)`, o motor de expressão regular encontra `pattern:X` e então verifica se há `pattern:Y` imediatamente depois. Se não houver, a correspondência em potencial é ignorada, e a busca continua.

Testes mais complexos são possíveis, por exemplo `pattern:X(?=Y)(?=Z)` significa:

1. Encontre `pattern:X`.
2. Verifique se `pattern:Y` está imediatamente depois de `pattern:X` (ignore se não estiver).
3. Verifique se `pattern:Z` também está imediatamente depois de `pattern:X` (ignore se não estiver).
4. Se ambos os testes passarem, então `pattern:X` é uma correspondência, caso contrário continue a busca.

Em outras palavras, esse padrão significa que estamos procurando por `pattern:X` seguido por `pattern:Y` e `pattern:Z` ao mesmo tempo.

Isso só é possível se os padrões `pattern:Y` e `pattern:Z` não forem mutuamente exclusivos.

Por exemplo, `pattern:\d+(?=\s)(?=.*30)` procura por `pattern:\d+` que é seguido por um espaço `pattern:(?=\s)`, e há `30` em algum lugar depois disso `pattern:(?=.*30)`:

```js run
let str = "1 turkey costs 30€";

alert( str.match(/\d+(?=\s)(?=.*30)/) ); // 1
```

Na nossa string isso corresponde exatamente ao número `1`.

## Lookahead negativo

Digamos que queremos uma quantidade, em vez de um preço, da mesma string. Isso é um número `pattern:\d+`, NÃO seguido por `subject:€`.

Para isso, um lookahead negativo pode ser aplicado.

A sintaxe é: `pattern:X(?!Y)`, significa "procure `pattern:X`, mas apenas se não for seguido por `pattern:Y`".

```js run
let str = "2 turkeys cost 60€";

alert( str.match(/\d+\b(?!€)/g) ); // 2 (o preço não é correspondido)
```

## Lookbehind

```warn header="Compatibilidade de navegador do lookbehind"
Observe: Lookbehind não é suportado em navegadores que não usam o V8, como Safari e Internet Explorer.
```

Lookahead permite adicionar uma condição para "o que segue".

Lookbehind é similar, mas olha para trás. Ou seja, permite corresponder a um padrão apenas se há algo antes dele.

A sintaxe é:
- Lookbehind positivo: `pattern:(?<=Y)X`, corresponde a `pattern:X`, mas apenas se houver `pattern:Y` antes dele.
- Lookbehind negativo: `pattern:(?<!Y)X`, corresponde a `pattern:X`, mas apenas se não houver `pattern:Y` antes dele.

Por exemplo, vamos mudar o preço para dólares americanos. O sinal de dólar geralmente vem antes do número, então para procurar `$30` vamos usar `pattern:(?<=\$)\d+` -- um valor precedido por `subject:$`:

```js run
let str = "1 turkey costs $30";

// o sinal de dólar é escapado \$
alert( str.match(/(?<=\$)\d+/) ); // 30 (ignorou o número isolado)
```

E, se precisarmos da quantidade -- um número, não precedido por `subject:$`, então podemos usar um lookbehind negativo `pattern:(?<!\$)\d+`:

```js run
let str = "2 turkeys cost $60";

alert( str.match(/(?<!\$)\b\d+/g) ); // 2 (o preço não é correspondido)
```

## Grupos de captura

Geralmente, o conteúdo dentro dos parênteses de lookaround não se torna parte do resultado.

Por exemplo, no padrão `pattern:\d+(?=€)`, o sinal `pattern:€` não é capturado como parte da correspondência. Isso é natural: procuramos por um número `pattern:\d+`, enquanto `pattern:(?=€)` é apenas um teste de que ele deve ser seguido por `subject:€`.

Mas em algumas situações, podemos querer capturar a expressão de lookaround também, ou parte dela. Isso é possível. Basta envolver essa parte em parênteses adicionais.

No exemplo abaixo, o sinal da moeda `pattern:(€|kr)` é capturado, junto com o valor:

```js run
let str = "1 turkey costs 30€";
let regexp = /\d+(?=(€|kr))/; // parênteses extras ao redor de €|kr

alert( str.match(regexp) ); // 30, €
```

E aqui está o mesmo para lookbehind:

```js run
let str = "1 turkey costs $30";
let regexp = /(?<=(\$|£))\d+/;

alert( str.match(regexp) ); // 30, $
```

## Resumo

Lookahead e lookbehind (comumente chamados de "lookaround") são úteis quando queremos corresponder a algo dependendo do contexto antes/depois dele.

Para regexps simples, podemos fazer algo parecido manualmente. Ou seja: corresponder a tudo, em qualquer contexto, e então filtrar pelo contexto no laço.

Lembre-se, `str.match` (sem a flag `pattern:g`) e `str.matchAll` (sempre) retornam correspondências como arrays com a propriedade `index`, então sabemos exatamente onde no texto isso está, e podemos verificar o contexto.

Mas geralmente o lookaround é mais conveniente.

Tipos de lookaround:

| Padrão            | tipo             | corresponde a |
|--------------------|------------------|---------|
| `X(?=Y)`   | Lookahead positivo | `pattern:X` se seguido por `pattern:Y` |
| `X(?!Y)`   | Lookahead negativo | `pattern:X` se não seguido por `pattern:Y` |
| `(?<=Y)X` |  Lookbehind positivo | `pattern:X` se depois de `pattern:Y` |
| `(?<!Y)X` | Lookbehind negativo | `pattern:X` se não depois de `pattern:Y` |
