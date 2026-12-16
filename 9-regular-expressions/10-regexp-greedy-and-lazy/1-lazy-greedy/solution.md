
O resultado é: `match:123 4`.

Primeiro, o lazy `pattern:\d+?` tenta pegar o mínimo de dígitos que puder, mas precisa alcançar o espaço, então pega `match:123`.

Então o segundo `\d+?` pega só um dígito, porque isso já é suficiente.
