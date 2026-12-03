import mongoose from "mongoose";

const victorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  description: {
    type: String,
    required: true, // e.g., "Avoided buying shoes"
  },
  amount: {
    type: Number,
    required: true, // e.g., 150
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Victory = mongoose.model("Victory", victorySchema);
export default Victory;
