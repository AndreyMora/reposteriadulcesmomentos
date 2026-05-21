const BaseController = require("../_shared/crud/base.controller");
const ClienteService = require("./cliente.service");

class ClienteController extends BaseController {
    constructor() {
        super(new ClienteService());

        this.list = this.list.bind(this);
        this.create = this.create.bind(this);
        this.update = this.update.bind(this);
        this.remove = this.remove.bind(this);
    }
}

module.exports = ClienteController;