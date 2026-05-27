// src/middlewares/authorize.js
// OWASP API1 — Broken Object Level Authorization (BOLA)
// OWASP API5 — Broken Function Level Authorization (BFLA)
//
// Garante que:
//   - Usuário comum só acessa/modifica seus próprios dados
//   - Apenas ADMIN pode acessar dados de outros usuários

const AppError = require("../utils/AppError");

// authorizeOwnerOrAdmin: verifica se req.user é dono do recurso ou ADMIN
const authorizeOwnerOrAdmin = (req, res, next) => {
  const targetId = parseInt(req.params.id, 10);
  const requesterId = req.user.id;
  const requesterRole = req.user.role;

  if (requesterRole === "ADMIN" || requesterId === targetId) {
    return next();
  }

  // Resposta genérica — não revela se o recurso existe (previne enumeração de IDs)
  return next(new AppError("Acesso negado.", 403));
};

// authorizeAdmin: apenas ADMINs passam
const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return next(new AppError("Acesso negado.", 403));
  }
  next();
};

module.exports = { authorizeOwnerOrAdmin, authorizeAdmin };
