const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class DetallePedido extends Model {
        static associate(models) {
            DetallePedido.belongsTo(models.Pedido, {
                foreignKey: "pedidoId",
                as: "pedido",
            });

            DetallePedido.belongsTo(models.Producto, {
                foreignKey: "productoId",
                as: "producto",
            });
        }
    }

    DetallePedido.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            allowNull: false,
        },
        pedidoId: {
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
        subTotal: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        }
    },{
        sequelize,
        modelName: "DetallePedido",
        tableName: "detalle_pedidos",
        timestamps: true,
    });

    return DetallePedido;
}