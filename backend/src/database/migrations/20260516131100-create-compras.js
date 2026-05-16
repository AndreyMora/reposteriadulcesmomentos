"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("compras", {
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
			fecha: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			total: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			estado: {
				type: Sequelize.ENUM("pendiente", "completada"),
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

		await queryInterface.addConstraint("compras", {
			fields: ["proveedorId"],
			type: "foreign key",
			name: "compras_proveedorId_fkey",
			references: { table: "proveedores", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("compras", {
			fields: ["userId"],
			type: "foreign key",
			name: "compras_userId_fkey",
			references: { table: "users", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"compras",
			"compras_userId_fkey",
		);
		await queryInterface.removeConstraint(
			"compras",
			"compras_proveedorId_fkey",
		);
		await queryInterface.dropTable("compras");
	},
};
