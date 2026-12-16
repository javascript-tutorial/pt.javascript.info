importance: 4

---

# Carregar imagens com um callback

Normalmente, as imagens são carregadas quando são criadas. Então, quando adicionamos um `<img>` à página, o usuário não vê a imagem imediatamente. O navegador precisa carregá-la primeiro.

Para mostrar uma imagem imediatamente, podemos criá-la "com antecedência", assim:

```js
let img = document.createElement('img');
img.src = 'my.jpg';
```

O navegador começa a carregar a imagem e a guarda no cache. Mais tarde, quando a mesma imagem aparece no documento (não importa como), ela aparece imediatamente.

**Crie uma função `preloadImages(sources, callback)` que carrega todas as imagens do array `sources` e, quando prontas, executa `callback`.**

Por exemplo, isso vai mostrar um `alert` depois que as imagens forem carregadas:

```js
function loaded() {
  alert("Imagens carregadas")
}

preloadImages(["1.jpg", "2.jpg", "3.jpg"], loaded);
```

Em caso de erro, a função ainda deve considerar a imagem "carregada".

Em outras palavras, o `callback` é executado quando todas as imagens foram carregadas ou falharam.

A função é útil, por exemplo, quando planejamos mostrar uma galeria com muitas imagens roláveis, e queremos ter certeza de que todas foram carregadas.

No documento de origem você pode encontrar links para imagens de teste, e também o código para verificar se elas foram carregadas ou não. Deve exibir `300`.
