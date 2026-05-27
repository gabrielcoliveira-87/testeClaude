// src/config/prisma.js
//
// Singleton do Prisma Client.
// Criar uma instância única evita o esgotamento do pool de conexões,
// especialmente em desenvolvimento com hot-reload (nodemon).

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "warn", "error"]
      : ["error"],
});

module.exports = prisma;
