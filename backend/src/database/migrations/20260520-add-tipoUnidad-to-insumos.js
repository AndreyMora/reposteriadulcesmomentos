"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.addColumn("insumos", "tipoUnidad", {
			type: Sequelize.STRING(10),
			allowNull: false,
			defaultValue: "g",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeColumn("insumos", "tipoUnidad");
	},
};
