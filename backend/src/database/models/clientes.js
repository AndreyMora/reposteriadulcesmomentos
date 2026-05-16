/**
 * Modelo para tabla de Clientes
 * @author: StivenG.
 * @version: 1.0.0
 * */

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Cliente extends Model {
		static associate(models) {
			Cliente.hasMany(models.Venta, { foreignKey: "clienteId", as: "ventas" });
			Cliente.hasMany(models.Pedido, { foreignKey: "clienteId", as: "pedidos" });
			Cliente.hasMany(models.Cotizacion, {
				foreignKey: "clienteId",
				as: "cotizaciones",
			});
			Cliente.hasMany(models.Comprobante, {
				foreignKey: "clienteId",
				as: "comprobantes",
			});
		}
	}

	Cliente.init(
		{
			id: {
				type: DataTypes.UUID,
				defaultValue: DataTypes.UUIDV4,
				primaryKey: true,
			},
			nombre: {
				type: DataTypes.STRING(80),
				allowNull: false,
			},
			apellido: {
				type: DataTypes.STRING(80),
				allowNull: false,
			},
			telefono: {
				type: DataTypes.STRING(8),
				allowNull: false,
			},
			direccion: {
				type: DataTypes.STRING(255),
				allowNull: false,
			},
		},
		{
			sequelize,
			modelName: "Cliente",
			tableName: "clientes",
			timestamps: false,
		},
	);

	return Cliente;
};
