const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Producto extends Model {
        static associate(models) {
            Producto.belongsTo(models.Categoria, {
                foreignKey: "categoriaId",
                as: "categoria",
            });

            Producto.belongsTo(models.Receta, {
                foreignKey: "recetaId",
                as: "receta"
            });
        }
    }

    Producto.init({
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
        precio_venta: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        categoriaId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        recetaId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        },
        activo: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
        },
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        }
    },{
        sequelize,
        modelName: 'Producto',
        tableName: 'productos',
        timestamps: true,
    });

    return Producto;
}