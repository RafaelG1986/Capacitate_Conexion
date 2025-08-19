import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/User.js';

dotenv.config();

const { JWT_SECRET = 'changeme' } = process.env;

export async function authMiddleware(req, res, next) {
  try {
    const auth = req.headers['authorization'] || '';
    const [, token] = auth.split(' ');
    if (!token) return res.status(401).json({ message: 'Token requerido' });

    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(payload.sub);
    if (!user || !user.isActive) return res.status(401).json({ message: 'Token inválido' });

    req.user = { id: user.id, email: user.email, name: user.name, role: user.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'No autorizado', error: err.message });
  }
}
