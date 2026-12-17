const { Pinecone } = require("@pinecone-database/pinecone");
require("dotenv").config();
// Create Pinecone client
const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

// Connect to DocuChat index
const pineconeIndex = pinecone.index("docuchat");

module.exports = pineconeIndex;