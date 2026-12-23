const navMovil = document.getElementById('navegacion');
const botonMenu = document.getElementById('abrir-menu');

function mostrarMenu(abierto) {
    botonMenu.setAttribute('aria-expanded', String(abierto));
    navMovil.classList.toggle('abierto', abierto);
}

botonMenu.addEventListener('click', () => mostrarMenu(!navMovil.classList.contains('abierto')));
document.addEventListener('click', evento => {
    if (!botonMenu.contains(evento.target)) mostrarMenu(false);
});
document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape' && navMovil.classList.contains('abierto')) {
        mostrarMenu(false);
        botonMenu.focus();
    }
});
document.addEventListener('focusin', evento => {
    if (!navMovil.contains(evento.target) && !botonMenu.contains(evento.target)) mostrarMenu(false);
});

document.getElementById('year').textContent = new Date().getFullYear();
