const { rateLimit } = require("express-rate-limit");

// Create a request limit for an API route.
const createRateLimiter = (limit, message, windowMs) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      // Tell the user when the limit has been reached.
      res.status(429).json({
        success: false,
        message,
      });
    },
  });

// Allow 5 upload requests in 2 minutes.
const uploadLimiter = createRateLimiter(
  5,
  "Too many upload requests. Try again later.",
  2 * 60 * 1000,
);
// Allow 10 chat requests in 1 minute.
const chatLimiter = createRateLimiter(
  10,
  "Too many chat requests. Try again in a minute.",
  60 * 1000,
);
// Allow 10 delete requests in 2 minutes.
const deleteLimiter = createRateLimiter(
  10,
  "Too many delete requests. Try again later.",
  2 * 60 * 1000,
);

module.exports = { uploadLimiter, chatLimiter, deleteLimiter };
