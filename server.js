const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public')); // Serve frontend

// Simulate GPS device sending coordinates
setInterval(() => {
  const latitude  = 17.3850 + (Math.random() - 0.5) * 0.01; // around Hyderabad
  const longitude = 78.4867 + (Math.random() - 0.5) * 0.01;
  io.emit('gps-data', { latitude, longitude });
}, 3000); // every 3 seconds

server.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
