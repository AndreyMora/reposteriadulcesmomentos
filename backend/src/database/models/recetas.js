const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Receta extends Model {
		static associate(models) {
			Receta.belongsToMany(models.Insumo, {
				through: models.RecetaInsumo,
				foreignKey: "recetaId",
				otherKey: "insumoId",
				as: "insumos",
			});
			Receta.hasMany(models.Producto, {
				foreignKey: "recetaId",
				as: "productos",
			});
		}
	}

	Receta.init(
		{
			id: {
				type: DataTypes.UUID,
				defaultValue: DataTypes.UUIDV4,
				primaryKey: true,
				allowNull: false,
			},
			nombre: {
				type: DataTypes.STRING(100),
				allowNull: false,
			},
			descripcion: {
				type: DataTypes.STRING(255),
				allowNull: false,
			},
			cantidad: {
				type: DataTypes.INTEGER,
				allowNull: false,
				defaultValue: 1,
			},
		},
		{
			sequelize,
			modelName: "Receta",
			tableName: "recetas",
			timestamps: true,
		},
	);

	return Receta;
};
