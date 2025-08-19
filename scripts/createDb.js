import 'dotenv/config';
import mysql from 'mysql2/promise';

async function main() {
  const {
    DB_HOST = 'localhost',
    DB_PORT = '3306',
    DB_USER = 'root',
    DB_PASS = '',
    DB_NAME = 'capacitate_conexion',
  } = process.env;

  if (!DB_NAME) {
    console.error('❌ DB_NAME no está definido en el .env');
    process.exit(1);
  }

  try {
    const connection = await mysql.createConnection({
      host: DB_HOST,
      port: Number(DB_PORT),
      user: DB_USER,
      password: DB_PASS,
      multipleStatements: true,
    });

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );

    console.log(`✅ Base de datos creada o ya existente: ${DB_NAME}`);
    await connection.end();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error creando la base de datos:', err.message);
    process.exit(1);
  }
}

main();
