import express from "express";
import libararyRouter from "./modules/libarary/libarary.controller.js";
import bookRouter from "./modules/book/book.controller.js";
import { databaseConnection } from "./database/index.js";

const bootstrap = ()=>{
const app = express()
app.use(express.json())
databaseConnection()
app.use("/collections", libararyRouter)
app.use("/books", bookRouter)
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})
}
export default bootstrap