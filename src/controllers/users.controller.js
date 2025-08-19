import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';

export async function listUsers(_req, res) {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'isActive', 'createdAt', 'updatedAt'],
      order: [['createdAt', 'DESC']],
    });
    return res.json({ users });
  } catch (err) {
    return res.status(500).json({ message: 'Error al listar usuarios', error: err.message });
  }
}

export async function createUser(req, res) {
  try {
    const { name, email, password, role = 'member', isActive = true } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email y password son requeridos' });
    }
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email ya registrado' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash, role, isActive });
    return res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive } });
  } catch (err) {
    return res.status(500).json({ message: 'Error al crear usuario', error: err.message });
  }
}
