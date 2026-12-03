import express, { application } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./src/config/db.js";
import authRoute from "./src/routes/authRoute.js";
import personalRoute from "./src/routes/personalRoute.js";
import businessRoute from "./src/routes/businessRoute.js";
import victoryRoute from "./src/routes/victoryRoutes.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT;

//built in middleware
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

//third party middleware
app.use(
  cors({
    origin: "http://localhost:5173", // Your Vite frontend URL
    credentials: true, // <--- This MUST be true
  }),
);

app.use(cookieParser());

//----ROUTES------
app.use("/api/auth", authRoute);
app.use("/api/personal", personalRoute);
app.use("/api/business", businessRoute);
app.use("/api/victories", victoryRoute);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server Listening on http://localhost:${PORT} `);
  });
});
