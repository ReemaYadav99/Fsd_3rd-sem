// Experiment 8: MongoDB CRUD operations on studentDB.students using mongosh
use('studentDB');

// Clear previous demo data (optional)
db.students.deleteMany({});

// 1. Insert 5 student records
print('\n--- INSERT 5 STUDENTS ---');
db.students.insertMany([
  { name: 'Roshani Singh', age: 20, course: 'B.Tech CSE', email: 'roshani@example.com' },
  { name: 'Aarav Sharma', age: 22, course: 'B.Tech IT', email: 'aarav@example.com' },
  { name: 'Priya Verma', age: 19, course: 'B.Tech ECE', email: 'priya@example.com' },
  { name: 'Kabir Mehta', age: 23, course: 'B.Tech CSE', email: 'kabir@example.com' },
  { name: 'Ananya Gupta', age: 21, course: 'B.Tech AI', email: 'ananya@example.com' },
]);

// 2. Find all students older than 20
print('\n--- STUDENTS OLDER THAN 20 ---');
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
print('\n--- UPDATE STUDENT AGE USING $set ---');
db.students.updateOne({ name: 'Roshani Singh' }, { $set: { age: 21 } });
printjson(db.students.findOne({ name: 'Roshani Singh' }));

// 4. Delete one student
print('\n--- DELETE ONE STUDENT ---');
db.students.deleteOne({ name: 'Priya Verma' });

print('\n--- REMAINING STUDENTS ---');
printjson(db.students.find().toArray());
