# Página: DOMContentLoaded, load, beforeunload, unload

O ciclo de vida de uma página HTML tem três eventos importantes:

- `DOMContentLoaded` -- o navegador carregou totalmente o HTML, e a árvore DOM está construída, mas recursos externos como imagens `<img>` e folhas de estilo podem ainda não ter carregado.
- `load` -- não só o HTML é carregado, mas também todos os recursos externos: imagens, estilos etc.
- `beforeunload/unload` -- o usuário está saindo da página.

Cada evento pode ser útil:

- Evento `DOMContentLoaded` -- o DOM está pronto, então o manipulador pode procurar nós do DOM, inicializar a interface.
- Evento `load` -- recursos externos são carregados, então estilos são aplicados, tamanhos de imagem são conhecidos etc.
- Evento `beforeunload` -- o usuário está saindo: podemos verificar se o usuário salvou as mudanças e perguntar se ele realmente quer sair.
- `unload` -- o usuário quase saiu, mas ainda podemos iniciar algumas operações, como enviar estatísticas.

Vamos explorar os detalhes desses eventos.

## DOMContentLoaded

O evento `DOMContentLoaded` acontece no objeto `document`.

Precisamos usar `addEventListener` para capturá-lo:

```js
document.addEventListener("DOMContentLoaded", ready);
// não "document.onDOMContentLoaded = ..."
```

Por exemplo:

```html run height=200 refresh
<script>
  function ready() {
    alert('DOM está pronto');

    // a imagem ainda não foi carregada (a menos que estivesse em cache), então o tamanho é 0x0
    alert(`Image size: ${img.offsetWidth}x${img.offsetHeight}`);
  }

*!*
  document.addEventListener("DOMContentLoaded", ready);
*/!*
</script>

<img id="img" src="https://en.js.cx/clipart/train.gif?speed=1&cache=0">
```

No exemplo, o manipulador de `DOMContentLoaded` roda quando o documento é carregado, então ele pode ver todos os elementos, incluindo o `<img>` abaixo.

Mas ele não espera a imagem carregar. Então o `alert` mostra tamanhos zerados.

À primeira vista, o evento `DOMContentLoaded` é bem simples. A árvore DOM está pronta -- aí está o evento. Porém, há algumas particularidades.

### DOMContentLoaded e scripts

Quando o navegador processa um documento HTML e encontra uma tag `<script>`, ele precisa executá-la antes de continuar construindo o DOM. Essa é uma precaução, já que scripts podem querer modificar o DOM, e até usar `document.write` nele, então `DOMContentLoaded` precisa esperar.

Então DOMContentLoaded definitivamente acontece depois desses scripts:

```html run
<script>
  document.addEventListener("DOMContentLoaded", () => {
    alert("DOM pronto!");
  });
</script>

<script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.3.0/lodash.js"></script>

<script>
  alert("Biblioteca carregada, script inline executado");
</script>
```

No exemplo acima, primeiro vemos "Biblioteca carregada...", e depois "DOM pronto!" (todos os scripts são executados).

```warn header="Scripts que não bloqueiam DOMContentLoaded"
Há duas exceções a essa regra:
1. Scripts com o atributo `async`, que vamos abordar [um pouco mais adiante](info:script-async-defer), não bloqueiam `DOMContentLoaded`.
2. Scripts que são gerados dinamicamente com `document.createElement('script')` e então adicionados à página também não bloqueiam esse evento.
```

### DOMContentLoaded e estilos

Folhas de estilo externas não afetam o DOM, então `DOMContentLoaded` não espera por elas.

Mas há uma pegadinha. Se temos um script depois do estilo, então esse script deve esperar até a folha de estilo carregar:

```html run
<link type="text/css" rel="stylesheet" href="style.css">
<script>
  // o script não executa até a folha de estilo carregar
  alert(getComputedStyle(document.body).marginTop);
</script>
```

A razão para isso é que o script pode querer obter coordenadas e outras propriedades de elementos que dependem do estilo, como no exemplo acima. Naturalmente, ele precisa esperar os estilos carregarem.

Como `DOMContentLoaded` espera pelos scripts, agora ele também espera pelos estilos antes deles.

### Preenchimento automático embutido do navegador

Firefox, Chrome e Opera preenchem automaticamente formulários no `DOMContentLoaded`.

Por exemplo, se a página tem um formulário com login e senha, e o navegador lembrou os valores, então no `DOMContentLoaded` ele pode tentar preenchê-los automaticamente (se aprovado pelo usuário).

