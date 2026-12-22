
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
    temporizadores.forEach(clearTimeout);
    temporizadores = [];
  }

  function agendar(callback, tempo) {
    const temporizador = setTimeout(callback, tempo);
    temporizadores.push(temporizador);
  }

  function mostrarAbertura() {
    abertura.hidden = false;
    abertura.classList.add("ativa");

    mapa.hidden = true;
    mapa.classList.remove("ativa");
    mapa.classList.remove(
      "abrindo",
      "fechando",
      "conteudo-revelado",
      "mostrando-pegadas"
    );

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

    // Reinicia a animação da capa.
    void mapa.offsetWidth;

    if (movimentoReduzido.matches) {
      mapa.classList.add("conteudo-revelado");
      animando = false;
      return;
    }

    // Desdobra a imagem do mapa fechado.
    mapa.classList.add("abrindo");

    // Depois da abertura, as pegadas percorrem o mapa.
    agendar(function () {
      mapa.classList.remove("abrindo");
      mapa.classList.add("mostrando-pegadas");
    }, TEMPO_ABERTURA);

    // Revela o convite depois do percurso das pegadas.
    agendar(function () {
      mapa.classList.remove("mostrando-pegadas");
      mapa.classList.add("conteudo-revelado");
      animando = false;
    }, TEMPO_ABERTURA + TEMPO_PEGADAS);

    window.scrollTo(0, 0);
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

    // Primeiro desaparecem as informações e as pegadas.
    mapa.classList.remove(
      "conteudo-revelado",
      "mostrando-pegadas",
      "abrindo"
    );

    // Reinicia a camada para executar a animação inversa.
    void mapa.offsetWidth;

    // O mapa fechado volta a aparecer.
    mapa.classList.add("fechando");

    agendar(function () {
      mostrarAbertura();
      animando = false;
    }, TEMPO_FECHAMENTO);

    window.scrollTo(0, 0);
  }

  botaoAbrir.addEventListener("click", abrirMapa);
  botaoFechar.addEventListener("click", fecharMapa);

  // O convite sempre começa fechado.
  mostrarAbertura();
});
