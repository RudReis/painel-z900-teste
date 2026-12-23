// Serves index.html on localhost, which browsers treat as secure (Web Bluetooth requires that).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8090;
http.createServer((req, res) => {
  if (req.url.split('?')[0] !== '/') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`));
