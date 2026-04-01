const HttpError = require('../utils/http-error');
const { verifyAccessToken } = require('../utils/jwt');

function authenticate(req, _res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Autorización invalida o perdida'));
  }

  const token = authHeader.replace('Bearer ', '').trim();

  try {
    req.user = verifyAccessToken(token);
    return next();
  } catch (_error) {
    return next(new HttpError(401, 'Token de acceso invalido o expirado'));
  }
}

module.exports = authenticate;