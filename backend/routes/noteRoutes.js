const express = require("express");
const Note = require("../models/Note");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Note
router.post("/", protect, async (req, res) => {
  const { title, content } = req.body;
  const note = await Note.create({ user: req.user, title, content });
  res.json(note);
});

// Get All Notes
router.get("/", protect, async (req, res) => {
  const notes = await Note.find({ user: req.user });
  res.json(notes);
});

// Update Note
router.put("/:id", protect, async (req, res) => {
  const { title, content } = req.body;
  const note = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
  res.json(note);
});

// Delete Note
router.delete("/:id", protect, async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note deleted" });
});

module.exports = router;
