"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("recetas_insumos", "unidadMedida", {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("recetas_insumos", "unidadMedida", {
      type: Sequelize.STRING(50),
      allowNull: false,
    });
  },
};
