import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().required().messages({
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Set password for user',
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().required().messages({
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Set password for user',
  }),
});

export const resendVerifySchema = Joi.object({
  email: Joi.string().required().messages({
    'any.required': 'missing required field email',
  }),
});
