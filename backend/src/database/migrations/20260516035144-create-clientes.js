"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("clientes", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			nombre: {
				type: Sequelize.STRING(80),
				allowNull: false,
			},
			apellido: {
				type: Sequelize.STRING(80),
				allowNull: false,
			},
			telefono: {
				type: Sequelize.STRING(8),
				allowNull: false,
			},
			direccion: {
				type: Sequelize.STRING(255),
				allowNull: false,
			},
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("clientes");
	},
};
