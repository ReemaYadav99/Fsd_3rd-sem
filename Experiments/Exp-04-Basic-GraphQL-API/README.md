# Experiment 4: Basic GraphQL API (`express-graphql`)

## Objective
Set up a basic GraphQL API using `express` and `express-graphql` with GraphiQL interactive explorer enabled.

## Setup & Run
```bash
npm install
npm start
```
Visit `http://localhost:4000/graphql`.

## Sample Query
```graphql
query {
  hello
  students {
    id
    name
    course
    age
  }
}
```

## Sample Mutation
```graphql
mutation {
  addStudent(name: "Priya Verma", course: "B.Tech CSE", age: 20) {
    id
    name
    course
    age
  }
}
```
