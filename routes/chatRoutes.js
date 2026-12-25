const express = require("express");

const { askQuestion } = require("../controllers/chatController");
const { chatLimiter } = require("../middlewere/rateLimitMiddleware");

const router = express.Router();

// Ask a question about the uploaded PDF
router.post("/ask", chatLimiter, askQuestion);

module.exports = router;
