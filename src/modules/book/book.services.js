import mongoose from "mongoose";

export const insertBook = async (data) => {
    const book = await mongoose.connection.db.collection("books").insertOne(data)
    return book
}

export const insertBooksBatch = async (books) => {
    if (books.length < 3) {
        throw new Error("At least 3 books are required for batch insertion")
    }
    const insertedBooks = await mongoose.connection.db.collection("books").insertMany(books)
    return insertedBooks
}

export const updateBook = async (book) => {
    const result = await mongoose.connection.db.collection("books").updateOne(
        { title: book.title },
        { $set: book },
        { upsert: true }
    )
    return result
}

export const findBook = async (data) => {
    const { title } = data
    const book = await mongoose.connection.db.collection("books").findOne({ title })
    return book
}

export const findBookByYear = async (data) => {
    const { from, to } = data
    const books = await mongoose.connection.db.collection("books").find({ year: { $gte: +from, $lte: +to } }).toArray()
    return books
}

export const findBooksByGenre = async (data) => {
    const { genre } = data
    const books = await mongoose.connection.db.collection("books").find({ genre }).toArray()
    return books
}
export const getBooksWithPagination = async (page, limit) => {
    const books = await mongoose.connection.db.collection("books").find({})
        .skip(2).sort({ year: -1 }).limit(3).toArray()
    return books
}
export const findBooksWithIntegerYear = async () => {
    const books = await mongoose.connection.db.collection("books").find({ year: { $type: "int" } }).toArray()
    return books
}
export const findBooksWithoutGenres = async () => {
    const books = await mongoose.connection.db.collection("books").find({ genre: { $nin: ["Horror", "Science Fiction"] } }).toArray()
    return books
}
export const deleteBooksBefore2000 = async (data) => {
    const { year } = data
    const result = await mongoose.connection.db.collection("books").deleteMany({ year: { $lt: +year } })
    return result
}
export const getBooksAfter2000 = async () => {
    const books = await mongoose.connection.db.collection("books")
        .aggregate([
            { $match: { year: { $gt: 2000 } } },
            { $sort: { year: -1 } }
        ]).toArray()
    return books
}
export const getspecificFields = async () => {
    const books = await mongoose.connection.db.collection("books")
        .aggregate([
            { $match: { year: { $gt: 2000 } } },
            { $sort: { year: -1 } },
            { $project: { title: 1, year: 1, author: 1, _id: 0 } }
        ])
        .toArray()
    return books
}
export const unwindgenre = async () => {
    const books = await mongoose.connection.db.collection("books")
        .aggregate([
            { $unwind: "$genre" },
        ])
        .toArray()
    return books
}
export const joinBooksWithLogs = async () => {
    const result = await mongoose.connection.db.collection("books")
        .aggregate([
            { $lookup: { from: "logs", localField: "_id", foreignField: "bookId", as: "logs" } },            
        ])
        .toArray()
    return result
}