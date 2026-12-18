const express = require("express");

const { uploadDocument } = require("../controllers/documentController");
const upload = require("../middlewere/uploadMiddleware");

const router = express.Router();

// Upload a PDF document
router.post("/upload", upload.array("document", 5), uploadDocument);

module.exports = router;