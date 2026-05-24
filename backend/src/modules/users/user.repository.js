const { User, Role, Permission } = require("../../database/models");
const BaseRepository = require("../_shared/crud/base.repository");

class UserRepository extends BaseRepository {
	constructor() {
		super(User);
	}

	findAll(options = {}) {
		return this.model.findAll({
			...options,
			include: [
				{
					model: Role,
					as: "roles",
					through: { attributes: [] },
				},
			],
		});
	}

	findByEmail(email) {
		return this.model.findOne({ where: { email } });
	}

	findByEmailWithAccess(email) {
		return this.model.findOne({
			where: { email },
			include: [
				{
					model: Role,
					as: "roles",
					through: { attributes: [] },
					include: [
						{
							model: Permission,
							as: "permissions",
							through: { attributes: [] },
						},
					],
				},
			],
		});
	}

	findByIdWithAccess(id) {
		return this.model.findByPk(id, {
			include: [
				{
					model: Role,
					as: "roles",
					through: { attributes: [] },
					include: [
						{
							model: Permission,
							as: "permissions",
							through: { attributes: [] },
						},
					],
				},
			],
		});
	}
}

module.exports = UserRepository;
