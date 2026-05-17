import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createNote,
  getNotes,
  getSingleNote,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

// CREATE NOTE
router.post("/create", protect, createNote);

// GET ALL NOTES
router.get("/", protect, getNotes);

// GET SINGLE NOTE
router.get("/:id", protect, getSingleNote);

// UPDATE NOTE
router.put("/:id", protect, updateNote);

// DELETE NOTE
router.delete("/:id", protect, deleteNote);

export default router;