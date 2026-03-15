import express from "express";
import { addAuthor, createCappedCollection, createCollection, createIndex, inserLog } from "./libarary.services.js"

const router = express.Router();

router.post("/books", async (req, res) => {
    const data = await createCollection();
    if (!data) {
        return res.status(500).json({ message: "Failed to create collection" });
    }
    res.status(201).json({ message: "Collection created successfully" });
});

router.post("/authors", async (req, res) => {
    const data = await addAuthor(req.body);
    if (!data) {
        return res.status(500).json({ message: "Failed to add author" });
    }
    res.status(201).json({ message: "Author added successfully", data });
})

router.post("/logs/capped", async (req, res) => {
    const data = await createCappedCollection();
    if (!data) {
        return res.status(500).json({ message: "Failed to create capped collection" });
    }
    res.status(201).json({ message: "Capped collection created successfully" });
})

router.post("/books/index", async (req, res) => {
    const data = await createIndex();
    console.log(data)
    if (!data) {
        return res.status(500).json({ message: "Failed to create index" });
    }
    res.status(201).json({ message: "Index created successfully" });
})
router.post("/logs", async (req, res) => {
    const data = await inserLog(req.body);
    if (!data) {
        return res.status(500).json({ message: "Failed to insert log" });
    }
    res.status(201).json({ message: "Log inserted successfully", data });
})
export default router;