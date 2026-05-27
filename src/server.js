// src/server.js
// Ponto de entrada — configura Express, Helmet, rate limiting e rotas

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const { generalLimiter } = require("./middlewares/rateLimiter");
const errorHandler = require("./middlewares/errorHandler");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Segurança HTTP (OWASP API7 — Security Misconfiguration) ─────────────────
// Helmet configura cabeçalhos HTTP defensivos:
//   X-Content-Type-Options, X-Frame-Options, HSTS, CSP, etc.
app.use(helmet());

// Remove header X-Powered-By para não revelar que é Express
app.disable("x-powered-by");

// ─── Body Parser ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" })); // limita payload — previne DoS por body gigante

// ─── Rate Limiting Global (OWASP API4) ───────────────────────────────────────
app.use(generalLimiter);

// ─── Rotas ────────────────────────────────────────────────────────────────────
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// ─── Rota não encontrada ──────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Rota não encontrada." });
});

// ─── Tratamento de erros global ───────────────────────────────────────────────
app.use(errorHandler);

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[server] rodando em http://localhost:${PORT}`);
  console.log(`[server] ambiente: ${process.env.NODE_ENV || "development"}`);
});

module.exports = app;
