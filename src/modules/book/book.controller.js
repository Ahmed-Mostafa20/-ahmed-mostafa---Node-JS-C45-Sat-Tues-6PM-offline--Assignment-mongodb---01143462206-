import express from "express";
import { deleteBooksBefore2000, findBook, findBookByYear, findBooksByGenre, findBooksWithIntegerYear, findBooksWithoutGenres, getBooksAfter2000, getBooksWithPagination, getspecificFields, insertBook, insertBooksBatch, joinBooksWithLogs, unwindgenre, updateBook } from "./book.services.js";

const router = express.Router();
router.post("", async (req, res) => {
    let data = await insertBook(req.body);
    if (!data) {
        return res.status(500).json({ message: "Failed to insert book" });
    }
    res.status(201).json({ message: "Book inserted successfully", data });
})

router.post("/batch", async (req, res) => {
const data = await insertBooksBatch(req.body);
if (!data) {
    return res.status(500).json({ message: "Failed to insert book" });
}
res.status(201).json({ message: "Book inserted successfully", data });
})

router.patch("/future", async (req, res) => {
let data = await updateBook(req.body);
if (!data) {
    return res.status(500).json({ message: "Failed to update book" });
}
res.status(201).json({ message: "Book updated successfully", data });
})

router.get("/title", async (req, res) => {
    let data = await findBook(req.query);
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book found successfully", data });
})

router.get("/year", async (req, res) => {
    let data = await findBookByYear(req.query);
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book found successfully", data });
})
router.get("/genre", async (req, res) => {
    let data = await findBooksByGenre(req.query);
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.get("/skip-limit", async (req, res) => {
    let data = await getBooksWithPagination (req.query);
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book found successfully", data });
})
router.get("/year-integer", async (req, res) => {
    let data = await findBooksWithIntegerYear();
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.get("/exclude-genres", async (req, res) => {
    let data = await findBooksWithoutGenres();
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.delete("/before-year", async (req, res) => {
    let data = await deleteBooksBefore2000(req.query);
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books deleted successfully", data });
})  
router.get("/aggregate1", async (req, res) => {
    let data = await getBooksAfter2000();
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.get("/aggregate2", async (req, res) => {
    let data = await getspecificFields();
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.get("/aggregate3", async (req, res) => {
    let data = await unwindgenre();
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})
router.get("/aggregate4", async (req, res) => {
    let data = await joinBooksWithLogs();    
    if (!data) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Books found successfully", data });
})  
    
export default router;