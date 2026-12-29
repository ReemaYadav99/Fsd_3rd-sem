// Experiment 7: mongosh script to create studentDB database and students collection
use('studentDB');

db.createCollection('students');

print('Database created:', db.getName());
print('Collections:', db.getCollectionNames().join(', '));
