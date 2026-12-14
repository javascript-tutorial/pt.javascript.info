# Blob

`ArrayBuffer` e views são parte do padrão ECMA, parte do JavaScript.

No navegador, há objetos adicionais de nível mais alto, descritos na [File API](https://www.w3.org/TR/FileAPI/), em particular `Blob`.

`Blob` consiste de uma string opcional `type` (geralmente um MIME-type), mais `blobParts` -- uma sequência de outros objetos `Blob`, strings e `BufferSource`.

![](blob.svg)

A sintaxe do construtor é:

```js
new Blob(blobParts, options);
```

- **`blobParts`** é um array de valores `Blob`/`BufferSource`/`String`.
- **`options`** objeto opcional:
  - **`type`** -- tipo do `Blob`, geralmente um MIME-type, por exemplo `image/png`,
  - **`endings`** -- se deve transformar o fim de linha para fazer o `Blob` corresponder às quebras de linha do SO atual (`\r\n` ou `\n`). Por padrão `"transparent"` (não faz nada), mas também pode ser `"native"` (transforma).

Por exemplo:

```js
// cria um Blob a partir de uma string
let blob = new Blob(["<html>…</html>"], {type: 'text/html'});
// observe: o primeiro argumento deve ser um array [...]
```

```js
// cria um Blob a partir de um array tipado e strings
let hello = new Uint8Array([72, 101, 108, 108, 111]); // "Hello" em forma binária

let blob = new Blob([hello, ' ', 'world'], {type: 'text/plain'});
```


Podemos extrair fatias do `Blob` com:

```js
blob.slice([byteStart], [byteEnd], [contentType]);
```

- **`byteStart`** -- o byte inicial, por padrão 0.
- **`byteEnd`** -- o último byte (exclusivo, por padrão até o fim).
- **`contentType`** -- o `type` do novo blob, por padrão o mesmo da origem.

Os argumentos são similares aos de `array.slice`, números negativos também são permitidos.

```smart header="Objetos `Blob` são imutáveis"
Não podemos mudar dados diretamente num `Blob`, mas podemos fatiar partes de um `Blob`, criar novos objetos `Blob` a partir delas, misturá-las num novo `Blob` e assim por diante.

Esse comportamento é similar ao de strings JavaScript: não podemos mudar um caractere numa string, mas podemos criar uma nova string corrigida.
```

## Blob como URL

Um Blob pode ser facilmente usado como uma URL para `<a>`, `<img>` ou outras tags, para mostrar seu conteúdo.

Graças ao `type`, também podemos baixar/enviar objetos `Blob`, e o `type` naturalmente se torna o `Content-Type` em requisições de rede.

Vamos começar com um exemplo simples. Ao clicar num link, você baixa um `Blob` gerado dinamicamente com o conteúdo `hello world` como um arquivo:

```html run
<!-- o atributo download força o navegador a baixar em vez de navegar -->
<a download="hello.txt" href='#' id="link">Download</a>

<script>
let blob = new Blob(["Hello, world!"], {type: 'text/plain'});

link.href = URL.createObjectURL(blob);
</script>
```

Também podemos criar um link dinamicamente em JavaScript e simular um clique com `link.click()`, então o download começa automaticamente.

Aqui está um código similar que faz o usuário baixar o `Blob` criado dinamicamente, sem nenhum HTML:

```js run
let link = document.createElement('a');
link.download = 'hello.txt';

let blob = new Blob(['Hello, world!'], {type: 'text/plain'});

link.href = URL.createObjectURL(blob);

link.click();

URL.revokeObjectURL(link.href);
```

`URL.createObjectURL` pega um `Blob` e cria uma URL única para ele, na forma `blob:<origin>/<uuid>`.

É assim que o valor de `link.href` se parece:

```
blob:https://javascript.info/1e67e00e-860d-40a5-89ae-6ab0cbee6273
```

Para cada URL gerada por `URL.createObjectURL`, o navegador armazena internamente um mapeamento URL -> `Blob`. Então essas URLs são curtas, mas permitem acessar o `Blob`.

Uma URL gerada (e, portanto, o link com ela) é válida apenas dentro do documento atual, enquanto ele estiver aberto. E ela permite referenciar o `Blob` em `<img>`, `<a>`, basicamente qualquer outro objeto que espera uma URL.

Há um efeito colateral, porém. Enquanto há um mapeamento para um `Blob`, o `Blob` em si reside na memória. O navegador não pode liberá-lo.

O mapeamento é automaticamente limpo ao descarregar o documento, então os objetos `Blob` são liberados nesse momento. Mas se um app é de longa duração, isso não acontece tão cedo.

**Então, se criamos uma URL, aquele `Blob` vai ficar pendurado na memória, mesmo que não seja mais necessário.**

`URL.revokeObjectURL(url)` remove a referência do mapeamento interno, assim permitindo que o `Blob` seja deletado (se não houver outras referências), e a memória seja liberada.

No último exemplo, pretendemos que o `Blob` seja usado apenas uma vez, para download instantâneo, então chamamos `URL.revokeObjectURL(link.href)` imediatamente.

No exemplo anterior, com o link HTML clicável, não chamamos `URL.revokeObjectURL(link.href)`, porque isso tornaria a url do `Blob` inválida. Depois da revogação, como o mapeamento é removido, a URL não funciona mais.

## Blob para base64

Uma alternativa ao `URL.createObjectURL` é converter um `Blob` numa string codificada em base64.

Essa codificação representa dados binários como uma string de caracteres "legíveis" ultra seguros, com códigos ASCII de 0 a 64. E o que é mais importante -- podemos usar essa codificação em "data-urls".

Uma [data url](mdn:/http/Data_URIs) tem a forma `data:[<mediatype>][;base64],<data>`. Podemos usar essas urls em todo lugar, da mesma forma que urls "normais".

Por exemplo, aqui está um smiley:

```html
<img src="data:image/png;base64,R0lGODlhDAAMAKIFAF5LAP/zxAAAANyuAP/gaP///wAAAAAAACH5BAEAAAUALAAAAAAMAAwAAAMlWLPcGjDKFYi9lxKBOaGcF35DhWHamZUW0K4mAbiwWtuf0uxFAgA7">
```

O navegador vai decodificar a string e mostrar a imagem: <img src="data:image/png;base64,R0lGODlhDAAMAKIFAF5LAP/zxAAAANyuAP/gaP///wAAAAAAACH5BAEAAAUALAAAAAAMAAwAAAMlWLPcGjDKFYi9lxKBOaGcF35DhWHamZUW0K4mAbiwWtuf0uxFAgA7">


Para transformar um `Blob` em base64, vamos usar o objeto embutido `FileReader`. Ele pode ler dados de Blobs em múltiplos formatos. No [próximo capítulo](info:file) vamos abordar isso mais a fundo.

Aqui está a demo de download de um blob, agora via base-64:

```js run
let link = document.createElement('a');
link.download = 'hello.txt';

let blob = new Blob(['Hello, world!'], {type: 'text/plain'});

*!*
let reader = new FileReader();
reader.readAsDataURL(blob); // converte o blob para base64 e chama onload
*/!*

reader.onload = function() {
  link.href = reader.result; // data url
  link.click();
};
```

Ambas as formas de criar uma URL de um `Blob` são utilizáveis. Mas geralmente `URL.createObjectURL(blob)` é mais simples e rápido.

```compare title-plus="URL.createObjectURL(blob)" title-minus="Blob para data url"
+ Precisamos revogá-las se nos importamos com memória.
+ Acesso direto ao blob, sem "codificação/decodificação"
- Não há necessidade de revogar nada.
- Perdas de desempenho e memória em objetos `Blob` grandes durante a codificação.
```

## Imagem para blob

Podemos criar um `Blob` de uma imagem, parte de uma imagem, ou até fazer um screenshot da página. Isso é útil para enviá-lo a algum lugar.

Operações com imagem são feitas através do elemento `<canvas>`:

1. Desenhe uma imagem (ou parte dela) no canvas usando [canvas.drawImage](mdn:/api/CanvasRenderingContext2D/drawImage).
2. Chame o método do canvas [.toBlob(callback, format, quality)](mdn:/api/HTMLCanvasElement/toBlob), que cria um `Blob` e roda `callback` com ele quando terminar.

No exemplo abaixo, uma imagem é apenas copiada, mas poderíamos recortar dela, ou transformá-la no canvas antes de criar um blob:

```js run
// pega qualquer imagem
let img = document.querySelector('img');

// cria um <canvas> do mesmo tamanho
let canvas = document.createElement('canvas');
canvas.width = img.clientWidth;
canvas.height = img.clientHeight;

let context = canvas.getContext('2d');

// copia a imagem para ele (esse método permite recortar a imagem)
context.drawImage(img, 0, 0);
// podemos usar context.rotate(), e fazer muitas outras coisas no canvas

// toBlob é uma operação assíncrona, o callback é chamado quando terminar
canvas.toBlob(function(blob) {
  // blob pronto, baixe-o
  let link = document.createElement('a');
  link.download = 'example.png';

  link.href = URL.createObjectURL(blob);
  link.click();

  // deleta a referência interna do blob, para deixar o navegador liberar a memória dela
  URL.revokeObjectURL(link.href);
}, 'image/png');
```

Se preferirmos `async/await` em vez de callbacks:
```js
let blob = await new Promise(resolve => canvasElem.toBlob(resolve, 'image/png'));
```

Para tirar um screenshot de uma página, podemos usar uma biblioteca como <https://github.com/niklasvh/html2canvas>. O que ela faz é simplesmente percorrer a página e desenhá-la num `<canvas>`. Então podemos obter um `Blob` dela da mesma forma que acima.

## De Blob para ArrayBuffer

O construtor de `Blob` permite criar um blob a partir de quase qualquer coisa, incluindo qualquer `BufferSource`.

Mas se precisarmos realizar processamento de baixo nível, podemos obter o `ArrayBuffer` de nível mais baixo a partir de `blob.arrayBuffer()`:

```js
// obtém o arrayBuffer do blob
const bufferPromise = await blob.arrayBuffer();

// ou
blob.arrayBuffer().then(buffer => /* processa o ArrayBuffer */);
```

## De Blob para stream

Quando lemos e escrevemos num blob de mais de `2 GB`, o uso de `arrayBuffer` se torna mais intensivo em memória para nós. Nesse ponto, podemos converter o blob diretamente para uma stream.

Uma stream é um objeto especial que permite ler dele (ou escrever nele) porção por porção. Está fora do nosso escopo aqui, mas aqui está um exemplo, e você pode ler mais em <https://developer.mozilla.org/en-US/docs/Web/API/Streams_API>. Streams são convenientes para dados que são adequados para processamento pedaço por pedaço.

O método `stream()` da interface `Blob` retorna um `ReadableStream` que, ao ser lido, retorna os dados contidos no `Blob`.

Então podemos ler dele, assim:

```js
// obtém o readableStream do blob
const readableStream = blob.stream();
const stream = readableStream.getReader();

while (true) {
  // a cada iteração: value é o próximo fragmento do blob
  let { done, value } = await stream.read();
  if (done) {
    // não há mais dados na stream
    console.log('all blob processed.');
    break;
  }

   // faça algo com a porção de dados que acabamos de ler do blob
  console.log(value);
}
```

## Resumo

Enquanto `ArrayBuffer`, `Uint8Array` e outros `BufferSource` são "dados binários", um [Blob](https://www.w3.org/TR/FileAPI/#dfn-Blob) representa "dados binários com tipo".

Isso torna os Blobs convenientes para operações de envio/download, que são tão comuns no navegador.

Métodos que realizam requisições web, como [XMLHttpRequest](info:xmlhttprequest), [fetch](info:fetch) e assim por diante, podem trabalhar com `Blob` nativamente, assim como com outros tipos binários.

Podemos converter facilmente entre `Blob` e tipos de dados binários de baixo nível:

- Podemos criar um `Blob` a partir de um array tipado usando o construtor `new Blob(...)`.
- Podemos obter de volta o `ArrayBuffer` de um Blob usando `blob.arrayBuffer()`, e então criar uma view sobre ele para processamento binário de baixo nível.

Streams de conversão são muito úteis quando precisamos lidar com um blob grande. Você pode facilmente criar um `ReadableStream` a partir de um blob. O método `stream()` da interface `Blob` retorna um `ReadableStream` que, ao ser lido, retorna os dados contidos no blob.
