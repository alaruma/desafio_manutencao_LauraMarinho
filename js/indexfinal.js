const botao = document.getElementById("meuBotao");
const statusDiv = document.getElementById("status");

// Verifica se o botão existe para evitar erros (opcional, mas boa prática)
if (botao) {
    botao.addEventListener("click", () => {
        statusDiv.textContent = "Você apertou o botão!";
    });
}