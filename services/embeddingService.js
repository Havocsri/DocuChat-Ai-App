const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");

// Create Gemini embedding model
const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
});

// Generate embeddings for text chunks
const generateEmbeddings = async (chunks) => {
    try {
        const vectors = await embeddings.embedDocuments(chunks);

        return vectors;

    } catch (error) {
        console.error("Embedding Error:", error.message);
        throw error;
    }
};

module.exports = { generateEmbeddings };