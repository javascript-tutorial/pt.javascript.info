Para obter o número de segundos, podemos gerar uma data usando o dia atual e a hora 00:00:00, e então subtraí-la de "agora".

A diferença é o número de milissegundos desde o início do dia, que devemos dividir por 1000 para obter os segundos:

```js run
function getSecondsToday() {
  let now = new Date();

  // cria um objeto usando o dia/mês/ano atuais
  let today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let diff = now - today; // diferença em ms
  return Math.round(diff / 1000); // transforma em segundos
}

alert( getSecondsToday() );
```

Uma solução alternativa seria obter horas/minutos/segundos e convertê-los para segundos:

```js run
function getSecondsToday() {
  let d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
}

alert( getSecondsToday() );
```
