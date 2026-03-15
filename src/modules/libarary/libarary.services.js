import mongoose from "mongoose";
import { ObjectId } from "mongodb";
export const createCollection = async () => {
    await mongoose.connection.db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        description: "Title is required and must be not empty"
                    }
                },
                additionalProperties: true
            }
        }
    })
}

export const addAuthor = async (data) => {
    let { name, nationality } = data
    const author = await mongoose.connection.db.collection("authors").insertOne({
        name,
        nationality
    })
    return author
}
export const createCappedCollection = async () => {
    const cappedCollection = await mongoose.connection.db.createCollection("logs", {
        capped: true,
        size: 1024 * 1024
    })
    return cappedCollection
}

export const createIndex = async () => {
const index_book = await mongoose.connection.db.collection("books").createIndex({ title: 1 }, { unique: true })
return index_book
}

export const inserLog = async (data) => {
    let { action , bookId } = data
    const log = await mongoose.connection.db.collection("logs").insertOne({ action,bookId: new ObjectId(bookId) , timestamp: new Date() })
    return log
}
