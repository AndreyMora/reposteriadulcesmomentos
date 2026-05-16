"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("comprobantes", {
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
			clienteId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			tipo: {
				type: Sequelize.ENUM("Factura", "Comprobante"),
				allowNull: true,
			},
			numero: {
				type: Sequelize.INTEGER,
				allowNull: false,
			},
			fechaEmision: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			total: {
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

		await queryInterface.addConstraint("comprobantes", {
			fields: ["ventaId"],
			type: "foreign key",
			name: "comprobantes_ventaId_fkey",
			references: { table: "ventas", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("comprobantes", {
			fields: ["clienteId"],
			type: "foreign key",
			name: "comprobantes_clienteId_fkey",
			references: { table: "clientes", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"comprobantes",
			"comprobantes_clienteId_fkey",
		);
		await queryInterface.removeConstraint(
			"comprobantes",
			"comprobantes_ventaId_fkey",
		);
		await queryInterface.dropTable("comprobantes");
	},
};
