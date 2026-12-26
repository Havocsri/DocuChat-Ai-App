const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");

// Create Gemini embedding model
const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001",
    outputDimensionality: 3072,
});

// Generate embedding for user question
const generateQuestionEmbedding = async (question) => {
    try {
        // Convert question into a vector
        const vector = await embeddings.embedQuery(question);

        return vector;
    } catch (error) {
        console.error("Question Embedding Error:", error.message);
        throw error;
    }
};

module.exports = { generateQuestionEmbedding };