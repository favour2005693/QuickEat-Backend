import express from "express";
import foodRoutes from "../routes/foodRoutes.js";
import authRoutes from "../routes/authRoutes.js";

// import food from "./"
import cors from "cors";

const app = express();

// Enable CORS for frontend connectivity
app.use(cors());

// Middleware to parse incoming JSON bodies
app.use(express.json());

app.use("/api/foods", foodRoutes);
app.use("/api/signup", authRoutes);

app.get("/", (req, res) => {
  res.json({message: "Welcome to QuickEat Backend"});
});

export default app;
