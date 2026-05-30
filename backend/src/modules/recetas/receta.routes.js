const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const RecetaController = require("./receta.controller");

const router = express.Router();
const recetaController = new RecetaController();

router.use(authenticate);
router.get("/", recetaController.list);
router.get("/:id", recetaController.getById);
router.post("/", recetaController.create);
router.put("/:id", recetaController.update);
router.delete("/:id", recetaController.remove);

module.exports = router;
