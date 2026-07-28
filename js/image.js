/* ============================================================
   IMÁGENES
============================================================ */

async function convertirImagenBase64() {

    if (!fotografia.files.length)
        return "";

    return new Promise((resolve, reject) => {

        const archivo = fotografia.files[0];

        const reader = new FileReader();

        reader.onload = () => {

            const base64 = reader.result
                .split(",")[1];

            resolve(base64);

        };

        reader.onerror = reject;

        reader.readAsDataURL(archivo);

    });

}