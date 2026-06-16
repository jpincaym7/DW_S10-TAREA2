const notFound = (req, res, next) => {
  res.status(404).json({
    ok: false,
    mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

const errorHandler = (err, req, res, next) => {
  let status = 500;
  let mensaje = 'Error interno del servidor';

  if (err.name === 'CastError') {
    status = 400;
    mensaje = `ID inválido: ${err.value}`;
  }

  if (err.name === 'ValidationError') {
    status = 400;
    mensaje = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  if (err.code === 11000) {
    status = 409;
    const campo = Object.keys(err.keyValue)[0];
    mensaje = `Ya existe un registro con ese ${campo}: ${err.keyValue[campo]}`;
  }

  console.error('Error:', err.message);

  res.status(status).json({ ok: false, mensaje });
};

module.exports = { notFound, errorHandler };
