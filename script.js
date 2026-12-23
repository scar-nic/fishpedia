const peixes = [
  {
    id: "001",
    nome: "Peixe-palhaço",
    cientifico: "Amphiprion ocellaris",
    habitat: "Água salgada",
    tamanho_max_cm: 11,
    status_iucn: "LC",
    curiosidade: "Vive em simbiose com anêmonas-do-mar, que oferecem proteção contra predadores.",
    arquivo_arte: "001_peixe_palhaco.png"
  },
  {
    id: "002",
    nome: "Neon-cardinal",
    cientifico: "Paracheirodon axelrodi",
    habitat: "Água doce",
    tamanho_max_cm: 5,
    status_iucn: "LC",
    curiosidade: "Famoso por suas faixas azul elétrico e vermelha vibrantes em rios de águas escuras.",
    arquivo_arte: "002_neon_cardinal.png"
  }
];

function renderizarPeixes(lista) {
  const grade = document.getElementById("grade-peixes");
  grade.innerHTML = "";

  lista.forEach(peixe => {
    const card = document.createElement("div");
    card.className = "card-peixe";

    card.innerHTML = `
      <img src="artes/${peixe.arquivo_arte}" alt="${peixe.nome}">
      <h2>${peixe.nome}</h2>
      <p class="cientifico">${peixe.cientifico}</p>
      <p class="info"><strong>Habitat:</strong> ${peixe.habitat}</p>
      <p class="info"><strong>Tamanho máx.:</strong> ${peixe.tamanho_max_cm} cm</p>
      <p class="info">${peixe.curiosidade}</p>
      <span class="badge">IUCN: ${peixe.status_iucn}</span>
    `;

    grade.appendChild(card);
  });
}

function filtrar(habitat) {
  if (habitat === "Todos") {
    renderizarPeixes(peixes);
  } else {
    const filtrados = peixes.filter(p => p.habitat === habitat);
    renderizarPeixes(filtrados);
  }
}

// Mostra todos os peixes ao abrir a página
renderizarPeixes(peixes);