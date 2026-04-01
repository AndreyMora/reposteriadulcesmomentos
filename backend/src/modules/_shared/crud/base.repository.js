class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  create(payload) {
    return this.model.create(payload);
  }

  findById(id, options = {}) {
    return this.model.findByPk(id, options);
  }

  findAll(options = {}) {
    return this.model.findAll(options);
  }

  async updateById(id, payload, options = {}) {
    const entity = await this.findById(id, options);
    if (!entity) {
      return null;
    }
    await entity.update(payload);
    return entity;
  }

  async deleteById(id, options = {}) {
    const entity = await this.findById(id, options);
    if (!entity) {
      return null;
    }
    await entity.destroy();
    return entity;
  }
}

module.exports = BaseRepository;

