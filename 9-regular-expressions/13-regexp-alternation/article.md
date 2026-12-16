# Alternação (OU) |

Alternação é o termo em expressão regular que, na verdade, é um simples "OU".

Numa expressão regular, ela é denotada com um caractere de barra vertical `pattern:|`.

Por exemplo, precisamos encontrar linguagens de programação: HTML, PHP, Java ou JavaScript.

A regexp correspondente: `pattern:html|php|java(script)?`.

Um exemplo de uso:

```js run
let regexp = /html|php|css|java(script)?/gi;

let str = "First HTML appeared, then CSS, then JavaScript";

alert( str.match(regexp) ); // 'HTML', 'CSS', 'JavaScript'
```

Já vimos algo parecido -- colchetes. Eles permitem escolher entre múltiplos caracteres, por exemplo `pattern:gr[ae]y` corresponde a `match:gray` ou `match:grey`.

Colchetes permitem apenas caracteres ou classes de caracteres. Alternação permite qualquer expressão. Uma regexp `pattern:A|B|C` significa uma das expressões `A`, `B` ou `C`.

Por exemplo:

- `pattern:gr(a|e)y` significa exatamente o mesmo que `pattern:gr[ae]y`.
- `pattern:gra|ey` significa `match:gra` ou `match:ey`.

Para aplicar a alternação a uma parte escolhida do padrão, podemos envolvê-la em parênteses:
- `pattern:I love HTML|CSS` corresponde a `match:I love HTML` ou `match:CSS`.
- `pattern:I love (HTML|CSS)` corresponde a `match:I love HTML` ou `match:I love CSS`.

## Exemplo: regexp para hora

Em artigos anteriores, havia uma tarefa para construir uma regexp para buscar horas no formato `hh:mm`, por exemplo `12:00`. Mas uma simples `pattern:\d\d:\d\d` é vaga demais. Ela aceita `25:99` como hora válida (já que 99 minutos corresponde ao padrão, mas essa hora é inválida).

Como podemos fazer um padrão melhor?

Podemos usar uma correspondência mais cuidadosa. Primeiro, as horas:

- Se o primeiro dígito é `0` ou `1`, então o próximo dígito pode ser qualquer um: `pattern:[01]\d`.
- Caso contrário, se o primeiro dígito é `2`, então o próximo deve ser `pattern:[0-3]`.
- (nenhum outro primeiro dígito é permitido)

Podemos escrever ambas as variantes numa regexp usando alternação: `pattern:[01]\d|2[0-3]`.

Em seguida, os minutos devem ir de `00` a `59`. Na linguagem de expressão regular, isso pode ser escrito como `pattern:[0-5]\d`: o primeiro dígito `0-5`, e depois qualquer dígito.

Se juntarmos horas e minutos, obtemos o padrão: `pattern:[01]\d|2[0-3]:[0-5]\d`.

Estamos quase terminando, mas há um problema. A alternação `pattern:|` agora acaba ficando entre `pattern:[01]\d` e `pattern:2[0-3]:[0-5]\d`.

Ou seja: os minutos são adicionados à segunda variante da alternação, aqui está um quadro claro:

```
[01]\d  |  2[0-3]:[0-5]\d
```

Esse padrão procura por `pattern:[01]\d` ou `pattern:2[0-3]:[0-5]\d`.

Mas isso está errado, a alternação deveria ser usada apenas na parte das "horas" da expressão regular, para permitir `pattern:[01]\d` OU `pattern:2[0-3]`. Vamos corrigir isso envolvendo as "horas" em parênteses: `pattern:([01]\d|2[0-3]):[0-5]\d`.

A solução final:

```js run
let regexp = /([01]\d|2[0-3]):[0-5]\d/g;

alert("00:00 10:10 23:59 25:99 1:2".match(regexp)); // 00:00,10:10,23:59
```
