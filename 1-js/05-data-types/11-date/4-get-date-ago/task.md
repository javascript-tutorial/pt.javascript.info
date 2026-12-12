importance: 4

---

# Que dia do mês foi há vários dias?

Crie uma função `getDateAgo(date, days)` que retorna o dia do mês `days` dias antes de `date`.

Por exemplo, se hoje é dia 20, então `getDateAgo(new Date(), 1)` deveria ser 19 e `getDateAgo(new Date(), 2)` deveria ser 18.

Deve funcionar de forma confiável para `days=365` ou mais:

```js
let date = new Date(2015, 0, 2);

alert( getDateAgo(date, 1) ); // 1, (1 Jan 2015)
alert( getDateAgo(date, 2) ); // 31, (31 Dec 2014)
alert( getDateAgo(date, 365) ); // 2, (2 Jan 2014)
```

P.S. A função não deve modificar a `date` dada.
