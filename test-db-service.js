/**
 * Servicio de Base de Datos de Prueba (Local API)
 * Totalmente desacoplado: No modifica ni interfiere con Firebase / Firestore.
 */

const TEST_DB_CONFIG = {
    baseUrl: 'http://localhost:3000/api/v1/collection',
    defaultCollection: 'gym', // Colección principal para Gym / Comidas
    apiKey: null // Coloca tu 'sk_live_...' si tu servidor lo requiere
};

/**
 * 1. Petición POST: Guarda un nuevo registro en la base de datos de prueba.
 * @param {Object} datos - Objeto con los datos del formulario/registro a guardar.
 * @param {string} [coleccion] - Nombre de la colección (por defecto: 'gym').
 * @returns {Promise<Object|null>} Resultado de la petición o null si falló.
 */
async function enviarFormulario(datos, coleccion = TEST_DB_CONFIG.defaultCollection) {
    const url = `${TEST_DB_CONFIG.baseUrl}/${coleccion}`;
    
    try {
        const headers = {
            'Content-Type': 'application/json'
        };

        if (TEST_DB_CONFIG.apiKey) {
            headers['x-api-key'] = TEST_DB_CONFIG.apiKey;
        }

        const respuesta = await fetch(url, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(datos)
        });

        if (!respuesta.ok) {
            throw new Error(`HTTP error! status: ${respuesta.status}`);
        }

        const resultado = await respuesta.json();
        console.log('✅ [Test DB] Guardado con éxito:', resultado);
        return resultado;
    } catch (error) {
        // Log seguro para no romper la ejecución de la app si el servidor local no está encendido
        console.warn('⚠️ [Test DB] Error al guardar en la base de datos de prueba local:', error.message);
        return null;
    }
}

/**
 * 2. Petición GET: Consulta registros de la base de datos de prueba.
 * @param {Object} [opciones] - Opciones de paginación y colección.
 * @param {string} [opciones.coleccion='gym'] - Nombre de la colección.
 * @param {number} [opciones.limit=20] - Cantidad máxima de registros a traer.
 * @param {number} [opciones.page=1] - Número de página.
 * @returns {Promise<Array|null>} Array de registros o null si falló.
 */
async function obtenerRegistros({ coleccion = TEST_DB_CONFIG.defaultCollection, limit = 20, page = 1 } = {}) {
    const url = `${TEST_DB_CONFIG.baseUrl}/${coleccion}?limit=${limit}&page=${page}`;

    try {
        const headers = {};

        if (TEST_DB_CONFIG.apiKey) {
            headers['x-api-key'] = TEST_DB_CONFIG.apiKey;
        }

        const respuesta = await fetch(url, {
            method: 'GET',
            headers: headers
        });

        if (!respuesta.ok) {
            throw new Error(`HTTP error! status: ${respuesta.status}`);
        }

        const resultado = await respuesta.json();
        console.log('📋 [Test DB] Registros obtenidos:', resultado.data || resultado);
        return resultado.data || resultado;
    } catch (error) {
        console.warn('⚠️ [Test DB] Error al consultar la base de datos de prueba local:', error.message);
        return null;
    }
}

// Exponer globalmente en window para usar desde cualquier script o consola
window.enviarFormulario = enviarFormulario;
window.obtenerRegistros = obtenerRegistros;
window.testDB = {
    config: TEST_DB_CONFIG,
    guardar: enviarFormulario,
    enviarFormulario: enviarFormulario,
    consultar: obtenerRegistros,
    obtenerRegistros: obtenerRegistros
};
