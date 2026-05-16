const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class PagoVentas extends Model {
        static associate(models) {
            PagoVentas.belongsTo(models.Venta, {
                foreignKey: "ventaId",
                as: "venta",
            });
            PagoVentas.belongsTo(models.MetodoPago, {
                foreignKey: "metodoId",
                as: "metodo",
            });
        }
    }

    PagoVentas.init({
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
        metodoId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        monto: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        fechaPago: {
            type: DataTypes.DATE,
            allowNull: false,
        }
    },{
        sequelize,
        modelName: "PagoVentas",
        tableName: "pagoVentas",
        timestamps: false,
    });
    return PagoVentas;
}