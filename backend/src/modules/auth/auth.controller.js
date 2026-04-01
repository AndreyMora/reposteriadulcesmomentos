const HttpError = require('../../utils/http-error');
const AuthService = require('./auth.service');
const env = require('../../config/env');

class AuthController {
  constructor() {
    this.authService = new AuthService();

    this.login = this.login.bind(this);
    this.refresh = this.refresh.bind(this);
    this.logout = this.logout.bind(this);
    this.logoutAll = this.logoutAll.bind(this);
  }

  getClientMeta(req) {
    return {
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip
    };
  }

  setRefreshCookie(res, refreshToken){
      res.cookie('refreshToken', refreshToken, {
          httpOnly: true,
          secure: env.cookie.secure,
          sameSite: env.cookie.sameSite,
          path: '/api/auth',
          maxAge: env.jwt.refreshExpiresInDays * 24 * 60 * 60 * 1000
      })
  }

  clearRefreshCookie(res) {
      res.clearCookie('refreshToken', {
          httpOnly: true,
          secure: env.cookie.secure,
          sameSite: env.cookie.sameSite,
          path: '/api/auth',
      });
  }

  getRefreshTokenFromRequest(req){
      if (req.body && req.body.refreshToken) {
          return req.body.refreshToken;
      }

      const cookieHeader = req.headers.cookie;
      if (!cookieHeader){
          return null;
      }

      const match = cookieHeader.match(/(?:^|;\s*)refreshToken=([^;]+)/);
      return match ? decodeURIComponent(match[1]) : null;
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw new HttpError(400, 'correo y contraseña son requeridos');
      }

      const result = await this.authService.login(
        { email, password },
        this.getClientMeta(req)
      );

      this.setRefreshCookie(res, result.refreshToken);

      res.status(200).json({
          accessToken: result.accessToken,
          tokenType: result.tokenType,
          expiresIn: result.expiresIn,
          sessionId: result.sessionId,
          refreshToken: result.refreshToken,
          user: result.user
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req, res, next) {
    try {
      const refreshToken = this.getRefreshTokenFromRequest(req);
      if (!refreshToken) {
        throw new HttpError(400, 'refreshToken es requerido');
      }

      const result = await this.authService.refresh(refreshToken, this.getClientMeta(req));
      this.setRefreshCookie(res, result.refreshToken);

      res.status(200).json({
          accessToken: result.accessToken,
          tokenType: result.tokenType,
          expiresIn: result.expiresIn,
          sessionId: result.sessionId,
          refreshToken: result.refreshToken,
          user: result.user
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      const refreshToken = this.getRefreshTokenFromRequest(req);
      if (!refreshToken) {
        throw new HttpError(400, 'refreshToken es requerido');
      }

      const result = await this.authService.logout(refreshToken);
      this.clearRefreshCookie(res);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async logoutAll(req, res, next) {
    try {
      const result = await this.authService.logoutAll(req.user.sub);
      this.clearRefreshCookie(res);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;

