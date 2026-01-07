// models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  year: Number,
  genre: String,
  isbn: String,
  image: String,
  available: { type: Boolean, default: true },
  likes: { type: Number, default: 0 },
  comments: [
    {
      user: String,
      comment: String,
      date: Date
    }
  ]
});

module.exports = mongoose.model("Book", bookSchema);
