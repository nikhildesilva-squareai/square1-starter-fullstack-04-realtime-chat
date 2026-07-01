const Redis = require('ioredis');

/**
 * Creates and returns a new Redis client instance.
 * Uses the REDIS_URL environment variable, falling back to localhost.
 */
function createRedisClient() {
  const url = process.env.REDIS_URL || 'redis://localhost:6379';
  return new Redis(url);
}

/**
 * Publishes a message to a Redis pub/sub channel.
 * @param {string} channel - The channel name to publish to.
 * @param {object|string} message - The message to publish.
 */
async function publishMessage(channel, message) {
  // TODO: Use createRedisClient() to get a client, then publish
  // the JSON-stringified message to the given channel.
  throw new Error('TODO: implement publishMessage');
}

/**
 * Subscribes to a Redis pub/sub channel and invokes the callback on each message.
 * @param {string} channel - The channel name to subscribe to.
 * @param {function} callback - Called with the parsed message on each event.
 */
async function subscribeToChannel(channel, callback) {
  // TODO: Create a dedicated subscriber client, subscribe to the channel,
  // and call `callback` with each incoming message (parsed from JSON).
  throw new Error('TODO: implement subscribeToChannel');
}

module.exports = { createRedisClient, publishMessage, subscribeToChannel };
