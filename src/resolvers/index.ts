const data = {
  authors: [
    { id: 1, name: 'Tanuja', code: 'TT', bookIds: [1, 2] },
    { id: 2, name: 'Suryansh', code: 'SS', bookIds: [1] },
  ],
  books: [
    { id: 1, name: 'Myntra', code: 'MY', authorId: 2 },
    { id: 2, name: 'Portfolio', code: 'PT', authorId: 1 },
  ],
};

export const resolvers = {
  Book: {
    author: (parent, args, context, info) => {
      return data.authors.find((author) => parent.authorId === author.id);
    },
  },
  Author: {
    books: (parent, args, context, info) => {
      return data.books.filter((book) => parent.bookIds.includes(book.id));
    },
  },
  Query: {
    authors: (parent, args, context, info) => {
      return data.authors;
    },
    books: (parent, args, context, info) => {
      return data.books;
    },
  },

  Mutation: {
    addBook: (parent, args, context, info) => {
      console.log(parent, args, context, info);
      const newBook = {
        id: data.books.length,
        code: args?.code,
        authorId: args.authorId,
        name: args.name,
      };
      data.books.push(newBook);
      return newBook;
    },
  },
};
