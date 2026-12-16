importance: 5

---

# Calculadora de depósito

Crie uma interface que permita inserir um valor de depósito bancário e a porcentagem, e então calcule quanto isso será depois de determinados períodos de tempo.

Aqui está a demo:

[iframe src="solution" height="350" border="1"]

Qualquer mudança no input deve ser processada imediatamente.

A fórmula é:
```js
// initial: o valor inicial de dinheiro
// interest: por exemplo, 0.05 significa 5% ao ano
// years: quantos anos esperar
let result = Math.round(initial * (1 + interest) ** years);
```
