# O ataque de clickjacking

O ataque de "clickjacking" permite que uma página maliciosa clique num "site vítima" *em nome do visitante*.

Muitos sites foram hackeados dessa forma, incluindo Twitter, Facebook, Paypal e outros sites. Todos eles já foram corrigidos, claro.

## A ideia

A ideia é bem simples.

Veja como o clickjacking era feito com o Facebook:

1. Um visitante é atraído para a página maliciosa. Não importa como.
2. A página tem um link de aparência inofensiva nela (algo como "fique rico agora" ou "clique aqui, muito engraçado").
3. Sobre esse link, a página maliciosa posiciona um `<iframe>` transparente com `src` do facebook.com, de tal forma que o botão "Curtir" fica bem acima desse link. Normalmente isso é feito com `z-index`.
4. Ao tentar clicar no link, o visitante na verdade clica no botão.

## A demo

Veja como a página maliciosa se parece. Para deixar as coisas claras, o `<iframe>` é meio transparente (em páginas maliciosas reais ele é totalmente transparente):

```html run height=120 no-beautify
<style>
iframe { /* iframe do site vítima */
  width: 400px;
  height: 100px;
  position: absolute;
  top:0; left:-20px;
*!*
  opacity: 0.5; /* na realidade, opacity:0 */
*/!*
  z-index: 1;
}
</style>

<div>Clique para ficar rico agora:</div>

<!-- A url do site vítima -->
*!*
<iframe src="/clickjacking/facebook.html"></iframe>

<button>Clique aqui!</button>
*/!*

<div>...E você é legal (eu sou um hacker legal, na verdade)!</div>
```

A demo completa do ataque:

[codetabs src="clickjacking-visible" height=160]

Aqui temos um `<iframe src="facebook.html">` meio transparente, e no exemplo podemos vê-lo pairando sobre o botão. Um clique no botão na verdade clica no iframe, mas isso não é visível para o usuário, porque o iframe é transparente.

Como resultado, se o visitante estiver autorizado no Facebook (o "lembrar de mim" geralmente está ativado), então isso adiciona um "Curtir". No Twitter, seria um botão "Seguir".

Aqui está o mesmo exemplo, mas mais próximo da realidade, com `opacity:0` para o `<iframe>`:

[codetabs src="clickjacking" height=160]

Tudo que precisamos para atacar -- é posicionar o `<iframe>` na página maliciosa de tal forma que o botão fique bem sobre o link. Assim, quando o usuário clica no link, na verdade clica no botão. Isso geralmente é possível com CSS.

```smart header="Clickjacking é para cliques, não para teclado"
O ataque só afeta ações do mouse (ou similares, como toques no celular).

A entrada do teclado é muito mais difícil de redirecionar. Tecnicamente, se temos um campo de texto para hackear, podemos posicionar um iframe de tal forma que os campos de texto se sobreponham. Então, quando um visitante tenta focar no input que vê na página, na verdade foca no input dentro do iframe.

Mas aí há um problema. Tudo que o visitante digitar ficará escondido, porque o iframe não é visível.

As pessoas geralmente param de digitar quando não conseguem ver seus novos caracteres aparecendo na tela.
```

## Defesas antigas (fracas)

A defesa mais antiga é um pouco de JavaScript que proíbe abrir a página num frame (o chamado "framebusting").

Fica assim:

```js
if (top != window) {
  top.location = window.location;
}
```

Ou seja: se a janela descobre que não está no topo, então ela automaticamente se torna o topo.

Essa não é uma defesa confiável, porque há muitas formas de burlá-la. Vamos abordar algumas.

### Bloqueando a navegação do topo

