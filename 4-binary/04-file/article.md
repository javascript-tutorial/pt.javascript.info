# File e FileReader

Um objeto [File](https://www.w3.org/TR/FileAPI/#dfn-file) herda de `Blob` e é estendido com capacidades relacionadas ao sistema de arquivos.

Há duas formas de obtê-lo.

Primeiro, há um construtor, similar ao de `Blob`:

```js
new File(fileParts, fileName, [options])
```

- **`fileParts`** -- é um array de valores Blob/BufferSource/String.
- **`fileName`** -- string com o nome do arquivo.
- **`options`** -- objeto opcional:
    - **`lastModified`** -- o timestamp (data inteira) da última modificação.

Segundo, com mais frequência obtemos um arquivo de `<input type="file">` ou drag'n'drop ou outras interfaces do navegador. Nesse caso, o arquivo obtém essa informação do SO.

Como `File` herda de `Blob`, objetos `File` têm as mesmas propriedades, além de:
- `name` -- o nome do arquivo,
- `lastModified` -- o timestamp da última modificação.

É assim que podemos obter um objeto `File` de `<input type="file">`:

```html run
<input type="file" onchange="showFile(this)">

<script>
function showFile(input) {
  let file = input.files[0];

  alert(`File name: ${file.name}`); // e.g my.png
  alert(`Last modified: ${file.lastModified}`); // e.g 1552830408824
}
</script>
```

```smart
O input pode selecionar múltiplos arquivos, então `input.files` é um objeto semelhante a array com eles. Aqui temos apenas um arquivo, então só pegamos `input.files[0]`.
```

## FileReader

[FileReader](https://www.w3.org/TR/FileAPI/#dfn-filereader) é um objeto com o único propósito de ler dados de objetos `Blob` (e, portanto, também `File`).

Ele entrega os dados usando eventos, já que a leitura do disco pode levar tempo.

O construtor:

```js
let reader = new FileReader(); // sem argumentos
```

Os principais métodos:

- **`readAsArrayBuffer(blob)`** -- lê os dados no formato binário `ArrayBuffer`.
- **`readAsText(blob, [encoding])`** -- lê os dados como uma string de texto com a codificação dada (`utf-8` por padrão).
- **`readAsDataURL(blob)`** -- lê os dados binários e os codifica como uma data url em base64.
- **`abort()`** -- cancela a operação.

A escolha do método `read*` depende de qual formato preferimos, de como vamos usar os dados.

- `readAsArrayBuffer` -- para arquivos binários, para fazer operações binárias de baixo nível. Para operações de alto nível, como fatiamento, `File` herda de `Blob`, então podemos chamá-las diretamente, sem ler.
- `readAsText` -- para arquivos de texto, quando queremos obter uma string.
- `readAsDataURL` -- quando queremos usar esses dados em `src` para `img` ou outra tag. Há uma alternativa para a leitura de arquivo nesse caso, como discutido no capítulo <info:blob>: `URL.createObjectURL(file)`.

Enquanto a leitura prossegue, há eventos:
- `loadstart` -- carregamento iniciado.
- `progress` -- ocorre durante a leitura.
- `load` -- sem erros, leitura completa.
- `abort` -- `abort()` foi chamado.
- `error` -- ocorreu um erro.
- `loadend` -- leitura terminada, com sucesso ou falha.

Quando a leitura termina, podemos acessar o resultado como:
- `reader.result` é o resultado (se bem-sucedido)
- `reader.error` é o erro (se falhou).

Os eventos mais amplamente usados são certamente `load` e `error`.

Aqui está um exemplo de leitura de um arquivo:

```html run
<input type="file" onchange="readFile(this)">

<script>
function readFile(input) {
  let file = input.files[0];

  let reader = new FileReader();

  reader.readAsText(file);

  reader.onload = function() {
    console.log(reader.result);
  };

  reader.onerror = function() {
    console.log(reader.error);
  };

}
</script>
```

```smart header="`FileReader` para blobs"
Como mencionado no capítulo <info:blob>, `FileReader` pode ler não só arquivos, mas qualquer blob.

Podemos usá-lo para converter um blob para outro formato:
- `readAsArrayBuffer(blob)` -- para `ArrayBuffer`,
- `readAsText(blob, [encoding])` -- para string (uma alternativa ao `TextDecoder`),
- `readAsDataURL(blob)` -- para data url em base64.
```


```smart header="`FileReaderSync` está disponível dentro de Web Workers"
Para Web Workers, também existe uma variante síncrona de `FileReader`, chamada [FileReaderSync](https://www.w3.org/TR/FileAPI/#FileReaderSync).

Seus métodos de leitura `read*` não geram eventos, mas sim retornam um resultado, como funções comuns fazem.

Isso só acontece dentro de um Web Worker, porque atrasos em chamadas síncronas, que são possíveis durante a leitura de arquivos, são menos importantes em Web Workers. Eles não afetam a página.
```

## Resumo

Objetos `File` herdam de `Blob`.

Além dos métodos e propriedades de `Blob`, objetos `File` também têm as propriedades `name` e `lastModified`, além da capacidade interna de ler do sistema de arquivos. Geralmente obtemos objetos `File` a partir de entrada do usuário, como `<input>` ou eventos de Drag'n'Drop (`ondragend`).

Objetos `FileReader` podem ler de um arquivo ou de um blob, em um de três formatos:
- String (`readAsText`).
- `ArrayBuffer` (`readAsArrayBuffer`).
- Data url, codificada em base-64 (`readAsDataURL`).

Em muitos casos, porém, não precisamos ler o conteúdo do arquivo. Assim como fizemos com blobs, podemos criar uma url curta com `URL.createObjectURL(file)` e atribuí-la a `<a>` ou `<img>`. Dessa forma o arquivo pode ser baixado ou mostrado como uma imagem, como parte de um canvas etc.

E se formos enviar um `File` pela rede, isso também é fácil: APIs de rede como `XMLHttpRequest` ou `fetch` aceitam objetos `File` nativamente.
