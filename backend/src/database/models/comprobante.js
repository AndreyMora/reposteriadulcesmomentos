const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Comprobante extends Model {
        static associate(models) {
            Comprobante.belongsTo(models.Venta, { foreignKey: "ventaId", as: "venta" });
            Comprobante.belongsTo(models.Cliente, { foreignKey: "clienteId", as: "cliente" });
        }
    }

    Comprobante.init({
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
        clienteId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        tipo: {
            type: DataTypes.ENUM,
            values: ["Factura", "Comprobante"],
            allowNull: true,
        },
        numero: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        fechaEmision: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        total: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        }
    },{
        sequelize,
        modelName: "Comprobante",
        tableName: "comprobantes",
        timestamps: true,
    });

    return Comprobante;
}