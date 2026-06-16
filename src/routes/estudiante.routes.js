const express = require('express');
const {
  crearEstudiante,
  obtenerEstudiantes,
  obtenerEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
} = require('../controllers/estudiante.controller');

const router = express.Router();

router.route('/').post(crearEstudiante).get(obtenerEstudiantes);

router
  .route('/:id')
  .get(obtenerEstudiante)
  .put(actualizarEstudiante)
  .delete(eliminarEstudiante);

module.exports = router;
