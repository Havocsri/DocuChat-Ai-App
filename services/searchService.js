const pineconeIndex = require("../config/pinecone");

// Search relevant chunks in Pinecone
const searchSimilarChunks = async (vector) => {
    try {

        // Search using question embedding
        const results = await pineconeIndex.documents.search({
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