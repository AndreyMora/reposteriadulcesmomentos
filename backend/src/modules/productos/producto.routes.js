const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const ProductoController = require("./producto.controller");

const router = express.Router();
const productoController = new ProductoController();

router.use(authenticate);
router.get("/", productoController.list);
router.get("/:id", productoController.getById);
router.post("/", productoController.create);
router.put("/:id", productoController.update);
router.delete("/:id", productoController.remove);

module.exports = router;
