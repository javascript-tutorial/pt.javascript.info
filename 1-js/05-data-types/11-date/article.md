# Data e hora

Vamos conhecer um novo objeto embutido: [Date](mdn:js/Date). Ele armazena a data, a hora e fornece métodos para gerenciamento de data/hora.

Por exemplo, podemos usá-lo para armazenar horários de criação/modificação, para medir o tempo, ou simplesmente para imprimir a data atual.

## Criação

Para criar um novo objeto `Date`, chame `new Date()` com um dos seguintes argumentos:

`new Date()`
: Sem argumentos -- cria um objeto `Date` com a data e a hora atuais:

    ```js run
    let now = new Date();
    alert( now ); // mostra a data/hora atual
    ```

`new Date(milliseconds)`
: Cria um objeto `Date` com o tempo igual ao número de milissegundos (1/1000 de segundo) passados desde 1º de janeiro de 1970 UTC+0.

    ```js run
    // 0 significa 01.01.1970 UTC+0
    let Jan01_1970 = new Date(0);
    alert( Jan01_1970 );

    // agora soma 24 horas, obtém 02.01.1970 UTC+0
    let Jan02_1970 = new Date(24 * 3600 * 1000);
    alert( Jan02_1970 );
    ```

    Um número inteiro representando a quantidade de milissegundos que passou desde o início de 1970 é chamado de *timestamp*.

    É uma representação numérica leve de uma data. Podemos sempre criar uma data a partir de um timestamp usando `new Date(timestamp)` e converter um objeto `Date` existente para um timestamp usando o método `date.getTime()` (veja abaixo).

    Datas anteriores a 01.01.1970 têm timestamps negativos, por exemplo:
    ```js run
    // 31 Dec 1969
    let Dec31_1969 = new Date(-24 * 3600 * 1000);
    alert( Dec31_1969 );
    ```

`new Date(datestring)`
: Se houver um único argumento, e ele for uma string, ela é analisada automaticamente. O algoritmo é o mesmo usado por `Date.parse`, vamos tratar disso mais adiante.

    ```js run
    let date = new Date("2017-01-26");
    alert(date);
    // A hora não é definida, então é assumida como meia-noite GMT e
    // é ajustada de acordo com o fuso horário em que o código é executado
    // Então o resultado pode ser
    // Thu Jan 26 2017 11:00:00 GMT+1100 (Australian Eastern Daylight Time)
    // ou
    // Wed Jan 25 2017 16:00:00 GMT-0800 (Pacific Standard Time)
    ```

`new Date(year, month, date, hours, minutes, seconds, ms)`
: Cria a data com os componentes dados no fuso horário local. Somente os dois primeiros argumentos são obrigatórios.

    - O `year` deve ter 4 dígitos. Por compatibilidade, 2 dígitos também são aceitos e considerados `19xx`, por exemplo, `98` é o mesmo que `1998` aqui, mas sempre usar 4 dígitos é fortemente recomendado.
    - A contagem de `month` começa em `0` (jan), até `11` (dez).
    - O parâmetro `date` é, na verdade, o dia do mês, se ausente é assumido `1`.
    - Se `hours/minutes/seconds/ms` estiverem ausentes, eles são assumidos como `0`.

    Por exemplo:

    ```js
    new Date(2011, 0, 1, 0, 0, 0, 0); // 1 Jan 2011, 00:00:00
    new Date(2011, 0, 1); // o mesmo, horas etc. são 0 por padrão
    ```

    A precisão máxima é de 1 ms (1/1000 seg):

    ```js run
    let date = new Date(2011, 0, 1, 2, 3, 4, 567);
    alert( date ); // 1.01.2011, 02:03:04.567
    ```

## Acessar componentes da data

Existem métodos para acessar o ano, mês e assim por diante a partir do objeto `Date`:

[getFullYear()](mdn:js/Date/getFullYear)
: Obtém o ano (4 dígitos)

[getMonth()](mdn:js/Date/getMonth)
: Obtém o mês, **de 0 a 11**.

[getDate()](mdn:js/Date/getDate)
: Obtém o dia do mês, de 1 a 31, o nome do método realmente parece um pouco estranho.

