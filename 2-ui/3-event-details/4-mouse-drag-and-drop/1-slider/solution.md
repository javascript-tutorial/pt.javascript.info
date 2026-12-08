Como podemos ver pelo HTML/CSS, o controle deslizante é uma `<div>` com um fundo colorido, que contém um marcador -- outra `<div>` com `position:relative`.

Para posicionar o marcador usamos `position:relative`, para fornecer as coordenadas relativas ao seu pai, aqui isso é mais conveniente do que `position:absolute`.

Então implementamos um Drag'n'Drop apenas horizontal com limitação pela largura.
