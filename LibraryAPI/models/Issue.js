const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: [true, "Book ID is required"]
    },
    status: {
      type: String,
      enum: ["Issued", "Returned"],
      default: "Issued"
    },
    issueDate: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Issue", issueSchema);
