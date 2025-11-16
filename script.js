const baseUrl = "https://jsonplaceholder.typicode.com/posts";
const saida = document.getElementById("saida");

// GET
async function carregar() {
    try {
        const resposta = await fetch(baseUrl);

        if (!resposta.ok) {
            throw new Error("Erro na requisição GET");
        }

        const dados = await resposta.json();
        saida.textContent = JSON.stringify(dados.slice(0, 3), null, 2);

    } catch (erro) {
        saida.textContent = erro;
    }
}

// POST
async function enviar() {
    try {
        const resposta = await fetch(baseUrl, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title: "Mensagem de Oi",
                body: "Oii prof, tudo bem?",
                userId: 1
            })
        });

        if (!resposta.ok) {
            throw new Error("Erro na requisição POST");
        }

        const dados = await resposta.json();
        saida.textContent = JSON.stringify(dados, null, 2);

    } catch (erro) {
        saida.textContent = erro;
    }
}