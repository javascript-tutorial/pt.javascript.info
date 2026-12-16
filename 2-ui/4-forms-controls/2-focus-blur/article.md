# Foco: focus/blur

Um elemento recebe o foco quando o usuário clica nele ou usa a tecla `key:Tab` no teclado. Há também o atributo HTML `autofocus`, que coloca o foco num elemento por padrão quando a página carrega, e outras formas de obter o foco.

Colocar o foco num elemento geralmente significa: "prepare-se para aceitar os dados aqui", então esse é o momento em que podemos executar o código para inicializar a funcionalidade necessária.

O momento em que se perde o foco ("blur") pode ser ainda mais importante. É quando o usuário clica em outro lugar ou pressiona `key:Tab` para ir ao próximo campo do formulário, ou há outras formas também.

Perder o foco geralmente significa: "os dados foram inseridos", então podemos executar o código para verificá-los ou até salvá-los no servidor, e assim por diante.

Há peculiaridades importantes ao trabalhar com eventos de foco. Faremos o possível para abordá-las mais adiante.

## Eventos focus/blur

O evento `focus` é disparado ao focar, e `blur` -- quando o elemento perde o foco.

Vamos usá-los para validar um campo de input.

No exemplo abaixo:

- O manipulador de `blur` verifica se o campo tem um email inserido, e caso não -- mostra um erro.
- O manipulador de `focus` esconde a mensagem de erro (no `blur` ela será verificada novamente):

```html run autorun height=60
<style>
  .invalid { border-color: red; }
  #error { color: red }
</style>

Seu email, por favor: <input type="email" id="input">

<div id="error"></div>

<script>
*!*input.onblur*/!* = function() {
  if (!input.value.includes('@')) { // não é email
    input.classList.add('invalid');
    error.innerHTML = 'Por favor, insira um email correto.'
  }
};

*!*input.onfocus*/!* = function() {
  if (this.classList.contains('invalid')) {
    // remove a indicação de "erro", porque o usuário quer inserir algo novamente
    this.classList.remove('invalid');
    error.innerHTML = "";
  }
};
</script>
```

O HTML moderno nos permite fazer muitas validações usando atributos do input: `required`, `pattern` e assim por diante. E às vezes eles são exatamente o que precisamos. JavaScript pode ser usado quando queremos mais flexibilidade. Também poderíamos enviar automaticamente o valor alterado ao servidor se ele estiver correto.


## Métodos focus/blur

Os métodos `elem.focus()` e `elem.blur()` ativam/desativam o foco no elemento.

Por exemplo, vamos fazer com que o visitante não consiga sair do input se o valor for inválido:

```html run autorun height=80
<style>
  .error {
    background: red;
  }
</style>

Seu email, por favor: <input type="email" id="input">
<input type="text" style="width:220px" placeholder="torne o email inválido e tente focar aqui">

<script>
  input.onblur = function() {
    if (!this.value.includes('@')) { // não é email
      // mostra o erro
      this.classList.add("error");
*!*
      // ...e coloca o foco de volta
      input.focus();
*/!*
    } else {
      this.classList.remove("error");
    }
  };
</script>
```

