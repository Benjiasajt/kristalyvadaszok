// Kristályvadászok.io – WebSocket relé szerver (max 16 játékos, automatikus host-átadás)
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 3000, MAX = 16;

const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.end('ok'); return; }
  
  if (req.url === '/game.js') {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
    res.end(fs.readFileSync(path.join(__dirname, 'game.js')));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
});

const wss = new WebSocketServer({ server, maxPayload: 1024 * 1024 });
const clients = new Map();            
let hostId = null, nextId = 1;
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };

wss.on('connection', (ws) => {
  if (clients.size >= MAX) { send(ws, { t: 'full' }); ws.close(); return; }
  const id = 'p' + (nextId++) + '_' + Math.random().toString(36).slice(2, 6);
  ws.alive = true;
  const peers = [...clients.keys()];
  clients.set(id, ws);
  if (!hostId) hostId = id;
  send(ws, { t: 'welcome', id, host: hostId, peers: hostId === id ? peers : [] });
  if (hostId !== id) send(clients.get(hostId), { t: 'join', id });

  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (raw) => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m.t === 'toHost' && id !== hostId) send(clients.get(hostId), { t: 'data', from: id, d: m.d });
    else if (m.t === 'toPeer' && id === hostId) send(clients.get(m.to), { t: 'data', from: id, d: m.d });
  });
  ws.on('close', () => {
    clients.delete(id);
    if (id === hostId) {            
      hostId = clients.size ? clients.keys().next().value : null;
      for (const c of clients.values())
        send(c, { t: 'host', id: hostId, peers: [...clients.keys()].filter(k => k !== hostId) });
    } else send(clients.get(hostId), { t: 'leave', id });
  });
});
setInterval(() => {                  
  for (const ws of clients.values()) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); }
}, 15000);
server.listen(PORT, () => console.log('Szerver fut: http://localhost:' + PORT));
