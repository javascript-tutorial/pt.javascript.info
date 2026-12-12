importance: 4

---

# Formatar a data relativa

Escreva uma função `formatDate(date)` que deve formatar `date` da seguinte forma:

- Se desde `date` passou menos de 1 segundo, então `"agora mesmo"`.
- Caso contrário, se desde `date` passou menos de 1 minuto, então `"há n seg."`.
- Caso contrário, se menos de uma hora, então `"há m min."`.
- Caso contrário, a data completa no formato `"DD.MM.YY HH:mm"`. Ou seja: `"dia.mês.ano horas:minutos"`, tudo no formato de 2 dígitos, por exemplo: `31.12.16 10:00`.

Por exemplo:

```js
alert( formatDate(new Date(new Date - 1)) ); // "agora mesmo"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "há 30 seg."

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "há 5 min."

// data de ontem, como 31.12.16 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```
