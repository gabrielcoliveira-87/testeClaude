// src/routes/authRoutes.js

const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const validate = require("../middlewares/validate");
const { authLimiter } = require("../middlewares/rateLimiter");
const { registerSchema, loginSchema } = require("../utils/userSchema");

// Rate limiting restrito + validação em rotas de autenticação
router.post("/register", authLimiter, validate(registerSchema), authController.register);
router.post("/login",    authLimiter, validate(loginSchema),    authController.login);

module.exports = router;
