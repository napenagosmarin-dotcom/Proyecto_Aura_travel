// backend/src/app.js
import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// __dirname equivalente para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde frontend
app.use(express.static(join(__dirname, '../../frontend')));

// Ruta principal: enviar index.html
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, '../../frontend/index.html'));
});

// Ruta de prueba
app.get('/api-info', (req, res) => {
    res.json({ 
        message: 'API de Aura Travel funcionando', 
        version: '1.0.0' 
    });
});

// Rutas de clientes y cabañas
import clientesRoutes from './routes/clientes.routes.js';
import cabanaRoutes from './routes/cabanas.routes.js';

app.use('/api', clientesRoutes);
app.use('/api', cabanaRoutes);

// Middleware de errores (404 y 500)
import { notFound, errorHandler } from './middlewares/error.middleware.js';
app.use(notFound);
app.use(errorHandler);

// ✅ Exportación para ES Modules
export default app;