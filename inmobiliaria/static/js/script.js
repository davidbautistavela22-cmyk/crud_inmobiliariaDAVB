const headerDavb = document.querySelector('header');

window.addEventListener('scroll', () => {
    headerDavb.classList.toggle('sticky', window.scrollY > 60);
});

const imagenesDavb = [
    '/static/img/img1.jpg',
    '/static/img/img2.jpg',
    '/static/img/img3.jpg',
    '/static/img/img4.jpg'
];

const heroSectionDavb = document.querySelector('.hero');
const intervaloDavb = 5000;
let indiceActualDavb = 0;

function cambiarImagenDavb() {
    heroSectionDavb.style.backgroundImage =
        `linear-gradient(to right, rgba(20, 24, 31, 0.92) 0%, rgba(45, 55, 72, 0.55) 55%, rgba(255, 255, 255, 0.05) 100%), url("${imagenesDavb[indiceActualDavb]}")`;
    indiceActualDavb = (indiceActualDavb + 1) % imagenesDavb.length;
}

cambiarImagenDavb();
setInterval(cambiarImagenDavb, intervaloDavb);

let menuDavb = document.querySelector('#menu-icon');
let navbarDavb = document.querySelector('.menu');
let enlacesDavb = document.querySelectorAll('.menu a');

menuDavb.onclick = () => {
    navbarDavb.classList.toggle('open');
    menuDavb.classList.toggle('bx-x');
};

enlacesDavb.forEach(link => {
    link.onclick = () => {
        navbarDavb.classList.remove('open');
        menuDavb.classList.remove('bx-x');
    };
});

var typedDavb = new Typed('#typed', {
    strings: [
        '<i>ENCUENTRA TU PROPIEDAD IDEAL</i>',
        'CASAS, DEPARTAMENTOS Y TERRENOS EN LAS MEJORES ZONAS',
        'ASESORÍA INMOBILIARIA CON DAVID ADRIAN VELA BAUTISTA'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: true,
    cursorChar: ""
});

const swiperDavb = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    pagination: {
        el: '.swiper-pagination',
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    scrollbar: {
        el: '.swiper-scrollbar',
    },
});

const formContactoDavb = document.getElementById('form-contacto-davb');
const estadoContactoDavb = document.getElementById('contacto-estado');

formContactoDavb.addEventListener('submit', (e) => {
    e.preventDefault();
    const campos = formContactoDavb.querySelectorAll('input, select, textarea');
    let valido = true;

    campos.forEach(campo => {
        const ok = campo.checkValidity() && campo.value.trim() !== '';
        campo.classList.toggle('invalido', !ok);
        if (!ok) valido = false;
    });

    if (!valido) {
        estadoContactoDavb.style.color = '#d1d5db';
        estadoContactoDavb.textContent = 'Revisa los campos marcados.';
        return;
    }

    const nombre = formContactoDavb.nombre.value.trim();
    estadoContactoDavb.style.color = '#ffffff';
    estadoContactoDavb.textContent = `¡Gracias, ${nombre}! David Adrian Vela Bautista recibió tu mensaje.`;
    formContactoDavb.reset();
});

// Modal personalizado con estilo DAVB
const modalDavb = document.getElementById('modal-davb');
const modalTituloDavb = document.getElementById('modal-davb-titulo');
const modalTextoDavb = document.getElementById('modal-davb-texto');
const btnCerrarModalDavb = document.getElementById('modal-davb-cerrar');
const btnAceptarModalDavb = document.getElementById('modal-davb-aceptar');

function abrirModalDavb(titulo, mensaje) {
    if (!modalDavb) return;
    modalTituloDavb.textContent = titulo;
    modalTextoDavb.textContent = mensaje;
    modalDavb.classList.add('activo');
    modalDavb.setAttribute('aria-hidden', 'false');
}

function cerrarModalDavb() {
    if (!modalDavb) return;
    modalDavb.classList.remove('activo');
    modalDavb.setAttribute('aria-hidden', 'true');
    const campoNombre = document.getElementById('c-nombre');
    if (campoNombre) {
        setTimeout(() => campoNombre.focus(), 200);
    }
}

if (btnCerrarModalDavb) btnCerrarModalDavb.addEventListener('click', cerrarModalDavb);
if (btnAceptarModalDavb) btnAceptarModalDavb.addEventListener('click', cerrarModalDavb);
if (modalDavb) {
    modalDavb.addEventListener('click', (e) => {
        if (e.target === modalDavb) cerrarModalDavb();
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalDavb && modalDavb.classList.contains('activo')) {
        cerrarModalDavb();
    }
});

// 2da Oportunidad
const botonesDavb = document.querySelectorAll('.btn');

function activarBotonesDavb() {
    botonesDavb.forEach(boton => {
        if (boton.type === 'submit' || boton.id === 'modal-davb-aceptar') return;
        boton.addEventListener('click', () => {
            const tarjeta = boton.closest('.categoria-card');
            const tituloPropiedad = tarjeta ? tarjeta.querySelector('h3').textContent : 'nuestras propiedades';
            const campoMensaje = document.getElementById('c-mensaje');

            if (campoMensaje) {
                campoMensaje.value = `Hola, solicito información sobre ${tituloPropiedad} en Inmobiliaria DAVB.`;
            }

            abrirModalDavb(
                'Inmobiliaria DAVB',
                `Has seleccionado ${tituloPropiedad}. Completa tus datos en el formulario de contacto para recibir asesoría.`
            );
        });
    });
}
activarBotonesDavb();

const enlacesMenuDavb = document.querySelectorAll('.menu a');

function desplazamientoMenuDavb() {
    enlacesMenuDavb.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            const idDestino = enlace.getAttribute('href');
            if (!idDestino || !idDestino.startsWith('#')) return;

            const seccionDestino = document.querySelector(idDestino);
            if (seccionDestino) {
                e.preventDefault();
                enlacesMenuDavb.forEach(item => item.style.color = '#ffffff');
                enlace.style.color = '#9ca3af';

                window.scrollTo({
                    top: seccionDestino.offsetTop - 75,
                    behavior: 'smooth'
                });
            }
        });
    });
}
desplazamientoMenuDavb();