# Expected Output & Operator Cheat Sheet — Experiment 8

## Key Operators
- `$gt`: Greater than (`{ age: { $gt: 20 } }`)
- `$gte`: Greater than or equal
- `$set`: Update specific fields without overwriting the entire document
- `$inc`: Increment numeric fields

## Expected Result Flow
1. Inserted **5** students (`Roshani`, `Aarav`, `Priya`, `Kabir`, `Ananya`).
2. `find({ age: { $gt: 20 } })` returns **3** students (`Aarav: 22`, `Kabir: 23`, `Ananya: 21`).
3. `updateOne({ name: "Roshani Singh" }, { $set: { age: 21 } })` updates Roshani's age to `21`.
4. `deleteOne({ name: "Priya Verma" })` removes Priya, leaving **4** students.
