# Popups e métodos de janela

Uma janela popup é um dos métodos mais antigos para mostrar um documento adicional ao usuário.

Basicamente, você só precisa rodar:
```js
window.open('https://javascript.info/')
```

...E isso abrirá uma nova janela com a URL dada. A maioria dos navegadores modernos está configurada para abrir a URL em novas abas em vez de janelas separadas.

Popups existem desde tempos bem antigos. A ideia inicial era mostrar outro conteúdo sem fechar a janela principal. Atualmente, há outras formas de fazer isso: podemos carregar conteúdo dinamicamente com [fetch](info:fetch) e mostrá-lo numa `<div>` gerada dinamicamente. Então, popups não são algo que usamos todo dia.

Além disso, popups são complicados em dispositivos móveis, que não mostram múltiplas janelas simultaneamente.

Ainda assim, há tarefas em que popups ainda são usados, por exemplo para autorização OAuth (login com Google/Facebook/...), porque:

1. Um popup é uma janela separada, que tem seu próprio ambiente JavaScript independente. Então abrir um popup de um site terceiro, não confiável, é seguro.
2. É muito fácil abrir um popup.
3. Um popup pode navegar (mudar a URL) e enviar mensagens para a janela que o abriu.

## Bloqueio de popup

No passado, sites maliciosos abusaram muito dos popups. Uma página ruim podia abrir toneladas de janelas popup com anúncios. Então agora a maioria dos navegadores tenta bloquear popups e proteger o usuário.

**A maioria dos navegadores bloqueia popups se eles são chamados fora de manipuladores de evento disparados pelo usuário, como `onclick`.**

Por exemplo:
```js
// popup bloqueado
window.open('https://javascript.info');

// popup permitido
button.onclick = () => {
  window.open('https://javascript.info');
};
```

Dessa forma, os usuários ficam de certa forma protegidos de popups indesejados, mas a funcionalidade não é desabilitada totalmente.

## window.open

A sintaxe para abrir um popup é: `window.open(url, name, params)`:

url
: Uma URL para carregar na nova janela.

name
: Um nome para a nova janela. Cada janela tem um `window.name`, e aqui podemos especificar qual janela usar para o popup. Se já existe uma janela com tal nome -- a URL dada abre nela, caso contrário uma nova janela é aberta.

params
: A string de configuração para a nova janela. Ela contém configurações, delimitadas por vírgula. Não deve haver espaços em params, por exemplo: `width=200,height=100`.

Configurações para `params`:

- Posição:
  - `left/top` (numérico) -- coordenadas do canto superior esquerdo da janela na tela. Há uma limitação: uma nova janela não pode ser posicionada fora da tela.
  - `width/height` (numérico) -- largura e altura de uma nova janela. Há um limite para a largura/altura mínima, então é impossível criar uma janela invisível.
- Recursos da janela:
  - `menubar` (yes/no) -- mostra ou esconde o menu do navegador na nova janela.
  - `toolbar` (yes/no) -- mostra ou esconde a barra de navegação do navegador (voltar, avançar, recarregar etc.) na nova janela.
  - `location` (yes/no) -- mostra ou esconde o campo de URL na nova janela. FF e IE não permitem escondê-lo por padrão.
  - `status` (yes/no) -- mostra ou esconde a barra de status. De novo, a maioria dos navegadores força a exibição.
  - `resizable` (yes/no) -- permite desabilitar o redimensionamento da nova janela. Não recomendado.
  - `scrollbars` (yes/no) -- permite desabilitar as barras de rolagem da nova janela. Não recomendado.


Também há vários recursos específicos de navegador com menos suporte, que geralmente não são usados. Confira <a href="https://developer.mozilla.org/en/DOM/window.open">window.open no MDN</a> para exemplos.

## Exemplo: uma janela minimalista

Vamos abrir uma janela com um conjunto mínimo de recursos, só para ver quais deles o navegador permite desabilitar:

```js run
let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,
width=0,height=0,left=-1000,top=-1000`;

open('/', 'test', params);
```

Aqui, a maioria dos "recursos da janela" é desabilitada e a janela é posicionada fora da tela. Rode isso e veja o que realmente acontece. A maioria dos navegadores "corrige" coisas estranhas como `width/height` zero e `left/top` fora da tela. Por exemplo, o Chrome abre essa janela com a largura/altura total, de forma que ela ocupa a tela inteira.

Vamos adicionar opções normais de posicionamento e coordenadas razoáveis de `width`, `height`, `left`, `top`:

```js run
let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,
width=600,height=300,left=100,top=100`;

open('/', 'test', params);
```

