const express = require('express');
const router = express.Router();
const controlador = require('../controllers/vehiculo48.controller');

// Página principal - lista y acciones
router.get('/', controlador.mostrarIndex);

// Formulario para nuevo/editar
router.get('/vehiculo', controlador.mostrarFormulario);

// Guardar nuevo
router.post('/guardar', controlador.guardarVehiculo);

// Modificar (por id)
router.post('/modificar/:id', controlador.modificarVehiculo);

// Eliminar (por id)
router.get('/eliminar/:id', controlador.eliminarVehiculo);

// Mostrar todos en vista independiente
router.get('/mostrar', controlador.mostrarTodos);

module.exports = router;
