/* ============================================================
   VALIDACIÓN GENERAL
============================================================ */

function validarPagina() {

    limpiarErrores();

    switch (paginaActual) {

        case 0:
            return validarPaginaBienvenida();

        case 1:
            return validarDatosPersonales();

        case 2:
            return validarFormacionEspiritual();

        case 3:
            return validarAreaServicio();

        case 4:
            return validarEventos();

        case 5:
            return validarFotografia();

        default:
            return true;

    }

}

/* ============================================================
   PÁGINA 1
============================================================ */

function validarPaginaBienvenida() {

    if (!sede.value) {

        mostrarAlerta(
            "Selecciona la sede a la que asistes.",
            "warning"
        );

        sede.focus();

        return false;

    }

    if (

        sede.value !==
        "No asisto a ninguna sede pero si a una casa de expansión"

        &&

        !preguntaCasa.classList.contains("hidden")

        &&

        !document.querySelector(
            'input[name="asisteCasa"]:checked'
        )

    ) {

        mostrarAlerta(
            "Indica si también asistes a una Casa de Expansión.",
            "warning"
        );

        return false;

    }

    if (

        !contenedorCasa.classList.contains("hidden")

        &&

        !casaExpansion.value

    ) {

        mostrarAlerta(

            "Selecciona la Casa de Expansión.",

            "warning"

        );

        casaExpansion.focus();

        return false;

    }

    if (!politica.checked) {

        mostrarAlerta(
            "Debes aceptar la Política de Tratamiento de Datos.",
            "warning"
        );

        return false;

    }

    return true;

}

/* ============================================================
   PÁGINA 2
============================================================ */

function validarDatosPersonales() {

    if (!form.primerNombre.value.trim()) {

        mostrarAlerta(
            "Ingresa el primer nombre.",
            "warning"
        );

        form.primerNombre.focus();

        return false;

    }

    if (!form.primerApellido.value.trim()) {

        mostrarAlerta(
            "Ingresa el primer apellido.",
            "warning"
        );

        form.primerApellido.focus();

        return false;

    }

    if (!form.fechaNacimiento.value) {

        mostrarAlerta(
            "Selecciona la fecha de nacimiento.",
            "warning"
        );

        form.fechaNacimiento.focus();

        return false;

    }

    if (!telefono.value.trim()) {

        mostrarAlerta(
            "Ingresa el número de teléfono.",
            "warning"
        );

        telefono.focus();

        return false;

    }

    if (!telefonoValido()) {

        mostrarAlerta(
            "El número de teléfono no es válido.",
            "warning"
        );

        telefono.focus();

        return false;

    }

    if (!form.ciudad.value.trim()) {

        mostrarAlerta(
            "Ingresa la ciudad.",
            "warning"
        );

        form.ciudad.focus();

        return false;

    }

    if (!form.direccion.value.trim()) {

        mostrarAlerta(
            "Ingresa la dirección.",
            "warning"
        );

        form.direccion.focus();

        return false;

    }

    if (!estadoCivil.value) {

        mostrarAlerta(
            "Selecciona el estado civil.",
            "warning"
        );

        estadoCivil.focus();

        return false;

    }

    if (!nivelAcademico.value) {

        mostrarAlerta(
            "Selecciona el nivel académico.",
            "warning"
        );

        nivelAcademico.focus();

        return false;

    }

    if (
        nivelAcademico.value === "Otro"
        &&
        !form.otroNivel.value.trim()
    ) {

        mostrarAlerta(
            "Especifica el nivel académico.",
            "warning"
        );

        form.otroNivel.focus();

        return false;

    }

    if (!form.ocupacion.value.trim()) {

        mostrarAlerta(
            "Ingresa la ocupación.",
            "warning"
        );

        form.ocupacion.focus();

        return false;

    }

    if (form.correo.value.trim()) {

        if (!form.correo.checkValidity()) {

            mostrarAlerta(
                "El correo electrónico no es válido.",
                "warning"
            );

            form.correo.focus();

            return false;

        }

    }

    return true;

}

/* ============================================================
   PÁGINA 3
============================================================ */

function validarFormacionEspiritual() {

    const bautizado = document.querySelector(
        'input[name="bautizado"]:checked'
    );

    if (!bautizado) {

        mostrarAlerta(
            "Indica si eres bautizado en agua.",
            "warning"
        );

        return false;

    }

    if (
        !bautizadoHMI.classList.contains("hidden") &&
        !document.querySelector(
            'input[name="bautismoHMI"]:checked'
        )
    ) {

        mostrarAlerta(
            "Indica si te bautizaste en Hechos Mi Iglesia.",
            "warning"
        );

        return false;

    }

    return true;

}

/* ============================================================
   PÁGINA 4
============================================================ */

function validarAreaServicio() {

    if (!rol.value) {

        mostrarAlerta(
            "Selecciona tu rol dentro de Hechos Mi Iglesia.",
            "warning"
        );

        rol.focus();

        return false;

    }

    return true;

}

/* ============================================================
   PÁGINA 5
============================================================ */

function validarEventos() {

    return true;

}

/* ============================================================
   PÁGINA 6
============================================================ */

function validarFotografia() {

    if (!fotografia.files.length) {

        mostrarAlerta(
            "Debes seleccionar una fotografía.",
            "warning"
        );

        return false;

    }

    return true;

}

/* ============================================================
   UTILIDADES DE VALIDACIÓN
============================================================ */

function limpiarErrores() {

    alertContainer.innerHTML = "";

}

function marcarInvalido(elemento) {

    if (!elemento) return;

    elemento.classList.add("input-error");

}

function quitarInvalido(elemento) {

    if (!elemento) return;

    elemento.classList.remove("input-error");

}

/* ============================================================
   VALIDAR TELÉFONO
============================================================ */

function telefonoValido() {

    const numero = telefono.value.replace(/\D/g, "");

    return numero.length >= 7;

}

/* ============================================================
   VALIDACIÓN COMPLETA DEL FORMULARIO
============================================================ */

function validarFormularioCompleto() {

    for (let i = 0; i < paginas.length; i++) {

        paginaActual = i;

        if (!validarPagina()) {

            paginas.forEach((pagina, index) => {

                pagina.classList.toggle(
                    "active",
                    index === i
                );

            });

            actualizarBarra();

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });


            return false;

        }

    }


    return true;

}