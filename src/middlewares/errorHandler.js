// src/middlewares/errorHandler.js
// OWASP API9 — Improper Inventory Management / exposição de informações internas
//
// Regra: em produção, erros não-operacionais retornam mensagem genérica.
// Stack traces e detalhes internos NUNCA chegam ao cliente em produção.

const errorHandler = (err, req, res, next) => {
  const isDev = process.env.NODE_ENV === "development";

  // Erro operacional conhecido (AppError) — seguro para expor
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Erros do Prisma — converte para respostas amigáveis sem expor internals
  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "Este e-mail já está em uso.",
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Registro não encontrado.",
    });
  }

  // Erro inesperado — loga internamente, responde genericamente
  console.error("[ERRO INTERNO]", err);

  return res.status(500).json({
    success: false,
    message: "Erro interno do servidor.",
    // Em desenvolvimento, inclui detalhes para facilitar o debug
    ...(isDev && { detail: err.message, stack: err.stack }),
  });
};

module.exports = errorHandler;
