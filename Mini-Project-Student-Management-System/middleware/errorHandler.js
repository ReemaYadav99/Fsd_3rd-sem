/**
 * Centralized API 404 and error handling middleware for CampusFlow SMS
 */
function notFoundHandler(req, res, next) {
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
  }
  return next();
}

function errorHandler(err, req, res, _next) {
  console.error('[SMS ERROR]', err.message);
  const status = err.statusCode || 500;
  return res.status(status).json({ error: err.message || 'Internal server error' });
}

module.exports = { notFoundHandler, errorHandler };
