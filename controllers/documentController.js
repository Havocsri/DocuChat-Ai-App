const uploadDocument = async (req, res) => {
    try {
        // Check if file is uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

        res.status(200).json({
            success: true,
            message: "PDF uploaded successfully",
            file: req.file.filename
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