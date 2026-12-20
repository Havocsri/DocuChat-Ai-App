const pineconeIndex = require("../config/pinecone");

// Store text chunks and embeddings in Pinecone
const storeVectors = async (chunks, vectors,documentId) => {
    try {

        // Create documents for Pinecone
        const documents = chunks.map((chunk, index) => ({
            _id: `chunk-${Date.now()}-${index}`,
            embedding: vectors[index],
            text: chunk
        }));

         // Select namespace using document ID
        const documentIndex = pineconeIndex.namespace(documentId);

        // Store documents in Pinecone
        const response = await documentIndex.documents.upsert({
            documents: documents
        });

        return response;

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