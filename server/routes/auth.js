import express from 'express'
const router = express.Router()
import {
  authUser,
  registerUser,
  getUserProfile,
} from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'
// router.post("/register", (req, res) => {
  // console.log("✅ Register route reached");
  // res.json({ success: true });
// });
router.post("/register", registerUser);

router.post("/login", authUser);

router.get("/profile", protect, getUserProfile);
console.log('✅ auth.js loaded');
export default router