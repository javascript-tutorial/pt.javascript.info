# Rolagem

O evento `scroll` permite reagir à rolagem de uma página ou de um elemento. Há bastante coisa boa que podemos fazer aqui.

Por exemplo:
- Mostrar/esconder controles ou informações adicionais dependendo de onde o usuário está no documento.
- Carregar mais dados quando o usuário rolar para baixo até o fim da página.

Aqui está uma pequena função para mostrar a rolagem atual:

```js autorun
window.addEventListener('scroll', function() {
  document.getElementById('showScroll').innerHTML = window.pageYOffset + 'px';
});
```

```online
Em ação:

Rolagem atual = <b id="showScroll">role a janela</b>
```

O evento `scroll` funciona tanto no `window` quanto em elementos roláveis.

## Impedir a rolagem

Como fazemos algo não-rolável?

Não podemos impedir a rolagem usando `event.preventDefault()` no manipulador de `onscroll`, porque ele dispara *depois* que a rolagem já aconteceu.

Mas podemos impedir a rolagem com `event.preventDefault()` num evento que causa a rolagem, por exemplo o evento `keydown` para `key:pageUp` e `key:pageDown`.

Se adicionarmos um manipulador de evento a esses eventos e `event.preventDefault()` nele, a rolagem não vai começar.

Há muitas formas de iniciar uma rolagem, então é mais confiável usar a propriedade CSS `overflow`.

Aqui estão algumas tarefas que você pode resolver ou examinar para ver aplicações de `onscroll`.
