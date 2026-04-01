const express = require('express');

const authenticate = require('../../middlewares/authenticate');
const authorize = require('../../middlewares/authorize');
const {allowSelf} = require('../../policies/overrides');
const createCrudRouter = require('../_shared/crud/crud.router');
const UserController = require('./user.controller');

const router = express.Router();
const userController = new UserController();

router.use(authenticate);

/**
 * @swagger
 * /users/me:
 *  get:
 *    summary: Obtener datos del usuario autenticado
 *    tags:
 *      - Usuarios
 *    security:
 *      - beareAuth: []
 *    responses:
 *      200:
 *        description: Datos del usuario
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/User'
 */
router.get('/me', userController.me);

const userCrudRouter = createCrudRouter(userController, {
    list: [authorize('users.read')],
    getById: [authorize('users.read', {override: allowSelf('id')})],
    create: [authorize('users.create')],
    update: [authorize('users.update', {override: allowSelf('id')})],
    remove: [authorize('users.delete')]
});

router.use('/', userCrudRouter);

module.exports = router;

