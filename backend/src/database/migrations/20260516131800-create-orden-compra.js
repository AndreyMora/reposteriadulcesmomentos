"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("orden_compra", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			proveedorId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			userId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			fechaEmision: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			estado: {
				type: Sequelize.ENUM("pendiente", "completada", "cancelada"),
				allowNull: false,
			},
			totalEstimado: {
				type: Sequelize.DECIMAL(10, 2),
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

		await queryInterface.addConstraint("orden_compra", {
			fields: ["proveedorId"],
			type: "foreign key",
			name: "orden_compra_proveedorId_fkey",
			references: { table: "proveedores", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("orden_compra", {
			fields: ["userId"],
			type: "foreign key",
			name: "orden_compra_userId_fkey",
			references: { table: "users", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"orden_compra",
			"orden_compra_userId_fkey",
		);
		await queryInterface.removeConstraint(
			"orden_compra",
			"orden_compra_proveedorId_fkey",
		);
		await queryInterface.dropTable("orden_compra");
	},
};
