# LocalStorage, sessionStorage

Os objetos de armazenamento web `localStorage` e `sessionStorage` permitem salvar pares de chave/valor no navegador.

O que é interessante sobre eles é que os dados sobrevivem a uma atualização da página (para `sessionStorage`) e até a uma reinicialização completa do navegador (para `localStorage`). Veremos isso muito em breve.

Já temos cookies. Por que objetos adicionais?

- Ao contrário dos cookies, os objetos de armazenamento web não são enviados ao servidor a cada requisição. Por causa disso, podemos armazenar muito mais. A maioria dos navegadores modernos permite pelo menos 5 megabytes de dados (ou mais) e tem configurações para ajustar isso.
- Também ao contrário dos cookies, o servidor não pode manipular objetos de armazenamento via cabeçalhos HTTP. Tudo é feito em JavaScript.
- O armazenamento está vinculado à origem (a tripla domínio/protocolo/porta). Ou seja, protocolos ou subdomínios diferentes geram objetos de armazenamento diferentes, que não podem acessar os dados um do outro.

Ambos os objetos de armazenamento fornecem os mesmos métodos e propriedades:

- `setItem(key, value)` -- armazena o par chave/valor.
- `getItem(key)` -- obtém o valor pela chave.
- `removeItem(key)` -- remove a chave com seu valor.
- `clear()` -- apaga tudo.
- `key(index)` -- obtém a chave numa posição determinada.
- `length` -- o número de itens armazenados.

Como você pode ver, é como uma coleção `Map` (`setItem/getItem/removeItem`), mas também permite acesso por índice com `key(index)`.

Vamos ver como funciona.

## Demo do localStorage

As principais características do `localStorage` são:

- Compartilhado entre todas as abas e janelas da mesma origem.
- Os dados não expiram. Permanecem após reiniciar o navegador e até depois de reiniciar o sistema operacional.

Por exemplo, se você rodar este código...

```js run
localStorage.setItem('test', 1);
```

...E feche/abra o navegador ou apenas abra a mesma página numa janela diferente, então você pode obtê-lo assim:

```js run
alert( localStorage.getItem('test') ); // 1
```

Só precisamos estar na mesma origem (domínio/porta/protocolo), o caminho da url pode ser diferente.

O `localStorage` é compartilhado entre todas as janelas com a mesma origem, então se definirmos os dados numa janela, a mudança fica visível na outra.

## Acesso como objeto

Também podemos usar uma forma de objeto comum para obter/definir chaves, assim:

```js run
// define a chave
localStorage.test = 2;

// obtém a chave
alert( localStorage.test ); // 2

// remove a chave
delete localStorage.test;
```

Isso é permitido por razões históricas, e geralmente funciona, mas em geral não é recomendado, porque:

1. Se a chave for gerada pelo usuário, ela pode ser qualquer coisa, como `length` ou `toString`, ou outro método embutido de `localStorage`. Nesse caso, `getItem/setItem` funcionam bem, enquanto o acesso como objeto falha:

    ```js run
    let key = 'length';
    localStorage[key] = 5; // Erro, não é possível atribuir length
    ```

2. Há um evento `storage`, que dispara quando modificamos os dados. Esse evento não acontece no acesso como objeto. Veremos isso mais adiante neste capítulo.

## Iterando sobre as chaves

Como vimos, os métodos fornecem a funcionalidade "obter/definir/remover por chave". Mas como obter todos os valores ou chaves salvos?

Infelizmente, os objetos de armazenamento não são iteráveis.

Uma forma é iterar sobre eles como se fossem um array:

