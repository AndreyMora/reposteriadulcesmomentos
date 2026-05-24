const { Venta, DetalleVenta, PagoVentas, Cliente, User, Producto, MetodoPago } = require('../../database/models');
const BaseRepository = require('../_shared/crud/base.repository');

class VentaRepository extends BaseRepository {
    constructor(){
        super(Venta);
    }

    createVenta(payload, options = {}) {
        return this.model.create(payload, options);
    }

    createDetalle(payload, options = {}) {
        return DetalleVenta.create(payload, options);
    }

    createPago(payload, options = {}) {
        return PagoVentas.create(payload, options);
    }

    findAllWithDetails(options = {}) {
        return this.model.findAll({
            ...options,
            include: [
                {
                    model: Cliente,
                    as: 'cliente',
                    attributes: ['id', 'nombre', 'apellido', 'telefono']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'nombre', 'email']
                },
                {
                    model: DetalleVenta,
                    as: 'detalleVenta',
                    include: [
                        {
                            model: Producto,
                            as: 'producto',
                            attributes: ['id', 'nombre', 'precio_venta']
                        }
                    ]
                },
                {
                    model: PagoVentas,
                    as: 'pagoVentas',
                    include: [
                        {
                            model: MetodoPago,
                            as: 'metodo',
                            attributes: ['id', 'nombre']
                        }
                    ]
                }
            ],
            order: [['createdAt', 'DESC']]
        });
    }

    findByIdWithDetails(id, options = {}) {
        return this.model.findByPk(id, {
            ...options,
            include: [
                {
                    model: Cliente,
                    as: 'cliente',
                    attributes: ['id', 'nombre', 'apellido', 'telefono', 'direccion']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'nombre', 'email']
                },
                {
                    model: DetalleVenta,
                    as: 'detalleVenta',
                    include: [
                        {
                            model: Producto,
                            as: 'producto',
                            attributes: ['id', 'nombre', 'precio_venta', 'descripcion']
                        }
                    ]
                },
                {
                    model: PagoVentas,
                    as: 'pagoVentas',
                    include: [
                        {
                            model: MetodoPago,
                            as: 'metodo',
                            attributes: ['id', 'nombre']
                        }
                    ]
                }
            ]
        });
    }
}

module.exports = VentaRepository;