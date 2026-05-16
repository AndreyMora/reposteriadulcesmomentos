/**
 * Modelo para la tabla de detalles-venta.
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class DetalleVenta extends Model {
        static associate(models) {
            DetalleVenta.belongsTo(models.Venta, {
                foreignKey: "ventaId",
                as: "venta",
            });

            DetalleVenta.belongsTo(models.Producto, {
                foreignKey: "productoId",
                as: "producto",
            });
        }
    }

    DetalleVenta.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        ventaId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        productoId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        precioUnitario: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        subtotal: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        }
    },{
        sequelize,
        modelName: "DetalleVenta",
        tableName: "detalle_ventas",
        timestamps: true,
    }
    );
    return DetalleVenta;
}