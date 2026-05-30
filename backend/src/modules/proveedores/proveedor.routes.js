const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const ProveedorController = require("./proveedor.controller");

const router = express.Router();
const proveedorController = new ProveedorController();

router.use(authenticate);
router.get("/", proveedorController.list);
router.get("/:id", proveedorController.getById);
router.post("/", proveedorController.create);
router.put("/:id", proveedorController.update);
router.delete("/:id", proveedorController.remove);

module.exports = router;
