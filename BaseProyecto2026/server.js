const express = require('express');
const cors = require('cors');
const path = require('path');
const parkingRoutes = require('./routes/parking.routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Permite que el front se conecte
app.use(express.json()); // Permite leer datos JSON en las peticiones

// Servir archivos estáticos del Frontend
// Esto asume que tu index.html, style.css y main.js están en la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Conectar las rutas de la API
app.use('/api', parkingRoutes);

app.listen(PORT, () => {
    console.log(`==========================================`);
    console.log(`   Park Easy Server running on port ${PORT} `);
    console.log(`   http://localhost:${PORT}               `);
    console.log(`==========================================`);
});