
const express = require("express");
const supabase = require("./config/supabase");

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
        message: "NearbyMe API is working correctly!"
    });
});

// Supabase connection test
app.get("/api/test-db", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("connection_test")
            .select("*")
            .limit(1);

        if (error) {
            throw error;
        }

        res.json({
            success: true,
            message: "Supabase database connection is working!",
            data: data
        });

    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed.",
            error: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`NearbyMe server running on http://localhost:${PORT}`);
});
