const pineconeIndex = require("../config/pinecone");

// Store text chunks and embeddings in Pinecone
// Store text chunks and embeddings in Pinecone
const storeVectors = async (chunks, vectors, documentId) => {
    try {
        // Check embeddings
        if (!vectors || vectors.length !== chunks.length) {
            throw new Error("Invalid embeddings generated");
        }

        // Create documents for Pinecone
        const documents = chunks.map((chunk, index) => {

            if (!vectors[index] || vectors[index].length !== 3072) {
                throw new Error(`Invalid vector at index ${index}`);
            }

            return {
                _id: `chunk-${Date.now()}-${index}`,
                embedding: vectors[index],
                text: chunk
            };
        });

        // Select namespace using document ID
        const documentIndex = pineconeIndex.namespace(documentId);

        // Store documents in batches of 50
        const batchSize = 50;
        let totalStored = 0;

        for (let i = 0; i < documents.length; i += batchSize) {

            const batch = documents.slice(i, i + batchSize);

            const response = await documentIndex.documents.upsert({
                documents: batch
            });

            totalStored += response.upsertedCount || batch.length;
        }

        return { upsertedCount: totalStored };

    } catch (error) {
        console.error("Vector Storage Error:", error.message);
        throw error;
    }
};

// Delete document and its vectors from Pinecone
const deleteDocumentVectors = async (documentId) => {
    try {

        // Select namespace using document ID
        const documentIndex = pineconeIndex.namespace(documentId);

        // Delete all documents in this namespace
        await documentIndex.documents.delete({
            deleteAll: true
        });

        return true;

    } catch (error) {
        console.error("Vector Delete Error:", error.message);
        throw error;
    }
};

module.exports = { storeVectors ,deleteDocumentVectors};