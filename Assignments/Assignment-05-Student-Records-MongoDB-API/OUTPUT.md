# Sample API Outputs & Atlas Setup — Assignment 5

## Validation Rules Verified
- Duplicate `email` returns `400 Bad Request` (`error.code === 11000`).
- `age < 18` returns `400 Bad Request` (Mongoose `min: 18`).
- Invalid MongoDB `ObjectId` returns `400 Bad Request`.
- Missing student ID returns `404 Not Found`.

## MongoDB Atlas Quick Steps
1. Sign in to MongoDB Atlas → create free M0 cluster.
2. Copy connection string into `.env`:
   ```env
   PORT=5001
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/studentDB?retryWrites=true&w=majority
   ```
3. Start server with `npm install && npm start`.
