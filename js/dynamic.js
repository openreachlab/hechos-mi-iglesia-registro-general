/* ============================================================
   COMPORTAMIENTO DINÁMICO
============================================================ */

/* ============================================================
   CAMBIO DE SEDE
============================================================ */

function manejarCambioSede() {

    const sedeSeleccionada = sede.value;

    limpiarCasaExpansion();

    if (!sedeSeleccionada) {

        ocultar(preguntaCasa);
        ocultar(contenedorCasa);

        return;

    }

    if (
        sedeSeleccionada ===
        "No asisto a ninguna sede pero si a una casa de expansión"
    ) {

        ocultar(preguntaCasa);

        mostrar(contenedorCasa);

        return;

    }

    mostrar(preguntaCasa);

    ocultar(contenedorCasa);

}

/* ============================================================
   CASA DE EXPANSIÓN
============================================================ */

function manejarCasaExpansion() {

    const respuesta = document.querySelector(
        'input[name="asisteCasa"]:checked'
    );

    if (!respuesta) {

        ocultar(contenedorCasa);

        return;

    }

    if (respuesta.value === "SI") {

        mostrar(contenedorCasa);

    } else {

        ocultar(contenedorCasa);

        casaExpansion.value = "";

    }

}

/* ============================================================
   BAUTISMO
============================================================ */

function manejarBautismo() {

    const respuesta = document.querySelector(
        'input[name="bautizado"]:checked'
    );

    if (!respuesta) {

        ocultar(bautizadoHMI);

        return;

    }

    if (respuesta.value === "SI") {

        mostrar(bautizadoHMI);

    } else {

        ocultar(bautizadoHMI);

        document
            .querySelectorAll(
                'input[name="bautismoHMI"]'
            )
            .forEach(radio => radio.checked = false);

    }

}

/* ============================================================
   NIVEL ACADÉMICO
============================================================ */

function manejarNivelAcademico() {

    const container =
        document.getElementById(
            "otroNivelContainer"
        );

    const input =
        container.querySelector("input");

    if (

        nivelAcademico.value === "Otro"

    ) {

        mostrar(container);

    }

    else {

        ocultar(container);

        input.value = "";

    }

}

/* ============================================================
   FOTOGRAFÍA
============================================================ */

function manejarFotografia() {

    if (!fotografia.files.length)
        return;

    const archivo = fotografia.files[0];

    const formatosPermitidos = [
        "image/jpeg",
        "image/png"
    ];

    if (!formatosPermitidos.includes(archivo.type)) {

        mostrarAlerta(
            "Solo se permiten imágenes JPG o PNG.",
            "warning"
        );

        fotografia.value = "";

        return;

    }

    const maximo = 5 * 1024 * 1024;

    if (archivo.size > maximo) {

        mostrarAlerta(
            "La fotografía no debe superar los 5 MB.",
            "warning"
        );

        fotografia.value = "";

        return;

    }

    const reader = new FileReader();

    reader.onload = function(e){

        previewImagen.src = e.target.result;

        previewContainer.classList.remove("hidden");

    };

    reader.readAsDataURL(archivo);

}

/* ============================================================
   ELIMINAR FOTOGRAFÍA
============================================================ */

function eliminarFotografia() {

    fotografia.value = "";

    previewImagen.src = "";

    previewContainer.classList.add("hidden");

}

/* ============================================================
   HELPERS
============================================================ */

function mostrar(elemento) {

    elemento.classList.remove("hidden");

}

function ocultar(elemento) {

    elemento.classList.add("hidden");

}

function limpiarCasaExpansion() {

    document
        .querySelectorAll(
            'input[name="asisteCasa"]'
        )
        .forEach(radio => {

            radio.checked = false;

        });

    casaExpansion.value = "";

}

/* ============================================================
   DISCIPULADOS
============================================================ */

function registrarEventosDiscipulados() {

    document
        .querySelectorAll(".discipulado-card")
        .forEach(card => {

            const check =
                card.querySelector(".checkDiscipulado");

            const detalles =
                card.querySelector(".discipulado-detalles");

            const estado =
                card.querySelector(".estadoDiscipulado");

            const campoAnio =
                card.querySelector(".campoAnio");

            const inputAnio =
                card.querySelector(".anioGraduacion");

            check.addEventListener("change", () => {

                if (check.checked) {

                    detalles.classList.remove("hidden");

                } else {

                    detalles.classList.add("hidden");

                    estado.selectedIndex = 0;

                    if (inputAnio)
                        inputAnio.value = "";

                    if (campoAnio)
                        campoAnio.classList.add("hidden");

                }

            });

            if (!estado)
                return;

            estado.addEventListener("change", () => {

                if (!campoAnio)
                    return;

                if (estado.value === "Finalizado") {

                    campoAnio.classList.remove("hidden");

                } else {

                    campoAnio.classList.add("hidden");

                    inputAnio.value = "";

                }

            });

        });

}

/* ============================================================
   EVENTOS
============================================================ */

function registrarEventosEventos() {

    document
        .querySelectorAll(".evento-card")
        .forEach(card => {

            const check =
                card.querySelector(".checkEvento");

            const detalles =
                card.querySelector(".evento-detalles");

            const mes =
                card.querySelector(".eventoMes");

            const anio =
                card.querySelector(".eventoAnio");

            check.addEventListener("change", () => {

                if (check.checked) {

                    detalles.classList.remove("hidden");

                } else {

                    detalles.classList.add("hidden");

                    mes.selectedIndex = 0;

                    anio.selectedIndex = 0;

                }

            });

        });

}