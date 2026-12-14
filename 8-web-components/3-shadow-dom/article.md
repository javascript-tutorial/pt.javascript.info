# Shadow DOM

Shadow DOM serve para encapsulamento. Ele permite que um componente tenha sua própria árvore DOM "shadow", que não pode ser acessada acidentalmente a partir do documento principal, pode ter regras de estilo locais, e mais.

## Shadow DOM embutido

Você já pensou em como controles complexos do navegador são criados e estilizados?

Como `<input type="range">`:

<p>
<input type="range">
</p>

O navegador usa DOM/CSS internamente para desenhá-los. Essa estrutura DOM normalmente fica escondida de nós, mas podemos vê-la nas ferramentas de desenvolvedor. Por exemplo, no Chrome, precisamos habilitar nas Dev Tools a opção "Show user agent shadow DOM".

Então `<input type="range">` fica assim:

![](shadow-dom-range.png)

O que você vê sob `#shadow-root` é chamado de "shadow DOM".

Não podemos obter elementos de shadow DOM embutidos por chamadas ou seletores JavaScript comuns. Eles não são filhos comuns, mas sim uma técnica poderosa de encapsulamento.

No exemplo acima, podemos ver um atributo útil, `pseudo`. Ele não é padrão, existe por razões históricas. Podemos usá-lo para estilizar subelementos com CSS, assim:

```html run autorun
<style>
/* make the slider track red */
input::-webkit-slider-runnable-track {
  background: red;
}
</style>

<input type="range">
```

Mais uma vez, `pseudo` é um atributo não padronizado. Cronologicamente, os navegadores primeiro começaram a experimentar com estruturas DOM internas para implementar controles, e então, com o tempo, o shadow DOM foi padronizado para nos permitir, a nós desenvolvedores, fazer algo parecido.

Daqui para frente, usaremos o padrão moderno de shadow DOM, coberto pela [especificação do DOM](https://dom.spec.whatwg.org/#shadow-trees) e outras especificações relacionadas.

## Árvore shadow

Um elemento DOM pode ter dois tipos de subárvores DOM:

1. Árvore light -- uma subárvore DOM comum, feita de filhos HTML. Todas as subárvores que vimos nos capítulos anteriores eram "light".
2. Árvore shadow -- uma subárvore DOM escondida, não refletida no HTML, escondida de olhares curiosos.

Se um elemento tem ambas, então o navegador renderiza apenas a árvore shadow. Mas também podemos configurar uma espécie de composição entre as árvores shadow e light. Veremos os detalhes mais adiante no capítulo <info:slots-composition>.

A árvore shadow pode ser usada em Custom Elements para esconder os detalhes internos do componente e aplicar estilos locais ao componente.

Por exemplo, este elemento `<show-hello>` esconde seu DOM interno na árvore shadow:

```html run autorun height=60
<script>
customElements.define('show-hello', class extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({mode: 'open'});
    shadow.innerHTML = `<p>
      Hello, ${this.getAttribute('name')}
    </p>`;
  }  
});
</script>

<show-hello name="John"></show-hello>
```

É assim que o DOM resultante fica nas dev tools do Chrome, todo o conteúdo está sob "#shadow-root":

![](shadow-dom-say-hello.png)

Primeiro, a chamada a `elem.attachShadow({mode: …})` cria uma árvore shadow.

Há duas limitações:
1. Só podemos criar uma raiz shadow por elemento.
2. O `elem` deve ser ou um elemento customizado, ou um de: "article", "aside", "blockquote", "body", "div", "footer", "h1..h6", "header", "main" "nav", "p", "section", ou "span". Outros elementos, como `<img>`, não podem hospedar uma árvore shadow.

A opção `mode` define o nível de encapsulamento. Ela deve ter um de dois valores:
- `"open"` -- a raiz shadow fica disponível como `elem.shadowRoot`.

    Qualquer código é capaz de acessar a árvore shadow de `elem`.   
- `"closed"` -- `elem.shadowRoot` é sempre `null`.

    Só podemos acessar o shadow DOM pela referência retornada por `attachShadow` (e provavelmente escondida dentro de uma classe). Árvores shadow nativas do navegador, como `<input type="range">`, são fechadas. Não há como acessá-las.

A [raiz shadow](https://dom.spec.whatwg.org/#shadowroot), retornada por `attachShadow`, é como um elemento: podemos usar `innerHTML` ou métodos do DOM, como `append`, para populá-la.

O elemento com uma raiz shadow é chamado de "host da árvore shadow", e fica disponível como a propriedade `host` da raiz shadow:

```js
// supondo {mode: "open"}, caso contrário elem.shadowRoot é null
alert(elem.shadowRoot.host === elem); // true
```

## Encapsulamento

O Shadow DOM é fortemente delimitado em relação ao documento principal:

1. Elementos do Shadow DOM não são visíveis para `querySelector` a partir do light DOM. Em particular, elementos do Shadow DOM podem ter ids que entram em conflito com os do light DOM. Eles só precisam ser únicos dentro da árvore shadow.
2. O Shadow DOM tem suas próprias folhas de estilo. Regras de estilo do DOM externo não são aplicadas.

Por exemplo:

```html run untrusted height=40
<style>
*!*
  /* o estilo do documento não vai se aplicar à árvore shadow dentro de #elem (1) */
*/!*
  p { color: red; }
</style>

<div id="elem"></div>

<script>
  elem.attachShadow({mode: 'open'});
*!*
    // a árvore shadow tem seu próprio estilo (2)
*/!*
  elem.shadowRoot.innerHTML = `
    <style> p { font-weight: bold; } </style>
    <p>Hello, John!</p>
  `;

*!*
  // <p> só é visível a partir de consultas dentro da árvore shadow (3)
*/!*
  alert(document.querySelectorAll('p').length); // 0
  alert(elem.shadowRoot.querySelectorAll('p').length); // 1
</script>  
```

1. O estilo do documento não afeta a árvore shadow.
2. ...Mas o estilo de dentro funciona.
3. Para obter elementos na árvore shadow, precisamos consultar de dentro da árvore.

## Referências

- DOM: <https://dom.spec.whatwg.org/#shadow-trees>
- Compatibilidade: <https://caniuse.com/#feat=shadowdomv1>
- Shadow DOM é mencionado em muitas outras especificações, por exemplo [DOM Parsing](https://w3c.github.io/DOM-Parsing/#the-innerhtml-mixin) especifica que a raiz shadow tem `innerHTML`.


## Resumo

Shadow DOM é uma forma de criar um DOM local ao componente.

1. `shadowRoot = elem.attachShadow({mode: open|closed})` -- cria o shadow DOM para `elem`. Se `mode="open"`, então fica acessível como a propriedade `elem.shadowRoot`.
2. Podemos popular `shadowRoot` usando `innerHTML` ou outros métodos do DOM.

Elementos do Shadow DOM:
- Têm seu próprio espaço de ids,
- São invisíveis para seletores JavaScript a partir do documento principal, como `querySelector`,
- Usam estilos apenas da árvore shadow, não do documento principal.

O Shadow DOM, se existir, é renderizado pelo navegador em vez do chamado "light DOM" (filhos comuns). No capítulo <info:slots-composition> veremos como compô-los.