[getHours()](mdn:js/Date/getHours), [getMinutes()](mdn:js/Date/getMinutes), [getSeconds()](mdn:js/Date/getSeconds), [getMilliseconds()](mdn:js/Date/getMilliseconds)
: Obtém os componentes de tempo correspondentes.

```warn header="Não `getYear()`, mas `getFullYear()`"
Muitos motores JavaScript implementam um método não padronizado `getYear()`. Esse método está obsoleto. Ele retorna o ano com 2 dígitos em alguns casos. Nunca o use. Existe `getFullYear()` para o ano.
```

Além disso, podemos obter o dia da semana:

[getDay()](mdn:js/Date/getDay)
: Obtém o dia da semana, de `0` (domingo) a `6` (sábado). O primeiro dia é sempre domingo, em alguns países não é assim, mas isso não pode ser alterado.

**Todos os métodos acima retornam os componentes relativos ao fuso horário local.**

Também existem as contrapartes UTC, que retornam dia, mês, ano e assim por diante para o fuso horário UTC+0: [getUTCFullYear()](mdn:js/Date/getUTCFullYear), [getUTCMonth()](mdn:js/Date/getUTCMonth), [getUTCDay()](mdn:js/Date/getUTCDay). Basta inserir `"UTC"` logo após `"get"`.

Se o seu fuso horário local estiver deslocado em relação ao UTC, então o código abaixo mostra horas diferentes:

```js run
// data atual
let date = new Date();

// a hora no seu fuso horário atual
alert( date.getHours() );

// a hora no fuso horário UTC+0 (hora de Londres sem horário de verão)
alert( date.getUTCHours() );
```

Além dos métodos dados, existem dois especiais que não têm uma variante UTC:

[getTime()](mdn:js/Date/getTime)
: Retorna o timestamp da data -- um número de milissegundos passados desde 1º de janeiro de 1970 UTC+0.

[getTimezoneOffset()](mdn:js/Date/getTimezoneOffset)
: Retorna a diferença entre UTC e o fuso horário local, em minutos:

    ```js run
    // se você estiver no fuso horário UTC-1, exibe 60
    // se você estiver no fuso horário UTC+3, exibe -180
    alert( new Date().getTimezoneOffset() );

    ```

## Definindo componentes da data

Os seguintes métodos permitem definir os componentes de data/hora:

- [`setFullYear(year, [month], [date])`](mdn:js/Date/setFullYear)
- [`setMonth(month, [date])`](mdn:js/Date/setMonth)
- [`setDate(date)`](mdn:js/Date/setDate)
- [`setHours(hour, [min], [sec], [ms])`](mdn:js/Date/setHours)
- [`setMinutes(min, [sec], [ms])`](mdn:js/Date/setMinutes)
- [`setSeconds(sec, [ms])`](mdn:js/Date/setSeconds)
- [`setMilliseconds(ms)`](mdn:js/Date/setMilliseconds)
- [`setTime(milliseconds)`](mdn:js/Date/setTime) (define a data inteira em milissegundos desde 01.01.1970 UTC)

Todos eles, exceto `setTime()`, têm uma variante UTC, por exemplo: `setUTCHours()`.

Como podemos ver, alguns métodos podem definir múltiplos componentes de uma vez, por exemplo `setHours`. Os componentes que não são mencionados não são modificados.

Por exemplo:

```js run
let today = new Date();

today.setHours(0);
alert(today); // ainda hoje, mas a hora foi alterada para 0

today.setHours(0, 0, 0, 0);
alert(today); // ainda hoje, agora às 00:00:00 em ponto.
```

## Autocorreção

A *autocorreção* é um recurso muito útil dos objetos `Date`. Podemos definir valores fora do intervalo, e ele se ajustará automaticamente.

Por exemplo:

```js run
let date = new Date(2013, 0, *!*32*/!*); // 32 Jan 2013 ?!?
alert(date); // ...é 1º de fevereiro de 2013!
```

Componentes de data fora do intervalo são distribuídos automaticamente.

Digamos que precisamos aumentar a data "28 de fev. de 2016" em 2 dias. Pode ser "2 de mar." ou "1º de mar." em caso de ano bissexto. Não precisamos pensar nisso. Basta somar 2 dias. O objeto `Date` fará o resto:

