import { iniciarMenu } from "./menu.mjs";
import { buscarAtividades } from "./dados.mjs";
import { criarCartao, formatarPreco } from "./cartoes.mjs";
import { mostrarTempo } from "./tempo.mjs";

iniciarMenu();
mostrarTempo();
const atividades = await buscarAtividades();

const lista = document.querySelector("#lista-inicio");
const destaque = document.querySelector("#atividade-destaque");

if (atividades.length === 0) {
  lista.innerHTML = "<p>Não foi possível carregar as atividades. Tente novamente mais tarde.</p>";
} else {
  lista.innerHTML = atividades
    .slice(0, 6)
    .map((atividade, indice) => criarCartao(atividade, indice))
    .join("");

  const sorteada = atividades[Math.floor(Math.random() * atividades.length)];
  destaque.innerHTML = `
    <img src="imagens/${sorteada.imagem}" alt="${sorteada.nome}" width="480" height="320">
    <div>
      <h3>${sorteada.nome}</h3>
      <p>${sorteada.descricao}</p>
      <p><strong>Onde:</strong> ${sorteada.onde}</p>
      <p><strong>Preço:</strong> ${formatarPreco(sorteada.preco)} por pessoa</p>
      <p><strong>Grupo:</strong> ${sorteada.pessoasMin} a ${sorteada.pessoasMax} pessoas · ${sorteada.duracao}</p>
    </div>
  `;
}
