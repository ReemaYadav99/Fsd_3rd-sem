const mongoose = require('mongoose');

/**
 * Reusable Express middleware to validate MongoDB ObjectId params
 */
module.exports = function validateObjectId(req, res, next) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: `Invalid MongoDB ObjectId: "${id}".` });
  }
  next();
};
