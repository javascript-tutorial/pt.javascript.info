# Propriedades e métodos de formulário

Formulários e elementos de controle, como `<input>`, têm muitas propriedades e eventos especiais.

Trabalhar com formulários será muito mais conveniente quando os aprendermos.

## Navegação: form e elements

Os formulários do documento são membros da coleção especial `document.forms`.

Essa é uma chamada *"coleção nomeada"*: ela é tanto nomeada quanto ordenada. Podemos usar tanto o nome quanto o número no documento para obter o formulário.

```js no-beautify
document.forms.my; // the form with name="my"
document.forms[0]; // the first form in the document
```

Quando temos um formulário, então qualquer elemento está disponível na coleção nomeada `form.elements`.

Por exemplo:

```html run height=40
<form name="my">
  <input name="one" value="1">
  <input name="two" value="2">
</form>

<script>
  // obtém o formulário
  let form = document.forms.my; // elemento <form name="my">

  // obtém o elemento
  let elem = form.elements.one; // elemento <input name="one">

  alert(elem.value); // 1
</script>
```

Pode haver múltiplos elementos com o mesmo nome. Isso é típico com radio buttons e checkboxes.

Nesse caso, `form.elements[name]` é uma *coleção*. Por exemplo:

```html run height=40
<form>
  <input type="radio" *!*name="age"*/!* value="10">
  <input type="radio" *!*name="age"*/!* value="20">
</form>

<script>
let form = document.forms[0];

let ageElems = form.elements.age;

*!*
alert(ageElems[0]); // [object HTMLInputElement]
*/!*
</script>
```

Essas propriedades de navegação não dependem da estrutura das tags. Todos os elementos de controle, não importa quão fundo estejam no formulário, estão disponíveis em `form.elements`.


````smart header="Fieldsets como \"subformulários\""
Um formulário pode ter um ou muitos elementos `<fieldset>` dentro dele. Eles também têm a propriedade `elements`, que lista os controles de formulário dentro deles.

Por exemplo:

```html run height=80
<body>
  <form id="form">
    <fieldset name="userFields">
      <legend>info</legend>
      <input name="login" type="text">
    </fieldset>
  </form>

  <script>
    alert(form.elements.login); // <input name="login">

*!*
    let fieldset = form.elements.userFields;
    alert(fieldset); // HTMLFieldSetElement

    // podemos obter o input pelo nome tanto a partir do form quanto do fieldset
    alert(fieldset.elements.login == form.elements.login); // true
*/!*
  </script>
</body>
```
````

````warn header="Notação mais curta: `form.name`"
Há uma notação mais curta: podemos acessar o elemento como `form[index/name]`.

Em outras palavras, em vez de `form.elements.login` podemos escrever `form.login`.

Isso também funciona, mas há um pequeno problema: se acessamos um elemento, e depois mudamos seu `name`, ele ainda fica disponível sob o nome antigo (assim como sob o novo).

É fácil ver isso num exemplo:

```html run height=40
<form id="form">
  <input name="login">
</form>

<script>
  alert(form.elements.login == form.login); // true, o mesmo <input>

  form.login.name = "username"; // muda o nome do input

  // form.elements atualizou o nome:
  alert(form.elements.login); // undefined
  alert(form.elements.username); // input

*!*
  // form permite ambos os nomes: o novo e o antigo
  alert(form.username == form.login); // true
*/!*
</script>
```

Isso geralmente não é um problema, porém, porque raramente mudamos os nomes de elementos de formulário.

````

## Retrorreferência: element.form

Para qualquer elemento, o formulário está disponível como `element.form`. Então um formulário referencia todos os elementos, e os elementos referenciam o formulário.

Aqui está a imagem:

![](form-navigation.svg)

For instance:

```html run height=40
<form id="form">
  <input type="text" name="login">
</form>

<script>
*!*
  // form -> element
  let login = form.login;

  // element -> form
  alert(login.form); // HTMLFormElement
*/!*
</script>
```

## Elementos de formulário

Vamos falar sobre os controles de formulário.

### input e textarea

Podemos acessar seu valor como `input.value` (string) ou `input.checked` (booleano) para checkboxes e radio buttons.

Assim:

```js
input.value = "New value";
textarea.value = "New text";

input.checked = true; // para um checkbox ou radio button
```

```warn header="Use `textarea.value`, não `textarea.innerHTML`"
Observe que, embora `<textarea>...</textarea>` armazene seu valor como HTML aninhado, nunca devemos usar `textarea.innerHTML` para acessá-lo.

Ele armazena apenas o HTML que estava inicialmente na página, não o valor atual.
```

