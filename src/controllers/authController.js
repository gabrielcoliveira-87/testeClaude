// src/controllers/authController.js
// Controlador de autenticação — register e login

const userService = require("../services/userService");

const register = async (req, res, next) => {
  try {
    const user = await userService.register(req.body);
    res.status(201).json({ success: true, message: "Usuário criado com sucesso.", data: user });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await userService.login(req.body);
    res.status(200).json({ success: true, message: "Login realizado com sucesso.", data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
