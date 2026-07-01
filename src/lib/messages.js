/**
 * Sends a chat message to the specified room.
 * @param {object} message - The message payload.
 * @param {string} message.text - The message text content.
 * @param {string} message.userId - The ID of the sending user.
 * @param {string} message.roomId - The target room ID.
 * @returns {Promise<object>} The saved message object with an assigned id.
 */
async function sendMessage({ text, userId, roomId }) {
  // TODO: Generate a unique message ID, store the message in Redis
  // (e.g. in a list keyed by roomId), and publish it via pub/sub.
  // Return the message object: { id, text, userId, roomId, timestamp }.
  throw new Error('TODO: implement sendMessage');
}

/**
 * Retrieves all messages for a given room.
 * @param {string} roomId - The room to fetch messages for.
 * @returns {Promise<Array>} An array of message objects.
 */
async function getMessages(roomId) {
  // TODO: Fetch all messages for the given roomId from Redis
  // and return them as an array of parsed message objects.
  throw new Error('TODO: implement getMessages');
}

module.exports = { sendMessage, getMessages };
