// src/middlewares/validate.js
// Middleware genérico de validação Zod

const AppError = require("../utils/AppError");

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    // Formata os erros Zod em mensagens legíveis
    const messages = result.error.errors.map((e) => e.message).join("; ");
    return next(new AppError(messages, 422));
  }

  req.body = result.data; // substitui pelo dado validado e sanitizado
  next();
};

module.exports = validate;
