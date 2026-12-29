# MongoDB Setup Troubleshooting

- **`ECONNREFUSED 127.0.0.1:27017`**: Ensure local MongoDB service (`MongoDB`) is running (`net start MongoDB` on Windows).
- **Atlas IP Whitelist Error**: In MongoDB Atlas → Network Access → add your current IP (or `0.0.0.0/0` for dev testing).
- **Auth Failed**: Double-check database username/password in `.env` and URL-encode special characters like `@` (`%40`).
- **Import Sample Data via Compass**: Open `studentDB.students` → Add Data → Import JSON/CSV → select `seed_students.json`.
