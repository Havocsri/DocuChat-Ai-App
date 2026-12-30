const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");

// Create Gemini chat model
const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    temperature: 0.2,
    maxOutputTokens: 1024
});

// Generate answer using PDF context
const generateAnswer = async (question, context) => {
    try {
        // Create prompt for Gemini
        const prompt = `
             You are a helpful AI assistant that answers questions from uploaded PDF documents.

            Instructions:
              - Answer only using the provided document context.
              - Do not use your general knowledge.
              - If the answer is not available in the context, reply:
                 "Information not found in the uploaded document."
              - Give clear and simple answers.

            Document Context:
            ${context}

             User Question:
            ${question}

           Answer:`;

        // Generate response using Gemini
        const response = await model.invoke(prompt);

    // Convert Gemini's response to a plain text string.
    if (Array.isArray(response.content)) {
      return response.content.map((item) => item.text || "").join("");
    }

        return response.content;

    } catch (error) {
        console.error("LLM Answer Generation Error:", error.message);
        throw error;
    }
};

module.exports = { generateAnswer };