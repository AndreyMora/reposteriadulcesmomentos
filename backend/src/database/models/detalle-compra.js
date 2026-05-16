const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class DetalleCompra extends Model {
        static associate(models) {
            DetalleCompra.belongsTo(models.Compra, {
                foreignKey: "compraId",
                as: "compra",
            });
            DetalleCompra.belongsTo(models.Insumo, {
                foreignKey: "insumoId",
                as: "insumo",
            });
        }
    }

    DetalleCompra.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        compraId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        insumoId: {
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
        modelName: 'DetalleCompra',
        tableName: 'detalle_compra',
        timestamps: true,
    });

    return DetalleCompra;
}