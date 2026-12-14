
# Mutation observer

`MutationObserver` é um objeto embutido que observa um elemento DOM e dispara um callback quando detecta uma mudança.

Primeiro vamos dar uma olhada na sintaxe, e depois explorar um caso de uso real, para ver onde algo assim pode ser útil.

## Sintaxe

`MutationObserver` é fácil de usar.

Primeiro, criamos um observer com uma função callback:

```js
let observer = new MutationObserver(callback);
```

E então o anexamos a um nó do DOM:

```js
observer.observe(node, config);
```

`config` é um objeto com opções booleanas de "a que tipo de mudanças reagir":
- `childList` -- mudanças nos filhos diretos de `node`,
- `subtree` -- em todos os descendentes de `node`,
- `attributes` -- atributos de `node`,
- `attributeFilter` -- um array de nomes de atributos, para observar apenas os selecionados.
- `characterData` -- se deve observar `node.data` (conteúdo de texto),

Algumas outras opções:
- `attributeOldValue` -- se `true`, passa tanto o valor antigo quanto o novo do atributo ao callback (veja abaixo), caso contrário só o novo (precisa da opção `attributes`),
- `characterDataOldValue` -- se `true`, passa tanto o valor antigo quanto o novo de `node.data` ao callback (veja abaixo), caso contrário só o novo (precisa da opção `characterData`).

Então, depois de qualquer mudança, o `callback` é executado: as mudanças são passadas no primeiro argumento como uma lista de objetos [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord), e o próprio observer como o segundo argumento.

Os objetos [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord) têm propriedades:

- `type` -- tipo da mutação, um de
    - `"attributes"`: atributo modificado
    - `"characterData"`: dado modificado, usado para nós de texto,
    - `"childList"`: elementos filhos adicionados/removidos,
- `target` -- onde a mudança ocorreu: um elemento para `"attributes"`, ou um nó de texto para `"characterData"`, ou um elemento para uma mutação `"childList"`,
- `addedNodes/removedNodes`  -- nós que foram adicionados/removidos,
- `previousSibling/nextSibling` -- o irmão anterior e o seguinte aos nós adicionados/removidos,
- `attributeName/attributeNamespace` -- o nome/namespace (para XML) do atributo alterado,
- `oldValue` -- o valor anterior, apenas para mudanças de atributo ou texto, se a opção correspondente `attributeOldValue`/`characterDataOldValue` estiver definida.

Por exemplo, aqui está uma `<div>` com um atributo `contentEditable`. Esse atributo nos permite focar nela e editar.

```html run
<div contentEditable id="elem">Clique e <b>edite</b>, por favor</div>

<script>
let observer = new MutationObserver(mutationRecords => {
  console.log(mutationRecords); // console.log(as mudanças)
});

// observa tudo, exceto atributos
observer.observe(elem, {
  childList: true, // observa filhos diretos
  subtree: true, // e descendentes mais abaixo também
  characterDataOldValue: true // passa dados antigos ao callback
});
</script>
```

Se rodarmos esse código no navegador, depois focarmos na `<div>` dada e mudarmos o texto dentro de `<b>edite</b>`, `console.log` mostrará uma mutação:

```js
mutationRecords = [{
  type: "characterData",
  oldValue: "edite",
  target: <text node>,
  // outras propriedades vazias
}];
```

Se fizermos operações de edição mais complexas, por exemplo remover o `<b>edite</b>`, o evento de mutação pode conter vários registros de mutação:

```js
mutationRecords = [{
  type: "childList",
  target: <div#elem>,
  removedNodes: [<b>],
  nextSibling: <text node>,
  previousSibling: <text node>
  // outras propriedades vazias
}, {
  type: "characterData"
  target: <text node>
  // ...os detalhes da mutação dependem de como o navegador lida com essa remoção
  // ele pode mesclar dois nós de texto adjacentes "edite " e ", por favor" num único nó
  // ou pode deixá-los como nós de texto separados
}];
```

