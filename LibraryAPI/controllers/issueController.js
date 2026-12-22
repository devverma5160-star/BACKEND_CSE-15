const mongoose = require("mongoose");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

exports.issueBook = async (req, res, next) => {
  try {
    const { studentName, bookId } = req.body;
    if (!studentName?.trim() || !bookId) {
      return res.status(400).json({ message: "studentName and bookId are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    // Atomic decrement prevents copies from dropping below zero.
    const book = await Book.findOneAndUpdate(
      { _id: bookId, copies: { $gte: 1 } },
      { $inc: { copies: -1 } },
      { new: true }
    );
    if (!book) {
      const exists = await Book.exists({ _id: bookId });
      return res.status(exists ? 400 : 404).json({
        message: exists ? "No copies available for this book" : "Book not found"
      });
    }

    try {
      const issue = await Issue.create({ studentName, bookId });
      return res.status(201).json({ message: "Book issued successfully", issue, remainingCopies: book.copies });
    } catch (error) {
      await Book.updateOne({ _id: bookId }, { $inc: { copies: 1 } });
      throw error;
    }
  } catch (error) {
    next(error);
  }
};

exports.getIssues = async (_req, res, next) => {
  try {
    const issues = await Issue.find()
      .populate("bookId", "title author copies")
      .sort({ createdAt: -1 });
    return res.status(200).json({ count: issues.length, issues });
  } catch (error) {
    next(error);
  }
};

exports.returnBook = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid issue ID" });
    }
    const issue = await Issue.findOneAndUpdate(
      { _id: req.params.id, status: "Issued" },
      { $set: { status: "Returned" } },
      { new: true }
    );
    if (!issue) {
      const existing = await Issue.findById(req.params.id);
      if (!existing) return res.status(404).json({ message: "Issue record not found" });
      return res.status(400).json({ message: "This book has already been returned" });
    }

    const book = await Book.findByIdAndUpdate(
      issue.bookId, { $inc: { copies: 1 } }, { new: true }
    );
    if (!book) {
      await Issue.updateOne({ _id: issue._id }, { $set: { status: "Issued" } });
      return res.status(404).json({ message: "Related book not found; return was not completed" });
    }
    return res.status(200).json({ message: "Book returned successfully", issue, availableCopies: book.copies });
  } catch (error) {
    next(error);
  }
};
