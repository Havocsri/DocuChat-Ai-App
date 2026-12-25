const express = require("express");

const { uploadDocument,deleteDocument} = require("../controllers/documentController");
const upload = require("../middlewere/uploadMiddleware");
const { uploadLimiter, deleteLimiter,} = require("../middlewere/rateLimitMiddleware");

const router = express.Router();

// Upload a PDF document
router.post( "/upload",uploadLimiter,upload.array("document", 5),uploadDocument,);

// Delete a PDF document
router.delete("/:documentId", deleteLimiter, deleteDocument);
module.exports = router;
