
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const transicao = document.getElementById("transicao");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  let temporizador = null;

  function mostrarTela(telaEscolhida) {
    const telas = [abertura, transicao, mapa];

    telas.forEach(function (tela) {
      const deveMostrar = tela === telaEscolhida;

      tela.hidden = !deveMostrar;
      tela.classList.toggle("ativa", deveMostrar);
      tela.setAttribute("aria-hidden", String(!deveMostrar));
    });

    window.scrollTo(0, 0);
  }

  function abrirMapa() {
    clearTimeout(temporizador);

    mostrarTela(transicao);

    temporizador = setTimeout(function () {
      mostrarTela(mapa);
      temporizador = null;
    }, 3000);
  }

  function fecharMapa() {
    clearTimeout(temporizador);
    temporizador = null;

    mostrarTela(abertura);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  // Garante que o site sempre comece na tela inicial.
  mostrarTela(abertura);
});
