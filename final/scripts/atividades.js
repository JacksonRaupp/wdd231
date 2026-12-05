import { iniciarMenu } from "./menu.mjs";
import { buscarAtividades, combinaComODia } from "./dados.mjs";
import { criarCartao, formatarPreco } from "./cartoes.mjs";

iniciarMenu();
const atividades = await buscarAtividades();

const filtros = ["Todas", "Ao ar livre", "Local fechado", "Dia do Senhor"];
const chaveFiltro = "role-filtro";

const areaFiltros = document.querySelector("#filtros");
const total = document.querySelector("#total");
const lista = document.querySelector("#lista-atividades");
const modal = document.querySelector("#detalhes");
const conteudoModal = document.querySelector("#detalhes-conteudo");

let filtroAtual = localStorage.getItem(chaveFiltro) || "Todas";

function mostrarFiltros() {
  areaFiltros.innerHTML = filtros
    .map((filtro) => `
      <button type="button" data-filtro="${filtro}" aria-pressed="${filtro === filtroAtual}">
        ${filtro}
      </button>`)
    .join("");
}

function mostrarAtividades() {
  const filtradas = atividades
    .map((atividade, indice) => ({ atividade, indice }))
    .filter(({ atividade }) => {
      if (filtroAtual === "Todas") return true;
      if (filtroAtual === "Dia do Senhor") return combinaComODia(atividade, true);
      return atividade.ambiente === filtroAtual;
    });

  total.textContent = `${filtradas.length} atividades`;
  lista.innerHTML = filtradas
    .map(({ atividade, indice }) => criarCartao(atividade, indice, true))
    .join("");
}

function abrirDetalhes(atividade) {
  conteudoModal.innerHTML = `
    <h2 id="detalhes-titulo">${atividade.nome}</h2>
    <p>${atividade.descricao}</p>
    <ul>
      <li><strong>Onde:</strong> ${atividade.onde}</li>
      <li><strong>Ambiente:</strong> ${atividade.ambiente}</li>
      <li><strong>Preço por pessoa:</strong> ${formatarPreco(atividade.preco)}</li>
      <li><strong>Grupo:</strong> ${atividade.pessoasMin} a ${atividade.pessoasMax} pessoas</li>
      <li><strong>Duração:</strong> ${atividade.duracao}</li>
      <li><strong>Quando:</strong> ${atividade.quando}</li>
    </ul>
  `;
  modal.showModal();
}

if (atividades.length === 0) {
  lista.innerHTML = "<p>Não foi possível carregar as atividades. Tente novamente mais tarde.</p>";
} else {
  mostrarFiltros();
  mostrarAtividades();
}

areaFiltros.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  filtroAtual = botao.dataset.filtro;
  localStorage.setItem(chaveFiltro, filtroAtual);
  mostrarFiltros();
  mostrarAtividades();
});

lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-indice]");
  if (!botao) return;

  abrirDetalhes(atividades[botao.dataset.indice]);
});

document.querySelector("#fechar").addEventListener("click", () => {
  modal.close();
});
