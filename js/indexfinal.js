
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('meuBotao');
  const status = document.getElementById('status');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (btn && status) {
    btn.addEventListener('click', function () {
      const mensagem = 'Botão clicado';
      status.textContent = mensagem;

      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!pressed));

    
      btn.focus();

    
      console.log(mensagem);
    });
  }
});document.getElementById("meuBotao").addEventListener("click", () => {
    document.getElementById("status").textContent = "Você apertou o botão!";
});