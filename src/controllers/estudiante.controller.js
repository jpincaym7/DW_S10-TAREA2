const Estudiante = require('../models/estudiante.model');

const crearEstudiante = async (req, res, next) => {
  try {
    const estudiante = await Estudiante.create(req.body);
    res.status(201).json({ ok: true, data: estudiante });
  } catch (error) {
    next(error);
  }
};

const obtenerEstudiantes = async (req, res, next) => {
  try {
    const estudiantes = await Estudiante.find().sort({ createdAt: -1 });
    res
      .status(200)
      .json({ ok: true, total: estudiantes.length, data: estudiantes });
  } catch (error) {
    next(error);
  }
};

const obtenerEstudiante = async (req, res, next) => {
  try {
    const estudiante = await Estudiante.findById(req.params.id);

    if (!estudiante) {
      return res
        .status(404)
        .json({ ok: false, mensaje: 'Estudiante no encontrado' });
    }

    res.status(200).json({ ok: true, data: estudiante });
  } catch (error) {
    next(error);
  }
};

const actualizarEstudiante = async (req, res, next) => {
  try {
    const estudiante = await Estudiante.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!estudiante) {
      return res
        .status(404)
        .json({ ok: false, mensaje: 'Estudiante no encontrado' });
    }

    res.status(200).json({ ok: true, data: estudiante });
  } catch (error) {
    next(error);
  }
};

const eliminarEstudiante = async (req, res, next) => {
  try {
    const estudiante = await Estudiante.findByIdAndDelete(req.params.id);

    if (!estudiante) {
      return res
        .status(404)
        .json({ ok: false, mensaje: 'Estudiante no encontrado' });
    }

    res.status(200).json({
      ok: true,
      mensaje: 'Estudiante eliminado correctamente',
      data: estudiante,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  crearEstudiante,
  obtenerEstudiantes,
  obtenerEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
};
