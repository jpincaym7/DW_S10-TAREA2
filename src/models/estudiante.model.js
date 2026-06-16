const mongoose = require('mongoose');

const estudianteSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    apellido: {
      type: String,
      required: [true, 'El apellido es obligatorio'],
      trim: true,
    },
    matricula: {
      type: String,
      required: [true, 'La matrícula es obligatoria'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'El formato del email no es válido',
      ],
    },
    carrera: {
      type: String,
      required: [true, 'La carrera es obligatoria'],
      trim: true,
    },
    semestre: {
      type: Number,
      min: [1, 'El semestre mínimo es 1'],
      max: [12, 'El semestre máximo es 12'],
    },
    promedio: {
      type: Number,
      min: [0, 'El promedio no puede ser negativo'],
      max: [10, 'El promedio máximo es 10'],
    },
    activo: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Estudiante', estudianteSchema);
