function htmlJogador(jogador) {
  return `
    <div class="container">
    <div class="imagens">
    <h1 id="${jogador.id}">${jogador.nome}</h1>
        <img src="${jogador.imagem}" alt="${jogador.nome}" />
      </div>
      <div class="texto">
        <h2>Resumo</h2>
        <p>${jogador.resumo}</p>
      </div>
      <div class="cards">
        <div>
            <h2>Recordes</h2>
            <ul>
              ${jogador.recordes.map((r) => `<li>${r}</li>`).join("")}
            </ul>
        </div>
        <div>
            <h2>Títulos</h2>
            <ul>
              ${jogador.titulos.map((t) => `<li>${t}</li>`).join("")}
            </ul>
        </div>
      </div>
    </div>
    `;
}

fetch("jogadores.json")
  .then((res) => res.json())
  .then((jogadores) => {
    document.getElementById("Jogadores").innerHTML = jogadores
      .map(htmlJogador)
      .join("");
  });
