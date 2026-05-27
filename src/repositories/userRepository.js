// src/repositories/userRepository.js
// Camada de acesso ao banco — apenas operações Prisma, sem lógica de negócio

const prisma = require("../config/prisma");

// Campos seguros para retorno — exclui o hash de senha em todas as consultas
const safeSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
};

const findAll = () =>
  prisma.user.findMany({ select: safeSelect, orderBy: { id: "asc" } });

const findById = (id) =>
  prisma.user.findUnique({ where: { id }, select: safeSelect });

// Busca com senha — uso interno (autenticação)
const findByEmailWithPassword = (email) =>
  prisma.user.findUnique({ where: { email } });

const create = (data) =>
  prisma.user.create({ data, select: safeSelect });

const update = (id, data) =>
  prisma.user.update({ where: { id }, data, select: safeSelect });

const remove = (id) =>
  prisma.user.delete({ where: { id }, select: safeSelect });

module.exports = { findAll, findById, findByEmailWithPassword, create, update, remove };
