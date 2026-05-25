"use strict";

const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface) {
		// Verificar si ya existen registros en la tabla metodosPago
		const [existing] = await queryInterface.sequelize.query(
			"SELECT COUNT(*) as count FROM metodosPago"
		);

		if (existing && existing[0] && existing[0].count == 0) {
			await queryInterface.bulkInsert("metodosPago", [
				{
					id: uuidv4(),
					nombre: "Efectivo",
					estado: "activo",
				},
				{
					id: uuidv4(),
					nombre: "Tarjeta",
					estado: "activo",
				},
				{
					id: uuidv4(),
					nombre: "Transferencia",
					estado: "activo",
				},
			]);
			console.log("Se sembraron los métodos de pago por defecto (Efectivo, Tarjeta, Transferencia) con éxito.");
		} else {
			console.log("Los métodos de pago ya se encuentran sembrados en la base de datos.");
		}
	},

	async down(queryInterface) {
		await queryInterface.bulkDelete("metodosPago", null, {});
	},
};
