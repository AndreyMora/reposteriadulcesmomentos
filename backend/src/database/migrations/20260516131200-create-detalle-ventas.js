"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("detalle_ventas", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			ventaId: {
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
			subtotal: {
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

		await queryInterface.addConstraint("detalle_ventas", {
			fields: ["ventaId"],
			type: "foreign key",
			name: "detalle_ventas_ventaId_fkey",
			references: { table: "ventas", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("detalle_ventas", {
			fields: ["productoId"],
			type: "foreign key",
			name: "detalle_ventas_productoId_fkey",
			references: { table: "productos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"detalle_ventas",
			"detalle_ventas_productoId_fkey",
		);
		await queryInterface.removeConstraint(
			"detalle_ventas",
			"detalle_ventas_ventaId_fkey",
		);
		await queryInterface.dropTable("detalle_ventas");
	},
};
