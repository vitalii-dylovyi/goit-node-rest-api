import usersService from '../services/usersServices.js';
import HttpError from '../helpers/HttpError.js';

export const register = async (req, res, next) => {
  const { email, password } = req.body;
  const existing = await usersService.findByEmail(email);
  if (existing) {
    return next(HttpError(409, 'Email in use'));
  }
  const user = await usersService.register(email, password);
  res.status(201).json({
    user: {
      email: user.email,
      subscription: user.subscription,
    },
  });
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await usersService.findByEmail(email);
  if (!user) {
    return next(HttpError(401, 'Email or password is wrong'));
  }
  const result = await usersService.login(user, password);
  if (!result) {
    return next(HttpError(401, 'Email or password is wrong'));
  }
  const { token, user: loggedUser } = result;
  res.status(200).json({
    token,
    user: {
      email: loggedUser.email,
      subscription: loggedUser.subscription,
    },
  });
};

export const logout = async (req, res, next) => {
  await usersService.logout(req.user);
  res.status(204).send();
};

export const getCurrent = async (req, res, next) => {
  const { email, subscription } = req.user;
  res.status(200).json({ email, subscription });
};
