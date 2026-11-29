
import { atracoes } from "../data/atracoes.mjs";

// ========================================
// GALERIA DE ATRAÇÕES
// ========================================

const attractionsContainer = document.querySelector("#attractions-container");

function exibirAtracoes() {
    if (!attractionsContainer) return;

    attractionsContainer.innerHTML = "";

    atracoes.forEach((atracao) => {
        const card = document.createElement("article");
        card.classList.add("attraction-card");
        card.style.gridArea = atracao.id;

        const titulo = document.createElement("h2");
        titulo.textContent = atracao.nome;

        const figura = document.createElement("figure");
        const imagem = document.createElement("img");

        imagem.src = atracao.imagem;
        imagem.alt = atracao.nome;
        imagem.width = 300;
        imagem.height = 200;
        imagem.loading = "lazy";

        figura.appendChild(imagem);

        const endereco = document.createElement("address");
        endereco.textContent = atracao.endereco;

        const descricao = document.createElement("p");
        descricao.textContent = atracao.descricao;

        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = "Saiba mais";
        botao.setAttribute("aria-label", `Saiba mais sobre ${atracao.nome}`);

        botao.addEventListener("click", () => {
            alert(`${atracao.nome}\n\n${atracao.endereco}`);
        });

        card.append(titulo, figura, endereco, descricao, botao);

        attractionsContainer.appendChild(card);
    });
}

exibirAtracoes();


// ========================================
// MENSAGEM DA ÚLTIMA VISITA
// ========================================

const visitMessage = document.querySelector("#visit-message");

function verificarUltimaVisita() {
    if (!visitMessage) return;

    const agora = Date.now();
    const ultimaVisita = localStorage.getItem("ultimaVisita");

    if (!ultimaVisita) {
        visitMessage.textContent =
            "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
    } else {
        const diferenca = agora - Number(ultimaVisita);
        const umDia = 24 * 60 * 60 * 1000;

        if (diferenca < umDia) {
            visitMessage.textContent = "Já voltou? Que legal!";
        } else {
            const dias = Math.floor(diferenca / umDia);
            const palavra = dias === 1 ? "dia" : "dias";

            visitMessage.textContent =
                `Seu último acesso foi há ${dias} ${palavra}.`;
        }
    }

    localStorage.setItem("ultimaVisita", agora);
}

verificarUltimaVisita();


// INFORMAÇÕES DO RODAPÉ
const anoAtual = document.querySelector("#anoAtual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

if (ultimaModificacao) {
    ultimaModificacao.textContent =
        `Última modificação: ${document.lastModified}`;
}
