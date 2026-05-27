// src/middlewares/rateLimiter.js
// OWASP API4 — Proteção contra DoS / força bruta via rate limiting

const rateLimit = require("express-rate-limit");

// Limite geral para todas as rotas da API
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // janela de 15 minutos
  max: 100,                  // máximo de 100 requisições por IP na janela
  standardHeaders: true,     // inclui headers RateLimit-* na resposta
  legacyHeaders: false,
  message: {
    success: false,
    message: "Muitas requisições. Tente novamente em alguns minutos.",
  },
});

// Limite mais restrito para endpoints de autenticação (previne força bruta)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // janela de 15 minutos
  max: 10,                   // apenas 10 tentativas de login por IP na janela
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Muitas tentativas de autenticação. Tente novamente em 15 minutos.",
  },
});

module.exports = { generalLimiter, authLimiter };
