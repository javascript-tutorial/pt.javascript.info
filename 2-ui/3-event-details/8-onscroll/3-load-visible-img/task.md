importance: 4

---

# Carregar imagens visíveis

Digamos que temos um cliente com conexão lenta e queremos economizar seu tráfego móvel.

Para isso, decidimos não mostrar as imagens imediatamente, mas sim substituí-las por placeholders, assim:

```html
<img *!*src="placeholder.svg"*/!* width="128" height="128" *!*data-src="real.jpg"*/!*>
```

Então, inicialmente todas as imagens são `placeholder.svg`. Quando a página rola até a posição onde o usuário pode ver a imagem -- trocamos `src` pelo valor em `data-src`, e assim a imagem carrega.

Aqui está um exemplo em `iframe`:

[iframe src="solution"]

Role para ver as imagens carregarem "sob demanda".

Requisitos:
- Quando a página carrega, as imagens que já estão na tela devem carregar imediatamente, antes de qualquer rolagem.
- Algumas imagens podem ser comuns, sem `data-src`. O código não deve mexer nelas.
- Uma vez que uma imagem é carregada, ela não deve recarregar mais ao rolar para dentro/fora da tela.

P.S. Se puder, faça uma solução mais avançada que "pré-carregue" imagens que estão até uma página abaixo/depois da posição atual.

P.P.S. Apenas a rolagem vertical deve ser tratada, sem rolagem horizontal.
