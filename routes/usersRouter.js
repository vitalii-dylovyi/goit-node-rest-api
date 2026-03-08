import express from 'express';
import {
  register,
  login,
  logout,
  getCurrent,
} from '../controllers/usersControllers.js';
import validateBody from '../helpers/validateBody.js';
import { registerSchema, loginSchema } from '../schemas/usersSchemas.js';
import { authenticate } from '../middleware/authenticate.js';

const usersRouter = express.Router();

usersRouter.post('/register', validateBody(registerSchema), register);
usersRouter.post('/login', validateBody(loginSchema), login);
usersRouter.post('/logout', authenticate, logout);
usersRouter.get('/current', authenticate, getCurrent);

export default usersRouter;
