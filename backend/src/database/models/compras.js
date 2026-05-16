/**
 * Modelo para la tabla de compras.
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Compra extends Model {
        static associate(models) {
            Compra.belongsTo(models.Proveedor, {
                foreignKey: "proveedorId",
                as: "proveedor",
            });

            Compra.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user",
            });

            Compra.hasMany(models.DetalleCompra, {
                foreignKey: "compraId",
                as: "detalleCompra",
            });
        }
    }

    Compra.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            proveedorId: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            userId: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            fecha: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            total: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            estado: {
                type: DataTypes.ENUM,
                values: ['pendiente', 'completada'],
                allowNull: false,
            }
        },{
            sequelize,
            modelName: "Compra",
            tableName: "compras",
            timestamps: true,
        }
    );

    return Compra;
};