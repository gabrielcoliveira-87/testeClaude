// src/middlewares/authenticate.js
// OWASP API2 — Autenticação via JWT (Broken Authentication)

const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const prisma = require("../config/prisma");

const authenticate = async (req, res, next) => {
  try {
    // 1. Verifica presença do header Authorization
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Token de autenticação não fornecido.", 401);
    }

    const token = authHeader.split(" ")[1];

    // 2. Verifica e decodifica o token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      // Mensagem genérica — não revela se o token expirou ou é inválido (evita info leak)
      throw new AppError("Token inválido ou expirado.", 401);
    }

    // 3. Confirma que o usuário ainda existe no banco
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      throw new AppError("Token inválido ou expirado.", 401);
    }

    // 4. Anexa dados mínimos do usuário ao request (sem expor senha)
    req.user = { id: user.id, email: user.email, role: user.role };
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = authenticate;