Funciona em todos os navegadores, exceto Firefox ([bug](https://bugzilla.mozilla.org/show_bug.cgi?id=53579)).

Se inserirmos algo no input e depois tentarmos usar `key:Tab` ou clicar fora do `<input>`, então `onblur` retorna o foco de volta.

Note que não podemos "impedir a perda de foco" chamando `event.preventDefault()` em `onblur`, porque `onblur` funciona *depois* que o elemento perdeu o foco.

Na prática, porém, deve-se pensar bem antes de implementar algo assim, porque geralmente *devemos mostrar erros* ao usuário, mas *não devemos impedir seu progresso* no preenchimento do nosso formulário. Ele pode querer preencher outros campos primeiro.

```warn header="Perda de foco iniciada pelo JavaScript"
Uma perda de foco pode ocorrer por muitos motivos.

Um deles é quando o visitante clica em outro lugar. Mas o próprio JavaScript também pode causá-la, por exemplo:

- Um `alert` move o foco para si mesmo, então isso causa a perda de foco no elemento (evento `blur`), e quando o `alert` é dispensado, o foco volta (evento `focus`).
- Se um elemento é removido do DOM, isso também causa a perda de foco. Se ele é reinserido depois, o foco não volta.

Essas características às vezes fazem os manipuladores de `focus/blur` se comportarem mal -- disparando quando não são necessários.

A melhor receita é ter cuidado ao usar esses eventos. Se quisermos rastrear a perda de foco iniciada pelo usuário, devemos evitar causá-la nós mesmos.
```
## Permitir foco em qualquer elemento: tabindex

Por padrão, muitos elementos não suportam foco.

A lista varia um pouco entre navegadores, mas uma coisa é sempre verdadeira: o suporte a `focus/blur` é garantido para elementos com os quais o visitante pode interagir: `<button>`, `<input>`, `<select>`, `<a>` e assim por diante.

Por outro lado, elementos que existem para formatar algo, como `<div>`, `<span>`, `<table>` -- não são focáveis por padrão. O método `elem.focus()` não funciona neles, e os eventos `focus/blur` nunca são disparados.

Isso pode ser mudado usando o atributo HTML `tabindex`.

Qualquer elemento se torna focável se tiver `tabindex`. O valor do atributo é o número de ordem do elemento quando `key:Tab` (ou algo parecido) é usado para alternar entre eles.

Ou seja: se temos dois elementos, o primeiro com `tabindex="1"` e o segundo com `tabindex="2"`, então pressionar `key:Tab` enquanto estamos no primeiro elemento -- move o foco para o segundo.

A ordem de alternância é: elementos com `tabindex` a partir de `1` vêm primeiro (na ordem do `tabindex`), e depois os elementos sem `tabindex` (por exemplo, um `<input>` comum).

Elementos sem `tabindex` correspondente são alternados na ordem do código-fonte do documento (a ordem padrão).

Há dois valores especiais:

- `tabindex="0"` coloca um elemento entre aqueles sem `tabindex`. Ou seja, ao alternar elementos, elementos com `tabindex=0` vêm depois dos elementos com `tabindex ≥ 1`.

    Normalmente é usado para tornar um elemento focável, mas mantendo a ordem de alternância padrão. Para fazer um elemento ser parte do formulário em pé de igualdade com `<input>`.

- `tabindex="-1"` só permite o foco programático num elemento. A tecla `key:Tab` ignora esses elementos, mas o método `elem.focus()` funciona.

Por exemplo, aqui está uma lista. Clique no primeiro item e pressione `key:Tab`:

```html autorun no-beautify
Clique no primeiro item e pressione Tab. Acompanhe a ordem. Note que vários Tabs subsequentes podem mover o foco para fora do iframe no exemplo.
<ul>
  <li tabindex="1">Um</li>
  <li tabindex="0">Zero</li>
  <li tabindex="2">Dois</li>
  <li tabindex="-1">Menos um</li>
</ul>

<style>
  li { cursor: pointer; }
  :focus { outline: 1px dashed green; }
</style>
```

A ordem é assim: `1 - 2 - 0`. Normalmente, `<li>` não suporta foco, mas `tabindex` o habilita completamente, junto com eventos e estilização com `:focus`.

```smart header="A propriedade `elem.tabIndex` também funciona"
Podemos adicionar `tabindex` via JavaScript usando a propriedade `elem.tabIndex`. Isso tem o mesmo efeito.
```

## Delegação: focusin/focusout

Os eventos `focus` e `blur` não borbulham.

Por exemplo, não podemos colocar `onfocus` no `<form>` para destacá-lo, assim:

```html autorun height=80
<!-- ao focar no formulário -- adiciona a classe -->
<form *!*onfocus="this.className='focused'"*/!*>
  <input type="text" name="name" value="Name">
  <input type="text" name="surname" value="Surname">
</form>

<style> .focused { outline: 1px solid red; } </style>
```

O exemplo acima não funciona, porque quando o usuário foca num `<input>`, o evento `focus` dispara apenas nesse input. Ele não borbulha. Então `form.onfocus` nunca é disparado.

Há duas soluções.

Primeiro, há uma característica histórica curiosa: `focus/blur` não borbulham para cima, mas se propagam para baixo na fase de captura.

Isso vai funcionar:

```html autorun height=80
<form id="form">
  <input type="text" name="name" value="Name">
  <input type="text" name="surname" value="Surname">
</form>

<style> .focused { outline: 1px solid red; } </style>

<script>
*!*
  // coloca o manipulador na fase de captura (último argumento true)
  form.addEventListener("focus", () => form.classList.add('focused'), true);
  form.addEventListener("blur", () => form.classList.remove('focused'), true);
*/!*
</script>
```

Segundo, há os eventos `focusin` e `focusout` -- exatamente iguais a `focus/blur`, mas eles borbulham.

Note que eles devem ser atribuídos usando `elem.addEventListener`, não `on<event>`.

Então aqui está outra variante que funciona:

```html autorun height=80
<form id="form">
  <input type="text" name="name" value="Name">
  <input type="text" name="surname" value="Surname">
</form>

<style> .focused { outline: 1px solid red; } </style>

<script>
*!*
  form.addEventListener("focusin", () => form.classList.add('focused'));
  form.addEventListener("focusout", () => form.classList.remove('focused'));
*/!*
</script>
```

## Resumo

Os eventos `focus` e `blur` disparam quando um elemento ganha/perde o foco.

Suas particularidades são:
- Eles não borbulham. Pode-se usar a fase de captura em vez disso, ou `focusin/focusout`.
- A maioria dos elementos não suporta foco por padrão. Use `tabindex` para tornar qualquer coisa focável.

O elemento atualmente focado está disponível como `document.activeElement`.
