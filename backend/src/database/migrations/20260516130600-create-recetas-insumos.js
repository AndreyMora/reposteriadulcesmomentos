"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("recetas_insumos", {
			recetaId: {
				type: Sequelize.UUID,
				allowNull: false,
				primaryKey: true,
			},
			insumoId: {
				type: Sequelize.UUID,
				allowNull: false,
				primaryKey: true,
			},
			cantidadReq: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			unidadMedida: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
		});

		await queryInterface.addConstraint("recetas_insumos", {
			fields: ["recetaId"],
			type: "foreign key",
			name: "recetas_insumos_recetaId_fkey",
			references: { table: "recetas", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});

		await queryInterface.addConstraint("recetas_insumos", {
			fields: ["insumoId"],
			type: "foreign key",
			name: "recetas_insumos_insumoId_fkey",
			references: { table: "insumos", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"recetas_insumos",
			"recetas_insumos_insumoId_fkey",
		);
		await queryInterface.removeConstraint(
			"recetas_insumos",
			"recetas_insumos_recetaId_fkey",
		);
		await queryInterface.dropTable("recetas_insumos");
	},
};
