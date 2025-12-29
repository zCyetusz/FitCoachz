/**
 * FitCoach Image Upload Server
 * Express server for handling image and video uploads
 */

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const uploadRoutes = require("./routes/upload.routes");
const { errorHandler } = require("./middleware/errorHandler");

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Create uploads directory if it doesn't exist
const projectRoot = path.join(__dirname, "..");
let uploadPath;
if (process.env.UPLOAD_PATH) {
  uploadPath = path.isAbsolute(process.env.UPLOAD_PATH)
    ? process.env.UPLOAD_PATH
    : path.join(projectRoot, process.env.UPLOAD_PATH);
} else {
  uploadPath = path.join(projectRoot, "uploads");
}
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
  console.log(`Created upload directory: ${uploadPath}`);
}

// Middleware
app.use(helmet()); // Security headers
app.use(compression()); // Compress responses
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "X-API-Key"],
  })
);
app.use(morgan("combined")); // HTTP request logger
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use("/uploads", express.static(uploadPath));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
  });
});

// API routes
app.use("/api", uploadRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Error handling middleware
app.use(errorHandler);

// Get local IP address for display
const getLocalIP = () => {
  const os = require("os");
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
};

const localIP = getLocalIP();

// Start server - bind to 0.0.0.0 to accept connections from all interfaces
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║   FitCoach Image Upload Server                         ║
║   Environment: ${(process.env.NODE_ENV || "development").padEnd(
    15
  )}                   ║
║   Port: ${String(PORT).padEnd(10)}                                   ║
╚════════════════════════════════════════════════════════╝
  `);
  console.log(`📍 Local:    http://localhost:${PORT}`);
  console.log(`📍 Network:  http://${localIP}:${PORT}`);
  console.log(`\n🔗 Endpoints:`);
  console.log(`   Health:   http://${localIP}:${PORT}/health`);
  console.log(`   Upload:   http://${localIP}:${PORT}/api/upload`);
  console.log(`\n💡 Use the Network URL for mobile devices on the same WiFi`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
  });
});

// Export app and server to allow tests to import and close server
module.exports = { app, server };
