const chave = "1546c6449c5f50b2ed070a37c466ac66";
const local = "lat=-15.60&lon=-56.10&units=metric&lang=pt_br";
const urlAgora = `https://api.openweathermap.org/data/2.5/weather?${local}&appid=${chave}`;
const urlPrevisao = `https://api.openweathermap.org/data/2.5/forecast?${local}&appid=${chave}`;

const climasDeChuva = ["Rain", "Drizzle", "Thunderstorm"];
const ordemDeGravidade = ["01", "02", "03", "04", "50", "13", "10", "09", "11"];

function gravidade(clima) {
  return ordemDeGravidade.indexOf(clima.icon.slice(0, 2));
}

function criarIcone(clima, tamanho) {
  return `<img src="https://openweathermap.org/img/wn/${clima.icon}@2x.png" alt="${clima.description}" width="${tamanho}" height="${tamanho}">`;
}

function dataLocal(segundos) {
  return new Date(segundos * 1000).toLocaleDateString("pt-BR", {
    timeZone: "America/Cuiaba",
    weekday: "long",
    day: "numeric",
  });
}

function criarDica(agora) {
  if (climasDeChuva.includes(agora.weather[0].main)) {
    return "Dia de chuva: melhor um rolê em local fechado, como boliche, escape room ou karaokê.";
  }
  if (agora.main.temp >= 35) {
    return "Calor forte: prefira banho de rio ou atividades com sombra e muita água.";
  }
  return "Tempo bom para atividades ao ar livre.";
}

function resumirDias(lista) {
  const hoje = dataLocal(Date.now() / 1000);
  const dias = {};

  lista.forEach((item) => {
    const dia = dataLocal(item.dt);
    if (dia === hoje) return;

    const clima = { ...item.weather[0], icon: item.weather[0].icon.replace("n", "d") };
    dias[dia] ??= { dia, maxima: -Infinity, chuva: 0, clima };
    if (gravidade(clima) > gravidade(dias[dia].clima)) dias[dia].clima = clima;
    dias[dia].maxima = Math.max(dias[dia].maxima, item.main.temp_max);
    dias[dia].chuva = Math.max(dias[dia].chuva, item.pop);
  });

  return Object.values(dias).slice(0, 3);
}

export async function mostrarTempo() {
  const temperatura = document.querySelector("#temperatura");
  const condicao = document.querySelector("#condicao");
  const dica = document.querySelector("#dica-tempo");
  const previsao = document.querySelector("#previsao");

  try {
    const [respostaAgora, respostaPrevisao] = await Promise.all([fetch(urlAgora), fetch(urlPrevisao)]);
    if (!respostaAgora.ok || !respostaPrevisao.ok) throw new Error("Falha ao buscar o tempo");

    const agora = await respostaAgora.json();
    const futuro = await respostaPrevisao.json();

    temperatura.innerHTML = `${criarIcone(agora.weather[0], 80)} ${Math.round(agora.main.temp)}°C`;
    condicao.textContent = `Agora: ${agora.weather[0].description}, umidade de ${agora.main.humidity}%`;
    dica.textContent = criarDica(agora);

    previsao.innerHTML = resumirDias(futuro.list)
      .map((dia) => `
        <li>
          <span class="dia">${criarIcone(dia.clima, 40)} ${dia.dia}</span>
          <span>máx. ${Math.round(dia.maxima)}°C · chuva ${Math.round(dia.chuva * 100)}%</span>
        </li>`)
      .join("");
  } catch (erro) {
    console.error(erro);
    temperatura.textContent = "--";
    condicao.textContent = "Não foi possível carregar o tempo agora.";
  }
}
