import express from 'express';
import { updateAvatar } from '../controllers/usersControllers.js';
import { authenticate } from '../middleware/authenticate.js';
import { uploadAvatar } from '../middleware/uploadAvatar.js';

const authRouter = express.Router();

authRouter.patch(
  '/avatars',
  authenticate,
  uploadAvatar.single('avatar'),
  updateAvatar
);

export default authRouter;
