import jwt from 'jsonwebtoken';
import { User } from '../db/sequelize.js';
import HttpError from '../helpers/HttpError.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(HttpError(401, 'Not authorized'));
  }
  const token = authHeader.slice(7);
  try {
    const { id } = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(id);
    if (!user || user.token !== token) {
      return next(HttpError(401, 'Not authorized'));
    }
    req.user = user;
    next();
  } catch {
    return next(HttpError(401, 'Not authorized'));
  }
};

export { JWT_SECRET };
