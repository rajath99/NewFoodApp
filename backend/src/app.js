// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// dotenv.config();
// const connectDB = require('./config/db');
// connectDB(process.env.MONGO_URI);
// const app = express();
// app.use(express.json());
// app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));

// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/food', require('./routes/food'));
// app.use('/api/orders', require('./routes/orders'));
// app.use('/api/admin', require('./routes/admin'));
// app.use('/api/reviews', require('./routes/reviews'));

// app.get('/', (req,res)=> res.send('Foodapp API is running'));

// module.exports = app;




// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// dotenv.config();

// import connectDB from "./config/db.js";

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

// Connect to database
connectDB(process.env.MONGO_URI);

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));

// Routes (must include .js extension)
import authRoutes from "./routes/auth.js";
import foodRoutes from "./routes/food.js";
import orderRoutes from "./routes/orders.js";
import adminRoutes from "./routes/admin.js";
import reviewRoutes from "./routes/reviews.js";

app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);

app.get("/", (req, res) => res.send("Foodapp API is running"));

export default app;
