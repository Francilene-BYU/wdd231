
const submissionDetails = document.querySelector("#submission-details");

const params = new URLSearchParams(window.location.search);

const fields = [
    { name: "nome", label: "Nome" },
    { name: "email", label: "E-mail" },
    { name: "assunto", label: "Assunto" },
    { name: "mensagem", label: "Mensagem" }
];

const hasData = fields.some((field) => params.has(field.name));

if (hasData) {
    submissionDetails.innerHTML = "<h2>Dados enviados</h2>";

    const list = document.createElement("ul");

    fields.forEach((field) => {
        const value = params.get(field.name);

        if (value) {
            const item = document.createElement("li");
            item.textContent = `${field.label}: ${value}`;
            list.appendChild(item);
        }
    });

    submissionDetails.appendChild(list);
} else {
    submissionDetails.innerHTML = `
        <h2>Nenhum dado recebido</h2>
        <p>Preencha o formulário para enviar suas informações.</p>
    `;
}
