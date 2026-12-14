# Da altura orbital

Esta seção descreve um conjunto de padrões modernos para "web components".

No momento, esses padrões estão em desenvolvimento. Alguns recursos já são bem suportados e integrados ao padrão moderno de HTML/DOM, enquanto outros ainda estão em fase de rascunho. Você pode testar os exemplos em qualquer navegador; o Google Chrome é provavelmente o mais atualizado com esses recursos. Imagino que seja porque os colegas do Google estão por trás de muitas das especificações relacionadas.

## O que há em comum entre...

Toda a ideia de componente não é nada nova. É usada em muitos frameworks e em outros lugares.

Antes de passarmos aos detalhes de implementação, dê uma olhada nesta grande conquista da humanidade:

![](satellite.jpg)

Essa é a Estação Espacial Internacional (ISS).

E é assim que ela é feita por dentro (aproximadamente):

![](satellite-expanded.jpg)

A Estação Espacial Internacional:
- Consiste em muitos componentes.
- Cada componente, por sua vez, tem muitos detalhes menores dentro dele.
- Os componentes são muito complexos, muito mais complicados que a maioria dos sites.
- Os componentes são desenvolvidos internacionalmente, por equipes de diferentes países, falando idiomas diferentes.

...E essa coisa voa, mantém humanos vivos no espaço!

Como são criados dispositivos tão complexos?

Quais princípios poderíamos tomar emprestados para tornar nosso desenvolvimento igualmente confiável e escalável? Ou, pelo menos, próximo disso?

## Arquitetura de componentes

A regra bem conhecida para desenvolver software complexo é: não faça software complexo.

Se algo se torna complexo -- divida-o em partes mais simples e conecte-as da forma mais óbvia.

**Um bom arquiteto é aquele que consegue tornar o complexo simples.**

Podemos dividir a interface de usuário em componentes visuais: cada um deles tem seu próprio lugar na página, pode "fazer" uma tarefa bem descrita, e é separado dos outros.

Vamos dar uma olhada num site, por exemplo o Twitter.

Ele naturalmente se divide em componentes:

![](web-components-twitter.svg)

1. Navegação do topo.
2. Informações do usuário.
3. Sugestões de seguir.
4. Formulário de envio.
5. (e também 6, 7) -- mensagens.

Componentes podem ter subcomponentes, por exemplo, mensagens podem ser partes de um componente de nível mais alto, "lista de mensagens". A própria foto clicável do usuário pode ser um componente, e assim por diante.

Como decidimos o que é um componente? Isso vem da intuição, experiência e bom senso. Geralmente é uma entidade visual separada que podemos descrever em termos do que ela faz e como interage com a página. No caso acima, a página tem blocos, cada um desempenhando seu próprio papel, é lógico transformar esses blocos em componentes.

Um componente tem:
- Sua própria classe JavaScript.
- Estrutura DOM, gerenciada exclusivamente por sua classe, código externo não a acessa (princípio de "encapsulamento").
- Estilos CSS, aplicados ao componente.
- API: eventos, métodos de classe etc., para interagir com outros componentes.

Mais uma vez, toda essa coisa de "componente" não é nada especial.

Existem muitos frameworks e metodologias de desenvolvimento para construí-los, cada um com seus próprios recursos extras. Geralmente, classes CSS especiais e convenções são usadas para fornecer essa "sensação de componente" -- escopo de CSS e encapsulamento de DOM.

Os "web components" fornecem capacidades embutidas do navegador para isso, então não precisamos mais emulá-las.

- [Custom elements](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements) -- para definir elementos HTML personalizados.
- [Shadow DOM](https://dom.spec.whatwg.org/#shadow-trees) -- para criar um DOM interno para o componente, escondido dos demais.
- [CSS Scoping](https://drafts.csswg.org/css-scoping/) -- para declarar estilos que só se aplicam dentro do Shadow DOM do componente.
- [Event retargeting](https://dom.spec.whatwg.org/#retarget) e outras coisas menores para fazer componentes personalizados se encaixarem melhor no desenvolvimento.

No próximo capítulo entraremos nos detalhes de "Custom Elements" -- o recurso fundamental e bem suportado dos web components, bom por si só.
