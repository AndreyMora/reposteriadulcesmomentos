"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("pedidos", {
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
			fechaPedido: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			fechaEntrega: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			estado: {
				type: Sequelize.ENUM(
					"pendiente",
					"aceptado",
					"en progreso",
					"por entregar",
					"finalizado",
					"canelado",
				),
				allowNull: false,
			},
			total: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			notas: {
				type: Sequelize.STRING(255),
				allowNull: true,
			},
		});

		await queryInterface.addConstraint("pedidos", {
			fields: ["clienteId"],
			type: "foreign key",
			name: "pedidos_clienteId_fkey",
			references: { table: "clientes", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("pedidos", {
			fields: ["userId"],
			type: "foreign key",
			name: "pedidos_userId_fkey",
			references: { table: "users", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"pedidos",
			"pedidos_userId_fkey",
		);
		await queryInterface.removeConstraint(
			"pedidos",
			"pedidos_clienteId_fkey",
		);
		await queryInterface.dropTable("pedidos");
	},
};
