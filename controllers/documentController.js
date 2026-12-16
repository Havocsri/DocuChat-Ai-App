const { extractPDF } = require("../services/pdfService");
const { splitTextIntoChunks } = require("../services/textService");
const uploadDocument = async (req, res) => {
    try {
        // Check if file is uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

          // Extract text from uploaded PDF
        const extractedText = await extractPDF(req.file.path);

        // Split extracted text into chunks
        const chunks = await splitTextIntoChunks(extractedText);

        res.status(200).json({
            success: true,
            message: "PDF uploaded successfully",
            file: req.file.filename,
            text: extractedText,
            totalChunks: chunks.length,
            chunks: chunks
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