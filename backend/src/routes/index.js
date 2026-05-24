const express = require("express");

const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/users/user.routes");
const clientesRoutes = require("../modules/clientes/cliente.routes");
const ventasRoutes = require("../modules/ventas/venta.routes");
const productosRoutes = require("../modules/productos/producto.routes");
const metodosPagoRoutes = require("../modules/metodos-pago/metodo-pago.routes");
const comprasRoutes = require("../modules/compras/compra.routes");
const insumosRoutes = require("../modules/insumos/insumo.routes");
const pedidosRoutes = require("../modules/pedidos/pedido.routes");
const proveedoresRoutes = require("../modules/proveedores/proveedor.routes");
const recetasRoutes = require("../modules/recetas/receta.routes");

const router = express.Router();

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/clientes", clientesRoutes);
router.use("/ventas", ventasRoutes);
router.use("/productos", productosRoutes);
router.use("/metodos-pago", metodosPagoRoutes);
router.use("/compras", comprasRoutes);
router.use("/insumos", insumosRoutes);
router.use("/pedidos", pedidosRoutes);
router.use("/proveedores", proveedoresRoutes);
router.use("/recetas", recetasRoutes);

module.exports = router;
