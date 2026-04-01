const HttpError = require('../utils/http-error');
const env = require('../config/env');

function csrfProtection(req, _res, next) {
    const origin = req.headers.origin;
    const referer = req.headers.referer;

    if (!origin && !referer) {
        return next(new HttpError(403, 'Protection: origen faltante'));
    }

    const allowedOrigin = env.clientUrl;

    if (origin && origin !== allowedOrigin) {
        return next(new HttpError(403, 'Protection: origen no permitido'));
    }

    if(referer && !referer.startsWith(allowedOrigin)) {
        return next(new HttpError(403, 'Protection: referer no permitido'));
    }

    return next();
}

module.exports = csrfProtection;
