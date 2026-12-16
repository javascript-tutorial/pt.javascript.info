
A regexp para um número inteiro é `pattern:\d+`.

Podemos excluir os negativos colocando antes um lookbehind negativo: `pattern:(?<!-)\d+`.

Porém, se tentarmos isso agora, podemos notar mais um resultado "extra":

```js run
let regexp = /(?<!-)\d+/g;

let str = "0 12 -5 123 -18";

console.log( str.match(regexp) ); // 0, 12, 123, *!*8*/!*
```

Como você pode ver, ele corresponde a `match:8`, de `subject:-18`. Para excluí-lo, precisamos garantir que a regexp comece a corresponder a um número não a partir do meio de outro número (que não deveria corresponder).

Podemos fazer isso especificando outro lookbehind negativo: `pattern:(?<!-)(?<!\d)\d+`. Agora `pattern:(?<!\d)` garante que uma correspondência não comece depois de outro dígito, exatamente o que precisamos.

Também podemos juntá-los num único lookbehind aqui:

```js run
let regexp = /(?<![-\d])\d+/g;

let str = "0 12 -5 123 -18";

alert( str.match(regexp) ); // 0, 12, 123
```