Então, se `DOMContentLoaded` é adiado por scripts que demoram para carregar, o preenchimento automático também espera. Você provavelmente já viu isso em alguns sites (se você usa o preenchimento automático do navegador) -- os campos de login/senha não são preenchidos automaticamente de imediato, mas há um atraso até a página carregar completamente. Isso é, na verdade, o atraso até o evento `DOMContentLoaded`.


## window.onload [#window-onload]

O evento `load` no objeto `window` dispara quando a página inteira é carregada, incluindo estilos, imagens e outros recursos. Esse evento está disponível através da propriedade `onload`.

O exemplo abaixo mostra corretamente os tamanhos da imagem, porque `window.onload` espera por todas as imagens:

```html run height=200 refresh
<script>
  window.onload = function() { // também pode usar window.addEventListener('load', (event) => {
    alert('Página carregada');

    // a imagem está carregada neste momento
    alert(`Image size: ${img.offsetWidth}x${img.offsetHeight}`);
  };
</script>

<img id="img" src="https://en.js.cx/clipart/train.gif?speed=1&cache=0">
```

## window.onunload

Quando um visitante sai da página, o evento `unload` dispara em `window`. Podemos fazer algo ali que não envolva atraso, como fechar janelas popup relacionadas.

A exceção notável é enviar dados de analytics.

Digamos que reunimos dados sobre como a página é usada: cliques do mouse, rolagens, áreas visualizadas da página, e assim por diante.

Naturalmente, o evento `unload` é quando o usuário nos deixa, e gostaríamos de salvar os dados no nosso servidor.

Existe um método especial `navigator.sendBeacon(url, data)` para essas necessidades, descrito na especificação <https://w3c.github.io/beacon/>.

Ele envia os dados em segundo plano. A transição para outra página não é atrasada: o navegador deixa a página, mas ainda assim executa `sendBeacon`.

Veja como usá-lo:
```js
let analyticsData = { /* objeto com dados reunidos */ };

window.addEventListener("unload", function() {
  navigator.sendBeacon("/analytics", JSON.stringify(analyticsData));
});
```

- A requisição é enviada como POST.
- Podemos enviar não só uma string, mas também formulários e outros formatos, como descrito no capítulo <info:fetch>, mas geralmente é um objeto convertido em string.
- Os dados são limitados a 64kb.

Quando a requisição `sendBeacon` termina, o navegador provavelmente já deixou o documento, então não há como obter a resposta do servidor (que geralmente é vazia para analytics).

Há também uma flag `keepalive` para fazer esse tipo de requisição "depois que a página foi deixada" no método [fetch](info:fetch) para requisições de rede genéricas. Você pode encontrar mais informações no capítulo <info:fetch-api>.


Se quisermos cancelar a transição para outra página, não podemos fazer isso aqui. Mas podemos usar outro evento -- `onbeforeunload`.

## window.onbeforeunload [#window.onbeforeunload]

Se um visitante iniciou a navegação para fora da página ou tenta fechar a janela, o manipulador `beforeunload` pede uma confirmação adicional.

Se cancelarmos o evento, o navegador pode perguntar ao visitante se ele tem certeza.

Você pode tentar isso rodando esse código e então recarregando a página:

```js run
window.onbeforeunload = function() {
  return false;
};
```

