/**
 * Authentication Middleware
 * Validates API key for requests
 */

const API_KEY = process.env.API_KEY || "your-secret-api-key-here";

/**
 * Validate API key from request headers
 */
exports.validateApiKey = (req, res, next) => {
  const apiKey =
    req.headers["x-api-key"] ||
    req.headers["authorization"]?.replace("Bearer ", "");

  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: "API key is required",
    });
  }

  if (apiKey !== API_KEY) {
    return res.status(403).json({
      success: false,
      message: "Invalid API key",
    });
  }

  next();
};
