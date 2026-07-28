/* ============================================================
   REGISTRO GENERAL - HECHOS MI IGLESIA
   ENVÍO DEL FORMULARIO
============================================================ */

let enviando = false;

/* ============================================================
   ENVÍO PRINCIPAL
============================================================ */

async function enviarFormulario(event) {

    event.preventDefault();

    if (enviando) return;

    if (!validarFormularioCompleto())
        return;

    enviando = true;

    btnFinalizar.disabled = true;
    btnFinalizar.textContent = "Guardando información...";

    try {

        mostrarLoading(true);

        const datos = await construirDatosFormulario();

        console.log("===== DATOS DEL FORMULARIO =====");
        console.log(datos);

        const respuesta = await registrarPersona(datos);

        console.log("===== RESPUESTA DEL BACKEND =====");
        console.log(respuesta);

        mostrarLoading(false);

        if (respuesta.exito) {

            mostrarExitoRegistro(respuesta);

        } else {

            btnFinalizar.disabled = false;
            btnFinalizar.textContent = "Finalizar Registro";

            mostrarAlerta(
                respuesta.mensaje ||
                "No fue posible completar el registro.",
                "error"
            );

        }

    } catch (error) {

        enviando = false;

        btnFinalizar.disabled = false;
        btnFinalizar.textContent = "Finalizar Registro";
        
        console.error(error);

        mostrarLoading(false);

        mostrarAlerta(
            "Ocurrió un error al guardar la información.",
            "error"
        );

    }


}



/* ============================================================
   CONSTRUIR OBJETO FINAL
============================================================ */

async function construirDatosFormulario() {


    return {

        codigoPersona: codigoPersona.value,

        fechaRegistro: fechaRegistro.value,

        sede: sede.value,

        casaExpansion: casaExpansion.value,

        primerNombre: obtenerValor("primerNombre"),

        segundoNombre: obtenerValor("segundoNombre"),

        primerApellido: obtenerValor("primerApellido"),

        segundoApellido: obtenerValor("segundoApellido"),

        fechaNacimiento: obtenerValor("fechaNacimiento"),

        correo: obtenerValor("correo"),

        telefono:
            "+" +
            telefonoInput.getSelectedCountryData().dialCode +
            telefono.value.replace(/\D/g, ""),

        pais: telefonoInput.getSelectedCountryData().name,

        ciudad: obtenerValor("ciudad"),

        direccion: obtenerValor("direccion"),

        estadoCivil: estadoCivil.value,

        nivelAcademico:

            nivelAcademico.value === "Otro"

                ? obtenerValor("otroNivel")

                : nivelAcademico.value,

        ocupacion: obtenerValor("ocupacion"),

        bautizado: obtenerRadio("bautizado"),

        bautismoHMI: obtenerRadio("bautismoHMI"),

        ministerios: obtenerCheckboxes("ministerios"),

        rol: obtenerValor("rol"),

        discipulados: obtenerDiscipulados(),

        eventos: obtenerEventos(),

        fotografia: await convertirImagenBase64()

    };


}

/* ============================================================
   DISCIPULADOS
============================================================ */

function obtenerDiscipulados() {

    const resultado = [];

    document
        .querySelectorAll(".discipulado-card")
        .forEach(card => {

            const nombre =
                card.querySelector(".nombre")
                    .textContent
                    .trim();

            const seleccionado =
                card.querySelector(".checkDiscipulado").checked;

            const estado =
                seleccionado
                    ? card.querySelector(".estadoDiscipulado").value
                    : "Sin iniciar";

            const inputAnio =
                card.querySelector(".anioGraduacion");

            const anio =
                seleccionado && inputAnio
                    ? inputAnio.value
                    : "";

            resultado.push({

                nombre,

                estado,

                anio

            });

        });

    return resultado;

}

/* ============================================================
   EVENTOS
============================================================ */

function obtenerEventos() {

    const resultado = [];

    document
        .querySelectorAll(".evento-card")
        .forEach(card => {

            const nombre =
                card.querySelector(".evento-titulo")
                    .textContent
                    .trim();

            const seleccionado =
                card.querySelector(".checkEvento").checked;

            resultado.push({

                nombre,

                participo:
                    seleccionado
                        ? "SI"
                        : "NO",

                mes:
                    seleccionado
                        ? card.querySelector(".eventoMes").value
                        : "",

                anio:
                    seleccionado
                        ? card.querySelector(".eventoAnio").value
                        : ""

            });

        });

    return resultado;

}

/* ============================================================
   MENSAJE FINAL
============================================================ */

function mostrarExitoRegistro(respuesta){

    document.querySelector(".app").style.display = "none";

    pantallaExito.classList.remove("hidden");

    codigoFinal.innerHTML = `

        Código asignado

        <br><br>

        <strong>${respuesta.codigo}</strong>

    `;

}

document.addEventListener("click", function(e){

    if(e.target.id !== "btnNuevoRegistro")
        return;

    location.reload();

});