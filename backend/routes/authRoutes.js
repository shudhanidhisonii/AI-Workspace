import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  signup,
  login,
  verifyToken,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.get("/verify", verifyToken);
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected route",
    user: req.user,
  });
});
export default router;