# Capacitate Conexion - Backend

## Requisitos
- Node.js 18+
- MySQL 8+

## Configuración
1. Copia .env.example a .env y ajusta valores de MySQL y JWT.
2. (Opcional) Crea la base de datos con script:
   ```bash
   npm run db:create
   ```
   Esto ejecuta `CREATE DATABASE IF NOT EXISTS <DB_NAME>` usando tus variables `.env`.

## Instalación
```bash
npm install
npm run dev
```

## Endpoints
- POST `/api/auth/register` { name, email, password, role? }
- POST `/api/auth/login` { email, password }
- GET `/api/auth/me` (Bearer token)
