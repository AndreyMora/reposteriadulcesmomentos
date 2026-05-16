"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("detalle_compra", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			compraId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			insumoId: {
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

		await queryInterface.addConstraint("detalle_compra", {
			fields: ["compraId"],
			type: "foreign key",
			name: "detalle_compra_compraId_fkey",
			references: { table: "compras", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("detalle_compra", {
			fields: ["insumoId"],
			type: "foreign key",
			name: "detalle_compra_insumoId_fkey",
			references: { table: "insumos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"detalle_compra",
			"detalle_compra_insumoId_fkey",
		);
		await queryInterface.removeConstraint(
			"detalle_compra",
			"detalle_compra_compraId_fkey",
		);
		await queryInterface.dropTable("detalle_compra");
	},
};
