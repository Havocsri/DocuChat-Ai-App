const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");

// Split extracted text into smaller chunks
const splitTextIntoChunks = async (text) => {
    try {
        // Create text splitter
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });

        // Split text into chunks
        const chunks = await splitter.splitText(text);

        return chunks;

    } catch (error) {
        console.error("Text Chunking Error:", error.message);
        throw error;
    }
};

module.exports = { splitTextIntoChunks };