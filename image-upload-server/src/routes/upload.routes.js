/**
 * Upload Routes
 * Handles file upload endpoints
 */

const express = require("express");
const router = express.Router();
const uploadController = require("../controllers/upload.controller");
const { upload } = require("../middleware/upload.middleware");
const { validateApiKey } = require("../middleware/auth.middleware");

// Apply API key validation to all routes
router.use(validateApiKey);

/**
 * POST /api/upload/single
 * Upload a single image or video file
 */
router.post(
  "/upload/single",
  upload.single("file"),
  uploadController.uploadSingle
);

/**
 * POST /api/upload/multiple
 * Upload multiple images or videos (max 10)
 */
router.post(
  "/upload/multiple",
  upload.array("files", 10),
  uploadController.uploadMultiple
);

/**
 * DELETE /api/upload/:filename
 * Delete a file by filename
 */
router.delete("/upload/:filename", uploadController.deleteFile);

/**
 * GET /api/upload/:filename
 * Get file metadata
 */
router.get("/upload/:filename", uploadController.getFileMetadata);

module.exports = router;
