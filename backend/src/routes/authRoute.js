import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
} from "../controller/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

//get the current user
router.get("/me", protect, getMe);

// user register POST
router.post("/register", registerUser);

// user login POST
router.post("/login", loginUser);

//user logout POST

router.post("/logout", logoutUser);

export default router;
