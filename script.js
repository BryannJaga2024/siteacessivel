/*
  Propósito: Scripts do site "Cirurgia do Trauma".
  - Rolagem suave para âncoras internas
  - Feedback de envio do formulário (demo)
  - Espaço para futuras interações
*/

/* ===========================
   ROLAGEM SUAVE NOS LINKS DO MENU
   - Intercepta cliques em <a href="#..."> e faz scroll suave
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    // Ignora se for apenas "#"
    if (targetId.length > 1) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

/* ===========================
   FORMULÁRIO DE CONTATO (DEMO)
   - Exibe mensagem de sucesso sem enviar a um backend real
   - Você pode conectar a um serviço (EmailJS, Formspree, etc.) depois
=========================== */
const form = document.querySelector('form');
if (form) {
  // Cria elemento de feedback se não existir
  let feedback = document.getElementById('formFeedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.id = 'formFeedback';
    form.parentNode.insertBefore(feedback, form.nextSibling);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede envio real neste demo

    // Validação simples de campos obrigatórios
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      feedback.className = 'alert alert-warning mt-3';
      feedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      return;
    }

    // Mensagem de sucesso demonstrativa
    feedback.className = 'alert alert-success mt-3';
    feedback.textContent = 'Mensagem enviada! Em breve entraremos em contato.';

    // Limpa o formulário
    form.reset();
  });
}

/* ===========================
   FUTURAS FUNÇÕES
   - Exemplo: trocar fundo da seção inicial dinamicamente
   - Exemplo: carregar depoimentos ou notícias via JSON
=========================== */
// function trocarFundoHero(url) {
//   document.querySelector('.inicio-fundo').style.backgroundImage = `url("${url}")`;
// }
