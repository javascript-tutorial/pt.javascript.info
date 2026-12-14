# TextDecoder e TextEncoder

E se os dados binários forem na verdade uma string? Por exemplo, recebemos um arquivo com dados textuais.

O objeto embutido [TextDecoder](https://encoding.spec.whatwg.org/#interface-textdecoder) permite ler o valor como uma string real do JavaScript, dados o buffer e a codifica\u00E7\u00E3o.

Primeiro precisamos cri\u00E1-lo:
```js
let decoder = new TextDecoder([label], [options]);
```

- **`label`** -- a codifica\u00E7\u00E3o, `utf-8` por padr\u00E3o, mas `big5`, `windows-1251` e muitas outras tamb\u00E9m s\u00E3o suportadas.
- **`options`** -- objeto opcional:
  - **`fatal`** -- booleano, se `true` ent\u00E3o lan\u00E7a uma exce\u00E7\u00E3o para caracteres inv\u00E1lidos (n\u00E3o decodific\u00E1veis), caso contr\u00E1rio (padr\u00E3o) os substitui pelo caractere `\uFFFD`.
  - **`ignoreBOM`** -- booleano, se `true` ent\u00E3o ignora o BOM (uma marca Unicode opcional de ordem de bytes), raramente necess\u00E1rio.

...E ent\u00E3o decodificar:

```js
let str = decoder.decode([input], [options]);
```

- **`input`** -- `BufferSource` a ser decodificado.
- **`options`** -- objeto opcional:
  - **`stream`** -- true para decodificar streams, quando `decoder` é chamado repetidamente com blocos de dados que vão chegando. Nesse caso, um caractere multibyte pode ocasionalmente ficar dividido entre blocos. Essa opção diz ao `TextDecoder` para guardar os caracteres "não finalizados" e decodificá-los quando o próximo bloco chegar.

Por exemplo:

```js run
let uint8Array = new Uint8Array([72, 101, 108, 108, 111]);

alert( new TextDecoder().decode(uint8Array) ); // Hello
```


```js run
let uint8Array = new Uint8Array([228, 189, 160, 229, 165, 189]);

alert( new TextDecoder().decode(uint8Array) ); // 你好
```

Podemos decodificar uma parte do buffer criando uma view de subarray para ela:


```js run
let uint8Array = new Uint8Array([0, 72, 101, 108, 108, 111, 0]);

// a string está no meio
// cria uma nova view sobre ela, sem copiar nada
let binaryString = uint8Array.subarray(1, -1);

alert( new TextDecoder().decode(binaryString) ); // Hello
```

## TextEncoder

[TextEncoder](https://encoding.spec.whatwg.org/#interface-textencoder) faz o processo inverso -- converte uma string em bytes.

A sintaxe é:

```js
let encoder = new TextEncoder();
```

A única codificação que ele suporta é "utf-8".

Ele tem dois métodos:
- **`encode(str)`** -- retorna `Uint8Array` a partir de uma string.
- **`encodeInto(str, destination)`** -- codifica `str` em `destination`, que deve ser `Uint8Array`.

```js run
let encoder = new TextEncoder();

let uint8Array = encoder.encode("Hello");
alert(uint8Array); // 72,101,108,108,111
```
