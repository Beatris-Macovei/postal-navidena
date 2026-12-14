const botonAbrir = document.getElementById("boton-abrir");
const botonCerrar = document.getElementById("boton-cerrar");
const tapa = document.getElementById("tapa");
const tarjeta = document.querySelector(".tarjeta");

const textoPrincipal = document.getElementById("texto-principal");
const textoFirma = document.getElementById("texto-firma");
const botonesModo = document.querySelectorAll("[data-modo]");

const mensajes = {
    general: {
        texto: "De parte del IES Enrique Tierno Galván os deseamos unas felices fiestas y un próspero 2027.",
        firma: "Alumnado, profesorado y personal del centro, gracias por un año compartido."
    },
    clase: {
        texto: "¡Felices fiestas a toda la clase! Que en 2027 salgan todos los proyectos, los deploys y los objetivos sin errores.",
        firma: "Compañeros/as de ciclo · IES Enrique Tierno Galván"
    },
    docentes: {
        texto: "Muchas gracias por guiarnos y acompañarnos este curso. Os deseamos unas fiestas tranquilas y un gran 2027.",
        firma: "El alumnado del IES Enrique Tierno Galván"
    }
};

function abrirPostal() {
    tapa.classList.add("abriendo");        // se abre la solapa y se va el texto

    setTimeout(function () {
        tapa.classList.add("abierto"); 
        tarjeta.classList.add("visible");  // la tarjeta sale
    }, 900);

}

function cerrarPostal() {
    tarjeta.classList.remove("visible");
    tapa.classList.remove("abierto");
    setTimeout(function () {
        tapa.classList.remove("abriendo"); // la solapa vuelve a cerrarse
    }, 600);
}

botonAbrir.addEventListener("click", abrirPostal);

if (botonCerrar) {
    botonCerrar.addEventListener("click", cerrarPostal);
}

botonesModo.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const modo = btn.getAttribute("data-modo");
        const datos = mensajes[modo];
        if (!datos) return;

        textoPrincipal.textContent = datos.texto;
        textoFirma.textContent = datos.firma;

        botonesModo.forEach(function (b) {
            b.classList.remove("active", "btn-dorado");
            b.classList.add("btn-outline-dorado");
        });

        btn.classList.remove("btn-outline-dorado");
        btn.classList.add("active", "btn-dorado");
    });
});

const botonNieve = document.getElementById("boton-nieve");
const capaNieve = document.querySelector(".nieve");

let masNieveActiva = false;

function alternarNieve() {
    masNieveActiva = !masNieveActiva;

    if (botonNieve) {
        botonNieve.classList.toggle("activo", masNieveActiva);
    }

    if (capaNieve) {
        capaNieve.classList.toggle("nieve-intensa", masNieveActiva);
    }
}

if (botonNieve) {
    botonNieve.addEventListener("click", alternarNieve);
}

const CORREO_CENTRO = "ies.tiernogalvan.madrid@educa.madrid.org";
const TELEFONO_CENTRO = "+34913170047";

const btnCopiarCorreo = document.getElementById("btn-copiar-correo");
const btnCopiarTelefono = document.getElementById("btn-copiar-telefono");
const btnCompartir = document.getElementById("btn-compartir");
const avisoAccion = document.getElementById("aviso-accion");

let timeoutAviso = null;

function mostrarAviso(mensaje) {
    if (!avisoAccion) return;
    avisoAccion.textContent = mensaje;
    clearTimeout(timeoutAviso);
    timeoutAviso = setTimeout(function () {
        avisoAccion.textContent = "";
    }, 2400);
}

async function copiarTexto(texto, mensajeExito) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
        } else {
            const temp = document.createElement("textarea");
            temp.value = texto;
            temp.setAttribute("readonly", "");
            temp.style.position = "absolute";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
        }
        mostrarAviso(mensajeExito);
    } catch (e) {
        mostrarAviso("No se pudo copiar automáticamente");
    }
}

if (btnCopiarCorreo) {
    btnCopiarCorreo.addEventListener("click", function () {
        copiarTexto(CORREO_CENTRO, "Correo del centro copiado");
    });
}

if (btnCopiarTelefono) {
    btnCopiarTelefono.addEventListener("click", function () {
        copiarTexto(TELEFONO_CENTRO, "Teléfono del centro copiado");
    });
}

const menuCompartir = document.getElementById("menu-compartir");
const subRedes = document.getElementById("sub-redes");

function obtenerMensaje() {
    return textoPrincipal?.textContent.trim() || "¡Feliz Navidad y próspero 2027!";
}

function actualizarEnlaces() {
    const url = encodeURIComponent(window.location.href);
    const texto = encodeURIComponent(obtenerMensaje());
    const asunto = encodeURIComponent("Felicitación navideña · IES Enrique Tierno Galván");
    const cuerpo = encodeURIComponent(`${obtenerMensaje()}\n\nVer postal: ${window.location.href}`);

    document.getElementById("opcion-correo").href = `mailto:?subject=${asunto}&body=${cuerpo}`;
    document.getElementById("red-whatsapp").href = `https://api.whatsapp.com/send?text=${texto}%20${url}`;
}

btnCompartir?.addEventListener("click", () => {
    actualizarEnlaces();
    menuCompartir.hidden = !menuCompartir.hidden;
    if (menuCompartir.hidden) subRedes.hidden = true;
});

document.getElementById("opcion-redes")?.addEventListener("click", () => {
    actualizarEnlaces();
    subRedes.hidden = !subRedes.hidden;
});

document.getElementById("red-instagram")?.addEventListener("click", async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: document.title,
                text: obtenerMensaje(),
                url: window.location.href
            });
            return;
        } catch (e) {
            if (e?.name === "AbortError") return;
        }
    }
    copiarTexto(window.location.href, "Enlace copiado: pégalo en Instagram");
});

document.getElementById("btn-copiar-url")?.addEventListener("click", () => {
    copiarTexto(window.location.href, "Enlace de la postal copiado");
});