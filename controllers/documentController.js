const { randomUUID } = require("crypto");

const { extractPDF } = require("../services/pdfService");
const { splitTextIntoChunks } = require("../services/textService");
const { generateEmbeddings } = require("../services/embeddingService");
const { storeVectors } = require("../services/vectorService");

// Upload multiple PDF documents
const uploadDocument = async (req, res) => {
    try {

        // Check if file is uploaded
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

        const uploadedDocuments = [];

        // Process each uploaded PDF
        for (const file of req.files) {

            // Generate unique document ID
            const documentId = randomUUID();

            // Extract text from uploaded PDF
            const extractedText = await extractPDF(file.path);

        // Split extracted text into chunks
        const chunks = await splitTextIntoChunks(extractedText);

        // Generate embeddings for text chunks
        const vectors = await generateEmbeddings(chunks);

            // Store vectors in separate namespace
            const result = await storeVectors(
                chunks,
                vectors,
                documentId
            );

            // Save uploaded document details
            uploadedDocuments.push({
                documentId,
                file: file.filename,
                totalChunks: chunks.length,
                totalVectors: vectors.length,
                storedVectors: result.upsertedCount
            });
        }

        res.status(200).json({
            success: true,
            message: "PDFs uploaded successfully",
            totalDocuments: uploadedDocuments.length,
            documents: uploadedDocuments
        });

    } catch (error) {
        console.error("Upload Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Something went wrong while uploading the file"
        });
    }
};

module.exports = { uploadDocument };