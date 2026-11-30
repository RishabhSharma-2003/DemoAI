import "dotenv/config";
import express from "express";

import aiRoutes from "./routes/aiRoutes.js";

const app = express();

// Middleware
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Node.js RAG API is running."
    });
});

// AI routes
app.use("/api/ai", aiRoutes);

// Handle unknown routes
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        statusCode: 404,
        message: "API endpoint not found."
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Express Error:", err);

    const statusCode = err.status || 500;

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message: statusCode === 400
            ? "Invalid JSON request body."
            : "Internal server error."
    });
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;