const pineconeIndex = require("../config/pinecone");

// Search relevant chunks in Pinecone
const searchSimilarChunks = async (vector, documentId) => {
    try {

         // Select namespace using document ID
        const documentIndex = pineconeIndex.namespace(documentId);

        // Search using question embedding
        const results = await documentIndex.documents.search({
            scoreBy: [
                {
                    type: "dense_vector",
                    fields: ["embedding"],
                    values: vector
                }
            ],
            topK: 3,
            includeFields: ["text"]
        });

        return results.matches;

    } catch (error) {
        console.error("Similarity Search Error:", error.message);
        throw error;
    }
};

module.exports = { searchSimilarChunks };