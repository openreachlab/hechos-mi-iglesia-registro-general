/* ============================================================
   REGISTRO GENERAL - HECHOS MI IGLESIA
============================================================ */

document.addEventListener("DOMContentLoaded", iniciarFormulario);

function iniciarFormulario() {

    /* ========================================================
       ELEMENTOS PRINCIPALES
    ======================================================== */

    window.form = document.getElementById("registroForm");

    window.paginas = [...document.querySelectorAll(".page")];

    window.btnAnterior = document.getElementById("btnAnterior");

    window.btnSiguiente = document.getElementById("btnSiguiente");

    window.btnFinalizar = document.getElementById("btnFinalizar");

    window.progress = document.getElementById("progress");

    window.stepTitle = document.getElementById("stepTitle");

    window.stepCounter = document.getElementById("stepCounter");

    window.alertContainer = document.getElementById("alertContainer");

    window.loadingOverlay = document.getElementById("loadingOverlay");

    window.modal = document.getElementById("modal");

    window.modalContent = modal.querySelector(".modal-content");

    window.pantallaExito = document.getElementById("pantallaExito");

    window.codigoFinal = document.getElementById("codigoFinal");

    window.btnNuevoRegistro = document.getElementById("btnNuevoRegistro");



    /* ========================================================
       CONTROLES
    ======================================================== */

    window.sede = document.getElementById("sede");

    window.preguntaCasa = document.getElementById("preguntaCasa");

    window.contenedorCasa = document.getElementById("contenedorCasa");

    window.casaExpansion = document.getElementById("casaExpansion");

    window.politica = document.getElementById("politica");



    window.telefono = document.getElementById("telefono");

    window.estadoCivil = document.getElementById("estadoCivil");

    window.nivelAcademico = document.getElementById("nivelAcademico");



    window.discipuladosContainer =
        document.getElementById("discipuladosContainer");

    window.ministeriosContainer =
        document.getElementById("ministeriosContainer");

    window.eventosContainer =
        document.getElementById("eventosContainer");



    window.fotografia =
        document.getElementById("fotografia");

    /* ========================================================
       VARIABLES GLOBALES
    ======================================================== */

    window.paginaActual = 0;

    window.totalPaginas = paginas.length;

    window.configuracion = {};

    window.telefonoInput = null;



    iniciar();

}

/* ============================================================
   INICIALIZACIÓN GENERAL
============================================================ */

async function iniciar() {

    try {

        mostrarLoading(true);

        // Barra de progreso
        actualizarBarra();

        // Cargar todos los datos desde Configuración
        await cargarConfiguracion();

        // Inicializar teléfono internacional
        iniciarTelefono();

        // Construir controles dinámicos
        construirMinisterios();
        construirDiscipulados();
        construirEventos();

        // Registrar todos los eventos del formulario
        registrarEventos();

        // Fecha de registro
        fechaRegistro.value = new Date().toISOString();

        // Código temporal
        codigoPersona.value = "";

        mostrarLoading(false);

    } catch (error) {

        console.error(error);

        mostrarLoading(false);

        mostrarAlerta(
            "No fue posible cargar el formulario.",
            "error"
        );

    }

}