export function formatarPreco(preco) {
  return preco === 0 ? "Grátis" : `R$ ${preco}`;
}

export function criarCartao(atividade, indice, comBotao = false) {
  const botao = comBotao
    ? `<button type="button" class="botao" data-indice="${indice}">Ver detalhes</button>`
    : "";

  return `
    <article class="atividade">
      <img src="imagens/${atividade.imagem}" alt="${atividade.nome}" loading="lazy" width="480" height="320">
      <h3>${atividade.nome}</h3>
      <p>${atividade.ambiente}</p>
      <p>${formatarPreco(atividade.preco)} · ${atividade.pessoasMin} a ${atividade.pessoasMax} pessoas</p>
      ${botao}
    </article>`;
}
