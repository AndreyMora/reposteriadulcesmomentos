const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');
const {v4: uuidv4} = require('uuid');

const env = require('../../config/env');
const HttpError = require('../../utils/http-error');
const {
    signAccessToken,
    signRefreshToken,
    verifyRefreshToken
} = require('../../utils/jwt');
const UserRepository = require('../users/user.repository');
const AuthRepository = require('./auth.repository');

class AuthService {
    constructor() {
        this.userRepository = new UserRepository();
        this.authRepository = new AuthRepository();
    }

    static hashRefreshToken(token) {
        return crypto.createHash('sha256').update(token).digest('hex');
    }

    static buildAccessContext(user) {
        const data = user.toJSON ? user.toJSON() : user;
        const roles = (data.roles || []).map((role) => role.name);
        const permissions = Array.from(
            new Set(
                (data.roles || []).flatMap((role) =>
                    (role.permissions || []).map((permission) => permission.code)
                )
            )
        );

        return {
            sub: data.id,
            email: data.email,
            roles,
            permissions
        };
    }

    async issueTokenPair(user, meta = {}, options = {}) {
        const accessPayload = AuthService.buildAccessContext(user);
        const accessToken = signAccessToken(accessPayload);

        const refreshJti = uuidv4();
        const sessionId = options.sessionId || uuidv4();
        const refreshToken = signRefreshToken({
            sub: accessPayload.sub,
            jti: refreshJti,
            sid: sessionId
        });

        const refreshTokenHash = AuthService.hashRefreshToken(refreshToken);
        const expiresAt = new Date(Date.now() + env.jwt.refreshExpiresInDays * 24 * 60 * 60 * 1000);

        const persistedRefreshToken = await this.authRepository.createRefreshToken({
            userId: accessPayload.sub,
            jti: refreshJti,
            sessionId,
            tokenHash: refreshTokenHash,
            expiresAt,
            userAgent: meta.userAgent,
            ipAddress: meta.ipAddress
        });

        return {
            accessToken,
            refreshToken,
            tokenType: 'Bearer',
            expiresIn: env.jwt.accessExpiresIn,
            sessionId,
            refreshTokenId: persistedRefreshToken.id,
            user: {
                id: accessPayload.sub,
                email: accessPayload.email,
                roles: accessPayload.roles,
                permissions: accessPayload.permissions
            }
        };
    }

    async login({email, password}, meta = {}) {
        const user = await this.userRepository.findByEmailWithAccess(email);

        if (!user || !user.isActive) {
            throw new HttpError(401, 'Invalid credentials');
        }

        const passwordMatches = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatches) {
            throw new HttpError(401, 'Invalid credentials');
        }

        return this.issueTokenPair(user, meta);
    }

    async refresh(refreshToken, meta = {}) {
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        } catch (_error) {
            throw new HttpError(401, 'Invalid refresh token');
        }

        if (!payload.sid) {
            throw new HttpError(401, 'Invalid refresh token');
        }

        const tokenHash = AuthService.hashRefreshToken(refreshToken);
        const storedToken = await this.authRepository.findRefreshTokenByHash(tokenHash);

        if (!storedToken) {
            throw new HttpError(401, 'Refresh token revoked or unknown');
        }

        if (
            storedToken.userId !== payload.sub ||
            storedToken.jti !== payload.jti ||
            storedToken.sessionId !== payload.sid
        ) {
            throw new HttpError(401, 'Refresh token revoked or unknown');
        }

        if (storedToken.revokedAt) {
            await this.authRepository.revokeSessionTokens(payload.sub, payload.sid);
            throw new HttpError(401, 'Refresh token reuse detected for this session');
        }

        if (new Date(storedToken.expiresAt).getTime() <= Date.now()) {
            throw new HttpError(401, 'Refresh token revoked or unknown');
        }

        const user = await this.userRepository.findByIdWithAccess(payload.sub);
        if (!user || !user.isActive) {
            throw new HttpError(401, 'Invalid refresh token');
        }

        const newPair = await this.issueTokenPair(user, meta, {sessionId: storedToken.sessionId});
        await this.authRepository.revokeTokenById(storedToken.id, newPair.refreshTokenId);

        return newPair;
    }

    async logout(refreshToken) {
        const tokenHash = AuthService.hashRefreshToken(refreshToken);
        const storedToken = await this.authRepository.findRefreshTokenByHash(tokenHash);

        if (!storedToken) {
            return {success: true};
        }

        await this.authRepository.revokeSessionTokens(storedToken.userId, storedToken.sessionId);
        return {success: true};
    }

    async logoutAll(userId) {
        await this.authRepository.revokeAllUserTokens(userId);
        return {success: true};
    }
}

module.exports = AuthService;


