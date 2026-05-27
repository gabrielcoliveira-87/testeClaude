// src/routes/userRoutes.js
// Todas as rotas exigem autenticação JWT.
// Rotas de leitura/edição/exclusão de usuário específico verificam ownership ou ADMIN.
// Listar todos os usuários é restrito a ADMIN.

const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authenticate = require("../middlewares/authenticate");
const { authorizeOwnerOrAdmin, authorizeAdmin } = require("../middlewares/authorize");
const validate = require("../middlewares/validate");
const { updateUserSchema } = require("../utils/userSchema");

// Todas as rotas abaixo exigem token válido
router.use(authenticate);

// GET /users — somente ADMIN pode listar todos os usuários (OWASP API5)
router.get("/", authorizeAdmin, userController.getAll);

// GET /users/:id — ADMIN ou o próprio usuário (OWASP API1 - BOLA)
router.get("/:id", authorizeOwnerOrAdmin, userController.getById);

// PUT /users/:id — ADMIN ou o próprio usuário
router.put("/:id", authorizeOwnerOrAdmin, validate(updateUserSchema), userController.update);

// DELETE /users/:id — ADMIN ou o próprio usuário
router.delete("/:id", authorizeOwnerOrAdmin, userController.remove);

module.exports = router;
