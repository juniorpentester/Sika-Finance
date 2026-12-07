import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getProfile,
  updateProfile,
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  fundGoal,
  getAvailableFreeMoney,
  transferToInvestment,
} from "../controller/personalController.js";
import { getPersonalCoachAdvice } from "../controller/coachController.js";

const router = express.Router();

// Route to get the logged-in user's personal profile
router.get("/profile", protect, getProfile);

// Route to update the profile (e.g., when they enter their salary)
router.put("/profile", protect, updateProfile);

// Route to get all goals for the logged-in user
router.get("/goals", protect, getGoals);

// Route to create a new goal for the logged-in user
router.post("/goals", protect, createGoal);

//route to update a goal
router.put("/goals/:id", protect, updateGoal);

//route to delete a goal
router.delete("/goals/:id", protect, deleteGoal);

//route to fund a goal (update the savedAmount)
router.put("/goals/:id/fund", protect, fundGoal);

//route to get available free money
router.get("/free-money", protect, getAvailableFreeMoney);

router.get("/coach", protect, getPersonalCoachAdvice);

router.post("/transfer-investment", protect, transferToInvestment);

export default router;
