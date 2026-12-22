const express = require('express'); 
const { graphqlHTTP } = require('express-graphql'); 
const { buildSchema } = require('graphql'); const app = express(); 
// Sample student data 
const students = [    { id: 1, name: "Amit", age: 20 },    { id: 2, name: "Riya", age: 21 },    { id: 3, name: "Rahul", age: 22 } ]; 
// Create GraphQL Schema 
const schema = buildSchema(`    type Student {        id: Int        name: String        age: Int    }    type Query {        hello: String        getStudents: [Student]        getStudent(id: Int): Student    } `); 
// Resolver functions 
const root = {    hello: () => {        return "Welcome to GraphQL API";    },    getStudents: () => {        return students;    },    getStudent: (args) => {        return students.find(s => s.id === args.id);    } }; 
// GraphQL endpoint 
app.use('/graphql', graphqlHTTP({    schema: schema,    rootValue: root,    graphiql: true })); 
// Start server 
app.listen(3000, () => {    console.log("Server running on port 3000"); });