export const typeDefs = `#GraphQL

    type Author {
        id: ID!
        name: String!
        books: [Book]
    }

    type Book {
        id: ID!
        title: String!
        publishYear: Int
        author: Author!
    }

    # GET Data
    type Query {
        authors: [Author]
        books: [Book]
    }

    #Update Data
    type Mutation {
        addBook(title: String!, publishYear: Int, authorId: ID!): Book!
    }

`