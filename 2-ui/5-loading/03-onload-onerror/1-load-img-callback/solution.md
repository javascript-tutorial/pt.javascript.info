
O algoritmo:
1. Crie um `img` para cada source.
2. Adicione `onload/onerror` para cada imagem.
3. Aumente o contador quando `onload` ou `onerror` disparar.
4. Quando o valor do contador for igual à quantidade de sources -- terminamos: `callback()`.
