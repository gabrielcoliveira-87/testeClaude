// src/utils/AppError.js
// Erro customizado da aplicação — diferencia erros operacionais de bugs

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // erros operacionais são seguros para expor ao cliente
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
