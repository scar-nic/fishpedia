let peixes = [];

// Separa cada linha do CSV respeitando vírgulas dentro de aspas
function separarLinhaCSV(linha) {
  const resultado = [];
  let valorAtual = "";
  let dentroDeAspas = false;

  for (let i = 0; i < linha.length; i++) {
    const char = linha[i];

    if (char === '"') {
      if (dentroDeAspas && linha[i + 1] === '"') {
        valorAtual += '"';
        i++;
      } else {
        dentroDeAspas = !dentroDeAspas;
      }
    } else if (char === "," && !dentroDeAspas) {
      resultado.push(valorAtual.trim());
      valorAtual = "";
    } else {
      valorAtual += char;
    }
  }

  resultado.push(valorAtual.trim());
  return resultado;
}

async function carregarCSV() {
  try {
    const resposta = await fetch("base_peixes.csv");
    if (!resposta.ok) {
      throw new Error("Não foi possível carregar o arquivo base_peixes.csv");
    }

    const texto = await resposta.text();
    const linhas = texto.split(/\r?\n/).filter(linha => linha.trim() !== "");

    // Ignora a primeira linha (cabeçalho da planilha) e lê os dados
    peixes = linhas.slice(1).map(linha => {
      const col = separarLinhaCSV(linha);
      return {
        id: col[0] || "",
        nome: col[1] || "",
        cientifico: col[2] || "",
        habitat: col[3] || "",
        tamanho_max_cm: col[8] || "",
        status_iucn: col[9] || "",
        curiosidade: col[10] || "",
        arquivo_arte: col[12] || ""
      };
    }).filter(p => p.nome !== "" && p.arquivo_arte !== "");

    renderizarPeixes(peixes);
  } catch (erro) {
    console.error(erro);
    document.getElementById("grade-peixes").innerHTML =
      "<p>Erro ao carregar os dados dos peixes. Verifique se base_peixes.csv está na mesma pasta do site.</p>";
  }
}

function renderizarPeixes(lista) {
  const grade = document.getElementById("grade-peixes");
  grade.innerHTML = "";

  lista.forEach(peixe => {
    const card = document.createElement("div");
    const status = peixe.status_iucn ? peixe.status_iucn.toUpperCase().trim() : "DD";
    card.className = `card-peixe iucn-${status}`;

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

// Inicia o catálogo lendo o CSV automaticamente
carregarCSV();
