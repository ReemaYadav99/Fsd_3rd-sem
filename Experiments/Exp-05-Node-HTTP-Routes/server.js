/**
 * Experiment 5: HTTP Routes Handling GET, POST, PUT, DELETE in Node.js
 * Pure Node.js core `http` module (no external dependencies).
 */
const http = require('http');

const PORT = process.env.PORT || 3001;

let items = [
  { id: 1, title: 'Learn Node.js HTTP Module', completed: true },
  { id: 2, title: 'Implement REST Routes', completed: false },
];
let nextId = 3;

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const { pathname } = url;
  const method = req.method.toUpperCase();

  try {
    // Health / Home route
    if (method === 'GET' && pathname === '/') {
      return sendJSON(res, 200, {
        message: 'Node.js CRUD HTTP Server (Exp 5)',
        routes: ['GET /items', 'POST /items', 'PUT /items/:id', 'DELETE /items/:id'],
      });
    }

    // GET /items
    if (method === 'GET' && pathname === '/items') {
      return sendJSON(res, 200, { count: items.length, data: items });
    }

    // POST /items
    if (method === 'POST' && pathname === '/items') {
      const body = await parseBody(req);
      if (!body.title || typeof body.title !== 'string') {
        return sendJSON(res, 400, { error: 'Field "title" is required.' });
      }
      const newItem = {
        id: nextId++,
        title: body.title.trim(),
        completed: Boolean(body.completed),
      };
      items.push(newItem);
      return sendJSON(res, 201, { message: 'Item created', data: newItem });
    }

    // Match /items/:id
    const idMatch = pathname.match(/^\/items\/(\d+)$/);
    if (idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((item) => item.id === id);

      if (index === -1) {
        return sendJSON(res, 404, { error: `Item with id ${id} not found.` });
      }

      // PUT /items/:id
      if (method === 'PUT') {
        const body = await parseBody(req);
        items[index] = {
          ...items[index],
          ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
          ...(body.completed !== undefined ? { completed: Boolean(body.completed) } : {}),
        };
        return sendJSON(res, 200, { message: 'Item updated', data: items[index] });
      }

      // DELETE /items/:id
      if (method === 'DELETE') {
        const [removed] = items.splice(index, 1);
        return sendJSON(res, 200, { message: 'Item deleted', data: removed });
      }
    }

    return sendJSON(res, 404, { error: `Route ${method} ${pathname} not found.` });
  } catch (err) {
    return sendJSON(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Node.js CRUD Route Server running at http://localhost:${PORT}`);
});
