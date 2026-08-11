/* ============================================================
   CARGAR CONFIGURACIÓN
============================================================ */

async function cargarConfiguracion() {

    const datos = await obtenerConfiguracion();

    configuracion = {

        sedes: [],
        casas: [],
        ministerios: [],
        discipulados: [],
        etapas: [],
        eventos: [],
        estadosCiviles: [],
        nivelesAcademicos: []

    };



    datos.forEach(item => {

        const tipo = item.tipo.trim();

        const valor = item.valor.trim();

        switch (tipo) {

            case "Sede":

                configuracion.sedes.push(valor);

                break;

            case "Casa de expansión":

                configuracion.casas.push(valor);

                break;

            case "Ministerios":

                configuracion.ministerios.push(valor);

                break;

            case "Discipulados":

                configuracion.discipulados.push(valor);

                break;

            case "Etapa_discipulado":

                configuracion.etapas.push(valor);

                break;

            case "Eventos":

                configuracion.eventos.push(valor);

                break;

            case "Estado civil":

                configuracion.estadosCiviles.push(valor);

                break;

            case "Nivel Académico":

                configuracion.nivelesAcademicos.push(valor);

                break;

        }

    });



    cargarSelectSedes();

    cargarSelectCasas();

    cargarEstadoCivil();

    cargarNivelAcademico();

}

/* ============================================================
   LLENAR SELECT
============================================================ */

function llenarSelect(select, datos, placeholder) {

    select.innerHTML = "";

    const opcionInicial =
        document.createElement("option");

    opcionInicial.value = "";

    opcionInicial.textContent = placeholder;

    select.appendChild(opcionInicial);



    datos.forEach(item => {

        const option =
            document.createElement("option");

        option.value = item;

        option.textContent = item;

        select.appendChild(option);

    });

}



/* ============================================================
   SEDES
============================================================ */

function cargarSelectSedes() {

    llenarSelect(

        sede,

        configuracion.sedes,

        "Selecciona una sede"

    );

}



/* ============================================================
   CASAS
============================================================ */

function cargarSelectCasas() {

    llenarSelect(

        casaExpansion,

        configuracion.casas,

        "Selecciona una Casa de Expansión"

    );

}



/* ============================================================
   ESTADO CIVIL
============================================================ */

function cargarEstadoCivil() {

    llenarSelect(

        estadoCivil,

        configuracion.estadosCiviles,

        "Selecciona"

    );

}



/* ============================================================
   NIVEL ACADÉMICO
============================================================ */

function cargarNivelAcademico() {

    llenarSelect(

        nivelAcademico,

        configuracion.nivelesAcademicos,

        "Selecciona"

    );

}

/* ============================================================
   CONSTRUCTORES DINÁMICOS
============================================================ */

/* ============================================================
   MINISTERIOS
============================================================ */

function construirMinisterios() {

    ministeriosContainer.innerHTML = "";

    configuracion.ministerios.forEach(ministerio => {

        const label = document.createElement("label");

        label.className = "checkbox-item";

        label.innerHTML = `
            <input
                type="checkbox"
                name="ministerios"
                value="${ministerio}">
            <span>${ministerio}</span>
        `;

        ministeriosContainer.appendChild(label);

    });

}


/* ============================================================
   DISCIPULADOS
============================================================ */

function construirDiscipulados() {

    discipuladosContainer.innerHTML = "";

    configuracion.discipulados.forEach(nombre => {

        const requiereAnio =
            nombre === "CEBCO" ||
            nombre === "RHEMA" ||
            nombre === "RHEMA tercer año" ||
            nombre === "Curso Prematrimonial";

        const opciones = configuracion.etapas
            .map(etapa =>
                `<option value="${etapa}">${etapa}</option>`
            )
            .join("");

        const card = document.createElement("div");

        card.className = "discipulado-card";

        card.innerHTML = `

            <label class="checkbox-item discipulado-check">

                <input
                    type="checkbox"
                    class="checkDiscipulado">

                <span class="nombre">

                    ${nombre}

                </span>

            </label>

            <div class="discipulado-detalles hidden">

                <div class="campo">

                    <label>Estado</label>

                    <select class="estadoDiscipulado">

                        <option value="">Selecciona</option>

                        ${opciones}

                    </select>

                </div>

                ${
                    requiereAnio
                    ?
                    `
                    <div class="campo campoAnio hidden">

                        <label class="labelAnio">
                            Año
                        </label>

                        <input
                            type="text"
                            class="anioGraduacion"
                            placeholder="-">

                    </div>
                    `
                    :
                    ""
                }

            </div>

        `;

        discipuladosContainer.appendChild(card);

    });

    registrarEventosDiscipulados();

}

/* ============================================================
   EVENTOS
============================================================ */

function construirEventos() {

    eventosContainer.innerHTML = "";

    configuracion.eventos.forEach(evento => {

        const card = document.createElement("label");

        card.className = "evento-card";

        card.innerHTML = `

            <input
                type="checkbox"
                class="checkEvento">

            <span class="evento-titulo">

                ${evento}

            </span>

        `;

        eventosContainer.appendChild(card);

    });

}