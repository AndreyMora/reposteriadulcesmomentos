const express = require("express");

const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/users/user.routes");
const insumosRoutes = require("../modules/insumos/insumos.routes");
const recetasRoutes = require("../modules/recetas/recetas.routes");
const productosRoutes = require("../modules/productos/productos.routes");
const proveedoresRoutes = require("../modules/proveedores/proveedores.routes");

const router = express.Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Verificar salud del servidor
 *     tags:
 *       - Sistema
 *     responses:
 *       200:
 *         description: Servidor funcionando
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
router.get("/health", (_req, res) => {
	res.status(200).json({ status: "ok" });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/insumos", insumosRoutes);
router.use("/recetas", recetasRoutes);
router.use("/productos", productosRoutes);
router.use("/proveedores", proveedoresRoutes);

module.exports = router;