// src/services/userService.js
// Camada de serviço — lógica de negócio, hash de senha, geração de JWT

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/userRepository");
const AppError = require("../utils/AppError");

const SALT_ROUNDS = 12; // custo do bcrypt — equilibra segurança e performance

// ─── Autenticação ────────────────────────────────────────────────────────────

const register = async ({ name, email, password, role }) => {
  const existing = await userRepository.findByEmailWithPassword(email);
  if (existing) throw new AppError("Este e-mail já está em uso.", 409);

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return userRepository.create({ name, email, password: hashedPassword, role });
};

const login = async ({ email, password }) => {
  // Busca usuário com hash para comparação
  const user = await userRepository.findByEmailWithPassword(email);

  // Compara mesmo se usuário não existir (evita timing attack por enumeração de e-mails)
  const dummyHash = "$2b$12$invalidhashforcomparisononly..............................";
  const passwordMatch = user
    ? await bcrypt.compare(password, user.password)
    : await bcrypt.compare(password, dummyHash);

  if (!user || !passwordMatch) {
    // Mensagem genérica — não revela se e-mail ou senha está errado (OWASP API2)
    throw new AppError("Credenciais inválidas.", 401);
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "2h" }
  );

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
};

// ─── CRUD ────────────────────────────────────────────────────────────────────

const getAll = () => userRepository.findAll();

const getById = async (id) => {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError("Usuário não encontrado.", 404);
  return user;
};

const updateUser = async (id, data) => {
  // Verifica existência antes de atualizar
  const existing = await userRepository.findById(id);
  if (!existing) throw new AppError("Usuário não encontrado.", 404);

  // Se enviou nova senha, faz o hash antes de salvar
  if (data.password) {
    data.password = await bcrypt.hash(data.password, SALT_ROUNDS);
  }

  return userRepository.update(id, data);
};

const deleteUser = async (id) => {
  const existing = await userRepository.findById(id);
  if (!existing) throw new AppError("Usuário não encontrado.", 404);
  return userRepository.remove(id);
};

module.exports = { register, login, getAll, getById, updateUser, deleteUser };