A maioria dos navegadores mostra o exemplo acima como esperado.

Regras para configurações omitidas:

- Se não houver um 3º argumento na chamada de `open`, ou ele estiver vazio, então os parâmetros padrão da janela são usados.
- Se houver uma string de params, mas alguns recursos `yes/no` forem omitidos, os recursos omitidos são considerados com o valor `no`. Então, se você especificar params, certifique-se de definir explicitamente todos os recursos necessários como yes.
- Se não houver `left/top` em params, então o navegador tenta abrir uma nova janela perto da última janela aberta.
- Se não houver `width/height`, então a nova janela terá o mesmo tamanho que a última aberta.

## Acessando um popup a partir da janela

A chamada de `open` retorna uma referência para a nova janela. Ela pode ser usada para manipular suas propriedades, mudar a localização e muito mais.

Neste exemplo, geramos o conteúdo do popup a partir do JavaScript:

```js
let newWin = window.open("about:blank", "hello", "width=200,height=200");

newWin.document.write("Hello, world!");
```

E aqui modificamos o conteúdo depois do carregamento:

```js run
let newWindow = open('/', 'example', 'width=300,height=300')
newWindow.focus();

alert(newWindow.location.href); // (*) about:blank, o carregamento ainda não começou

newWindow.onload = function() {
  let html = `<div style="font-size:30px">Welcome!</div>`;
*!*
  newWindow.document.body.insertAdjacentHTML('afterbegin', html);
*/!*
};
```

Observe: imediatamente depois de `window.open`, a nova janela ainda não está carregada. Isso é demonstrado pelo `alert` na linha `(*)`. Então esperamos pelo `onload` para modificá-la. Também poderíamos usar o manipulador `DOMContentLoaded` para `newWin.document`.

```warn header="Política de mesma origem"
Janelas podem acessar livremente o conteúdo umas das outras apenas se vierem da mesma origem (o mesmo protocol://domínio:porta).

Caso contrário, por exemplo se a janela principal é de `site.com`, e o popup de `gmail.com`, isso é impossível por razões de segurança do usuário. Para detalhes, veja o capítulo <info:cross-window-communication>.
```

## Acessando a janela a partir do popup

Um popup também pode acessar a janela "opener" usando a referência `window.opener`. Ela é `null` para todas as janelas, exceto popups.

Se você rodar o código abaixo, ele substitui o conteúdo da janela opener (atual) por "Test":

```js run
let newWin = window.open("about:blank", "hello", "width=200,height=200");

newWin.document.write(
  "<script>window.opener.document.body.innerHTML = 'Test'<\/script>"
);
```

Então a conexão entre as janelas é bidirecional: a janela principal e o popup têm uma referência uma à outra.

## Fechando um popup

Para fechar uma janela: `win.close()`.

Para verificar se uma janela está fechada: `win.closed`.

Tecnicamente, o método `close()` está disponível para qualquer `window`, mas `window.close()` é ignorado pela maioria dos navegadores se `window` não foi criado com `window.open()`. Então só vai funcionar num popup.

A propriedade `closed` é `true` se a janela está fechada. Isso é útil para verificar se o popup (ou a janela principal) ainda está aberto ou não. Um usuário pode fechá-lo a qualquer momento, e nosso código deve levar essa possibilidade em conta.

Esse código carrega e depois fecha a janela:

```js run
let newWindow = open('/', 'example', 'width=300,height=300');

newWindow.onload = function() {
  newWindow.close();
  alert(newWindow.closed); // true
};
```


## Movendo e redimensionando

Há métodos para mover/redimensionar uma janela:

`win.moveBy(x,y)`
: Move a janela relativamente à posição atual, `x` pixels para a direita e `y` pixels para baixo. Valores negativos são permitidos (para mover para a esquerda/cima).

`win.moveTo(x,y)`
: Move a janela para as coordenadas `(x,y)` na tela.

`win.resizeBy(width,height)`
: Redimensiona a janela pela `width/height` dada, relativa ao tamanho atual. Valores negativos são permitidos.

