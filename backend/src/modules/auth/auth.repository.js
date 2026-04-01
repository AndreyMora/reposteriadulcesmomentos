const { Op } = require('sequelize');
const { RefreshToken } = require('../../database/models');

class AuthRepository {
  createRefreshToken(payload) {
    return RefreshToken.create(payload);
  }

  findRefreshTokenByHash(tokenHash) {
    return RefreshToken.findOne({
      where: {
        tokenHash
      }
    });
  }

  findActiveRefreshTokenByHash(tokenHash) {
    return RefreshToken.findOne({
      where: {
        tokenHash,
        revokedAt: null,
        expiresAt: {
          [Op.gt]: new Date()
        }
      }
    });
  }

  async revokeTokenById(id, replacedByTokenId = null) {
    const token = await RefreshToken.findByPk(id);
    if (!token || token.revokedAt) {
      return null;
    }

    token.revokedAt = new Date();
    token.replacedByTokenId = replacedByTokenId;
    await token.save();

    return token;
  }

  revokeAllUserTokens(userId) {
    return RefreshToken.update(
      { revokedAt: new Date() },
      {
        where: {
          userId,
          revokedAt: null
        }
      }
    );
  }

  revokeSessionTokens(userId, sessionId) {
    return RefreshToken.update(
      { revokedAt: new Date() },
      {
        where: {
          userId,
          sessionId,
          revokedAt: null
        }
      }
    );
  }
}

module.exports = AuthRepository;


