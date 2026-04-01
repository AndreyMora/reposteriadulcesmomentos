const env = require('./env');

const baseConfig = {
  username: env.db.user,
  password: env.db.password,
  database: env.db.name,
  host: env.db.host,
  port: env.db.port,
  dialect: 'mysql',
  logging: false,
  timezone: '+00:00'
};

module.exports = {
  development: baseConfig,
  test: {
    ...baseConfig,
    database: `${env.db.name}_test`
  },
  production: baseConfig
};

