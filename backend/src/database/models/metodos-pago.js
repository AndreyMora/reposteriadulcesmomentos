const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class MetodoPago extends Model {
        static associate(models) {}
    }

    MetodoPago.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        estado: {
            type: DataTypes.ENUM,
            values: ['activo', 'inactivo'],
            allowNull: false,
        }
    },{
        sequelize,
        modelName: 'MetodoPago',
        tableName: 'metodosPago',
        timestamps: false,
    });
    return MetodoPago;
}