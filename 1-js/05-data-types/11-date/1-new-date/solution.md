O construtor `new Date` usa o fuso horário local. Então a única coisa importante para lembrar é que os meses começam em zero.

Então fevereiro tem o número 1.

Aqui está um exemplo com números como componentes da data:

```js run
//new Date(year, month, date, hour, minute, second, millisecond)
let d1 = new Date(2012, 1, 20, 3, 12);
alert( d1 );
```
Também poderíamos criar uma data a partir de uma string, assim:

```js run
//new Date(datastring)
let d2 = new Date("2012-02-20T03:12");
alert( d2 );
```
