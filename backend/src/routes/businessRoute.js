import express from "express";
import { protect } from "../middleware/authMiddleware.js"; // Import protect!
import {
  createTransactions,
  getAllTransactions,
  getSpecificTransaction,
  updateTransaction,
  deleteTransaction,
  getBusinessStats,
} from "../controller/businessController.js";

const router = express.Router();

//the differents routes

//CREATE TRANSACTION
router.post("/", protect, createTransactions);

//GET ALL TRANSACTIONS
router.get("/", protect, getAllTransactions);

// GET BUSINESS STATS
router.get("/stats", protect, getBusinessStats);

//GET A TRANSACTION BY ID
router.get("/:id", protect, getSpecificTransaction);

// UPDATE OR MODIFY A TRANSACTION BY ID
router.put("/:id", protect, updateTransaction);

//DELETE A TRANSACTION BY ID
router.delete("/:id", protect, deleteTransaction);

//export the route
export default router;