Podemos bloquear a transição causada pela mudança de `top.location` no manipulador do evento [beforeunload](info:onload-ondomcontentloaded#window.onbeforeunload).

A página do topo (a que envolve, pertencente ao hacker) define um manipulador que a impede, assim:

```js
window.onbeforeunload = function() {
  return false;
};
```

Quando o `iframe` tenta mudar `top.location`, o visitante recebe uma mensagem perguntando se ele quer sair.

Na maioria dos casos, o visitante responderia negativamente porque não sabe sobre o iframe -- tudo que ele pode ver é a página do topo, não há razão para sair. Então `top.location` não vai mudar!

Em ação:

[codetabs src="top-location"]

### Atributo sandbox

Uma das coisas restringidas pelo atributo `sandbox` é a navegação. Um iframe em sandbox não pode mudar `top.location`.

Então podemos adicionar o iframe com `sandbox="allow-scripts allow-forms"`. Isso relaxaria as restrições, permitindo scripts e formulários. Mas omitimos `allow-top-navigation`, para que mudar `top.location` seja proibido.

Aqui está o código:

```html
<iframe *!*sandbox="allow-scripts allow-forms"*/!* src="facebook.html"></iframe>
```

Também há outras formas de burlar essa proteção simples.

## X-Frame-Options

O cabeçalho do lado do servidor `X-Frame-Options` pode permitir ou proibir a exibição da página dentro de um frame.

Ele deve ser enviado exatamente como um cabeçalho HTTP: o navegador vai ignorá-lo se for encontrado numa tag HTML `<meta>`. Então, `<meta http-equiv="X-Frame-Options"...>` não vai fazer nada.

O cabeçalho pode ter 3 valores:


`DENY`
: Nunca, jamais mostrar a página dentro de um frame.

`SAMEORIGIN`
: Permitir dentro de um frame se o documento pai vier da mesma origem.

`ALLOW-FROM domain`
: Permitir dentro de um frame se o documento pai for do domínio informado.

Por exemplo, o Twitter usa `X-Frame-Options: SAMEORIGIN`.

````online
Aqui está o resultado:

```html
<iframe src="https://twitter.com"></iframe>
```

<!-- ebook: prerender/ chrome headless dies and timeouts on this iframe -->
<iframe src="https://twitter.com"></iframe>

Dependendo do seu navegador, o `iframe` acima fica vazio ou avisa que o navegador não vai permitir que a página navegue dessa forma.
````

## Mostrando com funcionalidade desabilitada

O cabeçalho `X-Frame-Options` tem um efeito colateral. Outros sites não conseguirão mostrar nossa página num frame, mesmo que tenham boas razões para isso.

Então há outras soluções... Por exemplo, podemos "cobrir" a página com uma `<div>` com os estilos `height: 100%; width: 100%;`, para que ela intercepte todos os cliques. Essa `<div>` deve ser removida se `window == top` ou se descobrirmos que não precisamos da proteção.

Algo assim:

```html
<style>
  #protector {
    height: 100%;
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    z-index: 99999999;
  }
</style>

<div id="protector">
  <a href="/" target="_blank">Ir para o site</a>
</div>

<script>
  // vai haver um erro se a janela do topo for de outra origem
  // mas tudo bem aqui
  if (top.document.domain == document.domain) {
    protector.remove();
  }
</script>
```

A demo:

[codetabs src="protector"]

## Atributo samesite do cookie

O atributo `samesite` do cookie também pode prevenir ataques de clickjacking.

Um cookie com esse atributo só é enviado a um site se ele for aberto diretamente, não via um frame, nem de outra forma. Mais informações no capítulo <info:cookie#samesite>.

Se o site, como o Facebook, tivesse o atributo `samesite` em seu cookie de autenticação, assim:

```
Set-Cookie: authorization=secret; samesite
```

...Então esse cookie não seria enviado quando o Facebook fosse aberto num iframe de outro site. Então o ataque falharia.

O atributo `samesite` do cookie não terá efeito quando cookies não forem usados. Isso pode permitir que outros sites mostrem facilmente nossas páginas públicas e não autenticadas em iframes.

No entanto, isso também pode permitir que ataques de clickjacking funcionem em alguns casos limitados. Um site de enquetes anônimo que previne votos duplicados verificando endereços IP, por exemplo, ainda seria vulnerável ao clickjacking porque não autentica usuários usando cookies.

## Resumo

Clickjacking é uma forma de "enganar" usuários para que cliquem num site vítima sem nem saber o que está acontecendo. Isso é perigoso se houver ações importantes ativadas por clique.

Um hacker pode postar um link para sua página maliciosa numa mensagem, ou atrair visitantes para sua página por algum outro meio. Há muitas variações.

De uma perspectiva -- o ataque "não é profundo": tudo que o hacker está fazendo é interceptar um único clique. Mas de outra perspectiva, se o hacker sabe que depois do clique outro controle vai aparecer, ele pode usar mensagens astutas para induzir o usuário a clicar neles também.

O ataque é bastante perigoso, porque quando projetamos a UI geralmente não antecipamos que um hacker pode clicar em nome do visitante. Então vulnerabilidades podem ser encontradas em lugares totalmente inesperados.

- É recomendado usar `X-Frame-Options: SAMEORIGIN` em páginas (ou sites inteiros) que não devem ser visualizadas dentro de frames.
- Use uma `<div>` de cobertura se quisermos permitir que nossas páginas sejam mostradas em iframes, mas ainda assim nos mantermos seguros.
