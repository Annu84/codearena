const Redis = require("ioredis");

require("dotenv").config();
const redis = new Redis({ host: process.env.REDIS_HOST, port: process.env.REDIS_PORT });

const MAX_REQUESTS = 5;   // max submissions allowed
const WINDOW_SECONDS = 60; // per this many seconds (1 minute)

async function rateLimiter(req, res, next) {
  const userId = req.user.userId; // comes from verifyToken, which runs before this
  const key = `rate_limit:${userId}`;

  // Increment this user's request count for the current window
  const currentCount = await redis.incr(key);

  if (currentCount === 1) {
    // First request in this window — set the expiry so it resets after WINDOW_SECONDS
    await redis.expire(key, WINDOW_SECONDS);
  }

  if (currentCount > MAX_REQUESTS) {
    const ttl = await redis.ttl(key); // how many seconds until the window resets
    return res.status(429).json({
      error: `Too many submissions. Please wait ${ttl} seconds before trying again.`,
    });
  }

  next(); // allow the request through
}

module.exports = { rateLimiter };