
const abertura = document.getElementById("abertura");
const transicao = document.getElementById("transicao");
const mapa = document.getElementById("mapa");

const botaoAbrir = document.getElementById("abrir-mapa");
const botaoFechar = document.getElementById("fechar-mapa");

let temporizador;

// Abrir o mapa
botaoAbrir.addEventListener("click", () => {
  abertura.hidden = true;
  mapa.hidden = true;
  transicao.hidden = false;

  // Aguarda as pegadas percorrerem o mapa
  temporizador = setTimeout(() => {
    transicao.hidden = true;
    mapa.hidden = false;
  }, 2800);
});

// Fechar o mapa
botaoFechar.addEventListener("click", () => {
  clearTimeout(temporizador);

  mapa.hidden = true;
  transicao.hidden = true;
  abertura.hidden = false;

  // Volta ao início da página
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
