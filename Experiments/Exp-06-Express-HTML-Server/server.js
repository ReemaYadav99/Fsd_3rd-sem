/**
 * Experiment 6: Express.js Server Serving Separate HTML Files via `fs` Module
 * Routes: /, /about, /contact (+ 404 fallback)
 */
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3002;
const viewsDir = path.join(__dirname, 'views');

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

function serveHtml(res, fileName, statusCode = 200) {
  const filePath = path.join(viewsDir, fileName);
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) {
      return res
        .status(500)
        .type('text/plain')
        .send(`Error loading ${fileName}: ${err.message}`);
    }
    res.status(statusCode).type('text/html').send(html);
  });
}

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.use((req, res) => serveHtml(res, '404.html', 404));

app.listen(PORT, () => {
  console.log(`Express HTML Server running at http://localhost:${PORT}`);
});
