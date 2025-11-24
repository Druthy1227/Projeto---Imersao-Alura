// Variável global para armazenar todos os dados dos pilotos após o carregamento inicial
let todosOsPilotos = [];
let todasAsPistas = [];

// Mapeia a nacionalidade do JSON para o código do país (ISO 3166-1 alpha-2)
const nationalityToCountryCode = {
    "Brasileiro": "BR",
    "Alemão": "DE",
    "Britânico": "GB",
    "Argentino": "AR",
    "Francês": "FR",
    "Holandês": "NL",
    "Austríaco": "AT",
    "Espanhol": "ES",
    "Finlandês": "FI",
    "Italiano": "IT",
    "Canadense": "CA",
    "Monegasco": "MC",
    "Australiano": "AU",
    "Mexicano": "MX",
    "Tailandês": "TH",
    "Japonês": "JP",
    // Adicionando países das pistas (alguns são repetidos, o que não tem problema)
    "Itália": "IT",
    "Mônaco": "MC",
    "Reino Unido": "GB",
    "Bélgica": "BE",
    "Brasil": "BR",
    "Japão": "JP",
    "Austrália": "AU",
    "China": "CN",
    "Bahrain": "BH",
    "Arábia Saudita": "SA",
    "EUA": "US",
    "Espanha": "ES",
    "Canadá": "CA",
    "Áustria": "AT",
    "Hungria": "HU",
    "Holanda": "NL",
    "Azerbaijão": "AZ",
    "Cingapura": "SG",
    "México": "MX",
    "Catar": "QA",
    "Abu Dhabi": "AE",
    "Alemanha": "DE",
    "Portugal": "PT",
    "França": "FR",
    "Malásia": "MY",
    "África do Sul": "ZA"
};

// Função principal que é chamada pelo botão "Buscar"
function iniciarBusca() {
    // Pega o elemento do input de busca e o termo digitado, convertendo para minúsculas
    const searchInput = document.getElementById("search-input");
    const termoBusca = searchInput.value.toLowerCase();

    // Filtra o array 'todosOsPilotos'
    const dadosFiltrados = todosOsPilotos.filter(piloto => {
        // Verifica se o termo de busca está presente no nome, descrição, equipe ou nacionalidade do piloto
        return (
            piloto.nome.toLowerCase().includes(termoBusca) ||
            piloto.descricao.toLowerCase().includes(termoBusca) ||
            piloto.equipe.toLowerCase().includes(termoBusca) ||
            piloto.nacionalidade.toLowerCase().includes(termoBusca)
        );
    });

    // Renderiza os cards com os dados que passaram no filtro
    renderizarCards(dadosFiltrados);
}

// Função para ordenar os pilotos exibidos
function ordenarPilotos(criterio) {
    // Pega o termo de busca atual para manter o filtro
    const termoBusca = document.getElementById("search-input").value.toLowerCase();
    let dadosParaOrdenar = todosOsPilotos.filter(piloto => 
        piloto.nome.toLowerCase().includes(termoBusca) ||
        piloto.descricao.toLowerCase().includes(termoBusca) ||
        piloto.equipe.toLowerCase().includes(termoBusca) ||
        piloto.nacionalidade.toLowerCase().includes(termoBusca)
    );
    dadosParaOrdenar.sort((a, b) => b[criterio] - a[criterio]); // Ordena do maior para o menor
    renderizarCards(dadosParaOrdenar);
}

