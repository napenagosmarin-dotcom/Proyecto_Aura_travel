const express = require('express');
const path = require('path');
const app = express();

const clientesRoutes = require('./routes/clientes.routes');
const cabanaRoutes   = require('./routes/cabanas.routes');

const { notFound, errorHandler } = require('./errors/error.middleware');

// Middleware para leer JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta frontend (CORREGIDO)
app.use(express.static(path.join(__dirname, '../../frontend')));

// Ruta principal: enviar index.html (CORREGIDO)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/pages/index.html'));
});

// Ruta de prueba
app.get('/api-info', (req, res) => {
    res.json({ message: 'API de Aura Travel funcionando', version: '1.0.0' });
});

// Rutas de clientes
app.use('/api', clientesRoutes);

// Rutas de cabañas
app.use('/api', cabanaRoutes);

// Manejo de errores 404
app.use(notFound);

// Manejo general de errores
app.use(errorHandler);

module.exports = app;