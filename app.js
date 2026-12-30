const express = require("express");
const cors = require("cors");
require("dotenv").config();
const documentRoutes = require("./routes/documentRoutes");
const errorMiddleware = require("./middlewere/errorMiddleware");
const pineconeIndex = require("./config/pinecone");
const chatRoutes = require("./routes/chatRoutes");
const app = express();

// Render runs Express behind one proxy.
app.set("trust proxy", 1);

// Middleware http://localhost:5173
app.use(cors({
    origin:"https://docuchat-frontend-bxyc.netlify.app",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));
    
app.use(express.json());

// Document routes
app.use("/api/documents", documentRoutes);
app.use("/api/chat", chatRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("DocuChat API is running");
});

// Error handling middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async() => {
    console.log(`Server running on port ${PORT}`);
     try {
        await pineconeIndex.describeIndexStats();

        console.log("Pinecone Connected Successfully!");
    } catch (error) {
        console.error("Pinecone Connection Failed:", error.message);
    }
});
