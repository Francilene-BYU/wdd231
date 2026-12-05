
const instrumentList = document.querySelector("#instrument-list");
const familyFilter = document.querySelector("#family-filter");

const instrumentDialog = document.querySelector("#instrument-dialog");
const dialogDetails = document.querySelector("#dialog-details");
const closeDialog = document.querySelector("#close-dialog");

let allInstruments = [];

let favorites = JSON.parse(localStorage.getItem("musicalFavorites")) || [];

// Busca os instrumentos no arquivo JSON.
async function loadInstruments() {
    try {
        const response = await fetch("data/instrumentos.json");

        if (!response.ok) {
            throw new Error("Não foi possível carregar os instrumentos.");
        }

        allInstruments = await response.json();

        displayInstruments(allInstruments);

    } catch (error) {
        console.error("Erro:", error);

        instrumentList.innerHTML = `
            <p>Não foi possível carregar os instrumentos.
            Tente novamente mais tarde.</p>
        `;
    }
}

// Exibe os instrumentos na página.
function displayInstruments(instruments) {
    instrumentList.innerHTML = "";

    if (instruments.length === 0) {
        instrumentList.innerHTML = "<p>Nenhum instrumento encontrado.</p>";
        return;
    }

    instruments.forEach((instrument) => {
        const card = document.createElement("article");

        card.classList.add("instrument-card");

        const isFavorite = favorites.includes(instrument.id);

  
        card.innerHTML = `
            <img
                src="${instrument.imagem}"
                alt="${instrument.nome}"
                loading="lazy"
                width="400"
                height="300"
            >

            <h2>${instrument.nome}</h2>

            <p><strong>Família:</strong> ${instrument.familia}</p>

            <p><strong>Origem:</strong> ${instrument.origem}</p>

            <p>${instrument.descricao}</p>

            <button class="details-button" data-id="${instrument.id}">
                Ver detalhes
            </button>

            <button class="favorite-button" data-id="${instrument.id}">
                ${isFavorite ? "★ Remover dos favoritos" : "☆ Adicionar aos favoritos"}
            </button>
        `;

        instrumentList.appendChild(card);
    });

    // Eventos dos botões de favoritos.
    const favoriteButtons = document.querySelectorAll(".favorite-button");

    favoriteButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const instrumentId = Number(button.dataset.id);
            toggleFavorite(instrumentId);
        });
    });

    // Eventos dos botões de detalhes.
    const detailsButtons = document.querySelectorAll(".details-button");

    detailsButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const instrumentId = Number(button.dataset.id);
            showInstrumentDetails(instrumentId);
        });
    });
}

// Adiciona ou remove um instrumento dos favoritos.
function toggleFavorite(instrumentId) {
    if (favorites.includes(instrumentId)) {
        favorites = favorites.filter((id) => id !== instrumentId);
    } else {
        favorites.push(instrumentId);
    }

    localStorage.setItem("musicalFavorites", JSON.stringify(favorites));

    applyFilter();
}

// Aplica o filtro selecionado.
function applyFilter() {
    const selectedFamily = familyFilter.value;

    const filteredInstruments = selectedFamily === "Todos"
        ? allInstruments
        : allInstruments.filter((instrument) => {
            return instrument.familia === selectedFamily;
        });

    displayInstruments(filteredInstruments);
}

// Mostra os detalhes do instrumento selecionado.
function showInstrumentDetails(instrumentId) {
    const instrument = allInstruments.find((item) => {
        return item.id === instrumentId;
    });

    if (!instrument) {
        return;
    }

    dialogDetails.innerHTML = `
        <h2 id="dialog-title">${instrument.nome}</h2>

        <p><strong>Família:</strong> ${instrument.familia}</p>

        <p><strong>Origem:</strong> ${instrument.origem}</p>

        <p><strong>Produção do som:</strong>
            ${instrument.producaoSom}
        </p>

        <p><strong>Sobre o instrumento:</strong>
            ${instrument.descricao}
        </p>
    `;

    instrumentDialog.showModal();
}

// Fecha a janela pelo botão.
closeDialog.addEventListener("click", () => {
    instrumentDialog.close();
});

// Fecha a janela ao clicar fora do conteúdo.
instrumentDialog.addEventListener("click", (event) => {
    if (event.target === instrumentDialog) {
        instrumentDialog.close();
    }
});

// Evento do filtro.
familyFilter.addEventListener("change", applyFilter);

// Inicia o carregamento.
loadInstruments();

