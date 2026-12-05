export function iniciarMenu() {
  const botao = document.querySelector("#botao-menu");
  const menu = document.querySelector("#menu");

  botao.addEventListener("click", () => {
    menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", menu.classList.contains("aberto"));
  });
}
