const multer = require("multer");

const errorMiddleware = (err, req, res, next) => {

    // Check Multer errors
    if (err instanceof multer.MulterError) {

        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "File size should not exceed 5MB"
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
    res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
};

module.exports = errorMiddleware;