// const http = require('http');
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello, World!\n');
// });
// const PORT = 3000;
// server.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });


const http = require('http');
const fs = require('fs');
const server1 = http.createServer((req, res) => {
  fs.readFile('index12.html', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error reading file');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
  fs.readFile('style123.css', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error reading file');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(data);
    }
});
const PORT1 = 3000;
server1.listen(PORT1, () => {
    console.log(`Server is running on http://localhost:${PORT1}`);
});