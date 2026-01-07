const express = require("express");
const Book = require("../models/Book");
const User = require("../models/User");

const router = express.Router();

/* Add Book */
router.post("/add-book", async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});

/* Block User */
router.put("/block/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { blocked: true });
  res.json({ message: "User blocked" });
});

module.exports = router;
