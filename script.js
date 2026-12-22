
document.addEventListener("DOMContentLoaded", function () {
  const abertura = document.getElementById("abertura");
  const mapa = document.getElementById("mapa");

  const botaoAbrir = document.getElementById("abrir-mapa");
  const botaoFechar = document.getElementById("fechar-mapa");

  const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let temporizadores = [];
  let animando = false;

  const TEMPO_ABERTURA = 1700;
  const TEMPO_PEGADAS = 3200;
  const TEMPO_FECHAMENTO = 1700;

  function limparTemporizadores() {
    temporizadores.forEach(function (temporizador) {
      clearTimeout(temporizador);
    });

    temporizadores = [];
  }

  function agendar(callback, tempo) {
    const temporizador = setTimeout(callback, tempo);
    temporizadores.push(temporizador);
  }

  function mostrarAbertura() {
    limparTemporizadores();

    abertura.hidden = false;
    mapa.hidden = true;

    mapa.classList.remove(
      "ativa",
      "abrindo",
      "fechando",
      "conteudo-revelado",
      "mostrando-pegadas"
    );

    abertura.classList.add("ativa");

    window.scrollTo(0, 0);
  }

  function abrirMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    mapa.hidden = false;
    mapa.classList.add("ativa");

    abertura.hidden = true;
    abertura.classList.remove("ativa");

    mapa.classList.remove(
      "fechando",
      "conteudo-revelado",
      "mostrando-pegadas"
    );

    window.scrollTo(0, 0);

    if (movimentoReduzido.matches) {
      mapa.classList.add("conteudo-revelado");
      animando = false;
      return;
    }

    void mapa.offsetWidth;

    mapa.classList.add("abrindo");

    agendar(function () {
      mapa.classList.remove("abrindo");
      mapa.classList.add("mostrando-pegadas");
    }, TEMPO_ABERTURA);

    agendar(function () {
      mapa.classList.remove("mostrando-pegadas");
      mapa.classList.add("conteudo-revelado");
      animando = false;
    }, TEMPO_ABERTURA + TEMPO_PEGADAS);
  }

  function fecharMapa() {
    if (animando) return;

    animando = true;
    limparTemporizadores();

    if (movimentoReduzido.matches) {
      mostrarAbertura();
      animando = false;
      return;
    }

    mapa.classList.remove(
      "conteudo-revelado",
      "mostrando-pegadas",
      "abrindo"
    );

    void mapa.offsetWidth;

    mapa.classList.add("fechando");

    agendar(function () {
      mostrarAbertura();
      animando = false;
    }, TEMPO_FECHAMENTO);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  mostrarAbertura();
});
