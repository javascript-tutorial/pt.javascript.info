Para obter o número de milissegundos até amanhã, podemos subtrair a data atual de "amanhã 00:00:00".

Primeiro, geramos esse "amanhã", e depois fazemos isso:

```js run
function getSecondsToTomorrow() {
  let now = new Date();

  // data de amanhã
  let tomorrow = new Date(now.getFullYear(), now.getMonth(), *!*now.getDate()+1*/!*);

  let diff = tomorrow - now; // diferença em ms
  return Math.round(diff / 1000); // converte para segundos
}
```

Solução alternativa:

```js run
function getSecondsToTomorrow() {
  let now = new Date();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let totalSecondsToday = (hour * 60 + minutes) * 60 + seconds;
  let totalSecondsInADay = 86400;

  return totalSecondsInADay - totalSecondsToday;
}
```

Note que muitos países têm horário de verão (DST), então pode haver dias com 23 ou 25 horas. Talvez queiramos tratar esses dias separadamente.
