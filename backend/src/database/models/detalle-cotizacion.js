const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class DetalleCotizacion extends Model {
        static associate(models) {
            DetalleCotizacion.belongsTo(models.Cotizacion, { foreignKey: "cotizacionId", as: "cotizacion" });
            DetalleCotizacion.belongsTo(models.Producto, { foreignKey: "productoId", as: "producto" });
        }
    }

    DetalleCotizacion.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        cotizacionId: {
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
        modelName: "DetalleCotizacion",
        tableName: "detalle_cotizacion",
        timestamps: true,
    });

    return DetalleCotizacion;
}