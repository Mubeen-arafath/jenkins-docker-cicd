const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! Jenkins CI/CD Docker deployment is working!');
});

server.listen(3000, () => {
    console.log('Jenkins automatic trigger test successful!');
});
