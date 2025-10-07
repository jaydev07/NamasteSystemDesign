// Data from the database
const data = {
    authors: [
        { id: "1", name: "Jaydev", bookIds: ["101", "103"] },
        { id: "2", name: "JD", bookIds: ["102"] }
    ],
    books: [
        { id: "101", title: "Namaste FSD", publishYear: 2025, authorId: "1" },
        { id: "102", title: "Namaste Node", publishYear: 2024, authorId: "2" },
        { id: "103", title: "Namaste JS", publishYear: 2023, authorId: "1" }
    ]
}


export const resolvers = {

    Book: {
        author: (parent, args, context, info) => {
            return data.authors.find(authorDetail => authorDetail.id === parent.authorId)
        }
    },
    Author: {
        books: (parent, args, context, info) => {
            // return parent.bookIds.map(bookId => data.books.find(bookDetail => bookDetail.id === bookId))
            return data.books.filter(bookDeatil => parent.bookIds.includes(bookDeatil.id))
        }
    },
    Query: {
        authors: (parent, args, context, info) => {
            return data.authors
        },
        books: (parent, args, context, info) => {
            // Here comes your database call
            return data.books
        }
    },
    Mutation: {
        addBook: (parent, args, context, info) => {
            let newBook = {
                id: String(data.books.length + 101),
                title: args.title,
                publishYear: args.publishYear,
                authorId: args.authorId
            };

            // Updating books list
            data.books.push(newBook);
            
            // Updating authors list
            data.authors = data.authors.map(authorDetail => {
                if (authorDetail.id === newBook.authorId) {
                    authorDetail.bookIds.push(newBook.id);
                }
                return authorDetail;
            });

            console.log("Authors: ", data.authors);
            console.log("Books: ", data.books);
            return newBook;
        }
    }
}