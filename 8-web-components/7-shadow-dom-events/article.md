# Shadow DOM e eventos

A ideia por trás da árvore shadow é encapsular os detalhes internos de implementação de um componente.

Digamos que um evento de clique aconteça dentro do shadow DOM do componente `<user-card>`. Mas os scripts no documento principal não têm ideia dos detalhes internos do shadow DOM, especialmente se o componente vier de uma biblioteca de terceiros.  

Então, para manter os detalhes encapsulados, o navegador *redireciona* o evento.

**Eventos que acontecem no shadow DOM têm o elemento host como alvo, quando capturados fora do componente.**

Aqui está um exemplo simples:

```html run autorun="no-epub" untrusted height=60
<user-card></user-card>

<script>
customElements.define('user-card', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `<p>
      <button>Clique em mim</button>
    </p>`;
    this.shadowRoot.firstElementChild.onclick =
      e => alert("Alvo interno: " + e.target.tagName);
  }
});

document.onclick =
  e => alert("Alvo externo: " + e.target.tagName);
</script>
```

Se você clicar no botão, as mensagens são:

1. Alvo interno: `BUTTON` -- o manipulador de evento interno obtém o alvo correto, o elemento dentro do shadow DOM.
2. Alvo externo: `USER-CARD` -- o manipulador de evento do documento obtém o host shadow como alvo.

Ter o redirecionamento de evento é ótimo, porque o documento externo não precisa saber sobre os detalhes internos do componente. Do seu ponto de vista, o evento aconteceu em `<user-card>`.

**O redirecionamento não ocorre se o evento acontece num elemento distribuído por slot, que vive fisicamente no light DOM.**

Por exemplo, se um usuário clica em `<span slot="username">` no exemplo abaixo, o alvo do evento é exatamente esse elemento `span`, tanto para os manipuladores shadow quanto os light:

```html run autorun="no-epub" untrusted height=60
<user-card id="userCard">
*!*
  <span slot="username">John Smith</span>
*/!*
</user-card>

<script>
customElements.define('user-card', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `<div>
      <b>Name:</b> <slot name="username"></slot>
    </div>`;

    this.shadowRoot.firstElementChild.onclick =
      e => alert("Alvo interno: " + e.target.tagName);
  }
});

userCard.onclick = e => alert(`Alvo externo: ${e.target.tagName}`);
</script>
```

Se um clique acontece em `"John Smith"`, tanto para o manipulador interno quanto o externo o alvo é `<span slot="username">`. Esse é um elemento do light DOM, então não há redirecionamento.

Por outro lado, se o clique ocorre num elemento originado do shadow DOM, por exemplo em `<b>Name</b>`, então, conforme ele borbulha para fora do shadow DOM, seu `event.target` é redefinido para `<user-card>`.

## Borbulhamento, event.composedPath()

Para propósitos de borbulhamento de evento, o DOM achatado é usado.

Então, se temos um elemento distribuído por slot, e um evento ocorre em algum lugar dentro dele, ele borbulha até o `<slot>` e para cima.

O caminho completo até o alvo original do evento, com todos os elementos shadow, pode ser obtido usando `event.composedPath()`. Como podemos ver pelo nome do método, esse caminho é obtido depois da composição.

No exemplo acima, o DOM achatado é:

```html
<user-card id="userCard">
  #shadow-root
    <div>
      <b>Name:</b>
      <slot name="username">
        <span slot="username">John Smith</span>
      </slot>
    </div>
</user-card>
```


Então, para um clique em `<span slot="username">`, uma chamada a `event.composedPath()` retorna um array: [`span`, `slot`, `div`, `shadow-root`, `user-card`, `body`, `html`, `document`, `window`]. Essa é exatamente a cadeia de pais a partir do elemento alvo no DOM achatado, depois da composição.

```warn header="Detalhes da árvore shadow só são fornecidos para árvores `{mode:'open'}`"
Se a árvore shadow foi criada com `{mode: 'closed'}`, então o caminho composto começa a partir do host: `user-card` e para cima.

Esse é o mesmo princípio usado por outros métodos que trabalham com shadow DOM. Os detalhes internos de árvores fechadas são completamente escondidos.
```


## event.composed

A maioria dos eventos borbulha com sucesso através de uma fronteira de shadow DOM. Há poucos eventos que não fazem isso.

Isso é controlado pela propriedade `composed` do objeto de evento. Se for `true`, então o evento cruza a fronteira. Caso contrário, ele só pode ser capturado de dentro do shadow DOM.

Se você der uma olhada na [especificação de UI Events](https://www.w3.org/TR/uievents), a maioria dos eventos tem `composed: true`:

- `blur`, `focus`, `focusin`, `focusout`,
- `click`, `dblclick`,
- `mousedown`, `mouseup` `mousemove`, `mouseout`, `mouseover`,
- `wheel`,
- `beforeinput`, `input`, `keydown`, `keyup`.

Todos os eventos de touch e eventos de pointer também têm `composed: true`.

Porém, há alguns eventos que têm `composed: false`:

- `mouseenter`, `mouseleave` (eles não borbulham de forma alguma),
- `load`, `unload`, `abort`, `error`,
- `select`,
- `slotchange`.

Esses eventos só podem ser capturados em elementos dentro do mesmo DOM, onde o alvo do evento reside.

## Eventos customizados

Quando disparamos eventos customizados, precisamos definir tanto a propriedade `bubbles` quanto `composed` como `true` para que ele borbulhe para cima e para fora do componente.

Por exemplo, aqui criamos `div#inner` no shadow DOM de `div#outer` e disparamos dois eventos nele. Só o que tem `composed: true` consegue sair até o documento:

```html run untrusted height=0
<div id="outer"></div>

<script>
outer.attachShadow({mode: 'open'});

let inner = document.createElement('div');
outer.shadowRoot.append(inner);

/*
div(id=outer)
  #shadow-dom
    div(id=inner)
*/

document.addEventListener('test', event => alert(event.detail));

inner.dispatchEvent(new CustomEvent('test', {
  bubbles: true,
*!*
  composed: true,
*/!*
  detail: "composed"
}));

inner.dispatchEvent(new CustomEvent('test', {
  bubbles: true,
*!*
  composed: false,
*/!*
  detail: "not composed"
}));
</script>
```

## Resumo

Eventos só cruzam fronteiras de shadow DOM se sua flag `composed` estiver definida como `true`.

Eventos embutidos geralmente têm `composed: true`, como descrito nas especificações relevantes:

- UI Events <https://www.w3.org/TR/uievents>.
- Touch Events <https://w3c.github.io/touch-events>.
- Pointer Events <https://www.w3.org/TR/pointerevents>.
- ...E assim por diante.

Alguns eventos embutidos que têm `composed: false`:

- `mouseenter`, `mouseleave` (também não borbulham),
- `load`, `unload`, `abort`, `error`,
- `select`,
- `slotchange`.

Esses eventos só podem ser capturados em elementos dentro do mesmo DOM.

Se disparamos um `CustomEvent`, então devemos definir explicitamente `composed: true`.

Observe que, no caso de componentes aninhados, um shadow DOM pode estar aninhado dentro de outro. Nesse caso, eventos compostos borbulham através de todas as fronteiras de shadow DOM. Então, se um evento é destinado apenas ao componente envolvente imediato, também podemos dispará-lo no host shadow e definir `composed: false`. Assim ele sai do shadow DOM do componente, mas não vai borbulhar até um DOM de nível mais alto.
