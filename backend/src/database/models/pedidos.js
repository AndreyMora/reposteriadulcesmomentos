/**
 * Modelo de tabla para pedidos
 * @author: StivenG.
 * @version: 1.0.0
 * */

const {Model} = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Pedido extends Model {
        static associate(models) {
            Pedido.belongsTo(models.Cliente, {
                foreignKey: "clienteId",
                as: "cliente",
            });

            Pedido.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user",
            });

            Pedido.hasMany(models.DetallePedido, {
                foreignKey: "pedidoId",
                as: "detallePedido",
            })
        }
    }

    Pedido.init(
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
            fechaPedido: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            fechaEntrega: {
                type: DataTypes.DATE,
                allowNull: false,
            },
            estado: {
                type: DataTypes.ENUM,
                values: ['pendiente', 'aceptado', 'en progreso', 'por entregar', 'finalizado', 'canelado'],
                allowNull: false,
            },
            total: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            notas: {
                type: DataTypes.STRING(255),
                allowNull: true,
            }
        },{
            sequelize,
            modelName: "Pedido",
            tableName: "pedidos",
            timestamps: false,
        }
    );

    return Pedido;
};