/**
 * Experiment 3: Basic HTTP Server using http.createServer()
 * Responds with "Hello World", status code 200, and custom headers.
 */
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Powered-By': 'Node.js HTTP Module',
    'X-Course': 'FSD-Workshop-I-25VA351',
    'Cache-Control': 'no-cache',
  });

  res.end('Hello World');
});

server.listen(PORT, () => {
  console.log(`Basic HTTP Server running at http://localhost:${PORT}/`);
});
