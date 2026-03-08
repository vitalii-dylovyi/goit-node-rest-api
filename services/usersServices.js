import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import gravatar from 'gravatar';
import fs from 'fs/promises';
import path from 'path';
import { nanoid } from 'nanoid';
import { User } from '../db/sequelize.js';
import { JWT_SECRET } from '../middleware/authenticate.js';
import { sendVerificationEmail } from './emailService.js';

const avatarsDir = path.join(process.cwd(), 'public', 'avatars');

async function register(email, password) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const avatarURL = gravatar.url(email, {
    protocol: 'https',
    s: '200',
    d: 'identicon',
  });
  const verificationToken = nanoid();
  const user = await User.create({
    email,
    password: hashedPassword,
    avatarURL,
    verificationToken,
  });
  await sendVerificationEmail(email, verificationToken);
  return user;
}

async function findByEmail(email) {
  const user = await User.findOne({ where: { email } });
  return user;
}

async function findByVerificationToken(verificationToken) {
  const user = await User.findOne({ where: { verificationToken } });
  return user;
}

async function verifyUser(user) {
  await user.update({ verificationToken: null, verify: true });
}

async function resendVerificationEmail(email) {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;
  if (user.verify) return 'already_verified';
  await sendVerificationEmail(email, user.verificationToken);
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

async function updateAvatar(user, tempPath, originalName) {
  const ext = path.extname(originalName) || '.jpg';
  const filename = `user-${user.id}-${Date.now()}${ext}`;
  const destPath = path.join(avatarsDir, filename);
  await fs.rename(tempPath, destPath);
  const avatarURL = `/avatars/${filename}`;
  await user.update({ avatarURL });
  return avatarURL;
}

export default {
  register,
  findByEmail,
  findByVerificationToken,
  verifyUser,
  resendVerificationEmail,
  login,
  logout,
  updateAvatar,
};
