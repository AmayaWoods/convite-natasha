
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

  const TEMPO_ANIMACAO = 3550;
  const TEMPO_DESAPARECER = 450;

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

  function esconderAnimacao() {
    animacao.hidden = true;

    animacao.classList.remove(
      "concluida",
      "abrindo",
      "fechando",
      "estado-aberto"
    );

    animando = false;
    temporizadorFinal = null;
  }

  function mostrarConvite() {
    mapa.hidden = false;

    // Garante que o navegador registre a opacidade inicial.
    mapa.classList.remove("aparecendo");
    void mapa.offsetWidth;

    // Inicia o fade-in.
    mapa.classList.add("aparecendo");
  }

  function abrirMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    // O convite permanece escondido durante toda a animação.
    mapa.hidden = true;
    mapa.classList.remove("aparecendo");

    abertura.hidden = true;

    window.scrollTo(0, 0);

    iniciarMusica();

    if (movimentoReduzido.matches) {
      animacao.hidden = true;

      mostrarConvite();

      animando = false;
      return;
    }

    prepararAnimacao();

    // As portas abrem para fora.
    animacao.classList.add("abrindo");

    temporizador = setTimeout(function () {
      // O convite só aparece depois que as portas terminam de abrir.
      mostrarConvite();

      // A animação desaparece enquanto o convite surge.
      animacao.classList.remove("abrindo");
      animacao.classList.add("concluida");

      temporizadorFinal = setTimeout(
        esconderAnimacao,
        TEMPO_DESAPARECER
      );

      temporizador = null;
    }, TEMPO_ANIMACAO);
  }

  function finalizarFechamento() {
    // Esconde o convite e prepara a capa inicial atrás das portas.
    mapa.hidden = true;
    mapa.classList.remove("aparecendo");

    abertura.hidden = false;

    window.scrollTo(0, 0);

    if (trilha) {
      trilha.pause();
      trilha.currentTime = 0;
    }

    animacao.classList.remove("fechando");
    animacao.classList.add("concluida");

    temporizadorFinal = setTimeout(
      esconderAnimacao,
      TEMPO_DESAPARECER
    );
  }

  function fecharMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    if (movimentoReduzido.matches) {
      mapa.hidden = true;
      mapa.classList.remove("aparecendo");

      abertura.hidden = false;
      animacao.hidden = true;

      if (trilha) {
        trilha.pause();
        trilha.currentTime = 0;
      }

      window.scrollTo(0, 0);

      animando = false;
      return;
    }

    prepararAnimacao();

    // Começa com as portas totalmente abertas.
    animacao.classList.add("estado-aberto");

    void animacao.offsetWidth;

    // As portas voltam das extremidades para o centro.
    animacao.classList.remove("estado-aberto");
    animacao.classList.add("fechando");

    temporizador = setTimeout(function () {
      finalizarFechamento();
      temporizador = null;
    }, TEMPO_ANIMACAO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  // Estado inicial.
  mapa.hidden = true;
  mapa.classList.remove("aparecendo");

  animacao.hidden = true;
  abertura.hidden = false;

  animando = false;
});
