import express, { application } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./src/config/db.js";
import authRoute from "./src/routes/authRoute.js";
import personalRoute from "./src/routes/personalRoute.js";
import businessRoute from "./src/routes/businessRoute.js";
import victoryRoute from "./src/routes/victoryRoutes.js";
import path from "path";

const app = express();
app.set("trust proxy", 1);
dotenv.config();

const PORT = process.env.PORT;

const __dirname = path.resolve();

//third party middleware
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173", // Your Vite frontend URL
      credentials: true, // <--- This MUST be true
    }),
  );
}

//built in middleware
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

//----ROUTES------
app.use("/api/auth", authRoute);
app.use("/api/personal", personalRoute);
app.use("/api/business", businessRoute);
app.use("/api/victories", victoryRoute);

app.use(express.static(path.join(__dirname, "../frontend/sikaFinance/dist")));

// Catch-all route to serve index.html for any other requests than our ROUTES
if (process.env.NODE_ENV === "production") {
  app.get("{*any}", (req, res) => {
    res.sendFile(
      path.join(__dirname, "../frontend", "sikaFinance", "dist", "index.html"),
    );
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server Listening on http://localhost:${PORT}`);
  });
});
