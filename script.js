
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#211a16">
  <meta name="description" content="Você está convidado para uma noite mágica.">
  <title>Natasha | 24 anos</title>

  <link rel="stylesheet" href="style.css?v=3">
  <script src="script.js?v=3" defer></script>
</head>

<body>
  <main id="convite">

    <section id="abertura" class="tela abertura ativa">
      <div class="conteudo-abertura">
        <p class="pequeno-titulo">O mapa guarda um segredo...</p>

        <p class="frase-abertura">
          Juro solenemente não fazer nada de bom.
        </p>

        <button id="abrir-mapa" class="botao-magico" type="button">
          Revelar o mapa
        </button>

        <p class="instrucao">
          Toque para descobrir o que está escondido...
        </p>
      </div>
    </section>

    <section id="transicao" class="tela transicao" hidden>
      <div class="pergaminho-transicao">
        <p>Localizando uma nova aventura...</p>

        <div class="trilha-pegadas" aria-hidden="true">
          <span>👣</span>
          <span>👣</span>
          <span>👣</span>
          <span>👣</span>
          <span>👣</span>
        </div>
      </div>
    </section>

    <section id="mapa" class="tela convite-principal" hidden>
      <div class="pergaminho">

        <header class="cabecalho-convite">
          <p class="identificacao">Uma mensagem especial foi encontrada...</p>

          <h1>Você está convidado!</h1>

          <div class="divisor-decorativo">✦ ───────── ✦</div>

          <p class="apresentacao">Para celebrar os</p>
          <h2 class="idade">24 anos de</h2>
          <h2 class="nome-aniversariante">Natasha Agostini</h2>
        </header>

        <div class="ilustracao-mapa" aria-hidden="true">
          <p>✦ Uma jornada especial nos aguarda ✦</p>
          <span>✧ ── ✦ ── ✧</span>
        </div>

        <section class="detalhes-festa">
          <div class="detalhe">
            <span class="simbolo">✦</span>
            <h3>Data</h3>
            <p>23 de fevereiro de 2027</p>
          </div>

          <div class="detalhe">
            <span class="simbolo">✦</span>
            <h3>Horário</h3>
            <p>A confirmar...</p>
          </div>

          <div class="detalhe">
            <span class="simbolo">✦</span>
            <h3>Local</h3>
            <p>Associação Atlética da Mueller</p>
            <p>Rua Blumenau, 255</p>
            <p>Centro — Timbó, SC</p>

            <a
              class="link-localizacao"
              href="https://www.google.com/maps/search/?api=1&query=Rua+Blumenau+255+Timb%C3%B3+SC"
              target="_blank"
              rel="noopener noreferrer"
            >
              Encontrar no mapa
            </a>
          </div>
        </section>

        <footer class="rodape-convite">
          <p>
            Prepare-se para uma noite de magia,
            amizade e boas histórias.
          </p>

          <p class="frase-final">Esperamos você!</p>

          <button id="fechar-mapa" class="botao-fechar" type="button">
            Malfeito, feito!
          </button>
        </footer>

      </div>
    </section>

  </main>
</body>
</html>
