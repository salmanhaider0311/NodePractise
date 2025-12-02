const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const swaggerUI = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const { ApolloServer } = require("apollo-server-express");
const typeDefs = require("./Schema/TypeDefs");
const resolvers = require("./Schema/Resolvers");
const bookRoutes = require("./Routes/BookRoutes");
const userRoutes = require("./Routes/UserRoutes");

async function start() {
  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  // Swagger Setup
  const swaggerOptions = {
    definition: {
      openapi: "3.0.0",
      info: { title: "Book & User API", version: "1.0.0" },
    },
    apis: ["./Routes/*.js"],
  };

  const swaggerSpec = swaggerJsDoc(swaggerOptions);
  app.use("/swagger", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

  // REST API Routes
  app.use("/books", bookRoutes);
  app.use("/users", userRoutes);
  // -------------------------------
  // Apollo Server Setup
  const apolloServer = new ApolloServer({ typeDefs, resolvers });

  // START APOLLO SERVER
  await apolloServer.start(); // <-- start server here

  // APPLY GRAPHQL MIDDLEWARE TO EXPRESS
  apolloServer.applyMiddleware({ app, path: "/graphql" });
  // -------------------------------

  // Connect MongoDB
  await mongoose.connect("mongodb://127.0.0.1:27017/booksdb");
  console.log("MongoDB connected!");
}

start();