```js run
for(let i=0; i<localStorage.length; i++) {
  let key = localStorage.key(i);
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

Outra forma é usar um laço `for key in localStorage`, assim como fazemos com objetos comuns.

Ele itera sobre as chaves, mas também mostra alguns campos embutidos de que não precisamos:

```js run
// tentativa ruim
for(let key in localStorage) {
  alert(key); // mostra getItem, setItem e outras coisas embutidas
}
```

...Então precisamos ou filtrar os campos do protótipo com a checagem `hasOwnProperty`:

```js run
for(let key in localStorage) {
  if (!localStorage.hasOwnProperty(key)) {
    continue; // pula chaves como "setItem", "getItem" etc
  }
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

...Ou simplesmente obter as chaves "próprias" com `Object.keys` e então iterar sobre elas se necessário:

```js run
let keys = Object.keys(localStorage);
for(let key of keys) {
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

A última funciona, porque `Object.keys` só retorna as chaves que pertencem ao objeto, ignorando o protótipo.

## Apenas strings

Note que tanto a chave quanto o valor devem ser strings.

Se fossem de qualquer outro tipo, como um número, ou um objeto, eles seriam convertidos para string automaticamente:

```js run
localStorage.user = {name: "John"};
alert(localStorage.user); // [object Object]
```

Porém, podemos usar `JSON` para armazenar objetos:

```js run
localStorage.user = JSON.stringify({name: "John"});

// algum tempo depois
let user = JSON.parse( localStorage.user );
alert( user.name ); // John
```

Também é possível converter em string o objeto de armazenamento inteiro, por exemplo para fins de depuração:

```js run
// adicionamos opções de formatação ao JSON.stringify para deixar o objeto com aparência melhor
alert( JSON.stringify(localStorage, null, 2) );
```

## sessionStorage

O objeto `sessionStorage` é usado bem menos frequentemente que `localStorage`.

As propriedades e métodos são os mesmos, mas é bem mais limitado:

- O `sessionStorage` existe apenas dentro da aba atual do navegador.
  - Outra aba com a mesma página terá um armazenamento diferente.
  - Mas ele é compartilhado entre iframes na mesma aba (supondo que venham da mesma origem).
- Os dados sobrevivem a uma atualização da página, mas não ao fechar/abrir a aba.

Vamos ver isso em ação.

Rode este código...

```js run
sessionStorage.setItem('test', 1);
```

...Depois atualize a página. Agora você ainda consegue obter os dados:

```js run
alert( sessionStorage.getItem('test') ); // depois de atualizar: 1
```

...Mas se você abrir a mesma página em outra aba, e tentar novamente lá, o código acima retorna `null`, significando "nada encontrado".

Isso é exatamente porque `sessionStorage` está vinculado não só à origem, mas também à aba do navegador. Por essa razão, `sessionStorage` é usado com moderação.

## Evento storage

Quando os dados são atualizados em `localStorage` ou `sessionStorage`, o evento [storage](https://html.spec.whatwg.org/multipage/webstorage.html#the-storageevent-interface) dispara, com as propriedades:

- `key` – a chave que foi alterada (`null` se `.clear()` for chamado).
- `oldValue` – o valor antigo (`null` se a chave for recém-adicionada).
- `newValue` – o valor novo (`null` se a chave for removida).
- `url` – a url do documento onde a atualização aconteceu.
- `storageArea` – o objeto `localStorage` ou `sessionStorage` onde a atualização aconteceu.

O importante é: o evento dispara em todos os objetos `window` onde o armazenamento é acessível, exceto naquele que o causou.

Vamos detalhar.

Imagine que você tem duas janelas, cada uma com o mesmo site. Então `localStorage` é compartilhado entre elas.

```online
Você pode querer abrir esta página em duas janelas do navegador para testar o código abaixo.
```

Se ambas as janelas estiverem escutando `window.onstorage`, então cada uma vai reagir às atualizações que aconteceram na outra.

```js run
// dispara em atualizações feitas no mesmo armazenamento a partir de outros documentos
window.onstorage = event => { // também pode-se usar window.addEventListener('storage', event => {
  if (event.key != 'now') return;
  alert(event.key + ':' + event.newValue + " at " + event.url);
};

localStorage.setItem('now', Date.now());
```

Note que o evento também contém: `event.url` -- a url do documento onde os dados foram atualizados.

Além disso, `event.storageArea` contém o objeto de armazenamento -- o evento é o mesmo tanto para `sessionStorage` quanto para `localStorage`, então `event.storageArea` referencia aquele que foi modificado. Podemos até querer definir algo de volta nele, para "responder" a uma mudança.

**Isso permite que diferentes janelas da mesma origem troquem mensagens.**

Navegadores modernos também suportam a [Broadcast channel API](mdn:/api/Broadcast_Channel_API), a API especial para comunicação entre janelas da mesma origem, que é mais completa, mas menos suportada. Há bibliotecas que fazem polyfill dessa API, baseadas em `localStorage`, que a tornam disponível em todo lugar.

## Resumo

Os objetos de armazenamento web `localStorage` e `sessionStorage` permitem armazenar pares de chave/valor no navegador.

- Tanto `key` quanto `value` devem ser strings.
- O limite é de 5mb+, depende do navegador.
- Eles não expiram.
- Os dados estão vinculados à origem (domínio/porta/protocolo).

| `localStorage` | `sessionStorage` |
|----------------|------------------|
| Compartilhado entre todas as abas e janelas com a mesma origem | Visível dentro de uma aba do navegador, incluindo iframes da mesma origem |
| Sobrevive a reinicialização do navegador | Sobrevive a atualização da página (mas não ao fechar a aba) |

API:

- `setItem(key, value)` -- armazena o par chave/valor.
- `getItem(key)` -- obtém o valor pela chave.
- `removeItem(key)` -- remove a chave com seu valor.
- `clear()` -- apaga tudo.
- `key(index)` -- obtém a chave número `index`.
- `length` -- o número de itens armazenados.
- Use `Object.keys` para obter todas as chaves.
- Acessamos as chaves como propriedades do objeto, nesse caso o evento `storage` não é disparado.

Evento storage:

- Dispara nas chamadas `setItem`, `removeItem`, `clear`.
- Contém todos os dados sobre a operação (`key/oldValue/newValue`), a `url` do documento e o objeto de armazenamento `storageArea`.
- Dispara em todos os objetos `window` que têm acesso ao armazenamento, exceto aquele que o gerou (dentro de uma aba para `sessionStorage`, globalmente para `localStorage`).
