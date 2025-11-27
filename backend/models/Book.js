import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String },
    isbn: { type: String, unique: true, sparse: true },
    totalCopies: { type: Number, default: 1 },
    availableCopies: { type: Number, default: 1 },
    shelfLocation: { type: String }
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);
export default Book;
