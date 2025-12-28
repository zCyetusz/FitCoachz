/**
 * Upload Middleware
 * Configures multer for file uploads
 */

const multer = require("multer");
const path = require("path");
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
const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024; // 10MB

const ALLOWED_IMAGE_TYPES = (
  process.env.ALLOWED_IMAGE_TYPES || "image/jpeg,image/png,image/jpg,image/webp"
).split(",");
const ALLOWED_VIDEO_TYPES = (
  process.env.ALLOWED_VIDEO_TYPES || "video/mp4,video/quicktime,video/x-msvideo"
).split(",");

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_PATH);
  },
  filename: function (req, file, cb) {
    // Generate unique filename: uuid_timestamp.ext
    const ext = path.extname(file.originalname);
    const uniqueName = `${uuidv4()}_${Date.now()}${ext}`;
    cb(null, uniqueName);
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(`Invalid file type. Allowed types: ${allowedTypes.join(", ")}`),
      false
    );
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter: fileFilter,
});

module.exports = { upload };
