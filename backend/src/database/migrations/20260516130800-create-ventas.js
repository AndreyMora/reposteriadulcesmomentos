"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("ventas", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			clienteId: {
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

		await queryInterface.addConstraint("ventas", {
			fields: ["clienteId"],
			type: "foreign key",
			name: "ventas_clienteId_fkey",
			references: { table: "clientes", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("ventas", {
			fields: ["userId"],
			type: "foreign key",
			name: "ventas_userId_fkey",
			references: { table: "users", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"ventas",
			"ventas_userId_fkey",
		);
		await queryInterface.removeConstraint(
			"ventas",
			"ventas_clienteId_fkey",
		);
		await queryInterface.dropTable("ventas");
	},
};
