'use strict';

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    const superadminRoleId = uuidv4();
    const adminUserId = uuidv4();

    const permissions = [
      'users.read',
      'users.create',
      'users.update',
      'users.delete',
      'roles.read',
      'roles.assign',
      'permissions.read',
      'auth.manage'
    ].map((code) => ({
      id: uuidv4(),
      code,
      description: `Permission ${code}`,
      createdAt: now,
      updatedAt: now
    }));

    await queryInterface.bulkInsert('roles', [
      {
        id: superadminRoleId,
        name: 'superadmin',
        description: 'Full platform access',
        createdAt: now,
        updatedAt: now
      }
    ]);

    await queryInterface.bulkInsert('permissions', permissions);

    await queryInterface.bulkInsert(
      'role_permissions',
      permissions.map((permission) => ({
        roleId: superadminRoleId,
        permissionId: permission.id,
        createdAt: now,
        updatedAt: now
      }))
    );

    const passwordHash = await bcrypt.hash(
      process.env.SEED_SUPERADMIN_PASSWORD || 'ChangeMe123!',
      10
    );

    await queryInterface.bulkInsert('users', [
      {
        id: adminUserId,
        email: process.env.SEED_SUPERADMIN_EMAIL || 'admin@dulcesmomentos.local',
        passwordHash,
        firstName: process.env.SEED_SUPERADMIN_FIRST_NAME || 'Super',
        lastName: process.env.SEED_SUPERADMIN_LAST_NAME || 'Admin',
        isActive: true,
        createdAt: now,
        updatedAt: now
      }
    ]);

    await queryInterface.bulkInsert('user_roles', [
      {
        userId: adminUserId,
        roleId: superadminRoleId,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('user_roles', null, {});
    await queryInterface.bulkDelete('role_permissions', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('roles', null, {});
    await queryInterface.bulkDelete('permissions', null, {});
  }
};

