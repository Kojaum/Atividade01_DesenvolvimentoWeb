// === Menu Hambúrguer ===
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Quando clicar no ícone do menu
menuIcon.onclick = () => {
    // Alterna o ícone de "hambúrguer" para "X" (o boxicons tem classe bx-x)
    menuIcon.classList.toggle('bx-x');
    // Mostra ou esconde o menu
    navbar.classList.toggle('active');
};

// Fecha o menu ao clicar em um link
window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// === Validação do Formulário ===
const form = document.getElementById('contactForm');

if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede envio real

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');

        if(nome.value === "" || email.value === "" || mensagem.value === "") {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        alert(`Obrigado, ${nome.value}! Sua mensagem foi enviada (Simulação).`);
        form.reset();
    });
}