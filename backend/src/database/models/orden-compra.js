const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class OrdenCompra extends Model {
        static associate(models) {
            OrdenCompra.belongsTo(models.Proveedor, {
                foreignKey: "proveedorId",
                as: "proveedor",
            });
            OrdenCompra.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user",
            });
        }
    }

    OrdenCompra.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        proveedorId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        fechaEmision: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        estado: {
            type: DataTypes.ENUM,
            values: ["pendiente", "completada", "cancelada"],
            allowNull: false,
        },
        totalEstimado: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        }
    },{
        sequelize,
        modelName: "OrdenCompra",
        tableName: "orden_compra",
        timestamps: true,
    });

    return OrdenCompra;
}