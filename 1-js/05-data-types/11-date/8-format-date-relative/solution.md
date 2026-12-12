Para obter o tempo desde `date` até agora -- vamos subtrair as datas.

```js run demo
function formatDate(date) {
  let diff = new Date() - date; // a diferença em milissegundos

  if (diff < 1000) { // menos de 1 segundo
    return 'agora mesmo';
  }

  let sec = Math.floor(diff / 1000); // converte diff para segundos

  if (sec < 60) {
    return 'há ' + sec + ' seg.';
  }

  let min = Math.floor(diff / 60000); // converte diff para minutos
  if (min < 60) {
    return 'há ' + min + ' min.';
  }

  // formata a data
  // adiciona zeros à esquerda para dia/mês/horas/minutos de um dígito
  let d = date;
  d = [
    '0' + d.getDate(),
    '0' + (d.getMonth() + 1),
    '' + d.getFullYear(),
    '0' + d.getHours(),
    '0' + d.getMinutes()
  ].map(component => component.slice(-2)); // toma os últimos 2 dígitos de cada componente

  // junta os componentes na data
  return d.slice(0, 3).join('.') + ' ' + d.slice(3).join(':');
}

alert( formatDate(new Date(new Date - 1)) ); // "agora mesmo"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "há 30 seg."

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "há 5 min."

// data de ontem, como 31.12.2016 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```

Solução alternativa:

```js run
function formatDate(date) {
  let dayOfMonth = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  let hour = date.getHours();
  let minutes = date.getMinutes();
  let diffMs = new Date() - date;
  let diffSec = Math.round(diffMs / 1000);
  let diffMin = diffSec / 60;
  let diffHour = diffMin / 60;

  // formatação
  year = year.toString().slice(-2);
  month = month < 10 ? '0' + month : month;
  dayOfMonth = dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth;
  hour = hour < 10 ? '0' + hour : hour;
  minutes = minutes < 10 ? '0' + minutes : minutes;

  if (diffSec < 1) {
    return 'agora mesmo';  
  } else if (diffMin < 1) {
    return `há ${diffSec} seg.`
  } else if (diffHour < 1) {
    return `há ${diffMin} min.`
  } else {
    return `${dayOfMonth}.${month}.${year} ${hour}:${minutes}`
  }
}
```
