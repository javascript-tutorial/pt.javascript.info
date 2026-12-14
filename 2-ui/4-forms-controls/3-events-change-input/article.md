# Eventos: change, input, cut, copy, paste

Vamos abordar vários eventos que acompanham a atualização de dados.

## Evento: change

O evento `change` dispara quando o elemento termina de mudar.

Para inputs de texto, isso significa que o evento ocorre quando ele perde o foco.

Por exemplo, enquanto estamos digitando no campo de texto abaixo -- não há evento. Mas quando movemos o foco para outro lugar, por exemplo, clicando num botão -- haverá um evento `change`:

```html autorun height=40 run
<input type="text" onchange="alert(this.value)">
<input type="button" value="Button">
```

Para outros elementos: `select`, `input type=checkbox/radio`, ele dispara logo depois que a seleção muda:

```html autorun height=40 run
<select onchange="alert(this.value)">
  <option value="">Selecione algo</option>
  <option value="1">Opção 1</option>
  <option value="2">Opção 2</option>
  <option value="3">Opção 3</option>
</select>
```


## Evento: input

O evento `input` dispara toda vez depois que um valor é modificado pelo usuário.

Diferente dos eventos de teclado, ele dispara em qualquer mudança de valor, mesmo aquelas que não envolvem ações do teclado: colar com o mouse ou usar reconhecimento de voz para ditar o texto.

Por exemplo:

```html autorun height=40 run
<input type="text" id="input"> oninput: <span id="result"></span>
<script>
  input.oninput = function() {
    result.innerHTML = input.value;
  };
</script>
```

Se quisermos tratar toda modificação de um `<input>`, então esse evento é a melhor escolha.

Por outro lado, o evento `input` não dispara em entradas de teclado e outras ações que não envolvem mudança de valor, por exemplo pressionar as setas `key:⇦` `key:⇨` enquanto está no input.

```smart header="Não é possível prevenir nada em `oninput`"
O evento `input` ocorre depois que o valor é modificado.

Então não podemos usar `event.preventDefault()` ali -- já é tarde demais, não teria efeito nenhum.
```

## Eventos: cut, copy, paste

Esses eventos ocorrem ao cortar/copiar/colar um valor.

Eles pertencem à classe [ClipboardEvent](https://www.w3.org/TR/clipboard-apis/#clipboard-event-interfaces) e fornecem acesso aos dados que são cortados/copiados/colados.

Também podemos usar `event.preventDefault()` para abortar a ação, então nada é copiado/colado.

Por exemplo, o código abaixo previne todos os eventos `cut/copy/paste` e mostra o texto que estamos tentando cortar/copiar/colar:

```html autorun height=40 run
<input type="text" id="input">
<script>
  input.onpaste = function(event) {
    alert("paste: " + event.clipboardData.getData('text/plain'));
    event.preventDefault();
  };

  input.oncut = input.oncopy = function(event) {
    alert(event.type + '-' + document.getSelection());
    event.preventDefault();
  };
</script>
```

Observe: dentro dos manipuladores de evento `cut` e `copy`, uma chamada a `event.clipboardData.getData(...)` retorna uma string vazia. Isso acontece porque, tecnicamente, os dados ainda não estão na área de transferência. Se usarmos `event.preventDefault()`, nada será copiado de forma alguma.

Então o exemplo acima usa `document.getSelection()` para obter o texto selecionado. Você pode encontrar mais detalhes sobre a seleção de documento no artigo <info:selection-range>.

É possível copiar/colar não só texto, mas qualquer coisa. Por exemplo, podemos copiar um arquivo no gerenciador de arquivos do sistema operacional, e colá-lo.

Isso acontece porque `clipboardData` implementa a interface `DataTransfer`, comumente usada para drag'n'drop e copiar/colar. Está um pouco além do nosso escopo agora, mas você pode encontrar seus métodos na [especificação do DataTransfer](https://html.spec.whatwg.org/multipage/dnd.html#the-datatransfer-interface).

Além disso, há uma API assíncrona adicional para acessar a área de transferência: `navigator.clipboard`. Mais sobre ela na especificação [Clipboard API and events](https://www.w3.org/TR/clipboard-apis/), [não suportada pelo Firefox](https://caniuse.com/async-clipboard).

### Restrições de segurança

A área de transferência é algo "global", em nível de sistema operacional. Um usuário pode alternar entre várias aplicações, copiar/colar coisas diferentes, e uma página do navegador não deveria ver tudo isso.

Então a maioria dos navegadores permite acesso de leitura/escrita contínuo à área de transferência apenas no escopo de certas ações do usuário, como copiar/colar, etc.

É proibido gerar eventos de área de transferência "personalizados" com `dispatchEvent` em todos os navegadores, exceto Firefox. E mesmo que consigamos disparar tal evento, a especificação declara claramente que esses eventos "sintéticos" não devem fornecer acesso à área de transferência.

Mesmo que alguém decida salvar `event.clipboardData` num manipulador de evento, e depois acessá-lo mais tarde -- não vai funcionar.

Reiterando, [event.clipboardData](https://www.w3.org/TR/clipboard-apis/#clipboardevent-clipboarddata) funciona apenas no contexto de manipuladores de evento iniciados pelo usuário.

Por outro lado, [navigator.clipboard](https://www.w3.org/TR/clipboard-apis/#h-navigator-clipboard) é a API mais recente, pensada para uso em qualquer contexto. Ela pede permissão ao usuário, se necessário.

## Resumo

Eventos de mudança de dados:

| Evento | Descrição | Particularidades |
|---------|----------|-------------|
| `change`| Um valor foi alterado. | Para inputs de texto, dispara na perda de foco. |
| `input` | Para inputs de texto, a cada mudança. | Dispara imediatamente, diferente de `change`. |
| `cut/copy/paste` | Ações de cortar/copiar/colar. | A ação pode ser prevenida. A propriedade `event.clipboardData` dá acesso à área de transferência. Todos os navegadores, exceto Firefox, também suportam `navigator.clipboard`. |
