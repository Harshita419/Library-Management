import express from "express";
import Issue from "../models/Issue.js";
import Book from "../models/Book.js";
import { protect, adminOrLibrarian } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("bookId")
      .populate("memberId")
      .populate("issuedBy", "name email role")
      .sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/issue", protect, adminOrLibrarian, async (req, res) => {
  try {
    const { bookId, memberId } = req.body; 

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: "No copies available" });
    }

    // decrease available copies
    book.availableCopies -= 1;
    await book.save();

    // issue date = now
    const issueDate = new Date();
    // due date = 7 days after issue
    const dueDate = new Date(issueDate);
    dueDate.setDate(dueDate.getDate() + 7);

    const issue = await Issue.create({
      bookId,
      memberId,
      issueDate,   // explicitly store issue date
      dueDate,     // auto-calculated
      issuedBy: req.user._id
    });

    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/return/:id", protect, adminOrLibrarian, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    if (issue.status === "returned") {
      return res.status(400).json({ message: "Already returned" });
    }

    issue.returnDate = new Date();

    let status = "returned";
    let fineAmount = 0;

    if (issue.returnDate > issue.dueDate) {
      status = "overdue";
      const diffDays = Math.ceil(
        (issue.returnDate - issue.dueDate) / (1000 * 60 * 60 * 24)
      );
      fineAmount = diffDays * 10; // Rs.10/day
    }

    issue.status = status;
    issue.fineAmount = fineAmount;
    await issue.save();

    const book = await Book.findById(issue.bookId);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.json(issue);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
