"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("pagoVentas", {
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
			metodoId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			monto: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			fechaPago: {
				type: Sequelize.DATE,
				allowNull: false,
			},
		});

		await queryInterface.addConstraint("pagoVentas", {
			fields: ["ventaId"],
			type: "foreign key",
			name: "pagoVentas_ventaId_fkey",
			references: { table: "ventas", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("pagoVentas", {
			fields: ["metodoId"],
			type: "foreign key",
			name: "pagoVentas_metodoId_fkey",
			references: { table: "metodosPago", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"pagoVentas",
			"pagoVentas_metodoId_fkey",
		);
		await queryInterface.removeConstraint(
			"pagoVentas",
			"pagoVentas_ventaId_fkey",
		);
		await queryInterface.dropTable("pagoVentas");
	},
};
