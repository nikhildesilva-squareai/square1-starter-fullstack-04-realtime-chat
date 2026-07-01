# Real-time Chat App — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 4.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P04 — Real-time Chat App

A real-time chat application built with Next.js, WebSocket (`ws`), and Redis pub/sub (`ioredis`).

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment file and configure as needed:

   ```bash
   cp .env.example .env
   ```

3. Start a Redis server (must be running before the app connects):

   ```bash
   redis-server
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

## Project Structure

```
starter/
├── src/
│   ├── app/
│   │   ├── layout.js      # Next.js root layout
│   │   └── page.js        # Home page with chat UI
│   └── lib/
│       ├── redis.js        # Redis client, pub/sub helpers
│       ├── ws-server.js    # WebSocket server setup
│       └── messages.js     # Message send/retrieve logic
├── tests/
│   └── chat.test.js        # Jest test suite
├── .env.example            # Environment variable template
├── jest.config.js          # Jest configuration
└── package.json
```
