const botaoAbrir = document.querySelector('.menu-abrir');
const botaoFechar = document.querySelector('.menu-fechar');
const menu = document.getElementById('menu-mobile');
const overlay = document.getElementById('menu-overlay');

function abrirMenu() {
    menu.classList.add('aberto');
    overlay.classList.add('aberto');
    document.body.classList.add('menu-travado');
    botaoAbrir.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    botaoFechar.focus();
}

function fecharMenu() {
    menu.classList.remove('aberto');
    overlay.classList.remove('aberto');
    document.body.classList.remove('menu-travado');
    botaoAbrir.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
}

botaoAbrir.addEventListener('click', abrirMenu);
botaoFechar.addEventListener('click', fecharMenu);
overlay.addEventListener('click', fecharMenu);
menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', fecharMenu);
});
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
        fecharMenu();
    }
});
