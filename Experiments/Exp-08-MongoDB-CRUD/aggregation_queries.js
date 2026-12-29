// Experiment 8 Bonus: Aggregation Pipeline & Indexing Demo (mongosh)
use('studentDB');

// Create unique index on email
db.students.createIndex({ email: 1 }, { unique: true });

// Count students grouped by course with average age
print('\n--- COURSE WISE SUMMARY ---');
printjson(
  db.students
    .aggregate([
      {
        $group: {
          _id: '$course',
          totalStudents: { $sum: 1 },
          averageAge: { $avg: '$age' },
        },
      },
      { $sort: { totalStudents: -1 } },
    ])
    .toArray()
);
