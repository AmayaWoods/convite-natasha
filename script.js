
const abertura = document.getElementById("abertura");
const mapa = document.getElementById("mapa");
const botaoAbrir = document.getElementById("abrir-mapa");
const informacoes = document.getElementById("informacoes");

botaoAbrir.addEventListener("click", () => {
  abertura.hidden = true;
  mapa.hidden = false;
});

const detalhes = {
  aniversario: `
    <h2>Uma nova aventura!</h2>
    <p>Natasha Agostini</p>
    <p>24 anos de histórias e magia!</p>
  `,

  data: `
    <h2>Marque no calendário</h2>
    <p>23 de fevereiro de 2027</p>
    <p>O horário será revelado em breve...</p>
  `,

  local: `
    <h2>Local da celebração</h2>
    <p>Associação Atlética da Mueller</p>
    <p>Rua Blumenau, 255 - Centro</p>
    <p>Timbó - SC</p>
    <a href="https://www.google.com/maps/search/?api=1&query=Rua+Blumenau+255+Timb%C3%B3+SC"
       target="_blank" rel="noopener noreferrer">
       Ver localização no mapa
    </a>
  `,

  rsvp: `
    <h2>Os preparativos estão em andamento!</h2>
    <p>Em breve teremos as informações para confirmação de presença.</p>
    <p>Não desapareça do mapa!</p>
  `
};

document.querySelectorAll("#pontos-mapa button").forEach(botao => {
  botao.addEventListener("click", () => {
    const informacao = botao.dataset.info;
    informacoes.innerHTML = detalhes[informacao];
  });
});
