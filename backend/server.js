const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("NearbyMe Backend is Running!");
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "NearbyMe API is working correctly!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`NearbyMe server running on http://localhost:${PORT}`);
});
