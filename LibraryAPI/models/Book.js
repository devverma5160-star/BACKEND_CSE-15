const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Book title is required"], trim: true },
    author: { type: String, required: [true, "Author is required"], trim: true },
    copies: {
      type: Number,
      required: [true, "Copies are required"],
      min: [0, "Copies cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Copies must be a whole number"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
