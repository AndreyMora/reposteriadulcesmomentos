const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const RecetasController = require("./recetas.controller");

const router = express.Router();
const recetasController = new RecetasController();

router.use(authenticate);
router.get("/", recetasController.list);
router.get("/:id", recetasController.getById);
router.post("/", recetasController.create);
router.put("/:id", recetasController.update);
router.delete("/:id", recetasController.remove);

module.exports = router;
