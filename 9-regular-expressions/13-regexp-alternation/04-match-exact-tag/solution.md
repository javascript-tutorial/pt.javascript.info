
O início do padrão é óbvio: `pattern:<style`.

...Mas então não podemos simplesmente escrever `pattern:<style.*?>`, porque `match:<styler>` corresponderia a ele.

Precisamos de um espaço depois de `match:<style` e então, opcionalmente, mais alguma coisa, ou o `match:>` de fechamento.

Na linguagem de regexp: `pattern:<style(>|\s.*?>)`.

Em ação:

```js run
let regexp = /<style(>|\s.*?>)/g;

alert( '<style> <styler> <style test="...">'.match(regexp) ); // <style>, <style test="...">
```
