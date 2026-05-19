const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const InsumosController = require("./insumos.controller");

const router = express.Router();
const insumosController = new InsumosController();

router.use(authenticate);
router.get("/", insumosController.list);
router.get("/:id", insumosController.getById);
router.post("/", insumosController.create);
router.put("/:id", insumosController.update);
router.delete("/:id", insumosController.remove);

module.exports = router;
