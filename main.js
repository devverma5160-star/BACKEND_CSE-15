
const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain');

    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        res.end('Welcome to my Node.js server!');
    }

    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200);
        res.end('This is the About page.');
    }

    else if (req.url === '/contact' && req.method === 'GET') {
        res.writeHead(200);
        res.end('Contact page');
    }

    else if (req.method === 'POST' && req.url === '/submit') {
        res.writeHead(200);
        res.end('POST request received successfully!');
    }

    else {
        res.writeHead(404);
        res.end('404 - Route not found');
    }
});

server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
