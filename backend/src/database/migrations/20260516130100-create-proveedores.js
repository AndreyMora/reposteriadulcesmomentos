"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("proveedores", {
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
			contacto: {
				type: Sequelize.STRING(150),
				allowNull: false,
			},
			telefono: {
				type: Sequelize.STRING(8),
				allowNull: false,
			},
			correo: {
				type: Sequelize.STRING(50),
				allowNull: false,
			},
			direccion: {
				type: Sequelize.STRING(255),
				allowNull: false,
			},
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("proveedores");
	},
};
