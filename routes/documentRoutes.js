const express = require("express");

const { uploadDocument,deleteDocument} = require("../controllers/documentController");
const upload = require("../middlewere/uploadMiddleware");

const router = express.Router();

// Upload a PDF document
router.post("/upload", upload.array("document", 5), uploadDocument);

// Delete a PDF document
router.delete("/:documentId", deleteDocument);
module.exports = router;