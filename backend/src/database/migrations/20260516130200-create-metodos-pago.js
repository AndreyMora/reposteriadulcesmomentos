"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("metodosPago", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			nombre: {
				type: Sequelize.STRING(100),
				allowNull: false,
			},
			estado: {
				type: Sequelize.ENUM("activo", "inactivo"),
				allowNull: false,
			},
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("metodosPago");
	},
};
