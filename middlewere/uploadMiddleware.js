const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Create the uploads folder if it does not exist.
const uploadDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

// Multer handles file uploads
const storage = multer.diskStorage({
  // Set the folder where uploaded files will be stored
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  // Generate a unique name for each uploaded file
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Check the uploaded file type using MIME type
const fileFilter = (req, file, cb) => {
  // Allow only PDF files
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"));
  }
};

// Configure Multer storage, file type and size limit
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // Allow files up to 5MB
  },
});

module.exports = upload;
