const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserRole extends Model {}

  UserRole.init(
    {
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true
      },
      roleId: {
        type: DataTypes.UUID,
        allowNull: false,
        primaryKey: true
      }
    },
    {
      sequelize,
      modelName: 'UserRole',
      tableName: 'user_roles',
      timestamps: true
    }
  );

  return UserRole;
};

