const { gql } = require("apollo-server");

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    username: String!
    age: Int!
    nationality: Nationality!
    friends: [User]
    favoriteMovies: [Movie]
  }

  type Movie {
    id: ID!
    name: String!
    yearOfPublication: Int!
    isInTheaters: Boolean!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User!
    movies: [Movie!]!
    movie(name: String!): Movie!
  }

  type CreateUserInput {
    id: ID!
    name: String!
    username: String!
    age: Int!
    nationality: Nationality = American
  }

  type UpdateUsernameInput {
    id: ID!
    username: String!
  }

  type DeleteUserInput {
    id: ID!
  }

  type Mutation {
    createUser(user: CreateUserInput!): User!
    updateUsername(input: UpdateUsernameInput!): User!
    deleteUser(input: DeleteUserInput!): User
  }

  enum Nationality {
    American
    British
  }
`;

module.exports = { typeDefs };
