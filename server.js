
// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// 📦 Route Imports
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// 🧪 Load .env
dotenv.config();

// 🚀 Initialize Express app
const app = express();

// 🔧 Middleware
app.use(cors());
app.use(express.json()); // for parsing JSON in body

// 🌍 MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1); // Crash if DB fails
  });

// 🛣️ Routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

// 🔁 Health check route
app.get("/", (req, res) => {
  res.send("🚀 Backend is up and running!");
});

// 🎧 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🌐 Server is listening on http://localhost:${PORT}`);
});
