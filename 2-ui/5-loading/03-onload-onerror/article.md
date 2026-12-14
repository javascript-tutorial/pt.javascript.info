# Carregamento de recursos: onload e onerror

O navegador nos permite rastrear o carregamento de recursos externos -- scripts, iframes, imagens e assim por diante.

Há dois eventos para isso:

- `onload` -- carregamento bem-sucedido,
- `onerror` -- ocorreu um erro.

## Carregando um script

Digamos que precisamos carregar um script de terceiros e chamar uma função que reside nele.

Podemos carregá-lo dinamicamente, assim:

```js
let script = document.createElement('script');
script.src = "my.js";

document.head.append(script);
```

...Mas como executar a função declarada dentro desse script? Precisamos esperar até que o script carregue, e só então podemos chamá-la.

```smart
Para nossos próprios scripts, poderíamos usar [módulos JavaScript](info:modules) aqui, mas eles não são amplamente adotados por bibliotecas de terceiros.
```

### script.onload

O principal auxiliar é o evento `load`. Ele dispara depois que o script foi carregado e executado.

Por exemplo:

```js run untrusted
let script = document.createElement('script');

// pode carregar qualquer script, de qualquer domínio
script.src = "https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.3.0/lodash.js"
document.head.append(script);

*!*
script.onload = function() {
  // o script cria uma variável "_"
  alert( _.VERSION ); // mostra a versão da biblioteca
};
*/!*
```

Então, em `onload` podemos usar variáveis do script, executar funções, etc.

...E se o carregamento falhar? Por exemplo, tal script não existe (erro 404) ou o servidor está fora do ar (indisponível).

### script.onerror

Erros que ocorrem durante o carregamento do script podem ser rastreados num evento `error`.

Por exemplo, vamos requisitar um script que não existe:

```js run
let script = document.createElement('script');
script.src = "https://example.com/404.js"; // não existe tal script
document.head.append(script);

*!*
script.onerror = function() {
  alert("Erro ao carregar " + this.src); // Erro ao carregar https://example.com/404.js
};
*/!*
```

Note que não podemos obter detalhes do erro HTTP aqui. Não sabemos se foi um erro 404 ou 500 ou outra coisa. Só que o carregamento falhou.

```warn
Os eventos `onload`/`onerror` rastreiam apenas o carregamento em si.

Erros que podem ocorrer durante o processamento e a execução do script estão fora do escopo desses eventos. Ou seja: se um script foi carregado com sucesso, então `onload` dispara, mesmo que tenha erros de programação nele. Para rastrear erros do script, pode-se usar o manipulador global `window.onerror`.
```

## Outros recursos

Os eventos `load` e `error` também funcionam para outros recursos, basicamente para qualquer recurso que tenha um `src` externo.

Por exemplo:

```js run
let img = document.createElement('img');
img.src = "https://js.cx/clipart/train.gif"; // (*)

img.onload = function() {
  alert(`Imagem carregada, tamanho ${img.width}x${img.height}`);
};

img.onerror = function() {
  alert("Ocorreu um erro ao carregar a imagem");
};
```

Há algumas observações, porém:

- A maioria dos recursos começa a carregar quando são adicionados ao documento. Mas `<img>` é uma exceção. Ela começa a carregar quando recebe um src `(*)`.
- Para `<iframe>`, o evento `iframe.onload` dispara quando o carregamento do iframe termina, tanto para carregamento bem-sucedido quanto em caso de erro.

Isso é por razões históricas.

## Política de cross-origin

Há uma regra: scripts de um site não podem acessar o conteúdo de outro site. Então, por exemplo, um script em `https://facebook.com` não pode ler a caixa de entrada do usuário em `https://gmail.com`.

Ou, para ser mais preciso, uma origem (a tripla domínio/porta/protocolo) não pode acessar o conteúdo de outra. Então mesmo que tenhamos um subdomínio, ou só outra porta, essas são origens diferentes sem acesso entre si.

Essa regra também afeta recursos de outros domínios.

