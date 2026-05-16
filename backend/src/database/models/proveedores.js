/**
 * Modelo para la tabla de proveedores.
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Proveedor extends Model {
        static associate(models) {
            Proveedor.hasMany(models.Insumo, {
                foreignKey: "proveedorId",
                as: "insumos",
            });
            Proveedor.hasMany(models.Compra, {
                foreignKey: "proveedorId",
                as: "compras",
            });
        }
    }

    Proveedor.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            nombre: {
                type: DataTypes.STRING(80),
                allowNull: false,
            },
            contacto: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            telefono: {
                type: DataTypes.STRING(8),
                allowNull: false,
            },
            correo:{
                type: DataTypes.STRING(50),
                allowNull: false,
            },
            direccion: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: "Proveedor",
            tableName: "proveedores",
            timestamps: false,
        },
    );

    return Proveedor;
};
