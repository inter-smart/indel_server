const authMiddleware = require("./authMiddleware");
const { models } = require("../models/index");
const { hashToken } = require("../utils/tokenService");
const CustomError = require("../utils/customError");

const STAFF_ROLES = ["admin", "hr", "hr-executive", "manager"];
const requireStaffToken = authMiddleware(STAFF_ROLES);

/**
 * Guards resume files. API calls send a Bearer token, but a file URL opened in a
 * browser tab cannot, so the httpOnly refresh cookie set at login is accepted too.
 * The cookie is only checked here; it is rotated by /auth/refresh alone.
 */
const resumeAccessMiddleware = async (req, res, next) => {
  if (req.headers.authorization) return requireStaffToken(req, res, next);

  try {
    const rawToken = req.cookies?.refreshToken;
    if (!rawToken) {
      throw new CustomError("Authentication token required", 401);
    }

    const session = await models.RefreshToken.findOne({
      where: { tokenHash: hashToken(rawToken), revokedAt: null },
    });
    if (!session || new Date() > session.expiresAt) {
      throw new CustomError("Session expired, please log in again", 401);
    }

    const user = await models.User.findOne({
      where: { id: session.userId },
      attributes: ["id", "role", "isActive"],
    });
    if (!user || !user.isActive) {
      throw new CustomError("User not found or deactivated", 401);
    }
    if (!STAFF_ROLES.includes(user.role)) {
      throw new CustomError("Insufficient permissions", 403);
    }

    // Keep resumes out of shared caches
    res.set("Cache-Control", "private, no-store");
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = resumeAccessMiddleware;
