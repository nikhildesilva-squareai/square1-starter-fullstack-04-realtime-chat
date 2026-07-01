const { sendMessage, getMessages } = require('../src/lib/messages');
const { createWSServer } = require('../src/lib/ws-server');

describe('Real-time Chat', () => {
  test('sendMessage returns a message object', async () => {
    const result = await sendMessage({ text: 'Hello', userId: 'user1', roomId: 'room1' });
    expect(result).toHaveProperty('text');
    expect(result).toHaveProperty('id');
  });

  test('getMessages returns an array', async () => {
    const result = await getMessages('room1');
    expect(Array.isArray(result)).toBe(true);
  });

  test('createWSServer is a function', () => {
    expect(typeof createWSServer).toBe('function');
  });
});
