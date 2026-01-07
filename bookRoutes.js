const express = require("express");
const Book = require("../models/Book");
const router = express.Router();

/* GET all books (limit 20) */
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().limit(20);
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* GET single book by ID */
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
