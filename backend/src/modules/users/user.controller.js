const BaseController = require('../_shared/crud/base.controller');
const UserService = require('./user.service');

class UserController extends BaseController {
  constructor() {
    super(new UserService());
    this.me = this.me.bind(this);
  }

  async me(req, res, next) {
    try {
      const profile = await this.service.me(req.user.sub);
      res.status(200).json(profile);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;

