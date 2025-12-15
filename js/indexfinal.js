const botao = document.getElementById("meuBotao");
const statusDiv = document.getElementById("status");

   botao.addEventListener("click", () => {
        statusDiv.textContent = "Você apertou o botão!";
    });
