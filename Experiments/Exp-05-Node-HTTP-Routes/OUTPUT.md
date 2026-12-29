# Expected Output — Experiment 5

```bash
curl http://localhost:3001/items
curl -X POST http://localhost:3001/items -H "Content-Type: application/json" -d '{"title":"Demo"}'
curl -X PUT http://localhost:3001/items/3 -H "Content-Type: application/json" -d '{"completed":true}'
curl -X DELETE http://localhost:3001/items/3
```
Returns HTTP `200`, `201`, `200`, `200` with JSON payloads.
