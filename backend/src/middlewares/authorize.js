const HttpError = require('../utils/http-error');

function authorize(requiredPermission, options = {}) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new HttpError(401, 'Unauthenticated'));
    }

    const overrideAllowed =
      typeof options.override === 'function' ? options.override(req) : false;

    if (overrideAllowed) {
      return next();
    }

    const permissions = Array.isArray(req.user.permissions) ? req.user.permissions : [];

    if (!permissions.includes(requiredPermission)) {
      return next(new HttpError(403, `Missing permission: ${requiredPermission}`));
    }

    return next();
  };
}

module.exports = authorize;

