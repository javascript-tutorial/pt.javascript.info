importance: 5

---

# Editar TD ao clicar

Torne as células de uma tabela editáveis ao clicar.

- Ao clicar -- a célula deve se tornar "editável" (uma textarea aparece dentro dela), podemos mudar o HTML. Não deve haver redimensionamento, toda a geometria deve permanecer igual.
- Os botões OK e CANCEL aparecem abaixo da célula para finalizar/cancelar a edição.
- Apenas uma célula pode estar editável em um dado momento. Enquanto um `<td>` está em "modo de edição", cliques em outras células são ignorados.
- A tabela pode ter muitas células. Use delegação de eventos.

The demo:

[iframe src="solution" height=400]
