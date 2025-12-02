const gql = require("graphql-tag");

module.exports = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
    category: String
    price: Float!
    publishedYear: Int!
    description: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    getBooks: [Book]
    getBook(id: ID!): Book
  }

  input BookInput {
    title: String!
    author: String!
    category: String
    price: Float!
    publishedYear: Int!
    description: String
  }

  type Mutation {
    addBook(input: BookInput!): Book
    updateBook(id: ID!, input: BookInput!): Book
    deleteBook(id: ID!): String
  }
`;
