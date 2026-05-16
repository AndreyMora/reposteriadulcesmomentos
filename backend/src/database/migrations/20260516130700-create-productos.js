"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("productos", {
			id: {
				type: Sequelize.UUID,
				defaultValue: Sequelize.UUIDV4,
				allowNull: false,
				primaryKey: true,
			},
			nombre: {
				type: Sequelize.STRING(100),
				allowNull: false,
			},
			descripcion: {
				type: Sequelize.STRING(255),
				allowNull: false,
			},
			precio_venta: {
				type: Sequelize.DECIMAL(10, 2),
				allowNull: false,
			},
			categoriaId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			recetaId: {
				type: Sequelize.UUID,
				allowNull: false,
			},
			activo: {
				type: Sequelize.BOOLEAN,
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

		await queryInterface.addConstraint("productos", {
			fields: ["categoriaId"],
			type: "foreign key",
			name: "productos_categoriaId_fkey",
			references: { table: "categorias", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});

		await queryInterface.addConstraint("productos", {
			fields: ["recetaId"],
			type: "foreign key",
			name: "productos_recetaId_fkey",
			references: { table: "recetas", field: "id" },
			onUpdate: "CASCADE",
			onDelete: "RESTRICT",
		});
	},

	async down(queryInterface) {
		await queryInterface.removeConstraint(
			"productos",
			"productos_recetaId_fkey",
		);
		await queryInterface.removeConstraint(
			"productos",
			"productos_categoriaId_fkey",
		);
		await queryInterface.dropTable("productos");
	},
};
