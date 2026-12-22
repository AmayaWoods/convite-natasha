
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const TEMPO_ANIMACAO = 1400;

  let animando = false;
  let temporizador = null;

  function limparTemporizador() {
    if (temporizador !== null) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function voltarParaCapa() {
    limparTemporizador();

    mapa.hidden = true;
    mapa.classList.remove("abrindo", "fechando");

    abertura.hidden = false;
    window.scrollTo(0, 0);

    animando = false;
  }

  function abrirMapa() {
    if (animando) return;

    animando = true;
    limparTemporizador();

    abertura.hidden = true;
    mapa.hidden = false;

    window.scrollTo(0, 0);

    if (movimentoReduzido.matches) {
      mapa.classList.remove("abrindo", "fechando");
      animando = false;
      return;
    }

    mapa.classList.remove("fechando");
    void mapa.offsetWidth;

    mapa.classList.add("abrindo");

    temporizador = setTimeout(function () {
      mapa.classList.remove("abrindo");
      animando = false;
      temporizador = null;
    }, TEMPO_ANIMACAO);
  }

  function fecharMapa() {
    if (animando) return;

    animando = true;
    limparTemporizador();

    if (movimentoReduzido.matches) {
      voltarParaCapa();
      return;
    }

    mapa.classList.remove("abrindo");
    void mapa.offsetWidth;

    mapa.classList.add("fechando");

    temporizador = setTimeout(function () {
      voltarParaCapa();
    }, TEMPO_ANIMACAO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  // O convite sempre começa com a capa fechada.
  voltarParaCapa();
});
