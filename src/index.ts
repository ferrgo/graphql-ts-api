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

export interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
}

export const users: User[] = [
  { id: "1", name: "First", email: "first@mail", age: 35 },
  { id: "2", name: "Second", email: "second@mail", age: 45 },
  { id: "3", name: "Third", email: "third@mail", age: 25 },
  { id: "4", name: "Fourth", email: "fourth@mail" },
];

const resolvers = {
  Query: {
    getUser: (_: unknown, args: { id: string }): User | undefined => {
      return users.find((user) => user.id === args.id);
    },
    listUsers: (_: unknown, args: { limit?: number }): User[] => {
      if (args.limit !== undefined) {
        return users.slice(0, args.limit);
      }
      return users;
    },
  },
};

export const srv = new ApolloServer({ typeDefs: graphQlSchema, resolvers });

console.debug({ log: "Debug schema definition", graphQlSchema });

const { url } = await startStandaloneServer(srv, {
  listen: { port: 4000 },
});

console.info(`🚀  Server ready at: ${url}`);
