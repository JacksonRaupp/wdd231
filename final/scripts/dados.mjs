export async function buscarAtividades() {
  try {
    const resposta = await fetch("dados/atividades.json");

    if (!resposta.ok) throw new Error("Falha ao carregar");

    return await resposta.json();
  } catch (erro) {
    console.error(erro);
    return [];
  }
}

export function combinaComODia(atividade, ehDomingo) {
  if (ehDomingo) return atividade.quando !== "Fora do domingo";
  return atividade.quando !== "Só domingo";
}
