/* ============================================================
   REGISTRO GENERAL - HECHOS MI IGLESIA
   UTILIDADES GENERALES
============================================================ */


/* ============================================================
   LOADING
============================================================ */

function mostrarLoading(mostrar) {

    if (!loadingOverlay)
        return;


    if (mostrar) {

        loadingOverlay.classList.remove("hidden");

    } else {

        loadingOverlay.classList.add("hidden");

    }

}



/* ============================================================
   ALERTAS
============================================================ */

function mostrarAlerta(mensaje, tipo = "error") {


    if (!alertContainer)
        return;


    alertContainer.innerHTML = `

        <div class="alert ${tipo}">

            ${mensaje}

        </div>

    `;


    setTimeout(() => {

        alertContainer.innerHTML = "";

    }, 5000);


}



/* ============================================================
   MODAL
============================================================ */

function abrirModal(contenido) {


    if (!modal || !modalContent)
        return;


    modalContent.innerHTML = contenido;

    modal.classList.remove("hidden");


}



function cerrarModal() {


    if (!modal)
        return;


    modal.classList.add("hidden");


}



/* ============================================================
   DATOS DEL FORMULARIO
============================================================ */

function obtenerValor(nombre) {


    const campo =
        form.querySelector(
            `[name="${nombre}"]`
        );


    return campo
        ? campo.value.trim()
        : "";

}



/* ============================================================
   CHECKBOXES
============================================================ */

function obtenerCheckboxes(nombre) {


    return [

        ...document.querySelectorAll(
            `input[name="${nombre}"]:checked`
        )

    ]

    .map(input => input.value);


}



/* ============================================================
   RADIO BUTTON
============================================================ */

function obtenerRadio(nombre) {


    const seleccionado =
        document.querySelector(
            `input[name="${nombre}"]:checked`
        );


    return seleccionado
        ? seleccionado.value
        : "";

}



/* ============================================================
   REINICIAR FORMULARIO
============================================================ */

function limpiarFormulario() {


    if (!form)
        return;


    form.reset();


    paginaActual = 0;


    paginas.forEach((pagina, index) => {


        pagina.classList.toggle(
            "active",
            index === 0
        );


    });


    actualizarBarra();



}



/* ============================================================
   FECHA FORMATEADA
============================================================ */

function obtenerFechaActual() {


    return new Date()
        .toISOString();


}



/* ============================================================
   ESCAPAR TEXTO HTML
   Previene problemas al construir contenido dinámico
============================================================ */

function escaparHTML(texto) {


    return String(texto)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");


}

/* ============================================================
   TELÉFONO INTERNACIONAL
============================================================ */

function iniciarTelefono() {

    telefonoInput = window.intlTelInput(

        telefono,

        {

            initialCountry: "co",

            preferredCountries: [
                "co",
                "us",
                "mx",
                "es"
            ],

            separateDialCode: true,

            nationalMode: true,

            autoPlaceholder: "aggressive",

            utilsScript:
                "https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.min.js"

        }

    );

}

/* ============================================================
   OBTENER TELÉFONO COMPLETO
============================================================ */

function obtenerTelefonoCompleto() {

    if (!telefono.value.trim())
        return "";

    if (telefonoInput && telefonoInput.getNumber) {

        return telefonoInput.getNumber();

    }

    return telefono.value.trim();

}

/* ============================================================
   FORMATEAR TEXTO
============================================================ */

function capitalizarTexto(texto) {

    return texto
        .toLowerCase()
        .replace(/\b\w/g, letra => letra.toUpperCase());

}