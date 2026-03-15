import mongoose from "mongoose";

export const databaseConnection = async () => {
    const connection = await mongoose.connect("mongodb://localhost:27017/bookstoreDB"
    ).then(() => { console.log("Database connected") }
    ).catch((err) => console.log(err))
}