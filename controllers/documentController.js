const { randomUUID } = require("crypto");

const { extractPDF } = require("../services/pdfService");
const { splitTextIntoChunks } = require("../services/textService");
const { generateEmbeddings } = require("../services/embeddingService");
const { storeVectors } = require("../services/vectorService");
const fs = require("fs");
const path = require("path");
const { deleteDocumentVectors } = require("../services/vectorService");

// Upload multiple PDF documents
const uploadDocument = async (req, res) => {
     let currentStep = "Starting upload";
    try {
          console.log("Upload request received");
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
             currentStep = "PDF text extraction";
            // Extract text from uploaded PDF
            const extractedText = await extractPDF(file.path);
          currentStep = "Text splitting";
        // Split extracted text into chunks
        const chunks = await splitTextIntoChunks(extractedText);
        currentStep = "Gemini embeddings";
        // Generate embeddings for text chunks
        const vectors = await generateEmbeddings(chunks);
             currentStep = "Pinecone vector storage";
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
         console.error("Upload failed at:", currentStep);
         console.error("Full error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete PDF document
const deleteDocument = async (req, res) => {
    try {
        const { documentId } = req.params;
        const { file } = req.body || {};

        // Delete vectors from Pinecone
        await deleteDocumentVectors(documentId);

        // Delete PDF file
        fs.unlinkSync(path.join(__dirname, "../uploads", file));

        res.status(200).json({
            success: true,
            message: "Document deleted successfully"
        });

    } catch (error) {
        console.error("Delete Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to delete document"
        });
    }
};

module.exports = { uploadDocument , deleteDocument};