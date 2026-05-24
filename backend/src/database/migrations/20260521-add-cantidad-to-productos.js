"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.addColumn("productos", "cantidad", {
			type: Sequelize.INTEGER,
			allowNull: false,
			defaultValue: 1,
		});
	},

	async down(queryInterface) {
		await queryInterface.removeColumn("productos", "cantidad");
	},
};
