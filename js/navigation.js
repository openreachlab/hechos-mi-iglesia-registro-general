/* ============================================================
   REGISTRO DE EVENTOS
============================================================ */

function registrarEventos() {

    console.count("registrarEventos");
    
    /* ---------------------------
       Navegación
    --------------------------- */

    btnAnterior.addEventListener(
        "click",
        paginaAnterior
    );

    btnSiguiente.addEventListener(
        "click",
        paginaSiguiente
    );


    /* ---------------------------
       Envío final
    --------------------------- */

    form.addEventListener(
        "submit",
        enviarFormulario
    );


    /* ---------------------------
       Cambio de sede
    --------------------------- */

    sede.addEventListener(
        "change",
        manejarCambioSede
    );


    /* ---------------------------
       Casa de expansión
    --------------------------- */

    document
        .querySelectorAll(
            'input[name="asisteCasa"]'
        )
        .forEach(radio => {

            radio.addEventListener(
                "change",
                manejarCasaExpansion
            );

        });


    /* ---------------------------
       Bautismo
    --------------------------- */

    document
        .querySelectorAll(
            'input[name="bautizado"]'
        )
        .forEach(radio => {

            radio.addEventListener(
                "change",
                manejarBautismo
            );

        });


    /* ---------------------------
       Nivel académico
    --------------------------- */

    nivelAcademico.addEventListener(
        "change",
        manejarNivelAcademico
    );


    /* ---------------------------
       Fotografía
    --------------------------- */

    fotografia.addEventListener(
        "change",
        manejarFotografia
    );

    document
        .getElementById("btnEliminarFoto")
        .addEventListener(
            "click",
            eliminarFotografia
        );

    btnNuevoRegistro.addEventListener("click", () => {

        location.reload();

    });

}

/* ============================================================
   NAVEGACIÓN
============================================================ */

function paginaSiguiente() {

    if (!validarPagina()) return;

    if (paginaActual >= totalPaginas - 1)
        return;

    paginas[paginaActual].classList.remove("active");

    paginaActual++;

    paginas[paginaActual].classList.add("active");

    actualizarBarra();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

function paginaAnterior() {

    if (paginaActual <= 0)
        return;

    paginas[paginaActual].classList.remove("active");

    paginaActual--;

    paginas[paginaActual].classList.add("active");

    actualizarBarra();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/* ============================================================
   BARRA DE PROGRESO
============================================================ */

function actualizarBarra() {

    const porcentaje =
        ((paginaActual + 1) / totalPaginas) * 100;

    progress.style.width =
        porcentaje + "%";

    const pagina =
        paginas[paginaActual];

    stepCounter.textContent =
        `Paso ${paginaActual + 1} de ${totalPaginas}`;

    stepTitle.textContent =
        pagina.dataset.title;


    btnAnterior.style.display =
        paginaActual === 0
            ? "none"
            : "inline-flex";


    btnSiguiente.classList.toggle(
        "hidden",
        paginaActual === totalPaginas - 1
    );


    btnFinalizar.classList.toggle(
        "hidden",
        paginaActual !== totalPaginas - 1
    );

}