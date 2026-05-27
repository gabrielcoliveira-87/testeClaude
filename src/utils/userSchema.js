// src/utils/userSchema.js
// Schemas Zod para validação de entrada — previne OWASP API3 (Broken Object Property Level Authorization)

const { z } = require("zod");

// Schema de registro — exige senha forte
const registerSchema = z.object({
  name: z
    .string({ required_error: "Nome é obrigatório" })
    .min(2, "Nome deve ter no mínimo 2 caracteres")
    .max(100, "Nome muito longo"),

  email: z
    .string({ required_error: "E-mail é obrigatório" })
    .email("E-mail inválido")
    .max(255, "E-mail muito longo"),

  password: z
    .string({ required_error: "Senha é obrigatória" })
    .min(8, "Senha deve ter no mínimo 8 caracteres")
    .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
    .regex(/[0-9]/, "Senha deve conter pelo menos um número"),

  role: z.enum(["USER", "ADMIN"]).optional(),
});

// Schema de login
const loginSchema = z.object({
  email: z
    .string({ required_error: "E-mail é obrigatório" })
    .email("E-mail inválido"),

  password: z
    .string({ required_error: "Senha é obrigatória" })
    .min(1, "Senha é obrigatória"),
});

// Schema de atualização — todos os campos opcionais
const updateUserSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().max(255).optional(),
  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
    .regex(/[0-9]/, "Senha deve conter pelo menos um número")
    .optional(),
});

module.exports = { registerSchema, loginSchema, updateUserSchema };
