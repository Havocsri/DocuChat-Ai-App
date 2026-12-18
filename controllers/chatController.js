const { generateQuestionEmbedding } = require("../services/queryService");
const { searchSimilarChunks } = require("../services/searchService");
const { generateAnswer } = require("../services/llmService");

// Handle user questions
const askQuestion = async (req, res) => {
    try {

        // Get question from request body
        const { question } = req.body;

        // Check if question is provided
        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question"
            });
        }

        // Convert question into embedding
        const vector = await generateQuestionEmbedding(question);

        // Search relevant chunks in Pinecone
        const results = await searchSimilarChunks(vector);

        // Extract text from search results
        const context = results
            .map((result) => result.text)
            .filter(Boolean)
            .join("\n\n");

        // Generate answer using PDF context
        const answer = await generateAnswer(question, context);

        // Send answer to frontend
        res.status(200).json({
            success: true,
            question,
            answer
        });

    } catch (error) {
        console.error("Chat Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to generate answer"
        });
    }
};

module.exports = { askQuestion };