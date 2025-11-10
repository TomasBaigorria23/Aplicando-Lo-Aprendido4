// menu.js

// Importamos el módulo de funciones (ya no es una clase)
const Gestor = require('./services/GestorTareas');
// Importamos las funciones de menú
const { 
    agregarTareaMenu, 
    verTareasMenu, 
    buscarTareaMenu, 
    eliminarTareaMenu, 
    editarEstadoMenu 
} = require('./utils/accionesTareas');

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * El bucle principal del menú.
 * Es una función recursiva que siempre recibe el estado actual.
 * @param {Array} estadoApp El estado actual (inmutable) de las tareas.
 */
function mostrarMenu(estadoApp) {
    console.log('\n--- Gestor de Tareas (Funcional) ---');
    console.log('1 - Agregar nueva tarea');
    console.log('2 - Ver tareas');
    console.log('3 - Buscar tarea');
    console.log('4 - Eliminar tarea');
    console.log('5 - Editar estado de tarea');
    console.log('6 - Salir');
    
    rl.question('Elige una opción: ', (opcion) => {
        manejarOpcion(opcion, estadoApp);
    });
}

/**
 * El "Controlador". Decide qué acción ejecutar.
 * @param {string} opcion La opción elegida por el usuario.
 * @param {Array} estadoApp El estado antes de la acción.
 */
function manejarOpcion(opcion, estadoApp) {
    
    /**
     * Este es el callback que se pasa a todas las acciones.
     * Cuando una acción termina, llama a esta función.
     * @param {Array} nuevoEstado El estado devuelto por la acción.
     */
    const onAccionCompleta = (nuevoEstado) => {
        // Efecto secundario: Si el estado cambió, guárdalo.
        if (nuevoEstado !== estadoApp) {
            Gestor.guardarTareas(nuevoEstado);
        }
        
        // Siguiente iteración del bucle
        mostrarMenu(nuevoEstado);
    };

    switch (opcion.trim()) {
        case '1':
            agregarTareaMenu(rl, estadoApp, onAccionCompleta);
            break;
        case '2':
            verTareasMenu(estadoApp, onAccionCompleta);
            break;
        case '3':
            buscarTareaMenu(rl, estadoApp, onAccionCompleta);
            break;
        case '4':
            eliminarTareaMenu(rl, estadoApp, onAccionCompleta);
            break;
        case '5':
            editarEstadoMenu(rl, estadoApp, onAccionCompleta);
            break;
        case '6':
            console.log('¡Adiós!');
            rl.close();
            // No llamamos a onAccionCompleta, rompiendo el bucle.
            break;
        default:
            console.log('Opción inválida.');
            mostrarMenu(estadoApp); // Vuelve a mostrar el menú con el mismo estado
    }
}

// --- PUNTO DE ENTRADA DE LA APLICACIÓN ---
function iniciarApp() {
    console.log("Cargando tareas...");
    
    // 1. (Impuro) Carga el estado inicial desde el disco
    const estadoInicial = Gestor.cargarTareas();
    
    // 2. Inicia el bucle principal con el estado inicial
    mostrarMenu(estadoInicial);
}

// ¡Ejecutar!
iniciarApp();