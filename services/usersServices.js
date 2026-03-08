import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../db/sequelize.js';
import { JWT_SECRET } from '../middleware/authenticate.js';

async function register(email, password) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    email,
    password: hashedPassword,
  });
  return user;
}

async function findByEmail(email) {
  const user = await User.findOne({ where: { email } });
  return user;
}

async function login(user, password) {
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;
  const token = jwt.sign({ id: user.id }, JWT_SECRET);
  await user.update({ token });
  return { token, user };
}

async function logout(user) {
  await user.update({ token: null });
}

export default {
  register,
  findByEmail,
  login,
  logout,
};
