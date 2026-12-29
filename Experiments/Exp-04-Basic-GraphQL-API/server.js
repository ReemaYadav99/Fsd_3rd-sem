/**
 * Experiment 4: Basic GraphQL API using Express and express-graphql
 * Note: graphql@15 is used for full compatibility with express-graphql@0.12.0.
 */
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory sample data
const students = [
  { id: '1', name: 'Roshani Singh', course: 'B.Tech CSE', age: 20 },
  { id: '2', name: 'Aarav Sharma', course: 'B.Tech IT', age: 21 },
];

// GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
    age: Int!
  }

  type Query {
    hello: String
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!, age: Int!): Student!
  }
`);

// Root Resolver
const root = {
  hello: () => 'Hello from GraphQL API (FSD Workshop-I)!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, course, age }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      course,
      age,
    };
    students.push(newStudent);
    return newStudent;
  },
};

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.get('/', (req, res) => {
  res.redirect('/graphql');
});

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
