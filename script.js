
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const mapa = document.getElementById("mapa");
  const animacao = document.getElementById("animacao-abertura");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  const trilha = document.getElementById("trilha-sonora");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const TEMPO_ANIMACAO = movimentoReduzido.matches ? 50 : 3550;
  const TEMPO_DESAPARECER = movimentoReduzido.matches ? 0 : 450;

  let animando = false;
  let temporizador = null;
  let temporizadorFinal = null;

  function limparTemporizadores() {
    clearTimeout(temporizador);
    clearTimeout(temporizadorFinal);

    temporizador = null;
    temporizadorFinal = null;
  }

  function iniciarMusica() {
    if (!trilha) return;

    trilha.volume = 0.45;

    const reproducao = trilha.play();

    if (reproducao && typeof reproducao.catch === "function") {
      reproducao.catch(function () {
        // O navegador pode bloquear a reprodução automática.
      });
    }
  }

  function prepararAnimacao() {
    limparTemporizadores();

    animacao.hidden = false;

    animacao.classList.remove(
      "abrindo",
      "fechando",
      "estado-aberto",
      "concluida"
    );

    void animacao.offsetWidth;
  }

  function finalizarAbertura() {
    animacao.classList.remove("abrindo");
    animacao.classList.add("concluida");

    temporizadorFinal = setTimeout(function () {
      animacao.hidden = true;

      animacao.classList.remove(
        "concluida",
        "abrindo",
        "fechando",
        "estado-aberto"
      );

      animando = false;
      temporizadorFinal = null;
    }, TEMPO_DESAPARECER);
  }

  function abrirMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    // O convite aparece por baixo da capa animada.
    mapa.hidden = false;
    abertura.hidden = true;

    window.scrollTo(0, 0);

    // A música começa no clique do usuário.
    iniciarMusica();

    if (movimentoReduzido.matches) {
      animacao.hidden = true;
      animando = false;
      return;
    }

    prepararAnimacao();

    // As duas metades começam fechadas, no centro.
    animacao.classList.add("abrindo");

    temporizador = setTimeout(function () {
      finalizarAbertura();
      temporizador = null;
    }, TEMPO_ANIMACAO);
  }

  function finalizarFechamento() {
    animacao.classList.add("concluida");

    temporizadorFinal = setTimeout(function () {
      animacao.hidden = true;

      animacao.classList.remove(
        "concluida",
        "abrindo",
        "fechando",
        "estado-aberto"
      );

      mapa.hidden = true;
      abertura.hidden = false;

      window.scrollTo(0, 0);

      if (trilha) {
        trilha.pause();
        trilha.currentTime = 0;
      }

      animando = false;
      temporizadorFinal = null;
    }, TEMPO_DESAPARECER);
  }

  function fecharMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    if (movimentoReduzido.matches) {
      mapa.hidden = true;
      abertura.hidden = false;

      if (trilha) {
        trilha.pause();
        trilha.currentTime = 0;
      }

      window.scrollTo(0, 0);
      animando = false;
      return;
    }

    prepararAnimacao();

    // Posiciona as metades na posição aberta.
    animacao.classList.add("estado-aberto");

    void animacao.offsetWidth;

    // As metades voltam das extremidades para o centro.
    animacao.classList.remove("estado-aberto");
    animacao.classList.add("fechando");

    temporizador = setTimeout(function () {
      finalizarFechamento();
      temporizador = null;
    }, TEMPO_ANIMACAO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  // O site sempre começa com o mapa fechado.
  mapa.hidden = true;
  animacao.hidden = true;
  abertura.hidden = false;

  animando = false;
});
