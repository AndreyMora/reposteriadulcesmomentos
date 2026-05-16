"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("cotizaciones", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			userId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			clienteId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			fecha: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			fecha_validez: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			total_estimado: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			estado: {
				type: Sequelize.ENUM("pendiente", "confirmada", "cancelada"),
				allowNull: false,
			},
			descripcion_evento: {
				type: Sequelize.STRING(255),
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

		await queryInterface.addConstraint("cotizaciones", {
			fields: ["userId"],
			type: "foreign key",
			name: "cotizaciones_userId_fkey",
			references: { table: "users", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("cotizaciones", {
			fields: ["clienteId"],
			type: "foreign key",
			name: "cotizaciones_clienteId_fkey",
			references: { table: "clientes", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"cotizaciones",
			"cotizaciones_clienteId_fkey",
		);
		await queryInterface.removeConstraint(
			"cotizaciones",
			"cotizaciones_userId_fkey",
		);
		await queryInterface.dropTable("cotizaciones");
	},
};
