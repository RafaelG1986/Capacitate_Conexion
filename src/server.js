import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import routes from './routes/index.js';
import { testConnection } from './db/sequelize.js';
import { syncDb } from './models/index.js';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Servir archivos estáticos si existe la carpeta public
app.use(express.static('public'));

// Resolver __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta raíz: servir index.html
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Manejar POST accidental a la raíz
app.post('/', (_req, res) => res.redirect('/'));

// Rutas
app.use('/api', routes);

// Salud
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = Number(process.env.PORT || 3000);

async function start() {
  try {
    await testConnection();
    await syncDb();
    app.listen(PORT, () => console.log(`🚀 Server listo en http://localhost:${PORT}`));
  } catch (err) {
    console.error('No se pudo iniciar el servidor:', err.message);
    process.exit(1);
  }
}

start();
