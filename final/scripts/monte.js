import { iniciarMenu } from "./menu.mjs";

iniciarMenu();

const campoNome = document.querySelector("#nome");
const chaveNome = "role-nome";

campoNome.value = localStorage.getItem(chaveNome) || "";

document.querySelector("form").addEventListener("submit", () => {
  localStorage.setItem(chaveNome, campoNome.value.trim());
});
