import User from "../model/userModel.js";
import PersonalProfile from "../model/personalProfileModel.js";
import generateTokenAndSetCookie from "../utility/generateToken.js";

// @desc    Get current user profile
export const getMe = async (req, res) => {
  // Because this route will use the 'protect' middleware,
  // req.user will already be populated with the user from the cookie
  if (req.user) {
    res.json({
      _id: req.user._id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      profession: req.user.profession,
      gender: req.user.gender,
      tier: req.user.tier,
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
};

// @desc    Register a new user
export const registerUser = async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    profession,
    password,
    confirmPassword,
    gender,
  } = req.body;

  try {
    //check passwords matches
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    //check if user exist
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    //create a new user
    const user = await User.create({
      firstName,
      lastName,
      email,
      profession,
      password,
      confirmPassword,
      gender,
    });
    await PersonalProfile.create({ userId: user._id });

    //add the cookie to the newly created user
    generateTokenAndSetCookie(user._id, res);

    //display the result for the user
    res.status(201).json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      profession: user.profession,
      gender: user.gender,
      tier: user.tier,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log("Error in register controller:", error.message);
  }
};

// @desc    Authenticate a user
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      generateTokenAndSetCookie(user._id, res);
      res.json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        profession: user.profession,
        gender: user.gender,
        tier: user.tier,
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log("Error in loginUser controller", error.message);
  }
};

// you have not added a logout controller so i have added from a previous code
export const logoutUser = async (req, res) => {
  try {
    // Overwrite the cookie with an empty string and expire it immediately
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
