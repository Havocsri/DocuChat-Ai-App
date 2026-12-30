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

    // Label each result with the PDF it come from
    for (let i = 0; i < selectedDocuments.length; i++) {
      const documentId = selectedDocuments[i];
      const results = await searchSimilarChunks(vector, documentId);

      if (results) {
        for (const result of results) {
          allResults.push({
            source: "PDF " + (i + 1),
            text: result.text,
          });
        }
      }
    }

        if (allResults.length === 0) {
            return res.status(200).json({
                success: true,
                question,
                answer: "Information not found in the uploaded documents."
            });
        }

       // Combine content from all documents
    let context = "";

    for (const result of allResults) {
      context += result.source + ":\n" + result.text + "\n\n";
    }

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