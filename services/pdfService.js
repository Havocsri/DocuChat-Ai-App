const fs = require("fs");
const pdfParse = require("pdf-parse");

// Extract text from PDF
const extractPDF = async (filePath) => {
    try {
        // Read the uploaded PDF file
        const pdfBuffer = fs.readFileSync(filePath);

        // Extract text from PDF
        const pdfData = await pdfParse(pdfBuffer);

          // Check if PDF is empty
        if (!pdfData.text || !pdfData.text.trim()) {
            throw new Error("PDF is empty");
        }

        return pdfData.text;

    } catch (error) {
        console.error("PDF Extraction Error:", error.message);
        throw error;
    }
};

module.exports = { extractPDF };