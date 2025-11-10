// models/Tarea.js

/**
 * (Pura) Genera un ID simple y único.
 */
const generarId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

/**
 * (Pura) Crea un nuevo objeto de tarea inmutable.
 * @param {string} titulo El título de la tarea.
 * @param {object} opciones Opciones adicionales (descripcion, fechaVencimiento, dificultad)
 * @returns {object} Una nueva tarea congelada.
 */
const crearTarea = (titulo, opciones = {}) => {
    
    // Convertir la fecha si viene como string
    let fecha = opciones.fechaVencimiento || null;
    if (fecha && typeof fecha === 'string' && fecha.trim() !== '') {
        // Simple regex para DD-MM-AAAA a AAAA-MM-DD (ISO)
        const partes = fecha.match(/^(\d{2})-(\d{2})-(\d{4})$/);
        if (partes) {
            fecha = `${partes[3]}-${partes[2]}-${partes[1]}`;
        }
    }

    return Object.freeze({
        id: generarId(),
        titulo: titulo,
        descripcion: opciones.descripcion || '',
        estado: 'pendiente',
        fechaCreacion: new Date().toISOString(), // Usar ISO para consistencia en JSON
        fechaVencimiento: fecha,
        dificultad: opciones.dificultad || 'facil'
    });
};

module.exports = { crearTarea };