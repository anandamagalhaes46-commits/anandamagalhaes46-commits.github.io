// Seleciona os elementos do DOM
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');

// Função para abrir/fechar o menu
menuToggle.addEventListener('click', () => {
    // Alterna a classe 'open' na lista de navegação
    navList.classList.toggle('open');
    
    // Atualiza o atributo aria-expanded para acessibilidade
    const isExpanded = navList.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', isExpanded);
});

// Fecha o menu automaticamente ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});