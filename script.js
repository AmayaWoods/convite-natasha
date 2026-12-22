
document.addEventListener("DOMContentLoaded", () => {
  const abertura = document.getElementById("abertura");
  const transicao = document.getElementById("transicao");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  if (!abertura || !transicao || !mapa || !botaoAbrir || !botaoFechar) {
    console.error("Não foi possível localizar todos os elementos do convite.");
    return;
  }

  let temporizador;

  function mostrarTela(tela) {
    abertura.hidden = tela !== abertura;
    transicao.hidden = tela !== transicao;
    mapa.hidden = tela !== mapa;

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ABRIR O MAPA
  botaoAbrir.addEventListener("click", () => {
    clearTimeout(temporizador);

    mostrarTela(transicao);

    temporizador = setTimeout(() => {
      mostrarTela(mapa);
    }, 3500);
  });

  // FECHAR O MAPA
  botaoFechar.addEventListener("click", (evento) => {
    evento.preventDefault();

    clearTimeout(temporizador);

    mostrarTela(abertura);
  });
});
