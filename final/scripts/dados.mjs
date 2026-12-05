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