### select e option

Um elemento `<select>` tem 3 propriedades importantes:

1. `select.options` -- a coleção de subelementos `<option>`,
2. `select.value` -- o *valor* do `<option>` atualmente selecionado,
3. `select.selectedIndex` -- o *número* do `<option>` atualmente selecionado.

Eles oferecem três formas diferentes de definir um valor para um `<select>`:

1. Encontre o elemento `<option>` correspondente (por exemplo, entre `select.options`) e defina seu `option.selected` como `true`.
2. Se soubermos um novo valor: defina `select.value` para o novo valor.
3. Se soubermos o novo número da opção: defina `select.selectedIndex` para esse número.

Aqui está um exemplo com os três métodos:

```html run
<select id="select">
  <option value="apple">Apple</option>
  <option value="pear">Pear</option>
  <option value="banana">Banana</option>
</select>

<script>
  // todas as três linhas fazem a mesma coisa
  select.options[2].selected = true; 
  select.selectedIndex = 2;
  select.value = 'banana';
  // observe: as opções começam do zero, então o índice 2 significa a 3ª opção.
</script>
```

Diferente da maioria dos outros controles, `<select>` permite selecionar múltiplas opções de uma vez, se tiver o atributo `multiple`. Porém, esse atributo é raramente usado.

Para valores múltiplos selecionados, use a primeira forma de definir valores: adicione/remova a propriedade `selected` dos subelementos `<option>`.

Aqui está um exemplo de como obter os valores selecionados de uma seleção múltipla:

```html run
<select id="select" *!*multiple*/!*>
  <option value="blues" selected>Blues</option>
  <option value="rock" selected>Rock</option>
  <option value="classic">Classic</option>
</select>

<script>
  // obtém todos os valores selecionados da seleção múltipla
  let selected = Array.from(select.options)
    .filter(option => option.selected)
    .map(option => option.value);

  alert(selected); // blues,rock  
</script>
```

A especificação completa do elemento `<select>` está disponível na especificação <https://html.spec.whatwg.org/multipage/forms.html#the-select-element>.

### new Option

Na [especificação](https://html.spec.whatwg.org/multipage/forms.html#the-option-element) há uma sintaxe curta e agradável para criar um elemento `<option>`:

```js
option = new Option(text, value, defaultSelected, selected);
```

Essa sintaxe é opcional. Podemos usar `document.createElement('option')` e definir os atributos manualmente. Ainda assim, pode ser mais curta, então aqui estão os parâmetros:

- `text` -- o texto dentro da opção,
- `value` -- o valor da opção,
- `defaultSelected` -- se `true`, então o atributo HTML `selected` é criado,
- `selected` -- se `true`, então a opção é selecionada.

A diferença entre `defaultSelected` e `selected` é que `defaultSelected` define o atributo HTML (que podemos obter usando `option.getAttribute('selected')`), enquanto `selected` define se a opção está selecionada ou não.

Na prática, geralmente devemos definir _ambos_ os valores como `true` ou `false`. (Ou, simplesmente omiti-los; ambos têm `false` como padrão.)

Por exemplo, aqui está uma nova opção "não selecionada":

```js
let option = new Option("Text", "value");
// cria <option value="value">Text</option>
```

A mesma opção, mas selecionada:

```js
let option = new Option("Text", "value", true, true);
```

Elementos de opção têm propriedades:

`option.selected`
: Se a opção está selecionada.

`option.index`
: O número da opção entre as outras no seu `<select>`.

`option.text`
: Conteúdo de texto da opção (visto pelo visitante).

## Referências

- Especificação: <https://html.spec.whatwg.org/multipage/forms.html>.

## Resumo

Navegação de formulário:

`document.forms`
: Um formulário está disponível como `document.forms[name/index]`.

`form.elements`  
: Elementos de formulário estão disponíveis como `form.elements[name/index]`, ou podemos usar apenas `form[name/index]`. A propriedade `elements` também funciona para `<fieldset>`.

`element.form`
: Elementos referenciam seu formulário na propriedade `form`.

O valor está disponível como `input.value`, `textarea.value`, `select.value`, etc. (Para checkboxes e radio buttons, use `input.checked` para determinar se um valor está selecionado.)

Para `<select>`, também é possível obter o valor pelo índice `select.selectedIndex` ou através da coleção de opções `select.options`.

Esses são os conceitos básicos para começar a trabalhar com formulários. Encontraremos muitos exemplos mais adiante no tutorial.

No próximo capítulo vamos abordar os eventos `focus` e `blur`, que podem ocorrer em qualquer elemento, mas são tratados principalmente em formulários.
