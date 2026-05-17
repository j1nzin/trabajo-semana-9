require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const clientesRoutes = require('./routes/clientes');
require('./models/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: 'API REST de clientes funcionando correctamente.',
    endpoints: {
      listar: 'GET /clientes',
      obtener: 'GET /clientes/:id',
      crear: 'POST /clientes',
      actualizar: 'PUT /clientes/:id',
      eliminar: 'DELETE /clientes/:id'
    }
  });
});

app.use('/clientes', clientesRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada.' });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
