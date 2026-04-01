const HttpError = require('../../../utils/http-error');

class BaseService {
  constructor(repository) {
    this.repository = repository;
  }

  async list() {
    return this.repository.findAll();
  }

  async getById(id) {
    const entity = await this.repository.findById(id);
    if (!entity) {
      throw new HttpError(404, 'Resource not found');
    }
    return entity;
  }

  async create(payload) {
    return this.repository.create(payload);
  }

  async update(id, payload) {
    const entity = await this.repository.updateById(id, payload);
    if (!entity) {
      throw new HttpError(404, 'Resource not found');
    }
    return entity;
  }

  async remove(id) {
    const entity = await this.repository.deleteById(id);
    if (!entity) {
      throw new HttpError(404, 'Resource not found');
    }
    return entity;
  }
}

module.exports = BaseService;

