import mongoose from "mongoose";

const personalGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    title: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    savedAmount: { type: Number, default: 0 },
    isNecessity: { type: Boolean, required: true },
    isImportant: { type: Boolean, required: true },
    timeFrame: {
      type: String,
      enum: [
        "this_month",
        "within_3_months",
        "within_6_months",
        "within_9_months",
        "within_12_months",
        "custom_long_term",
      ],
      required: true,
    },
    customMonths: { type: Number, default: null },
    isPurchased: { type: Boolean, default: false },
    allocations: [
      {
        amount: { type: Number, required: true },
        month: { type: Number, required: true }, // e.g., 1 for January
        year: { type: Number, required: true }, // e.g., 2026
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

const PersonalGoal = mongoose.model("PersonalGoal", personalGoalSchema);
export default PersonalGoal;
