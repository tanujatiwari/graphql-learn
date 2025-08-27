export const typeDefs = `
    type Author {
        id: ID!
        name: String
        code: String
        books: [Book]
    }

    type Book {
        id: ID!
        title: String!
        code: String
        publishedYear: Int
        author: Author
    }

    type Query {
        authors: [Author]
        books: [Book]
    }

    type Mutation {
        addBook(name: String!, authorId: Int!, code: String): Book!
    }
`