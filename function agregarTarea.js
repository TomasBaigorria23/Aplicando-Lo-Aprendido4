// utils/accionesTareas.js

const Gestor = require('../services/GestorTareas');
const { crearTarea } = require('../models/Tarea');

/**
 * Todas las funciones aquí son "impuras" porque interactúan con la consola (rl).
 * Reciben el estado actual (estadoApp) y un callback.
 * Llaman a funciones puras del Gestor y pasan el *nuevo estado* al callback.
 */

function agregarTareaMenu(rl, estadoApp, callback) {
    rl.question('Título de la tarea: ', (titulo) => {
        rl.question('¿Descripción? (opcional): ', (descripcion) => {
            rl.question('¿Fecha de vencimiento? (DD-MM-AAAA, opcional): ', (fechaVencimiento) => {
                rl.question('Dificultad (facil/medio/dificil, default facil): ', (dificultad) => {
                    
                    // 1. Crear la tarea (Puro)
                    const nuevaTarea = crearTarea(titulo, {
                        descripcion: descripcion,
                        fechaVencimiento: fechaVencimiento || null,
                        dificultad: dificultad || 'facil'
                    });
                    
                    // 2. Calcular el nuevo estado (Puro)
                    const nuevoEstado = Gestor.agregarTarea(estadoApp, nuevaTarea);

                    console.log('\nTarea agregada.');
                    
                    // 3. Devolver el nuevo estado al bucle principal
                    callback(nuevoEstado);
                });
            });
        });
    });
}

function verTareasMenu(estadoApp, callback) {
    const tareas = Gestor.listarTareas(estadoApp);
    
    console.log('\n--- Tus Tareas ---');
    if (tareas.length === 0) {
        console.log('No hay tareas.');
    } else {
        tareas.forEach((t, i) => {
            console.log(`${i + 1}. ${t.titulo} [${t.estado}] - Dificultad: ${t.dificultad}${t.fechaVencimiento ? ` - Vence: ${t.fechaVencimiento}` : ''}`);
        });
    }
    
    // No hay cambio de estado, solo devolvemos el estado original
    callback(estadoApp);
}

function buscarTareaMenu(rl, estadoApp, callback) {
    rl.question('Buscar por título: ', (busqueda) => {
        // 1. Lógica de búsqueda (Pura)
        const tareas = Gestor.buscarTareas(estadoApp, busqueda);
        
        console.log('\n--- Resultados de Búsqueda ---');
        if (tareas.length === 0) {
            console.log('\nNo se encontraron tareas.');
        } else {
            tareas.forEach((t, i) => {
                console.log(`${i + 1}. ${t.titulo} [${t.estado}] - Dificultad: ${t.dificultad}`);
            });
        }
        
        // No hay cambio de estado
        callback(estadoApp);
    });
}

function eliminarTareaMenu(rl, estadoApp, callback) {
    const tareas = Gestor.listarTareas(estadoApp);
    
    if (tareas.length === 0) {
        console.log('\nNo hay tareas para eliminar.');
        callback(estadoApp);
        return;
    }
    
    tareas.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo}`);
    });

    rl.question('Número de tarea a eliminar: ', (num) => {
        const indice = parseInt(num) - 1;
        const tareaAEliminar = tareas[indice]; // Obtenemos la tarea por su índice
        
        if (tareaAEliminar) {
            // 1. Calcular el nuevo estado (Puro), usando el ID
            const nuevoEstado = Gestor.eliminarTarea(estadoApp, tareaAEliminar.id);
            console.log('Tarea eliminada.');
            
            // 2. Devolver el nuevo estado
            callback(nuevoEstado);
        } else {
            console.log('Número inválido.');
            callback(estadoApp); // No hay cambio
        }
    });
}

function editarEstadoMenu(rl, estadoApp, callback) {
    const tareas = Gestor.listarTareas(estadoApp);
    
    if (tareas.length === 0) {
        console.log('\nNo hay tareas para editar.');
        callback(estadoApp);
        return;
    }

    tareas.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo} [${t.estado}]`);
    });

    rl.question('Número de tarea a editar estado: ', (num) => {
        const indice = parseInt(num) - 1;
        const tareaAEditar = tareas[indice]; // Obtenemos la tarea por su índice
        
        if (tareaAEditar) {
            rl.question('Nuevo estado (pendiente/en curso/terminada/cancelada): ', (nuevoEstado) => {
                try {
                    // 1. Calcular el nuevo estado (Puro), usando el ID
                    const nuevoEstadoApp = Gestor.cambiarEstadoTarea(estadoApp, tareaAEditar.id, nuevoEstado.trim());
                    console.log('Estado actualizado.');
                    
                    // 2. Devolver el nuevo estado
                    callback(nuevoEstadoApp);
                } catch (e) {
                    console.log('Error: Estado inválido.');
                    callback(estadoApp); // No hay cambio
                }
            });
        } else {
            console.log('Número inválido.');
            callback(estadoApp); // No hay cambio
        }
    });
}

module.exports = { 
    agregarTareaMenu, 
    verTareasMenu, 
    buscarTareaMenu, 
    eliminarTareaMenu, 
    editarEstadoMenu 
};