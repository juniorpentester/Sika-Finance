import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const protect = async (req, res, next) => {
  try {
    // 1. EXTRACT: Read the token from the cookie
    const token = req.cookies.jwt;

    // 2. GUARD CLAUSE: If no token, block immediately
    if (!token) {
      return res
        .status(401)
        .json({ error: "Unauthorized - No Token Provided" });
    }

    // 3. VERIFY: Check if the token was tampered with or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({ error: "Unauthorized - Invalid Token" });
    }

    // 4. IDENTIFY: Find the user in the database
    const user = await User.findById(decoded.id).select("-password");

    // 5. CHECK: If the user was deleted from the DB but the cookie still exists
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // 6. ATTACH: Give the user data to the controller
    req.user = user;

    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized - Invalid Token" });
    console.error("Error in protectRoute middleware: ", error.message);
  }
};
