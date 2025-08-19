import { sequelize } from '../db/sequelize.js';
import { User } from './User.js';

export async function syncDb() {
  await sequelize.sync();
}

export { sequelize, User };
