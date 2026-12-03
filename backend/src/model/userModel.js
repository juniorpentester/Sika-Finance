import mongoose from "mongoose";
import bcryptjs from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },

    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    profession: { type: String, required: true },
    gender: {
      type: String,
      enum: ["male", "female", "other", "prefer_not_to_say"],
      required: true,
    },
    password: { type: String, required: true },
    tier: { type: String, enum: ["free", "pro"], default: "free" },
  },
  { timestamps: true },
);

//Mongoose Middleware, run before user is saved in the database.
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return next();
  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
});

//use to compare any other password received as input to the password hash a account creation.
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
