const express = require("express");
const cors = require("cors");
require("dotenv").config();
const documentRoutes = require("./routes/documentRoutes");
const errorMiddleware = require("./middlewere/errorMiddleware");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Document routes
app.use("/api/documents", documentRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("DocuChat API is running");
});

// Error handling middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});