import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addVictory, getVictories } from "../controller/victoryController.js";

const router = express.Router();

//route to get a new victory
router.get("/", protect, getVictories);

//route to add a new victory
router.post("/", protect, addVictory);

export default router;
