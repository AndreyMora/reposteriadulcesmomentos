const bcrypt = require('bcryptjs');

const BaseService = require('../_shared/crud/base.service');
const HttpError = require('../../utils/http-error');
const UserRepository = require('./user.repository');

class UserService extends BaseService {
  constructor() {
    super(new UserRepository());
  }

  sanitize(user) {
    const data = user.toJSON ? user.toJSON() : user;
    delete data.passwordHash;
    return data;
  }

  async list() {
    const users = await this.repository.findAll();
    return users.map((user) => this.sanitize(user));
  }

  async getById(id) {
    const user = await super.getById(id);
    return this.sanitize(user);
  }

  async create(payload) {
    const existingUser = await this.repository.findByEmail(payload.email);
    if (existingUser) {
      throw new HttpError(409, 'Email already exists');
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await this.repository.create({
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      passwordHash,
      isActive: payload.isActive !== undefined ? payload.isActive : true
    });

    return this.sanitize(user);
  }

  async update(id, payload) {
    const updatePayload = {
      firstName: payload.firstName,
      lastName: payload.lastName,
      isActive: payload.isActive
    };

    if (payload.password) {
      updatePayload.passwordHash = await bcrypt.hash(payload.password, 10);
    }

    const user = await this.repository.updateById(id, updatePayload);
    if (!user) {
      throw new HttpError(404, 'Resource not found');
    }

    return this.sanitize(user);
  }

  async me(userId) {
    const user = await this.repository.findByIdWithAccess(userId);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return this.sanitize(user);
  }
}

module.exports = UserService;

