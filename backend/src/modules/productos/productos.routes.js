const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const ProductosController = require("./productos.controller");

const router = express.Router();
const productosController = new ProductosController();

router.use(authenticate);
router.get("/", productosController.list);
router.get("/:id", productosController.getById);
router.post("/", productosController.create);
router.put("/:id", productosController.update);
router.delete("/:id", productosController.remove);

module.exports = router;
