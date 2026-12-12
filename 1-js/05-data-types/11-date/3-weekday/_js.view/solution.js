function getLocalDay(date) {

  let day = date.getDay();

  if (day == 0) { // dia da semana 0 (domingo) é 7 no europeu
    day = 7;
  }

  return day;
}
