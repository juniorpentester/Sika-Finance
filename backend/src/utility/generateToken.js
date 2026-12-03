import jwt from "jsonwebtoken";

// This generates the token AND attaches it to the response as an HTTP-Only cookie
const generateTokenAndSetCookie = (userId, res) => {
  // 1. Generate the token (expires in 8 days)
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  // 2. Set the cookie on the response
  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    httpOnly: true, // Prevents XSS (JavaScript cannot read this cookie)
    sameSite: "none", // Prevents CSRF (Cookie only sent from same origin)
    // secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
    secure: true, // Only send over HTTPS in production
  });
};

export default generateTokenAndSetCookie;
