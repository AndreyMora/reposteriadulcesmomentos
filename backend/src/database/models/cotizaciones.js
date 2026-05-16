/**
 * Modelo para la tabla de cotizaciones.
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Cotizacion extends Model {
        static associate(models){
            Cotizacion.belongsTo(models.User, { foreignKey: "userId", as: "user" });
            Cotizacion.belongsTo(models.Cliente, { foreignKey: "clienteId", as: "cliente" });
            Cotizacion.hasMany(models.DetalleCotizacion, { foreignKey: "cotizacionId", as: "detalleCotizacion" });
        }
    }

    Cotizacion.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        clienteId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        fecha: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        fecha_validez: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        total_estimado: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        estado: {
            type: DataTypes.ENUM,
            values: ["pendiente", "confirmada", "cancelada"],
            allowNull: false,
        },
        descripcion_evento: {
            type: DataTypes.STRING(255),
            allowNull: false,
        }
    }, {
            sequelize,
            modelName: "Cotizacion",
            tableName: "cotizaciones",
            timestamps: true,
        }
    );
    return Cotizacion;
}