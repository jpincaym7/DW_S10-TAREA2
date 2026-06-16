const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const estudianteRoutes = require('./routes/estudiante.routes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({
    ok: true,
    mensaje: 'API de Gestion de Estudiantes funcionando',
    endpoints: '/api/estudiantes',
  });
});

app.use('/api/estudiantes', estudianteRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
