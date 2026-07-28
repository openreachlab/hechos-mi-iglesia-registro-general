/* ============================================================
   REGISTRO GENERAL - HECHOS MI IGLESIA
   CONEXIÓN API GOOGLE APPS SCRIPT
============================================================ */

const API_URL = 
    "https://script.google.com/macros/s/AKfycbysf2H38rySVhKVKOoBmIztOyPAJFPV5AWbWZvMbXmNbdX_ihUpIptrgWC25hwoy4o/exec";
   //https://script.google.com/macros/s/AKfycbysf2H38rySVhKVKOoBmIztOyPAJFPV5AWbWZvMbXmNbdX_ihUpIptrgWC25hwoy4o/exec

/* ============================================================
   PETICIÓN GENERAL
============================================================ */

async function llamarAPI(accion, datos = {}) {


    try {


        const respuesta = await fetch(API_URL, {


            method: "POST",


            headers: {

                "Content-Type": "text/plain;charset=utf-8"

            },


            body: JSON.stringify({

                accion,

                ...datos

            })


        });



        const texto = await respuesta.text();

        const resultado = texto
            ? JSON.parse(texto)
            : {
                exito: false,
                mensaje: "Respuesta vacía del servidor"
            };



        return resultado;



    } catch(error) {


        console.error(
            "Error API:",
            error
        );


        throw error;


    }


}



/* ============================================================
   OBTENER CONFIGURACIÓN
============================================================ */

async function obtenerConfiguracion() {


    const respuesta =
        await llamarAPI(
            "obtenerConfiguracion"
        );


    if (!respuesta.exito) {


        throw new Error(
            respuesta.mensaje ||
            "No se pudo obtener configuración"
        );


    }


    return respuesta.datos;


}



/* ============================================================
   REGISTRAR PERSONA
============================================================ */

async function registrarPersona(datos) {


    return await llamarAPI(

        "registrarPersona",

        datos

    );


}

/* ============================================================
   VERIFICAR CONEXIÓN API
============================================================ */

async function probarConexion() {

    try {

        const respuesta =
            await llamarAPI(
                "ping"
            );

        return respuesta;

    } catch(error) {

        console.error(
            "API no disponible",
            error
        );

        return {
            exito:false,
            mensaje:"No hay conexión con el servidor"
        };

    }

}