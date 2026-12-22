
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  const musica = document.getElementById("musica");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const TEMPO_ANIMACAO = 2600;

  let animando = false;
  let temporizador = null;

  function limparTemporizador() {
    if (temporizador !== null) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function pararMusica() {
    musica.pause();
    musica.currentTime = 0;
  }

  function iniciarMusica() {
    musica.volume = 0.45;

    const tentativa = musica.play();

    if (tentativa && typeof tentativa.catch === "function") {
      tentativa.catch(function () {
        // Alguns navegadores podem bloquear a reprodução.
        // O convite continua funcionando normalmente.
      });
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

    pararMusica();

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

    iniciarMusica();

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

    mapa.classList.remove("mapa-aberto", "abrindo");

    mapa.classList.add("preparando-fechamento");

    void mapa.offsetWidth;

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
