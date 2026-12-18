const { generateQuestionEmbedding } = require("../services/queryService");
const { searchSimilarChunks } = require("../services/searchService");
const { generateAnswer } = require("../services/llmService");

// Handle user questions
const askQuestion = async (req, res) => {
    try {

        // Get question from request body
        const { question, documentId , documentIds } = req.body;

        // Check if question is provided
        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question"
            });
        }

         // Support both single and multiple documents
        const selectedDocuments = Array.isArray(documentIds)
             ? documentIds : (documentId ? [documentId] : []);

        if (selectedDocuments.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide document IDs"
            });
        }

        // Convert question into embedding
        const vector = await generateQuestionEmbedding(question);


        // Search in all selected documents
        let allResults = [];

        for (const id of selectedDocuments) {
            const results = await searchSimilarChunks(vector, id);
            allResults = allResults.concat(results || []);
        }

        if (allResults.length === 0) {
            return res.status(200).json({
                success: true,
                question,
                answer: "Information not found in the uploaded documents."
            });
        }

       // Combine content from all documents
        const context = allResults
            .map((result, index) => `Document Content ${index + 1}:\n${result.text}`)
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