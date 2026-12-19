const fs = require("fs");
const { PDFParse } = require("pdf-parse");

// Extract text from PDF
const extractPDF = async (filePath) => {
    let parser;
    try {
        // Read the uploaded PDF file
        const pdfBuffer = fs.readFileSync(filePath);

         // Create PDF parser
        parser = new PDFParse({ data: pdfBuffer });

        // Extract text
        const pdfData = await parser.getText();

          // Check if PDF is empty
        if (!pdfData.text || !pdfData.text.trim()) {
            throw new Error("PDF is empty");
        }

        return pdfData.text;

    } catch (error) {
        console.error("PDF Extraction Error:",  filePath,error.message);
        throw error;
        
    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};

module.exports = { extractPDF };