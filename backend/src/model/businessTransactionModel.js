import mongoose from "mongoose";

const businessTransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    type: { type: String, enum: ["receivable", "payable"], required: true },
    personName: { type: String, required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    riskLevel: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low",
    },
    expectedValue: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const BunisessTransaction = mongoose.model(
  "BusinessTransaction",
  businessTransactionSchema,
);
export default BunisessTransaction;
