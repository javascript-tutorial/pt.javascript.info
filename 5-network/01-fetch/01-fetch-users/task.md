# Buscar usuários do GitHub

Crie uma função assíncrona `getUsers(names)`, que recebe um array de logins do GitHub, busca os usuários do GitHub e retorna um array de usuários do GitHub.

A URL do GitHub com informações do usuário para o `USERNAME` dado é: `https://api.github.com/users/USERNAME`.

Há um exemplo de teste na sandbox.

Detalhes importantes:

1. Deve haver uma requisição `fetch` por usuário.
2. As requisições não devem esperar umas pelas outras. Para que os dados cheguem o mais rápido possível.
3. Se qualquer requisição falhar, ou se não houver tal usuário, a função deve retornar `null` no array resultante.