function renderizarCards(dados) {
    const cardContainer = document.querySelector(".card-container");
    // Limpa o container antes de adicionar os novos cards para não duplicar resultados
    cardContainer.innerHTML = "";

    for (let dado of dados) {
        // Pega o código do país do nosso mapa, ou um placeholder caso não encontre
        const countryCode = nationalityToCountryCode[dado.nacionalidade] || 'UN';
        const flagUrl = `https://flagsapi.com/${countryCode}/shiny/64.png`;

        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <div class="pilot-status status-${dado.status.toLowerCase().replace(' ', '-')}">${dado.status}</div>
            <h2>${dado.nome}</h2>
            <img src="${flagUrl}" alt="Bandeira de ${dado.nacionalidade}" class="card-flag-icon">
            <p><strong>Descrição:</strong> ${dado.descricao}</p>
            <p><strong>Nacionalidade:</strong> ${dado.nacionalidade}</p>
            <p><strong>Equipe Principal:</strong> ${dado.equipe}</p>
            <p><strong>Vitórias:</strong> ${dado.vitorias}</p>
            <p><strong>Taxa de Vitórias:</strong> ${dado.taxaVitorias}</p>
            <p><strong>Pódios:</strong> ${dado.podios}</p>
            <p><strong>Poles:</strong> ${dado.poles}</p>
            <p><strong>Pontos:</strong> ${dado.pontos}</p>
            <p><strong>Campeonatos:</strong> ${dado.campeonatos}</p>
            <p><strong>Anos de Atividade:</strong> ${dado.anosAtividade}</p>`;
        cardContainer.appendChild(article);
    }
}

function renderizarPistas(pistas) {
    const trackContainer = document.querySelector(".track-container");
    trackContainer.innerHTML = "";

    for (let pista of pistas) {
        const countryCode = nationalityToCountryCode[pista.pais] || 'UN';
        const flagUrl = `https://flagsapi.com/${countryCode}/shiny/64.png`;

        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <div class="track-status ${pista.status.toLowerCase()}">${pista.status}</div>
            <h2>${pista.nome}</h2>
            <img src="${flagUrl}" alt="Bandeira de ${pista.pais}" class="card-flag-icon">
            <p><strong>País:</strong> ${pista.pais}</p>
            <p><strong>Extensão:</strong> ${pista.extensao}</p>
            <p><strong>Primeiro GP:</strong> ${pista.primeiroGP}</p>
            <p><strong>Descrição:</strong> ${pista.descricao}</p>
        `;
        trackContainer.appendChild(article);
    }
}

function renderizarGraficoCampeonatos(pilotos) {
    const ctx = document.getElementById('championshipsChart').getContext('2d');
    
    // Processa os dados para o gráfico
    const data = pilotos.reduce((acc, piloto) => {
        if (piloto.campeonatos > 0) {
            acc[piloto.nacionalidade] = (acc[piloto.nacionalidade] || 0) + piloto.campeonatos;
        }
        return acc;
    }, {});

    const labels = Object.keys(data);
    const values = Object.values(data);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Títulos Mundiais',
                data: values,
                backgroundColor: 'rgba(255, 24, 1, 0.7)',
                borderColor: 'rgba(255, 24, 1, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                }
            }
        }
    });
}

// Função para carregar os dados iniciais do JSON quando a página abre
async function carregarDadosIniciais() {
    const resposta = await fetch("data.json");
    const dadosJson = await resposta.json();
    
    // Armazena os dados dos pilotos e pistas
    todosOsPilotos = dadosJson.dados; 
    todasAsPistas = dadosJson.pistas;

    // Renderiza ambos os tipos de cards
    renderizarCards(todosOsPilotos);
    renderizarPistas(todasAsPistas);
    renderizarGraficoCampeonatos(todosOsPilotos);
}

// Chama a função para carregar os dados assim que o script é executado
carregarDadosIniciais();

// --- Lógica do Modal do Gráfico ---
const showChartBtn = document.getElementById('show-chart-btn');
const closeChartBtn = document.getElementById('close-chart-btn');
const chartModal = document.getElementById('chart-modal');

showChartBtn.addEventListener('click', () => {
    chartModal.classList.remove('hidden');
});

closeChartBtn.addEventListener('click', () => {
    chartModal.classList.add('hidden');
});

// Fecha o modal se clicar fora da janela do gráfico
chartModal.addEventListener('click', (event) => {
    if (event.target === chartModal) {
        chartModal.classList.add('hidden');
    }
});
