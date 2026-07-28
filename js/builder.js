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
            nombre === "RHEMA tercer año";

        const opciones = configuracion.etapas
            .map(etapa => `<option value="${etapa}">${etapa}</option>`)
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

                        ${opciones}

                    </select>

                </div>

                ${
                    requiereAnio
                    ?
                    `
                    <div class="campo campoAnio hidden">

                        <label>Año de graduación</label>

                        <input
                            type="number"
                            class="anioGraduacion"
                            min="1980"
                            max="${new Date().getFullYear()}"
                            placeholder="2024">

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

    const meses = [

        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre"

    ];

    const anioActual = new Date().getFullYear();

    configuracion.eventos.forEach(evento => {

        const opcionesMes = meses
            .map(mes => `<option value="${mes}">${mes}</option>`)
            .join("");

        let opcionesAnio = "";

        for(let i=anioActual;i>=2010;i--){

            opcionesAnio += `
                <option value="${i}">
                    ${i}
                </option>
            `;

        }

        const card = document.createElement("div");

        card.className = "evento-card";

        card.innerHTML = `

            <label class="checkbox-item evento-check">

                <input
                    type="checkbox"
                    class="checkEvento">

                <span class="evento-titulo">

                    ${evento}

                </span>

            </label>

            <div class="evento-detalles hidden">

                <select class="eventoMes">

                    <option value="">Mes</option>

                    ${opcionesMes}

                </select>

                <select class="eventoAnio">

                    <option value="">Año</option>

                    ${opcionesAnio}

                </select>

            </div>

        `;

        eventosContainer.appendChild(card);

    });

    registrarEventosEventos();

}