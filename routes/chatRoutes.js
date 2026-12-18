const express = require("express");

const { askQuestion } = require("../controllers/chatController");

const router = express.Router();

// Ask a question about the uploaded PDF
router.post("/ask", askQuestion);

module.exports = router;