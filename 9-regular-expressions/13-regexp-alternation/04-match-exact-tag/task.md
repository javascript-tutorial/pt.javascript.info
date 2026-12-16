# Encontre a tag completa

Escreva uma regexp para encontrar a tag `<style...>`. Ela deve corresponder à tag completa: pode não ter atributos `<style>` ou ter vários deles `<style type="..." id="...">`.

...Mas a regexp não deve corresponder a `<styler>`!

Por exemplo:

```js
let regexp = /sua regexp/g;

alert( '<style> <styler> <style test="...">'.match(regexp) ); // <style>, <style test="...">
```