Por razões históricas, retornar uma string não vazia também conta como cancelar o evento. Algum tempo atrás, os navegadores costumavam mostrá-la como uma mensagem, mas como a [especificação moderna](https://html.spec.whatwg.org/#unloading-documents) diz, eles não deveriam.

Aqui está um exemplo:

```js run
window.onbeforeunload = function() {
  return "Há mudanças não salvas. Sair agora?";
};
```

O comportamento foi mudado, porque alguns webmasters abusavam desse manipulador de evento mostrando mensagens enganosas e irritantes. Então, hoje em dia, navegadores antigos ainda podem mostrá-la como uma mensagem, mas, além disso -- não há como personalizar a mensagem mostrada ao usuário.

````warn header="O `event.preventDefault()` não funciona num manipulador de `beforeunload`"
Isso pode soar estranho, mas a maioria dos navegadores ignora `event.preventDefault()`.

O que significa que o código a seguir pode não funcionar:
```js run
window.addEventListener("beforeunload", (event) => {
  // não funciona, então esse manipulador de evento não faz nada
	event.preventDefault();
});
```

Em vez disso, nesses manipuladores devemos definir `event.returnValue` como uma string para obter um resultado similar ao código acima:
```js run
window.addEventListener("beforeunload", (event) => {
  // funciona, o mesmo que retornar de window.onbeforeunload
	event.returnValue = "Há mudanças não salvas. Sair agora?";
});
```
````

## readyState

O que acontece se definirmos o manipulador de `DOMContentLoaded` depois que o documento foi carregado?

Naturalmente, ele nunca roda.

Há casos em que não temos certeza se o documento está pronto ou não. Gostaríamos que nossa função executasse quando o DOM estivesse carregado, seja agora ou mais tarde.

A propriedade `document.readyState` nos informa sobre o estado atual de carregamento.

Há 3 valores possíveis:

- `"loading"` -- o documento está carregando.
- `"interactive"` -- o documento foi totalmente lido.
- `"complete"` -- o documento foi totalmente lido e todos os recursos (como imagens) também foram carregados.

Então podemos verificar `document.readyState` e configurar um manipulador ou executar o código imediatamente se já estiver pronto.

Assim:

```js
function work() { /*...*/ }

if (document.readyState == 'loading') {
  // ainda carregando, espera pelo evento
  document.addEventListener('DOMContentLoaded', work);
} else {
  // DOM está pronto!
  work();
}
```

Também há o evento `readystatechange`, que dispara quando o estado muda, então podemos imprimir todos esses estados assim:

```js run
// estado atual
console.log(document.readyState);

// imprime mudanças de estado
document.addEventListener('readystatechange', () => console.log(document.readyState));
```

O evento `readystatechange` é um mecanismo alternativo para rastrear o estado de carregamento do documento, apareceu muito tempo atrás. Hoje em dia, é raramente usado.

Vamos ver o fluxo completo de eventos para completude.

Aqui está um documento com `<iframe>`, `<img>` e manipuladores que registram eventos:

```html
<script>
  log('initial readyState:' + document.readyState);

  document.addEventListener('readystatechange', () => log('readyState:' + document.readyState));
  document.addEventListener('DOMContentLoaded', () => log('DOMContentLoaded'));

  window.onload = () => log('window onload');
</script>

<iframe src="iframe.html" onload="log('iframe onload')"></iframe>

<img src="https://en.js.cx/clipart/train.gif" id="img">
<script>
  img.onload = () => log('img onload');
</script>
```

O exemplo funcionando está [na sandbox](sandbox:readystate).

A saída típica:
1. [1] initial readyState:loading
2. [2] readyState:interactive
3. [2] DOMContentLoaded
4. [3] iframe onload
5. [4] img onload
6. [4] readyState:complete
7. [4] window onload

Os números entre colchetes denotam o tempo aproximado de quando aquilo acontece. Eventos rotulados com o mesmo dígito acontecem aproximadamente ao mesmo tempo (+- alguns ms).

- `document.readyState` se torna `interactive` logo antes de `DOMContentLoaded`. Essas duas coisas na verdade significam o mesmo.
- `document.readyState` se torna `complete` quando todos os recursos (`iframe` e `img`) são carregados. Aqui podemos ver que isso acontece em torno do mesmo tempo que `img.onload` (`img` é o último recurso) e `window.onload`. Mudar para o estado `complete` significa o mesmo que `window.onload`. A diferença é que `window.onload` sempre funciona depois de todos os outros manipuladores de `load`.


## Resumo

Eventos de carregamento de página:

- O evento `DOMContentLoaded` dispara em `document` quando o DOM está pronto. Podemos aplicar JavaScript a elementos nesse estágio.
  - Scripts como `<script>...</script>` ou `<script src="..."></script>` bloqueiam DOMContentLoaded, o navegador espera eles executarem.
  - Imagens e outros recursos ainda podem continuar carregando.
- O evento `load` em `window` dispara quando a página e todos os recursos são carregados. Raramente o usamos, porque geralmente não há necessidade de esperar tanto tempo.
- O evento `beforeunload` em `window` dispara quando o usuário quer sair da página. Se cancelarmos o evento, o navegador pergunta se o usuário realmente quer sair (por exemplo, se temos mudanças não salvas).
- O evento `unload` em `window` dispara quando o usuário está finalmente saindo, no manipulador só podemos fazer coisas simples que não envolvam atrasos ou perguntas ao usuário. Por causa dessa limitação, é raramente usado. Podemos enviar uma requisição de rede com `navigator.sendBeacon`.
- `document.readyState` é o estado atual do documento, mudanças podem ser rastreadas no evento `readystatechange`:
  - `loading` -- o documento está carregando.
  - `interactive` -- o documento foi analisado, acontece aproximadamente ao mesmo tempo que `DOMContentLoaded`, mas antes dele.
  - `complete` -- o documento e os recursos foram carregados, acontece aproximadamente ao mesmo tempo que `window.onload`, mas antes dele.
