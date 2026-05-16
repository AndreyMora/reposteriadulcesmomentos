"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("insumos", {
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
			stockActual: {
				type: Sequelize.INTEGER,
				allowNull: false,
			},
			stockMin: {
				type: Sequelize.INTEGER,
				allowNull: false,
			},
			unidadMedida: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			costoRef: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			activo: {
				type: Sequelize.BOOLEAN,
				allowNull: false,
			},
			proveedorId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			createdAt: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			updatedAt: {
				type: Sequelize.DATE,
				allowNull: false,
			},
		});

		await queryInterface.addConstraint("insumos", {
			fields: ["proveedorId"],
			type: "foreign key",
			name: "insumos_proveedorId_fkey",
			references: { table: "proveedores", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"insumos",
			"insumos_proveedorId_fkey",
		);
		await queryInterface.dropTable("insumos");
	},
};
