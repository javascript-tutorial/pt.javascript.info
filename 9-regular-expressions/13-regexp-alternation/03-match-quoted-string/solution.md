A solução: `pattern:/"(\\.|[^"\\])*"/g`.

Passo a passo:

- Primeiro procuramos uma aspa de abertura `pattern:"`
- Então, se tivermos uma barra invertida `pattern:\\` (temos que dobrá-la no padrão porque é um caractere especial), então qualquer caractere serve depois dela (um ponto).
- Caso contrário, pegamos qualquer caractere exceto uma aspa (que significaria o fim da string) e uma barra invertida (para evitar barras invertidas solitárias, a barra invertida só é usada junto com algum outro símbolo depois dela): `pattern:[^"\\]`
- ...E assim por diante até a aspa de fechamento.

Em ação:

```js run
let regexp = /"(\\.|[^"\\])*"/g;
let str = ' .. "test me" .. "Say \\"Hello\\"!" .. "\\\\ \\"" .. ';

alert( str.match(regexp) ); // "test me","Say \"Hello\"!","\\ \""
```
