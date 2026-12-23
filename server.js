// Serves index.html and brasil.json on localhost, which browsers treat as secure (Web Bluetooth requires that).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8090;
http.createServer((req, res) => {
  const file = { '/': 'index.html', '/brasil.json': 'brasil.json' }[req.url.split('?')[0]];
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': file.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(__dirname, file)).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`));
