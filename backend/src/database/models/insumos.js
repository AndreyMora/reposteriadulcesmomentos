const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Insumo extends Model {
        static associate(models) {
            Insumo.belongsToMany(models.Receta, {
                through: models.RecetaInsumo,
                foreignKey: "insumoId",
                otherKey: "recetaId",
                as: "recetas",
            });
            Insumo.belongsTo(models.Proveedor, {
                foreignKey: "proveedorId",
                as: "proveedor",
            });
            Insumo.hasMany(models.DetalleCompra, {
                foreignKey: "insumoId",
                as: "detalleCompra",
            });
        }
    }

    Insumo.init({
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
        stockActual: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        stockMin: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        unidadMedida: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        tipoUnidad: {
            type: DataTypes.STRING(10),
            allowNull: false,
            defaultValue: "g",
        },
        costoRef: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        activo: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
        },
        proveedorId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
    },{
        sequelize,
        modelName: 'Insumo',
        tableName: 'insumos',
        timestamps: true,
    });

    return Insumo;
}