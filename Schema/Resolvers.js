const Book = require("../Models/Book");

module.exports = {
  Query: {
    getBooks: () => Book.find(),
    getBook: (_, { id }) => Book.findById(id),
  },

  Mutation: {
    addBook: (_, { input }) => new Book(input).save(),

    updateBook: (_, { id, input }) =>
      Book.findByIdAndUpdate(id, input, { new: true }),

    deleteBook: async (_, { id }) => {
      await Book.findByIdAndDelete(id);
      return "Book deleted.";
    },
  },
};
