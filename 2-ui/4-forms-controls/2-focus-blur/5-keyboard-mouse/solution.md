
Podemos usar `mouse.onclick` para tratar o clique e tornar o mouse "móvel" com `position:fixed`, e depois `mouse.onkeydown` para tratar as setas.

A única armadilha é que `keydown` só dispara em elementos com foco. Então precisamos adicionar `tabindex` ao elemento. Como estamos proibidos de mudar o HTML, podemos usar a propriedade `mouse.tabIndex` para isso.

P.S. Também podemos substituir `mouse.onclick` por `mouse.onfocus`.
