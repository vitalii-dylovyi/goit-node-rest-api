import usersService from '../services/usersServices.js';
import HttpError from '../helpers/HttpError.js';

export const verifyEmail = async (req, res, next) => {
  const { verificationToken } = req.params;
  const user = await usersService.findByVerificationToken(verificationToken);
  if (!user) {
    return next(HttpError(404, 'User not found'));
  }
  await usersService.verifyUser(user);
  res.status(200).json({ message: 'Verification successful' });
};

export const resendVerification = async (req, res, next) => {
  const { email } = req.body;
  const result = await usersService.resendVerificationEmail(email);
  if (result === null) {
    return next(HttpError(404, 'User not found'));
  }
  if (result === 'already_verified') {
    return next(HttpError(400, 'Verification has already been passed'));
  }
  res.status(200).json({ message: 'Verification email sent' });
};
