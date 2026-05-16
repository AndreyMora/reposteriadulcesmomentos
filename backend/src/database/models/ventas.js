/**
 * Modelo para la tabla de ventas.
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Venta extends Model {
        static associate(models) {
            Venta.belongsTo(models.Cliente, {
                foreignKey: "clienteId",
                as: "cliente",
            });

            Venta.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user",
            });

            Venta.hasMany(models.DetalleVenta, {
                foreignKey: "ventaId",
                as: "detalleVenta",
            });
            Venta.hasMany(models.Comprobante, {
                foreignKey: "ventaId",
                as: "comprobantes",
            });
            Venta.hasMany(models.PagoVentas, {
                foreignKey: "ventaId",
                as: "pagoVentas",
            });
        }
    }

    Venta.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            clienteId: {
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
            modelName: "Venta",
            tableName: "ventas",
            timestamps: true,
        }
    );

    return Venta;
};