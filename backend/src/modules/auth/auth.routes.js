const express = require("express");

const authenticate = require("../../middlewares/authenticate");
const csrfProtection = require("../../middlewares/protection");
const AuthController = require("./auth.controller");

const router = express.Router();
const authController = new AuthController();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags:
 *       - Autenticación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login exitoso. El refresh token se envía en cookie httpOnly.
 *         headers:
 *           Set-Cookie:
 *             description: Cookie httpOnly con el refresh token
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                 tokenType:
 *                   type: string
 *                 expiresIn:
 *                   type: string
 *                 sessionId:
 *                   type: string
 *                 refreshTokenId:
 *                   type: string
 *                 user:
 *                   type: object
 *       401:
 *         description: Credenciales inválidas
 */
router.post("/login", authController.login);

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Renovar access token usando la cookie httpOnly
 *     tags:
 *       - Autenticación
 *     security: []
 *     responses:
 *       200:
 *         description: Tokens renovados
 *         headers:
 *           Set-Cookie:
 *             description: Cookie httpOnly renovada con el refresh token rotado
 *             schema:
 *               type: string
 *       400:
 *         description: Falta refresh token
 *       401:
 *         description: Refresh token inválido o expirado
 */
router.post("/refresh", csrfProtection, authController.refresh);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Cerrar sesión actual
 *     tags:
 *       - Autenticación
 *     security: []
 *     responses:
 *       200:
 *         description: Sesión cerrada
 *         headers:
 *           Set-Cookie:
 *             description: Cookie refreshToken eliminada
 *             schema:
 *               type: string
 */
router.post("/logout", csrfProtection, authController.logout);

/**
 * @swagger
 * /auth/logout-all:
 *   post:
 *     summary: Cerrar todas las sesiones
 *     tags:
 *       - Autenticación
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Todas las sesiones cerradas
 *         headers:
 *           Set-Cookie:
 *             description: Cookie refreshToken eliminada
 *             schema:
 *               type: string
 */
router.post(
	"/logout-all",
	authenticate,
	csrfProtection,
	authController.logoutAll,
);

module.exports = router;
