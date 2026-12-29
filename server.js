require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

// ===============================
// Connect Database
// ===============================
connectDB();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// API Routes
// ===============================

// Authentication
app.use("/api/auth", authRoutes);

// Ticket Management
app.use("/api/tickets", ticketRoutes);

// ===============================
// Serve Frontend Files
// ===============================
app.use(express.static(path.join(__dirname, "public")));

// ===============================
// Frontend Routes
// ===============================

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Test API
app.get("/api/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend API is working successfully!"
    });
});

// ===============================
// 404 Route
// ===============================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("==================================");
    console.log("🚀 Server Running Successfully");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("==================================");
});