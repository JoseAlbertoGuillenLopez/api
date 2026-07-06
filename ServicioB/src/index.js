const express = require('express');
const cors = require('cors');
require('dotenv').config();
const tareasRoutes = require('./tareas.routes');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/salud', (req, res) => res.json({ servicio: 'recurso', estado: 'ok' }));
app.use('/', tareasRoutes);
app.use((err, req, res, next) => {
 console.error('[RECURSO][ERROR]', err);
 res.status(500).json({ error: 'Error interno del servidor' });
});
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Servicio B en http://localhost:${PORT}`)); 