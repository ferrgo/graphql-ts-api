import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const graphQlSchema = `
type User {
    id: ID!
    name: String!
    email: String!
    age: Int
}

type Query {
    getUser(id: ID!): User
    listUsers(limit: Int): [User!]!
}
`;

interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
}

const users: User[] = [
  { id: "1", name: "First", email: "first@mail", age: 35 },
  { id: "2", name: "Second", email: "second@mail", age: 45 },
  { id: "3", name: "Third", email: "third@mail", age: 25 },
  { id: "4", name: "Fourth", email: "fourth@mail" },
];

const resolvers = {
  Query: {
    getUser: () => users[0],
    listUsers: () => users,
  },
};

const srv = new ApolloServer({ typeDefs: graphQlSchema, resolvers });

console.log(graphQlSchema);

const { url } = await startStandaloneServer(srv, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);
