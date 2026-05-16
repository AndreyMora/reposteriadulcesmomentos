"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("detalle_pedidos", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			pedidoId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			productoId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			cantidad: {
				type: Sequelize.INTEGER,
				allowNull: false,
			},
			precioUnitario: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			subTotal: {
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

		await queryInterface.addConstraint("detalle_pedidos", {
			fields: ["pedidoId"],
			type: "foreign key",
			name: "detalle_pedidos_pedidoId_fkey",
			references: { table: "pedidos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("detalle_pedidos", {
			fields: ["productoId"],
			type: "foreign key",
			name: "detalle_pedidos_productoId_fkey",
			references: { table: "productos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"detalle_pedidos",
			"detalle_pedidos_productoId_fkey",
		);
		await queryInterface.removeConstraint(
			"detalle_pedidos",
			"detalle_pedidos_pedidoId_fkey",
		);
		await queryInterface.dropTable("detalle_pedidos");
	},
};
