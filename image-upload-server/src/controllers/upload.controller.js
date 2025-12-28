/**
 * Upload Controller
 * Handles file upload logic
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { v4: uuidv4 } = require("uuid");

const projectRoot = path.join(__dirname, "../../");
let UPLOAD_PATH;
if (process.env.UPLOAD_PATH) {
  UPLOAD_PATH = path.isAbsolute(process.env.UPLOAD_PATH)
    ? process.env.UPLOAD_PATH
    : path.join(projectRoot, process.env.UPLOAD_PATH);
} else {
  UPLOAD_PATH = path.join(projectRoot, "uploads");
}

/**
 * Upload a single file
 */
exports.uploadSingle = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const file = req.file;
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${
      file.filename
    }`;

    // Generate thumbnail for images
    let thumbnailUrl = null;
    if (file.mimetype.startsWith("image/")) {
      try {
        const thumbnailFilename = `thumb_${file.filename}`;
        const thumbnailPath = path.join(UPLOAD_PATH, thumbnailFilename);

        await sharp(file.path)
          .resize(200, 200, { fit: "cover" })
          .toFile(thumbnailPath);

        thumbnailUrl = `${req.protocol}://${req.get(
          "host"
        )}/uploads/${thumbnailFilename}`;
      } catch (error) {
        console.error("Thumbnail generation failed:", error);
      }
    }

    res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      data: {
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        url: fileUrl,
        thumbnailUrl,
        uploadedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Upload multiple files
 */
exports.uploadMultiple = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const uploadedFiles = await Promise.all(
      req.files.map(async (file) => {
        const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${
          file.filename
        }`;

        // Generate thumbnail for images
        let thumbnailUrl = null;
        if (file.mimetype.startsWith("image/")) {
          try {
            const thumbnailFilename = `thumb_${file.filename}`;
            const thumbnailPath = path.join(UPLOAD_PATH, thumbnailFilename);

            await sharp(file.path)
              .resize(200, 200, { fit: "cover" })
              .toFile(thumbnailPath);

            thumbnailUrl = `${req.protocol}://${req.get(
              "host"
            )}/uploads/${thumbnailFilename}`;
          } catch (error) {
            console.error("Thumbnail generation failed:", error);
          }
        }

        return {
          filename: file.filename,
          originalName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
          url: fileUrl,
          thumbnailUrl,
        };
      })
    );

    res.status(201).json({
      success: true,
      message: `${uploadedFiles.length} files uploaded successfully`,
      data: {
        files: uploadedFiles,
        count: uploadedFiles.length,
        uploadedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a file
 */
exports.deleteFile = async (req, res, next) => {
  try {
    const { filename } = req.params;

    // Security check: prevent path traversal
    if (
      filename.includes("..") ||
      filename.includes("/") ||
      filename.includes("\\")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid filename",
      });
    }

    const filePath = path.join(UPLOAD_PATH, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    // Delete file
    fs.unlinkSync(filePath);

    // Delete thumbnail if exists
    const thumbnailPath = path.join(UPLOAD_PATH, `thumb_${filename}`);
    if (fs.existsSync(thumbnailPath)) {
      fs.unlinkSync(thumbnailPath);
    }

    res.json({
      success: true,
      message: "File deleted successfully",
      data: {
        filename,
        deletedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get file metadata
 */
exports.getFileMetadata = async (req, res, next) => {
  try {
    const { filename } = req.params;

    // Security check
    if (
      filename.includes("..") ||
      filename.includes("/") ||
      filename.includes("\\")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid filename",
      });
    }

    const filePath = path.join(UPLOAD_PATH, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    const stats = fs.statSync(filePath);
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${filename}`;

    res.json({
      success: true,
      data: {
        filename,
        size: stats.size,
        url: fileUrl,
        createdAt: stats.birthtime,
        modifiedAt: stats.mtime,
      },
    });
  } catch (error) {
    next(error);
  }
};
