'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('refresh_tokens', 'sessionId', {
      type: Sequelize.UUID,
      allowNull: true
    });

    // Backfill para filas existentes antes de forzar NOT NULL.
    await queryInterface.sequelize.query(
      'UPDATE refresh_tokens SET sessionId = id WHERE sessionId IS NULL'
    );

    await queryInterface.changeColumn('refresh_tokens', 'sessionId', {
      type: Sequelize.UUID,
      allowNull: false
    });

    await queryInterface.addIndex('refresh_tokens', ['userId', 'sessionId', 'revokedAt']);
  },

  async down(queryInterface) {
    await queryInterface.removeIndex('refresh_tokens', ['userId', 'sessionId', 'revokedAt']);
    await queryInterface.removeColumn('refresh_tokens', 'sessionId');
  }
};

