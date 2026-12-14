# Retrorreferências no padrão: \N e \k<name>

Podemos usar o conteúdo de grupos de captura `pattern:(...)` não só no resultado ou na string de substituição, mas também no próprio padrão.

## Retrorreferência por número: \N

Um grupo pode ser referenciado no padrão usando `pattern:\N`, onde `N` é o número do grupo.

Para deixar claro por que isso é útil, vamos considerar uma tarefa.

Precisamos encontrar strings entre aspas: com aspas simples `subject:'...'` ou com aspas duplas `subject:"..."` -- ambas as variantes devem corresponder.

Como encontrá-las?

Podemos colocar os dois tipos de aspas entre colchetes: `pattern:['"](.*?)['"]`, mas isso encontraria strings com aspas misturadas, como `match:"...'` e `match:'..."`. Isso levaria a correspondências incorretas quando uma aspa aparece dentro de outras, como na string `subject:"She's the one!"`:

```js run
let str = `He said: "She's the one!".`;

let regexp = /['"](.*?)['"]/g;

// O resultado não é o que gostaríamos de ter
alert( str.match(regexp) ); // "She'
```

Como podemos ver, o padrão encontrou uma aspa de abertura `match:"`, depois o texto é consumido até a outra aspa `match:'`, que fecha a correspondência.

Para garantir que o padrão procure a aspa de fechamento exatamente igual à de abertura, podemos envolvê-la num grupo de captura e fazer uma retrorreferência a ela: `pattern:(['"])(.*?)\1`.

Aqui está o código correto:

```js run
let str = `He said: "She's the one!".`;

*!*
let regexp = /(['"])(.*?)\1/g;
*/!*

alert( str.match(regexp) ); // "She's the one!"
```

Agora funciona! O motor de expressão regular encontra a primeira aspa `pattern:(['"])` e memoriza seu conteúdo. Esse é o primeiro grupo de captura.

Mais adiante no padrão, `pattern:\1` significa "encontre o mesmo texto que está no primeiro grupo", exatamente a mesma aspa no nosso caso.

De forma similar, `pattern:\2` significaria o conteúdo do segundo grupo, `pattern:\3` - o 3º grupo, e assim por diante.

```smart
Se usarmos `?:` no grupo, então não podemos referenciá-lo. Grupos que são excluídos da captura `(?:...)` não são memorizados pelo motor.
```

```warn header="Não confunda: no padrão `pattern:\1`, na substituição: `pattern:$1`"
Na string de substituição usamos um cifrão: `pattern:$1`, enquanto no padrão - uma barra invertida `pattern:\1`.
```

## Retrorreferência por nome: `\k<name>`

Se uma regexp tem muitos parênteses, é conveniente dar nomes a eles.

Para referenciar um grupo nomeado, podemos usar `pattern:\k<name>`.

No exemplo abaixo, o grupo com aspas é nomeado `pattern:?<quote>`, então a retrorreferência é `pattern:\k<quote>`:

```js run
let str = `He said: "She's the one!".`;

*!*
let regexp = /(?<quote>['"])(.*?)\k<quote>/g;
*/!*

alert( str.match(regexp) ); // "She's the one!"
```
