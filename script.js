
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  const audio = document.getElementById("tema-harry-potter");
  const botaoMusica = document.getElementById("controle-musica");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // Deve ser igual à duração definida no CSS.
  const TEMPO_ANIMACAO = 4000;

  let animando = false;
  let temporizador = null;
  let musicaTocando = false;

  function limparTemporizador() {
    if (temporizador !== null) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function atualizarBotaoMusica() {
    if (musicaTocando) {
      botaoMusica.textContent = "Pausar música";
      botaoMusica.setAttribute("aria-pressed", "true");
    } else {
      botaoMusica.textContent = "Tocar música";
      botaoMusica.setAttribute("aria-pressed", "false");
    }
  }

  function tocarMusica() {
    if (!audio) return;

    const tentativa = audio.play();

    if (tentativa !== undefined) {
      tentativa
        .then(function () {
          musicaTocando = true;
          atualizarBotaoMusica();
        })
        .catch(function () {
          musicaTocando = false;
          atualizarBotaoMusica();
        });
    }
  }

  function pausarMusica() {
    if (!audio) return;

    audio.pause();
    musicaTocando = false;
    atualizarBotaoMusica();
  }

  function alternarMusica() {
    if (audio.paused) {
      tocarMusica();
    } else {
      pausarMusica();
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

    pausarMusica();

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

    // A música começa após o toque no botão.
    tocarMusica();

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

    // Primeiro posiciona as capas como se estivessem abertas.
    mapa.classList.remove("mapa-aberto", "abrindo");
    mapa.classList.add("preparando-fechamento");

    // Garante que o navegador aplique a posição antes de animar.
    void mapa.offsetWidth;

    // As duas metades retornam das laterais para o centro.
    mapa.classList.remove("preparando-fechamento");
    mapa.classList.add("fechando");

    temporizador = setTimeout(function () {
      voltarParaCapa();
    }, TEMPO_ANIMACAO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);
  botaoMusica.addEventListener("click", alternarMusica);

  audio.addEventListener("ended", function () {
    musicaTocando = false;
    atualizarBotaoMusica();
  });

  voltarParaCapa();
});
