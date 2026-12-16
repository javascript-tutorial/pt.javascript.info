O núcleo da solução é uma função que adiciona mais datas à página (ou carrega mais conteúdo na vida real) enquanto estamos no fim da página.

Podemos chamá-la imediatamente e adicioná-la como manipulador de `window.onscroll`.

A pergunta mais importante é: "Como detectamos que a página foi rolada até o fim?"

Vamos usar coordenadas relativas à janela.

O documento é representado (e contido) dentro da tag `<html>`, que é `document.documentElement`.

Podemos obter coordenadas relativas à janela de todo o documento com `document.documentElement.getBoundingClientRect()`; a propriedade `bottom` será a coordenada relativa à janela do fim do documento.

Por exemplo, se a altura de todo o documento HTML é `2000px`, então:

```js
// quando estamos no topo da página
// topo relativo à janela = 0
document.documentElement.getBoundingClientRect().top = 0

// fim relativo à janela = 2000
// o documento é longo, então isso provavelmente está bem além do fim da janela
document.documentElement.getBoundingClientRect().bottom = 2000
```

Se rolarmos `500px` para baixo, então:

```js
// o topo do documento está 500px acima da janela
document.documentElement.getBoundingClientRect().top = -500
// o fim do documento está 500px mais próximo
document.documentElement.getBoundingClientRect().bottom = 1500
```

Quando rolamos até o fim, supondo que a altura da janela seja `600px`:


```js
// o topo do documento está 1400px acima da janela
document.documentElement.getBoundingClientRect().top = -1400
// o fim do documento está 600px abaixo da janela
document.documentElement.getBoundingClientRect().bottom = 600
```

Observe que `bottom` nunca pode ser `0`, porque ele nunca alcança o topo da janela. O limite mínimo da coordenada `bottom` é a altura da janela (supomos que seja `600`), não podemos rolar mais para cima do que isso.

Podemos obter a altura da janela com `document.documentElement.clientHeight`.

Para nossa tarefa, precisamos saber quando o fim do documento está a não mais do que `100px` de distância dele (ou seja: `600-700px`, se a altura for `600`).

Então aqui está a função:

```js
function populate() {
  while(true) {
    // fim do documento
    let windowRelativeBottom = document.documentElement.getBoundingClientRect().bottom;

    // se o usuário ainda não rolou o suficiente (>100px até o fim)
    if (windowRelativeBottom > document.documentElement.clientHeight + 100) break;
    
    // vamos adicionar mais dados
    document.body.insertAdjacentHTML("beforeend", `<p>Data: ${new Date()}</p>`);
  }
}
```
