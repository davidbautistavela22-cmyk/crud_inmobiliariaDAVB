document.addEventListener("DOMContentLoaded", () => {
    const subtitulo = document.getElementById("texto-dinamico-davb");
    const mensaje = "Encuentra, administra y consulta propiedades en tiempo real.";
    let i = 0;

    if (subtitulo) {
        subtitulo.textContent = "";
        const escribir = () => {
            if (i < mensaje.length) {
                subtitulo.textContent += mensaje.charAt(i);
                i++;
                setTimeout(escribir, 35);
            }
        };
        escribir();
    }

    const btnTema = document.getElementById("btn-tema-davb");
    if (btnTema) {
        btnTema.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            btnTema.textContent = document.body.classList.contains("dark-mode")
                ? "Cambiar a modo claro"
                : "Cambiar a modo oscuro";
        });
    }

    const tarjetas = document.querySelectorAll(".card-servicio-davb");
    const infoDetalle = document.getElementById("detalle-servicio-davb");

    tarjetas.forEach((tarjeta) => {
        tarjeta.addEventListener("click", () => {
            tarjetas.forEach((t) => t.classList.remove("activa"));
            tarjeta.classList.add("activa");
            if (infoDetalle) {
                infoDetalle.textContent = tarjeta.getAttribute("data-info");
            }
        });
    });
});