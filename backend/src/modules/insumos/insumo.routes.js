const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const InsumoController = require("./insumo.controller");

const router = express.Router();
const insumoController = new InsumoController();

router.use(authenticate);
router.get("/", insumoController.list);
router.get("/:id", insumoController.getById);
router.post("/", insumoController.create);
router.put("/:id", insumoController.update);
router.delete("/:id", insumoController.remove);

module.exports = router;
