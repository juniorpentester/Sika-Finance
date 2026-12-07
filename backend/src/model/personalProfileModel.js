import mongoose from "mongoose";

const personalProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    monthlyIncome: { type: Number, required: true, default: 0 },
    fixedCharges: [
      {
        name: { type: String, required: true },
        amount: { type: Number, required: true },
      },
    ],
    virtualSavings: { type: Number, default: 0 },
    projectWalletBalance: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const PersonalProfile = mongoose.model(
  "PersonalProfile",
  personalProfileSchema,
);
export default PersonalProfile;