```js run
let date = new Date(2016, 1, 28);
*!*
date.setDate(date.getDate() + 2);
*/!*

alert( date ); // 1 Mar 2016
```

Esse recurso é frequentemente usado para obter a data após um determinado período de tempo. Por exemplo, vamos obter a data "70 segundos a partir de agora":

```js run
let date = new Date();
date.setSeconds(date.getSeconds() + 70);

alert( date ); // mostra a data correta
```

Também podemos definir valores zero ou até negativos. Por exemplo:

```js run
let date = new Date(2016, 0, 2); // 2 Jan 2016

date.setDate(1); // define o dia 1 do mês
alert( date );

date.setDate(0); // o dia mínimo é 1, então é assumido o último dia do mês anterior
alert( date ); // 31 Dec 2015
```

## Data em número, diferença de datas

Quando um objeto `Date` é convertido para número, ele se torna o mesmo timestamp que `date.getTime()`:

```js run
let date = new Date();
alert(+date); // o número de milissegundos, igual a date.getTime()
```

O efeito colateral importante: datas podem ser subtraídas, o resultado é a diferença entre elas em ms.

Isso pode ser usado para medições de tempo:

```js run
let start = new Date(); // começa a medir o tempo

// faz o trabalho
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = new Date(); // termina de medir o tempo

alert( `O laço levou ${end - start} ms` );
```

## Date.now()

Se quisermos apenas medir o tempo, não precisamos do objeto `Date`.

Existe um método especial `Date.now()` que retorna o timestamp atual.

Ele é semanticamente equivalente a `new Date().getTime()`, mas não cria um objeto `Date` intermediário. Então ele é mais rápido e não sobrecarrega o coletor de lixo.

É usado principalmente por conveniência ou quando o desempenho é importante, como em jogos em JavaScript ou outras aplicações especializadas.

Então isso provavelmente é melhor:

```js run
*!*
let start = Date.now(); // contagem de milissegundos desde 1º de janeiro de 1970
*/!*

// faz o trabalho
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

*!*
let end = Date.now(); // pronto
*/!*

alert( `O laço levou ${end - start} ms` ); // subtrai números, não datas
```

## Medindo o desempenho (benchmarking)

Se quisermos um benchmark confiável de uma função que consome muita CPU, precisamos ter cuidado.

Por exemplo, vamos medir duas funções que calculam a diferença entre duas datas: qual delas é mais rápida?

Essas medições de desempenho são frequentemente chamadas de "benchmarks".

```js
// temos date1 e date2, qual função retorna a diferença entre elas em ms mais rápido?
function diffSubtract(date1, date2) {
  return date2 - date1;
}

// ou
function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}
```

Essas duas fazem exatamente a mesma coisa, mas uma delas usa um `date.getTime()` explícito para obter a data em ms, e a outra se baseia numa conversão de data para número. O resultado delas é sempre o mesmo.

Então, qual é mais rápida?

A primeira ideia pode ser executá-las muitas vezes em sequência e medir a diferença de tempo. No nosso caso, as funções são muito simples, então temos que fazer isso pelo menos 100000 vezes.

Vamos medir:

```js run
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

alert( 'Tempo de diffSubtract: ' + bench(diffSubtract) + 'ms' );
alert( 'Tempo de diffGetTime: ' + bench(diffGetTime) + 'ms' );
```

Uau! Usar `getTime()` é muito mais rápido! Isso acontece porque não há conversão de tipo, é muito mais fácil para os motores otimizarem.

Certo, já temos algo. Mas esse ainda não é um bom benchmark.

Imagine que, no momento em que `bench(diffSubtract)` estava sendo executado, a CPU estava fazendo outra coisa em paralelo, e isso estava consumindo recursos. E, no momento em que `bench(diffGetTime)` foi executado, esse trabalho já tinha terminado.

Um cenário bem real para um sistema operacional moderno multiprocesso.

Como resultado, o primeiro benchmark terá menos recursos de CPU do que o segundo. Isso pode levar a resultados errados.

**Para um benchmarking mais confiável, todo o conjunto de benchmarks deve ser executado novamente várias vezes.**

Por exemplo, assim:

