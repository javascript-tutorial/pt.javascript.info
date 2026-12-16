importance: 5

---

# Página infinita

Crie uma página infinita. Quando um visitante rolar até o fim, ela adiciona automaticamente a data e hora atuais ao texto (para que o visitante possa rolar mais).

Como esta:

[iframe src="solution" height=200]

Observe duas características importantes da rolagem:

1. **A rolagem é "elástica".** Podemos rolar um pouco além do início ou fim do documento em alguns navegadores/dispositivos (um espaço vazio abaixo é mostrado, e então o documento automaticamente "volta" ao normal).
2. **A rolagem é imprecisa.** Quando rolamos até o fim da página, podemos na verdade estar algo como 0-50px longe do fim real do documento.

Então, "rolar até o fim" deve significar que o visitante está a não mais do que 100px do fim do documento.

P.S. Na vida real, talvez queiramos mostrar "mais mensagens" ou "mais produtos".
