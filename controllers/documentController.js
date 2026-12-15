const { extractPDF } = require("../services/pdfService");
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

        res.status(200).json({
            success: true,
            message: "PDF uploaded successfully",
            file: req.file.filename,
            text: extractedText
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