```js run
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

let time1 = 0;
let time2 = 0;

*!*
// executa bench(diffSubtract) e bench(diffGetTime) 10 vezes cada, alternando
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}
*/!*

alert( 'Tempo total para diffSubtract: ' + time1 );
alert( 'Tempo total para diffGetTime: ' + time2 );
```

Motores JavaScript modernos só começam a aplicar otimizações avançadas a "código quente" que executa muitas vezes (não há necessidade de otimizar coisas raramente executadas). Então, no exemplo acima, as primeiras execuções não estão bem otimizadas. Talvez queiramos adicionar uma execução de "aquecimento":

```js
// adicionado para "aquecer" antes do laço principal
bench(diffSubtract);
bench(diffGetTime);

// agora faz o benchmark
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}
```

```warn header="Tenha cuidado ao fazer microbenchmarking"
Motores JavaScript modernos realizam muitas otimizações. Eles podem ajustar os resultados de "testes artificiais" em comparação com "uso normal", especialmente quando fazemos o benchmark de algo muito pequeno, como o funcionamento de um operador, ou de uma função embutida. Então, se você realmente quer entender desempenho, estude como o motor JavaScript funciona. E então provavelmente você não vai precisar de microbenchmarks de jeito nenhum.

A ótima coleção de artigos sobre o V8 pode ser encontrada em <https://mrale.ph>.
```

## Date.parse a partir de uma string

O método [Date.parse(str)](mdn:js/Date/parse) pode ler uma data a partir de uma string.

O formato da string deve ser: `YYYY-MM-DDTHH:mm:ss.sssZ`, onde:

- `YYYY-MM-DD` -- é a data: ano-mês-dia.
- O caractere `"T"` é usado como delimitador.
- `HH:mm:ss.sss` -- é a hora: horas, minutos, segundos e milissegundos.
- A parte opcional `'Z'` denota o fuso horário no formato `+-hh:mm`. Uma única letra `Z` significaria UTC+0.

Variantes mais curtas também são possíveis, como `YYYY-MM-DD` ou `YYYY-MM` ou até `YYYY`.

A chamada `Date.parse(str)` analisa a string no formato dado e retorna o timestamp (número de milissegundos desde 1º de janeiro de 1970 UTC+0). Se o formato for inválido, retorna `NaN`.

Por exemplo:

```js run
let ms = Date.parse('2012-01-26T13:51:50.417-07:00');

alert(ms); // 1327611110417  (timestamp)
```

Podemos criar instantaneamente um objeto `new Date` a partir do timestamp:

```js run
let date = new Date( Date.parse('2012-01-26T13:51:50.417-07:00') );

alert(date);
```

## Resumo

- Data e hora em JavaScript são representadas pelo objeto [Date](mdn:js/Date). Não podemos criar "apenas data" ou "apenas hora": objetos `Date` sempre carregam ambos.
- Os meses são contados a partir de zero (sim, janeiro é o mês zero).
- Os dias da semana em `getDay()` também são contados a partir de zero (que é o domingo).
- `Date` se autocorrige quando componentes fora do intervalo são definidos. Bom para somar/subtrair dias/meses/horas.
- Datas podem ser subtraídas, dando sua diferença em milissegundos. Isso acontece porque um `Date` se torna o timestamp quando convertido para número.
- Use `Date.now()` para obter o timestamp atual rapidamente.

Note que, diferente de muitos outros sistemas, os timestamps em JavaScript são em milissegundos, não em segundos.

Às vezes precisamos de medições de tempo mais precisas. O próprio JavaScript não tem uma forma de medir o tempo em microssegundos (1 milionésimo de segundo), mas a maioria dos ambientes fornece isso. Por exemplo, o navegador tem o [performance.now()](mdn:api/Performance/now) que fornece o número de milissegundos desde o início do carregamento da página com precisão de microssegundos (3 dígitos após o ponto):

```js run
alert(`O carregamento começou há ${performance.now()}ms`);
// Algo como: "O carregamento começou há 34731.26000000001ms"
// .26 são microssegundos (260 microssegundos)
// mais de 3 dígitos após o ponto decimal são erros de precisão, só os primeiros 3 estão corretos
```

O Node.js tem o módulo `microtime` e outras formas. Tecnicamente, quase qualquer dispositivo e ambiente permite obter mais precisão, só não está no `Date`.