Se estamos usando um script de outro domínio, e há um erro nele, não conseguimos obter os detalhes do erro.

Por exemplo, vamos pegar um script `error.js` que consiste numa única chamada de função (ruim):
```js
// 📁 error.js
noSuchFunction();
```

Agora vamos carregá-lo a partir do mesmo site onde ele está localizado:

```html run height=0
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script src="/article/onload-onerror/crossorigin/error.js"></script>
```

Podemos ver um bom relatório de erro, assim:

```
Uncaught ReferenceError: noSuchFunction is not defined
https://javascript.info/article/onload-onerror/crossorigin/error.js, 1:1
```

Agora vamos carregar o mesmo script a partir de outro domínio:

```html run height=0
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script src="https://cors.javascript.info/article/onload-onerror/crossorigin/error.js"></script>
```

O relatório é diferente, assim:

```
Script error.
, 0:0
```

Os detalhes podem variar dependendo do navegador, mas a ideia é a mesma: qualquer informação sobre os detalhes internos de um script, incluindo stack traces de erro, fica escondida. Exatamente porque é de outro domínio.

Por que precisamos dos detalhes do erro?

Há muitos serviços (e podemos construir o nosso próprio) que escutam erros globais usando `window.onerror`, salvam os erros e fornecem uma interface para acessá-los e analisá-los. Isso é ótimo, pois podemos ver erros reais, disparados pelos nossos usuários. Mas se um script vem de outra origem, então não há muita informação sobre erros nele, como acabamos de ver.

Uma política de cross-origin (CORS) similar é aplicada a outros tipos de recursos também.

**Para permitir o acesso cross-origin, a tag `<script>` precisa ter o atributo `crossorigin`, além de o servidor remoto fornecer cabeçalhos especiais.**

Há três níveis de acesso cross-origin:

1. **Sem atributo `crossorigin`** -- acesso proibido.
2. **`crossorigin="anonymous"`** -- acesso permitido se o servidor responder com o cabeçalho `Access-Control-Allow-Origin` com `*` ou nossa origem. O navegador não envia informações de autorização e cookies ao servidor remoto.
3. **`crossorigin="use-credentials"`** -- acesso permitido se o servidor enviar de volta o cabeçalho `Access-Control-Allow-Origin` com nossa origem e `Access-Control-Allow-Credentials: true`. O navegador envia informações de autorização e cookies ao servidor remoto.

```smart
Você pode ler mais sobre acesso cross-origin no capítulo <info:fetch-crossorigin>. Ele descreve o método `fetch` para requisições de rede, mas a política é exatamente a mesma.

Algo como "cookies" está fora do nosso escopo atual, mas você pode ler sobre eles no capítulo <info:cookie>.
```

No nosso caso, não tínhamos nenhum atributo crossorigin. Então o acesso cross-origin foi proibido. Vamos adicioná-lo.

Podemos escolher entre `"anonymous"` (nenhum cookie enviado, um cabeçalho do lado do servidor necessário) e `"use-credentials"` (também envia cookies, dois cabeçalhos do lado do servidor necessários).

Se não nos importamos com cookies, então `"anonymous"` é o caminho a seguir:

```html run height=0
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script *!*crossorigin="anonymous"*/!* src="https://cors.javascript.info/article/onload-onerror/crossorigin/error.js"></script>
```

Agora, supondo que o servidor forneça um cabeçalho `Access-Control-Allow-Origin`, tudo fica bem. Temos o relatório de erro completo.

## Resumo

Imagens `<img>`, estilos externos, scripts e outros recursos fornecem os eventos `load` e `error` para rastrear seu carregamento:

- `load` dispara num carregamento bem-sucedido,
- `error` dispara num carregamento que falhou.

A única exceção é `<iframe>`: por razões históricas ele sempre dispara `load`, para qualquer conclusão de carregamento, mesmo que a página não seja encontrada.

O evento `readystatechange` também funciona para recursos, mas é raramente usado, porque os eventos `load/error` são mais simples.
