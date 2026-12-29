const multer = require("multer");

const errorMiddleware = (err, req, res, next) => {
    
    // Handle invalid JSON errors
      if (err instanceof SyntaxError) {
        return res.status(400).json({
        success: false,
        message: "Invalid JSON format"
    });
}

    // Check Multer errors
    if (err instanceof multer.MulterError) {

        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                success: false,
                message: "File size should not exceed 5MB"
            });
        }

        if (err.code === "LIMIT_UNEXPECTED_FILE") {
            return res.status(400).json({
                success: false,
                message: 'Upload up to 5 PDF files using the "document" field'
            });
        }
    }

    // Handle file type errors
    if (err.message === "Only PDF files are allowed") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    // Handle other errors
    console.error("Error:", err);
    res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
};

module.exports = errorMiddleware;