Então, `MutationObserver` permite reagir a quaisquer mudanças dentro da subárvore do DOM.

## Uso para integração

Quando algo assim pode ser útil?

Imagine a situação em que você precisa adicionar um script de terceiros que contém uma funcionalidade útil, mas também faz algo indesejado, por exemplo mostra anúncios `<div class="ads">Anúncios indesejados</div>`.

Naturalmente, o script de terceiros não fornece mecanismos para removê-lo.

Usando `MutationObserver`, podemos detectar quando o elemento indesejado aparece no nosso DOM e removê-lo.

Há outras situações em que um script de terceiros adiciona algo ao nosso documento, e gostaríamos de detectar quando isso acontece, para adaptar nossa página, redimensionar algo dinamicamente, etc.

`MutationObserver` permite implementar isso.

## Uso para arquitetura

Também há situações em que `MutationObserver` é bom do ponto de vista arquitetural.

Digamos que estamos fazendo um site sobre programação. Naturalmente, artigos e outros materiais podem conter trechos de código-fonte.

Um trecho assim numa marcação HTML se parece com isto:

```html
...
<pre class="language-javascript"><code>
  // aqui está o código
  let hello = "world";
</code></pre>
...
```

Para melhor legibilidade e, ao mesmo tempo, para embelezá-lo, vamos usar uma biblioteca de destaque de sintaxe JavaScript no nosso site, como o [Prism.js](https://prismjs.com/). Para obter o destaque de sintaxe do trecho acima no Prism, `Prism.highlightElement(pre)` é chamado, que examina o conteúdo desses elementos `pre` e adiciona tags e estilos especiais para o destaque de sintaxe colorido nesses elementos, de forma similar ao que você vê nos exemplos aqui, nesta página.

Quando exatamente devemos rodar esse método de destaque? Bem, podemos fazer isso no evento `DOMContentLoaded`, ou colocar o script no fim da página. No momento em que nosso DOM está pronto, podemos procurar pelos elementos `pre[class*="language"]` e chamar `Prism.highlightElement` neles:

```js
// destaca todos os trechos de código na página
document.querySelectorAll('pre[class*="language"]').forEach(elem => Prism.highlightElement(elem));
```

Tudo simples até aqui, certo? Encontramos trechos de código no HTML e os destacamos.

Agora vamos continuar. Digamos que vamos buscar materiais dinamicamente de um servidor. Estudaremos métodos para isso [mais adiante no tutorial](info:fetch). Por enquanto, só importa que buscamos um artigo HTML de um servidor web e o exibimos sob demanda:

```js
let article = /* busca novo conteúdo do servidor */
articleElem.innerHTML = article;
```

O novo HTML de `article` pode conter trechos de código. Precisamos chamar `Prism.highlightElement` neles, caso contrário eles não serão destacados.

**Onde e quando chamar `Prism.highlightElement` para um artigo carregado dinamicamente?**

Poderíamos anexar essa chamada ao código que carrega um artigo, assim:

```js
let article = /* busca novo conteúdo do servidor */
articleElem.innerHTML = article;

*!*
let snippets = articleElem.querySelectorAll('pre[class*="language-"]');
snippets.forEach(elem => Prism.highlightElement(elem));
*/!*
```

...Mas imagine se temos muitos lugares no código onde carregamos nosso conteúdo -- artigos, quizzes, posts de fórum, etc. Precisamos colocar a chamada de destaque em todo lugar, para destacar o código no conteúdo depois de carregá-lo? Isso não é muito conveniente.

E se o conteúdo for carregado por um módulo de terceiros? Por exemplo, temos um fórum escrito por outra pessoa, que carrega conteúdo dinamicamente, e gostaríamos de adicionar destaque de sintaxe a ele. Ninguém gosta de remendar scripts de terceiros.

Felizmente, há outra opção.

Podemos usar `MutationObserver` para detectar automaticamente quando trechos de código são inseridos na página e destacá-los.

Assim, trataremos a funcionalidade de destaque num único lugar, nos livrando da necessidade de integrá-la em todo lugar.

### Demo de destaque dinâmico

Aqui está o exemplo funcionando.

Se você rodar esse código, ele começa a observar o elemento abaixo e a destacar qualquer trecho de código que apareça ali:

```js run
let observer = new MutationObserver(mutations => {

  for(let mutation of mutations) {
    // examina os novos nós, há algo para destacar?

    for(let node of mutation.addedNodes) {
      // rastreamos apenas elementos, ignoramos outros nós (ex: nós de texto)
      if (!(node instanceof HTMLElement)) continue;

      // verifica se o elemento inserido é um trecho de código
      if (node.matches('pre[class*="language-"]')) {
        Prism.highlightElement(node);
      }

      // ou talvez haja um trecho de código em algum lugar na sua subárvore?
      for(let elem of node.querySelectorAll('pre[class*="language-"]')) {
        Prism.highlightElement(elem);
      }
    }
  }

});

let demoElem = document.getElementById('highlight-demo');

observer.observe(demoElem, {childList: true, subtree: true});
```

Aqui embaixo, há um elemento HTML e JavaScript que o preenche dinamicamente usando `innerHTML`.

Por favor, rode o código anterior (acima, que observa esse elemento), e depois o código abaixo. Você verá como `MutationObserver` detecta e destaca o trecho.

<p id="highlight-demo" style="border: 1px solid #ddd">Um elemento de demo com <code>id="highlight-demo"</code>, rode o código acima para observá-lo.</p>

O código a seguir preenche seu `innerHTML`, o que faz com que `MutationObserver` reaja e destaque seu conteúdo:

```js run
let demoElem = document.getElementById('highlight-demo');

// insere conteúdo com trechos de código dinamicamente
demoElem.innerHTML = `Um trecho de código está abaixo:
  <pre class="language-javascript"><code> let hello = "world!"; </code></pre>
  <div>Outro:</div>
  <div>
    <pre class="language-css"><code>.class { margin: 5px; } </code></pre>
  </div>
`;
```

Agora temos `MutationObserver` que pode rastrear todo o destaque nos elementos observados ou no `document` inteiro. Podemos adicionar/remover trechos de código no HTML sem pensar nisso.

## Métodos adicionais

Há um método para parar de observar o nó:

- `observer.disconnect()` -- para a observação.

Quando paramos a observação, é possível que algumas mudanças ainda não tenham sido processadas pelo observer. Nesses casos, usamos

- `observer.takeRecords()` -- obtém uma lista de registros de mutação não processados -- aqueles que aconteceram, mas o callback ainda não tratou.

Esses métodos podem ser usados juntos, assim:

```js
// obtém uma lista de mutações não processadas
// deve ser chamado antes de desconectar,
// se você se importa com mutações recentes possivelmente não tratadas
let mutationRecords = observer.takeRecords();

// para de rastrear mudanças
observer.disconnect();
...
```


```smart header="Registros retornados por `observer.takeRecords()` são removidos da fila de processamento"
O callback não será chamado para registros retornados por `observer.takeRecords()`.
```

```smart header="Interação com a coleta de lixo"
Internamente, os observers usam referências fracas para os nós. Ou seja, se um nó é removido do DOM, e se torna inalcançável, então ele pode ser coletado pelo coletor de lixo.

O mero fato de um nó do DOM estar sendo observado não impede a coleta de lixo.
```

## Resumo

`MutationObserver` pode reagir a mudanças no DOM -- atributos, conteúdo de texto e adição/remoção de elementos.

Podemos usá-lo para rastrear mudanças introduzidas por outras partes do nosso código, assim como para integrar com scripts de terceiros.

`MutationObserver` pode rastrear quaisquer mudanças. As opções de configuração "o que observar" são usadas para otimizações, para não gastar recursos com invocações de callback desnecessárias.
