const { WebSocketServer } = require('ws');

/**
 * Creates a WebSocket server attached to the given HTTP server.
 * @param {import('http').Server} server - The HTTP server to attach to.
 * @returns {WebSocketServer} The configured WebSocket server instance.
 */
function createWSServer(server) {
  // TODO: Create a new WebSocketServer using the provided HTTP server,
  // wire up 'connection' events to handleConnection, and return the WSS instance.
  throw new Error('TODO: implement createWSServer');
}

/**
 * Handles an individual WebSocket connection.
 * @param {import('ws').WebSocket} ws - The connected WebSocket client.
 */
function handleConnection(ws) {
  // TODO: Listen for 'message' events on the socket, broadcast to
  // other clients, and integrate with Redis pub/sub for cross-process messaging.
  throw new Error('TODO: implement handleConnection');
}

module.exports = { createWSServer, handleConnection };
