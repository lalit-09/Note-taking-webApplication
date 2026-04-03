// const express = require('express')
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import noteRoutes from "./routes/note.route.js";
import authRoutes from "./routes/auth.js";

const app = express();
dotenv.config();
const port = process.env.PORT || 3301;

try {
  mongoose.connect(process.env.MONGO_URL);
  console.log("Connected to databse");
} catch (error) {
  console.log("Error connected to Databse", error);
}

// routing middleware
app.use(express.json());
app.use(cors());
app.use("/api/v1/noteapp", noteRoutes);
app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
