const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const fileName = req.url === '/style.css' ? 'style.css' : 'index.html';

  if (req.url !== '/' && req.url !== '/style.css') {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Page Not Found');
    return;
  }

  fs.readFile(path.join(__dirname, fileName), 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error reading file');
      return;
    }

    res.writeHead(200, {
      'Content-Type': fileName === 'style.css' ? 'text/css' : 'text/html'
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Resume website running at http://localhost:${PORT}`);
});