`win.resizeTo(width,height)`
: Redimensiona a janela para o tamanho dado.

Também há o evento `window.onresize`.

```warn header="Somente popups"
Para prevenir abuso, o navegador geralmente bloqueia esses métodos. Eles só funcionam de forma confiável em popups que abrimos, que não têm abas adicionais.
```

```warn header="Sem minimização/maximização"
JavaScript não tem como minimizar ou maximizar uma janela. Essas funções de nível de sistema operacional são escondidas dos desenvolvedores Frontend.

Os métodos de mover/redimensionar não funcionam para janelas maximizadas/minimizadas.
```

## Rolando uma janela

Já falamos sobre rolar uma janela no capítulo <info:size-and-scroll-window>.

`win.scrollBy(x,y)`
: Rola a janela `x` pixels para a direita e `y` para baixo, relativo à rolagem atual. Valores negativos são permitidos.

`win.scrollTo(x,y)`
: Rola a janela para as coordenadas dadas `(x,y)`.

`elem.scrollIntoView(top = true)`
: Rola a janela para fazer `elem` aparecer no topo (o padrão) ou na parte de baixo para `elem.scrollIntoView(false)`.

Também há o evento `window.onscroll`.

## Foco/desfoque numa janela

Teoricamente, há os métodos `window.focus()` e `window.blur()` para focar/desfocar uma janela. E também há os eventos `focus/blur` que permitem capturar o momento em que o visitante foca numa janela e muda para outro lugar.

Porém, na prática eles são severamente limitados, porque no passado páginas maliciosas abusaram deles.

Por exemplo, veja este código:

```js run
window.onblur = () => window.focus();
```

Quando um usuário tenta sair da janela (`window.onblur`), isso traz a janela de volta ao foco. A intenção é "trancar" o usuário dentro da `window`.

Então os navegadores tiveram que introduzir muitas limitações para proibir código assim e proteger o usuário de anúncios e páginas maliciosas. Elas dependem do navegador.

Por exemplo, um navegador móvel geralmente ignora `window.focus()` completamente. Também o foco não funciona quando um popup abre numa aba separada em vez de uma nova janela.

Ainda assim, há alguns casos de uso em que essas chamadas funcionam e podem ser úteis.

Por exemplo:

- Quando abrimos um popup, pode ser uma boa ideia rodar `newWindow.focus()` nele. Só por garantia, para algumas combinações de SO/navegador isso garante que o usuário está na nova janela agora.
- Se quisermos rastrear quando um visitante realmente usa nossa web-app, podemos rastrear `window.onfocus/onblur`. Isso nos permite suspender/retomar atividades na página, animações etc. Mas observe que o evento `blur` significa que o visitante saiu da janela, mas ainda pode observá-la. A janela está em segundo plano, mas ainda pode estar visível.

## Resumo

Janelas popup são usadas raramente, já que há alternativas: carregar e exibir informação na própria página, ou num iframe.

Se formos abrir um popup, uma boa prática é informar o usuário sobre isso. Um ícone de "abrindo janela" perto de um link ou botão permitiria ao visitante sobreviver à mudança de foco e manter ambas as janelas em mente.

- Um popup pode ser aberto pela chamada `open(url, name, params)`. Ela retorna a referência para a janela recém-aberta.
- Navegadores bloqueiam chamadas de `open` vindas de código fora de ações do usuário. Geralmente uma notificação aparece, para que o usuário possa permiti-las.
- Navegadores abrem uma nova aba por padrão, mas se tamanhos forem fornecidos, então será uma janela popup.
- O popup pode acessar a janela opener usando a propriedade `window.opener`.
- A janela principal e o popup podem ler e modificar um ao outro livremente se tiverem a mesma origem. Caso contrário, podem mudar a localização um do outro e [trocar mensagens](info:cross-window-communication).

Para fechar o popup: use a chamada `close()`. O usuário também pode fechá-los (assim como qualquer outra janela). O `window.closed` é `true` depois disso.

- Os métodos `focus()` e `blur()` permitem focar/desfocar uma janela. Mas não funcionam o tempo todo.
- Os eventos `focus` e `blur` permitem rastrear a mudança de entrada e saída da janela. Mas observe que uma janela ainda pode estar visível mesmo no estado de segundo plano, depois de `blur`.
