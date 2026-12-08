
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
