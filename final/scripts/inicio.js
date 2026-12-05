import { iniciarMenu } from "./menu.mjs";
import { buscarAtividades } from "./dados.mjs";

iniciarMenu();
const atividades = await buscarAtividades();

function criarCartao(atividade) {
  const preco = atividade.preco === 0 ? "Grátis" : `R$ ${atividade.preco}`;

  return `
    <article class="atividade">
      <img src="imagens/${atividade.imagem}" alt="${atividade.nome}" loading="lazy" width="480" height="320">
      <h3>${atividade.nome}</h3>
      <p>${atividade.ambiente}</p>
      <p>${preco} · ${atividade.pessoasMin} a ${atividade.pessoasMax} pessoas</p>
    </article>`;
}

document.querySelector("#lista-inicio").innerHTML = atividades
  .slice(0, 6)
  .map(criarCartao)
  .join("");

const sorteada = atividades[Math.floor(Math.random() * atividades.length)];
document.querySelector("#atividade-destaque").innerHTML = `
  <img src="imagens/${sorteada.imagem}" alt="${sorteada.nome}" width="480" height="320">
  <div>
    <h3>${sorteada.nome}</h3>
    <p>${sorteada.descricao}</p>
    <p>${sorteada.onde}</p>
  </div>
`;
