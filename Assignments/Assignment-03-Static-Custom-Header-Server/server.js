/**
 * Assignment 3: Static File & Custom Header Server in Node.js
 * Uses built-in `http.createServer()` to serve plain text, HTML, and JSON
 * with proper HTTP status codes and custom headers.
 */
const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;
  const method = req.method.toUpperCase();

  // Common custom headers applied to every response
  res.setHeader('X-Powered-By', 'Node.js Core HTTP');
  res.setHeader('X-Assignment', 'FSD-Assignment-03');
  res.setHeader('Cache-Control', 'public, max-age=60');

  // GET / -> Plain text greeting (200)
  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Response-Format': 'PlainText',
    });
    return res.end('Hello! Welcome to the Node.js Static File & Custom Header Server (Assignment 3).');
  }

  // GET /about -> HTML page with custom headers (200)
  if (method === 'GET' && pathname === '/about') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Response-Format': 'HTML',
      'Cache-Control': 'max-age=300',
    });
    return res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>About | Assignment 3</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; padding: 3rem; }
    .card { max-width: 640px; margin: auto; background: #fff; padding: 2rem; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.06); }
    code { background: #e2e8f0; padding: 0.15rem 0.4rem; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>About This HTTP Server</h1>
    <p>Built exclusively with Node.js built-in <code>http.createServer()</code> — zero external packages.</p>
    <ul>
      <li><code>GET /</code> → Plain text (200)</li>
      <li><code>GET /about</code> → HTML with custom headers (200)</li>
      <li><code>GET /info</code> → JSON server &amp; request metadata (200)</li>
      <li><code>ANY /*</code> → Error message (404)</li>
    </ul>
  </div>
</body>
</html>`);
  }

  // GET /info -> Server & request metadata in JSON (200)
  if (method === 'GET' && pathname === '/info') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Response-Format': 'JSON',
      'Cache-Control': 'no-store',
    });
    return res.end(
      JSON.stringify(
        {
          server: {
            nodeVersion: process.version,
            platform: os.platform(),
            uptimeSeconds: Math.round(process.uptime()),
            port: PORT,
          },
          request: {
            method,
            url: req.url,
            headers: req.headers,
            timestamp: new Date().toISOString(),
          },
        },
        null,
        2
      )
    );
  }

  // ANY /* -> 404 Not Found
  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
  });
  return res.end(
    JSON.stringify(
      {
        status: 404,
        error: 'Not Found',
        message: `Route ${method} ${pathname} does not exist on this server.`,
      },
      null,
      2
    )
  );
});

server.listen(PORT, () => {
  console.log(`Static & Custom Header Server running at http://localhost:${PORT} (Port: ${PORT})`);
});
