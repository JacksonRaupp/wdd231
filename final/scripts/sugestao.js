import { iniciarMenu } from "./menu.mjs";
import { buscarAtividades, combinaComODia } from "./dados.mjs";
import { criarCartao } from "./cartoes.mjs";

iniciarMenu();

const parametros = new URLSearchParams(window.location.search);

const nome = parametros.get("nome") || "Visitante";
const pessoas = Number(parametros.get("pessoas"));
const orcamento = Number(parametros.get("orcamento"));
const dia = parametros.get("dia") || "Não informado";
const ambiente = parametros.get("ambiente") || "Tanto faz";

const dadosEnviados = [
  ["Nome", nome],
  ["Pessoas", pessoas],
  ["Orçamento por pessoa", `R$ ${orcamento}`],
  ["Dia", dia],
  ["Preferência", ambiente],
];

const resumo = document.querySelector("#resumo");

dadosEnviados.forEach(([rotulo, valor]) => {
  const termo = document.createElement("dt");
  const descricao = document.createElement("dd");
  termo.textContent = rotulo;
  descricao.textContent = valor;
  resumo.append(termo, descricao);
});

const atividades = await buscarAtividades();

const combinam = atividades
  .map((atividade, indice) => ({ atividade, indice }))
  .filter(({ atividade }) =>
    combinaComODia(atividade, dia === "Domingo") &&
    atividade.preco <= orcamento &&
    pessoas >= atividade.pessoasMin &&
    pessoas <= atividade.pessoasMax &&
    (ambiente === "Tanto faz" || atividade.ambiente === ambiente))
  .sort((a, b) => a.atividade.preco - b.atividade.preco);

const total = document.querySelector("#total");
const lista = document.querySelector("#lista-sugestoes");

if (atividades.length === 0) {
  lista.remove();
  total.textContent = "Não foi possível carregar as atividades. Tente novamente mais tarde.";
} else if (combinam.length === 0) {
  lista.remove();
  total.textContent = "Nenhuma atividade combina com esses dados. Tente aumentar o orçamento ou mudar o tamanho do grupo.";
} else {
  total.textContent = `${combinam.length} atividades combinam com o grupo, da mais barata para a mais cara.`;
  lista.innerHTML = combinam
    .map(({ atividade, indice }) => criarCartao(atividade, indice))
    .join("");
}
