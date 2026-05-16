const {Model} = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Categoria extends Model {
        static associate(models) {
            Categoria.hasMany(models.Producto, {
                foreignKey: "categoriaId",
                as: "producto",
            })
        }
    }

    Categoria.init({    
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
            allowNull: true,
        }
    },{
        sequelize,
        modelName: "Categoria",
        tableName: "categorias",
        timestamps: true,
    });

    return Categoria;
}