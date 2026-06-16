import WebSocket, { WebSocketServer } from 'ws';
import http from 'http';

// Fallback to port 3000 if the environment variable is missing
const PORT = process.env.PORT || 8000; 

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World\n');
});

const wss = new WebSocketServer({ server });

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);
  console.log('Client connected');

  console.log('Connected clients:', wss.clients.size);
  for (const client of wss.clients) {
    console.log(`(${ws._socket.remoteAddress}, ${ws._socket.remotePort}) <--> (${ws._socket.localAddress}, ${ws._socket.localPort})`);
  }

  ws.on('message', function incoming(message) {
      console.log('received: %s', message);
      ws.send('Welcome to the WebSocket server!');

      wss.clients.forEach(c => c.send(message));
  });


});


server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});