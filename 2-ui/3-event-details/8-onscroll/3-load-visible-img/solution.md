O manipulador de `onscroll` deve verificar quais imagens estão visíveis e mostrá-las.

Também queremos executá-lo quando a página carrega, para detectar as imagens imediatamente visíveis e carregá-las.

O código deve executar quando o documento for carregado, para que tenha acesso ao seu conteúdo.

Ou coloque-o no fim do `<body>`:

```js
// ...o conteúdo da página está acima...

function isVisible(elem) {

  let coords = elem.getBoundingClientRect();

  let windowHeight = document.documentElement.clientHeight;

  // a borda superior do elemento está visível?
  let topVisible = coords.top > 0 && coords.top < windowHeight;

  // a borda inferior do elemento está visível?
  let bottomVisible = coords.bottom < windowHeight && coords.bottom > 0;

  return topVisible || bottomVisible;
}
```

A função `showVisible()` usa a verificação de visibilidade, implementada por `isVisible()`, para carregar as imagens visíveis:

```js
function showVisible() {
  for (let img of document.querySelectorAll('img')) {
    let realSrc = img.dataset.src;
    if (!realSrc) continue;

    if (isVisible(img)) {
      img.src = realSrc;
      img.dataset.src = '';
    }
  }
}

*!*
showVisible();
window.onscroll = showVisible;
*/!*
```

P.S. A solução também tem uma variante de `isVisible` que "pré-carrega" imagens que estão a até 1 página acima/abaixo da rolagem atual do documento.
