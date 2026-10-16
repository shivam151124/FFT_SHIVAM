
const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {

    let file = 'home.html';

    if (req.url === '/orders') {
        file = 'orders.html';
    } else if (req.url === '/cart') {
        file = 'cart.html';
    }

    fs.readFile(file, (err, data) => {
        if (err) {
            res.end('HTML file not found');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });

}).listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});