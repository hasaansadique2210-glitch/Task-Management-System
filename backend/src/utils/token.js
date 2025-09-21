import jwt from 'jsonwebtoken';

export function generateToken(userId) {
  const secret = process.env.JWT_SECRET || 'devsecret';
  return jwt.sign({ id: userId }, secret, { expiresIn: '7d' });
}


