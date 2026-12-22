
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

    mapa.classList.remove(
      "abrindo",
      "fechando",
      "mapa-aberto",
      "preparando-fechamento"
    );

    mapa.hidden = true;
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
      mapa.classList.add("mapa-aberto");
      animando = false;
      return;
    }

    mapa.classList.remove(
      "mapa-aberto",
      "fechando",
      "preparando-fechamento"
    );

    void mapa.offsetWidth;

    mapa.classList.add("abrindo");

    temporizador = setTimeout(function () {
      mapa.classList.remove("abrindo");

      // Mantém o convite aberto e esconde a capa.
      mapa.classList.add("mapa-aberto");

      temporizador = null;
      animando = false;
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

    // Prepara os painéis na posição totalmente aberta.
    mapa.classList.remove("mapa-aberto", "abrindo");
    mapa.classList.add("preparando-fechamento");

    void mapa.offsetWidth;

    // Agora os painéis retornam ao centro.
    mapa.classList.remove("preparando-fechamento");
    mapa.classList.add("fechando");

    temporizador = setTimeout(function () {
      voltarParaCapa();
    }, TEMPO_ANIMACAO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  voltarParaCapa();
});
