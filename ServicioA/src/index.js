const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./auth.routes');
const app = express();
app.use(cors());
app.use(express.json());

app.use('/', authRoutes);
app.use((err, req, res, next) => {
 console.error('[AUTH][ERROR]', err);
 res.status(500).json({ error: 'Error interno del servidor' });
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servicio A en http://localhost:${PORT}`));


/*cd servicio-auth
node src/index.js

cd a la carpeta general y luego node src/index.js porque si me meto hasta la carpeta
del index el node no va a encontrar el .env porque esta afuera de src mientras que con
node src/index.js aun sigo en ServicioA


Cuando ejecutas next(err) (con un parámetro de error), Express sabe que ocurrió un error y 
busca automáticamente un middleware especial que tenga 4 parámetros.

*/