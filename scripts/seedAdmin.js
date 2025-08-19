import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { User } from '../src/models/User.js';
import { syncDb } from '../src/models/index.js';
import { testConnection } from '../src/db/sequelize.js';

async function main() {
  const ADMIN_NAME = process.env.ADMIN_NAME || 'Administrador';
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@demo.com';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Secret123';

  try {
    await testConnection();
    await syncDb();

    const exists = await User.findOne({ where: { email: ADMIN_EMAIL } });
    if (exists) {
      console.log(`ℹ️  Ya existe un usuario admin con email: ${ADMIN_EMAIL}`);
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    const user = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      isActive: true,
    });

    console.log('✅ Usuario admin creado:');
    console.log({ id: user.id, name: user.name, email: user.email, role: user.role });
    if (!process.env.ADMIN_PASSWORD) {
      console.log('⚠️  Contraseña por defecto usada: "Secret123". Cámbiala estableciendo ADMIN_PASSWORD en tu .env y actualizando el usuario.');
    }
    process.exit(0);
  } catch (err) {
    console.error('❌ Error al sembrar admin:', err.message);
    process.exit(1);
  }
}

main();
