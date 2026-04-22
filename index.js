const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`Request received for path: ${req.url}`);
  
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<html><head><title>Hello World</title></head><body>Hello World</body></html>');
});

const PORT = 8080;
const HOST = 'localhost';

server.listen(PORT, HOST, () => {
  console.log(`Server is listening on http://${HOST}:${PORT}/`);
});