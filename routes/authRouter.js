import express from 'express';
import { updateAvatar } from '../controllers/usersControllers.js';
import { verifyEmail, resendVerification } from '../controllers/authControllers.js';
import { authenticate } from '../middleware/authenticate.js';
import { uploadAvatar } from '../middleware/uploadAvatar.js';
import validateBody from '../helpers/validateBody.js';
import { resendVerifySchema } from '../schemas/usersSchemas.js';

const authRouter = express.Router();

authRouter.get('/verify/:verificationToken', verifyEmail);
authRouter.post('/verify', validateBody(resendVerifySchema), resendVerification);

authRouter.patch(
  '/avatars',
  authenticate,
  uploadAvatar.single('avatar'),
  updateAvatar
);

export default authRouter;
