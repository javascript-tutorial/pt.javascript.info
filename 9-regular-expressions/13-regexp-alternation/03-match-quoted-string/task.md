# Encontre strings entre aspas

Crie uma regexp para encontrar strings entre aspas duplas `subject:"..."`.

As strings devem suportar escape, da mesma forma que as strings JavaScript fazem. Por exemplo, aspas podem ser inseridas como `subject:\"`, uma quebra de linha como `subject:\n`, e a própria barra invertida como `subject:\\`.

```js
let str = "Just like \"here\".";
```

Note, em particular, que uma aspa escapada `subject:\"` não encerra uma string.

Então devemos buscar de uma aspa até a outra, ignorando aspas escapadas pelo caminho.

Essa é a parte essencial da tarefa, caso contrário seria trivial.

Exemplos de strings a corresponder:
```js
.. *!*"test me"*/!* ..  
.. *!*"Say \"Hello\"!"*/!* ... (aspas escapadas dentro)
.. *!*"\\"*/!* ..  (barra invertida dupla dentro)
.. *!*"\\ \""*/!* ..  (barra invertida dupla e uma aspa escapada dentro)
```

Em JavaScript, precisamos dobrar as barras invertidas para passá-las corretamente para a string, assim:

```js run
let str = ' .. "test me" .. "Say \\"Hello\\"!" .. "\\\\ \\"" .. ';

// a string na memória
alert(str); //  .. "test me" .. "Say \"Hello\"!" .. "\\ \"" ..
```
