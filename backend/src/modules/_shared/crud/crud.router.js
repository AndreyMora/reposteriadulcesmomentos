const express = require('express');

function createCrudRouter(controller, middlewares = {}) {
  const router = express.Router();

  if (middlewares.list) {
    router.get('/', ...middlewares.list, controller.list);
  } else {
    router.get('/', controller.list);
  }

  if (middlewares.getById) {
    router.get('/:id', ...middlewares.getById, controller.getById);
  } else {
    router.get('/:id', controller.getById);
  }

  if (middlewares.create) {
    router.post('/', ...middlewares.create, controller.create);
  } else {
    router.post('/', controller.create);
  }

  if (middlewares.update) {
    router.put('/:id', ...middlewares.update, controller.update);
  } else {
    router.put('/:id', controller.update);
  }

  if (middlewares.remove) {
    router.delete('/:id', ...middlewares.remove, controller.remove);
  } else {
    router.delete('/:id', controller.remove);
  }

  return router;
}

module.exports = createCrudRouter;

