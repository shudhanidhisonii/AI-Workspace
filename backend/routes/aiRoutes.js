import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  summarizeNote,
} from "../controllers/aiController.js";

const router = express.Router();

router.post(
  "/summarize",
  protect,
  summarizeNote
);

export default router;