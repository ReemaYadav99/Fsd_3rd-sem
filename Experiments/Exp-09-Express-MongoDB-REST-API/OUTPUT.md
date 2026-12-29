# Expected Outputs — Experiment 9

- `POST /students` → `201 Created` with saved MongoDB document (`_id`, `createdAt`, `updatedAt`).
- `GET /students` → `200 OK` with `{ count, data: [...] }`.
- `PUT /students/:id` → `200 OK` with updated document (`400` invalid ObjectId, `404` missing).
- `DELETE /students/:id` → `200 OK` with deleted document.
