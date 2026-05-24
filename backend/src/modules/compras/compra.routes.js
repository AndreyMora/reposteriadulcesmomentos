const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const CompraController = require("./compra.controller");

const router = express.Router();
const compraController = new CompraController();

// Todas las rutas de compras están protegidas (requieren haber iniciado sesión)
router.use(authenticate);

router.get("/", compraController.list);
router.get("/:id", compraController.getById);
router.post("/", compraController.create);
router.put("/:id", compraController.update);
router.delete("/:id", compraController.remove);

module.exports = router;
