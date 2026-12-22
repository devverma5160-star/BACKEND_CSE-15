const mongoose = require("mongoose");
const Book = require("../models/Book");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.createBook = async (req, res, next) => {
  try {
    const { title, author, copies } = req.body;
    if (!title?.trim() || !author?.trim() || copies === undefined) {
      return res.status(400).json({ message: "title, author and copies are required" });
    }
    if (!Number.isInteger(copies) || copies < 0) {
      return res.status(400).json({ message: "copies must be a non-negative integer" });
    }
    const book = await Book.create({ title, author, copies });
    return res.status(201).json({ message: "Book created successfully", book });
  } catch (error) {
    next(error);
  }
};

exports.getBooks = async (_req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.status(200).json({ count: books.length, books });
  } catch (error) {
    next(error);
  }
};

exports.getBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ book });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const updates = {};
    for (const field of ["title", "author", "copies"]) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide title, author or copies to update" });
    }
    if (updates.title !== undefined && !String(updates.title).trim()) {
      return res.status(400).json({ message: "title cannot be empty" });
    }
    if (updates.author !== undefined && !String(updates.author).trim()) {
      return res.status(400).json({ message: "author cannot be empty" });
    }
    if (updates.copies !== undefined &&
        (!Number.isInteger(updates.copies) || updates.copies < 0)) {
      return res.status(400).json({ message: "copies must be a non-negative integer" });
    }
    const book = await Book.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const activeIssue = await require("../models/Issue").exists({
      bookId: req.params.id, status: "Issued"
    });
    if (activeIssue) {
      return res.status(400).json({ message: "Cannot delete a book with an active issue" });
    }
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    next(error);
  }
};
