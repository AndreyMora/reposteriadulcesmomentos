const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class RecetaInsumo extends Model {}

    RecetaInsumo.init(
        {
        recetaId: {
            type: DataTypes.UUID,
            allowNull: false,
            primaryKey: true,
        },
        insumoId: {
            type: DataTypes.UUID,
            allowNull: false,
            primaryKey: true,
        },
        cantidadReq: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        unidadMedida: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        tipoUnidad: {
            type: DataTypes.STRING(10),
            allowNull: true,
        }
    },{
        sequelize,
        modelName: "RecetaInsumo",
        tableName: "recetas_insumos",
        timestamps: false,
    });

    return RecetaInsumo;
}