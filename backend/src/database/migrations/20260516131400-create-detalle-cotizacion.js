"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("detalle_cotizacion", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			cotizacionId: {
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

		await queryInterface.addConstraint("detalle_cotizacion", {
			fields: ["cotizacionId"],
			type: "foreign key",
			name: "detalle_cotizacion_cotizacionId_fkey",
			references: { table: "cotizaciones", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("detalle_cotizacion", {
			fields: ["productoId"],
			type: "foreign key",
			name: "detalle_cotizacion_productoId_fkey",
			references: { table: "productos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"detalle_cotizacion",
			"detalle_cotizacion_productoId_fkey",
		);
		await queryInterface.removeConstraint(
			"detalle_cotizacion",
			"detalle_cotizacion_cotizacionId_fkey",
		);
		await queryInterface.dropTable("detalle_cotizacion");
	},
};
