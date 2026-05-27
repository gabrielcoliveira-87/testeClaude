// src/controllers/userController.js
// Controlador de usuários — delega lógica ao service, trata HTTP

const userService = require("../services/userService");

const getAll = async (req, res, next) => {
  try {
    const users = await userService.getAll();
    res.status(200).json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const user = await userService.getById(parseInt(req.params.id, 10));
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const user = await userService.updateUser(parseInt(req.params.id, 10), req.body);
    res.status(200).json({ success: true, message: "Usuário atualizado.", data: user });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await userService.deleteUser(parseInt(req.params.id, 10));
    res.status(200).json({ success: true, message: "Usuário removido com sucesso." });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, update, remove };
