const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');
const Redis = require('ioredis');

// Load Next.js environment variables (.env.local)
const dev = process.env.NODE_ENV !== 'production';
const { loadEnvConfig } = require('@next/env');
loadEnvConfig('./', dev);

const app = next({ dev });
const handle = app.getRequestHandler();

const REDIS_OPTIONS = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
};

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(server, {
    path: '/socket.io',
    cors: { origin: '*' }
  });

  // Redis Pub/Sub for the Next.js side
  const redisSub = new Redis(REDIS_OPTIONS);
  const redisPub = new Redis(REDIS_OPTIONS);

  redisSub.subscribe('mvpprison:console', (err) => {
    if (err) console.error('Next.js failed to subscribe to local console:', err);
    else console.log('✅ Next.js Socket Server subscribed to mvpprison:console');
  });

  // Broadcast all logs received from the Local Agent to all connected browsers
  redisSub.on('message', (channel, message) => {
    if (channel === 'mvpprison:console') {
      io.emit('console', message);
    }
  });

  io.on('connection', (socket) => {
    console.log('Browser connected to Live Console:', socket.id);

    // Receive commands typed by the user in the Next.js panel
    socket.on('command_raw', (data) => {
      // For character-by-character typing or full lines depending on how xterm sends it.
      // Usually xterm sends individual characters, but we can buffer them or just send them directly to tmux.
      // We will publish it to the stdin channel.
      
      // Prevent echoing back the input character literally if tmux does it, 
      // but tmux `send-keys` requires full lines. 
      // Actually, if xterm sends char by char, tmux send-keys is not ideal.
      // Instead, we will buffer the string until a carriage return \r.
      
      const char = data.toString();
      if (!socket.cmdBuffer) socket.cmdBuffer = '';
      
      if (char === '\r' || char === '\n') {
        redisPub.publish('mvpprison:stdin', socket.cmdBuffer);
        socket.cmdBuffer = '';
        socket.emit('console', '\r\n'); // Echo the newline
      } else if (char === '\u007F') { // Backspace
        socket.cmdBuffer = socket.cmdBuffer.slice(0, -1);
        socket.emit('console', '\b \b'); // Erase from browser screen
      } else {
        socket.cmdBuffer += char;
        socket.emit('console', char); // Echo the character locally so the user sees it
      }
    });

    socket.on('disconnect', () => {
      console.log('Browser disconnected:', socket.id);
    });
  });

  server.listen(3000, (err) => {
    if (err) throw err;
    console.log('> Ready on http://localhost:3000');
  });
});
