const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");

// Create Gemini embedding model
const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
    outputDimensionality: 3072,
});

// Generate embeddings for text chunks
const generateEmbeddings = async (chunks) => {
    try {
        const vectors = await embeddings.embedDocuments(chunks);
         // Check generated embeddings
        if (!vectors || vectors.length !== chunks.length) {
            throw new Error("Embedding count mismatch");
        }

        // Check vector dimension
        for (const vector of vectors) {
            if (!vector || vector.length !== 3072) {
                throw new Error("Invalid embedding dimension");
            }
        }

        return vectors;
    } catch (error) {
        console.error("Embedding Error:", error.message);
        throw error;
    }
};

module.exports = { generateEmbeddings };