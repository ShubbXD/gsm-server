// server.js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000; // You can change the port if needed

// Middleware to parse JSON or URL-encoded data
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Store logs in memory (you can later switch to DB)
let gpsLogs = [];

// Endpoint to receive GPS data
app.post("/gps", (req, res) => {
    const { lat, lon, alt } = req.body;

    if (!lat || !lon) {
        return res.status(400).json({ error: "Latitude and Longitude are required" });
    }

    const logEntry = {
        latitude: lat,
        longitude: lon,
        altitude: alt || null,
        timestamp: new Date()
    };

    gpsLogs.push(logEntry);

    console.log("📍 New GPS Data Received:", logEntry);

    res.json({ message: "GPS data logged successfully", data: logEntry });
});

// Endpoint to view all logs
app.get("/gps", (req, res) => {
    res.json(gpsLogs);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 GPS Server running on http://localhost:${PORT}`);
});
