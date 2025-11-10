// services/GestorTareas.js

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/tareas.json');
const ESTADOS_VALIDOS = ['pendiente', 'en curso', 'terminada', 'cancelada'];

// --- FUNCIONES IMPURAS (Efectos Secundarios) ---

/**
 * (Impura) Carga la lista de tareas desde el disco.
 * @returns {Array} Una nueva lista inmutable de tareas.
 */
const cargarTareas = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      const tareasJson = JSON.parse(data);
      // Congelamos cada objeto al cargarlo para asegurar la inmutabilidad
      return Object.freeze(tareasJson.map(t => Object.freeze(t)));
    }
  } catch (e) {
    console.error("Error al cargar tareas, empezando con lista vacía.", e);
  }
  // Devuelve un array vacío inmutable si no existe el archivo o hay error
  return Object.freeze([]);
};

/**
 * (Impura) Guarda una lista de tareas en el disco.
 * @param {Array} listaDeTareas - El estado actual de tareas a guardar.
 */
const guardarTareas = (listaDeTareas) => {
  try {
    // Asegurarse de que el directorio 'data' exista
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(listaDeTareas, null, 2));
  } catch (e) {
    console.error("Error al guardar tareas:", e);
  }
};

// --- FUNCIONES PURAS (Lógica de Negocio) ---

/**
 * (Pura) Agrega una nueva tarea a una lista.
 * @param {Array} lista - La lista de tareas actual.
 * @param {object} nuevaTarea - La tarea a agregar.
 * @returns {Array} Una *nueva* lista inmutable.
 */
const agregarTarea = (lista, nuevaTarea) => {
  return Object.freeze([...lista, nuevaTarea]);
};

/**
 * (Pura) Elimina una tarea de una lista usando su ID.
 * @param {Array} lista - La lista de tareas actual.
 * @param {string} idAEliminar - El ID de la tarea a eliminar.
 * @returns {Array} Una *nueva* lista inmutable sin la tarea.
 */
const eliminarTarea = (lista, idAEliminar) => {
  return Object.freeze(lista.filter(t => t.id !== idAEliminar));
};

/**
 * (Pura) Cambia el estado de una tarea usando su ID.
 * @param {Array} lista - La lista de tareas actual.
 * @param {string} idAModificar - El ID de la tarea a modificar.
 * @param {string} nuevoEstado - El nuevo estado (ej: 'completada').
 * @returns {Array} Una *nueva* lista inmutable con la tarea actualizada.
 */
const cambiarEstadoTarea = (lista, idAModificar, nuevoEstado) => {
  if (!ESTADOS_VALIDOS.includes(nuevoEstado)) {
    throw new Error('Estado inválido');
  }

  return Object.freeze(
    lista.map(tarea =>
      // Si no es la tarea, devuélvela tal cual
      (tarea.id !== idAModificar)
        ? tarea
        // Si es la tarea, devuelve un *nuevo objeto*
        : Object.freeze({ ...tarea, estado: nuevoEstado })
    )
  );
};

/**
 * (Pura) Busca tareas por título.
 * @param {Array} lista - La lista de tareas actual.
 * @param {string} busqueda - El texto a buscar.
 * @returns {Array} Una *nueva* lista con las tareas filtradas.
 */
const buscarTareas = (lista, busqueda) => {
    if (!busqueda) return lista;
    return lista.filter(t => t.titulo.toLowerCase().includes(busqueda.toLowerCase()));
};

/**
 * (Pura) Simplemente devuelve la lista (podría usarse para ordenar, etc.)
 */
const listarTareas = (lista) => lista;

// --- EXPORTACIONES ---
module.exports = {
  // Impuras
  cargarTareas,
  guardarTareas,
  // Puras
  agregarTarea,
  eliminarTarea,
  cambiarEstadoTarea,
  listarTareas,
  buscarTareas
};