## Backend Setup (app.js)

The `app.js` file is the main entry point of the backend application.

![alt text](image.png)

### Features

- Creates an Express server.
- Enables CORS for frontend communication.
- Uses JSON middleware to handle request data.
- Provides a test API route.
- Starts the server on port 5000.

## Document Controller

The document controller handles PDF upload requests.

### Features

- Checks whether a file is uploaded.
- Returns a success response after uploading.
- Handles upload errors using try-catch.
- Sends appropriate status codes and error messages.

<!------------------------------------------------------------------->

## Multer Middleware

Multer is used to handle file uploads in the backend.

### Features

- Uploads PDF files to the `uploads` folder.
- Allows only PDF files.
- Limits file size to 5MB.
- Generates a unique filename using the current timestamp.
- Stores uploaded file details in `req.file`.

## Multer Error Handling

-Implemented error handling for PDF file uploads.

## API Rate Limiting

- Limits requests from the same IP address.
- Allows 5 upload requests in 2 minutes.
- Allows 10 chat requests in 1 minute.
- Allows 10 delete requests in 2 minutes.
- Returns a 429 response when a limit is reached.
- Resets the request count when the time window ends.

<!------------------------------------------------------------------->

## Document Routes

Document routes handle PDF upload API requests.

### API Endpoint

**POST** `/api/documents/upload`

### Middleware

- Uses Multer to receive PDF files.
- Accepts a single file with the form-data key `document`.

### Controller

- Calls the `uploadDocument` controller after successful file upload.
- Returns the upload status and filename.

### Request Flow

Postman → Document Routes → Multer Middleware → Document Controller → Response

<!------------------------------------------------------------------->

## PDF Text Extraction Service

The PDF service extracts text from uploaded PDF files using the `pdf-parse` package.

### Features

- Reads uploaded PDF files using the Node.js File System module.
- Converts PDF files into a buffer.
- Extracts text using `pdf-parse`.
- Handles PDF extraction errors using try-catch.

### Text Chunking

Implemented text chunking using LangChain's `RecursiveCharacterTextSplitter`.

**Package Installed:**

- `@langchain/textsplitters`

**Configuration:**

- Chunk Size: 1000 characters
- Chunk Overlap: 200 characters

**Purpose:**
Text chunking helps divide large PDF content into smaller pieces before generating embeddings and storing them in the vector database.

<!------------------------------------------------------------------->

### Embedding Generation

Implemented text embedding generation using Google Gemini and LangChain.

**Package Installed:**

- `@langchain/google-genai`

**Model:**

- `gemini-embedding-001`

**Features:**

- Converts text chunks into numerical vectors.
- Uses Gemini API for embedding generation.
- Generates embeddings for multiple text chunks.

**Environment Variable:**

- `GOOGLE_API_KEY`

**Purpose:**
Embeddings convert text into numerical vectors, which will be stored in Pinecone for similarity search.

**Note:** The Gemini free tier allows up to 1,000 embedding requests per day. If the limit is reached, wait for it to reset.

<!------------------------------------------------------------------->

### Pinecone Setup

Integrated Pinecone vector database into the project.

**Features:**

- Created a Pinecone index.
- Configured Pinecone connection.
- Added connection status check on server startup.

**Purpose:**
Pinecone is used to store and retrieve text embeddings for document-based search.

<!------------------------------------------------------------------->

## Pinecone Vector Storage

- Implemented vector storage using Pinecone.

## Purpose:

- Stores document embeddings in Pinecone for future similarity search and retrieval.

<!------------------------------------------------------------------->

### Question Embedding

- Implemented user question embedding generation using Google Gemini.

**Features:**

- Converts user questions into numerical vectors.
- Uses `gemini-embedding-001` model.
- Generates 3072-dimensional embeddings.
- Uses LangChain `embedQuery()` method.

**Purpose:**
Question embeddings are used to search for relevant document chunks in Pinecone.

<!------------------------------------------------------------------->

### Pinecone Similarity Search

- Implemented similarity search using Pinecone.

**Features:**

- Converts user questions into embeddings.
- Searches for relevant document chunks in Pinecone.
- Retrieves the top 8 matching text chunks.

**Purpose:**

- Similarity search retrieves relevant information from uploaded PDF documents based on user questions.

<!------------------------------------------------------------------->

### LLM Answer Generation

- Implemented AI-powered answer generation using Google's Gemini model through LangChain.

**Package Used:**

- `@langchain/google-genai`

**Model:**

- `gemini-3.5-flash-lite`

**Features:**

- Generates answers using Gemini LLM.
- Uses retrieved PDF content as context.
- Answers questions based only on the provided document context.
- Returns a predefined message when the answer is not available in the PDF.

**Purpose:**

- LLM generates clear and simple answers based on the relevant information retrieved from uploaded PDF documents.

<!------------------------------------------------------------------->

### Chat Controller and Routes

Implemented the PDF question-answering API by connecting the embedding, Pinecone search, and Gemini LLM services.

**Features:**

- Accepts user questions through an API endpoint.
- Generates embeddings for user questions.
- Retrieves relevant text chunks from Pinecone.
- Passes the retrieved context to Gemini LLM.
- Generates answers based on uploaded PDF content.
- Validates empty questions.
- Returns the generated answer as a JSON response.

**API Endpoint:**
`POST /api/chat/ask`

**Purpose:**

- Connects all RAG components to provide answers to user questions based on uploaded PDF documents.

<!------------------------------------------------------------------->

### Multiple PDF Upload and Document Isolation

- Implemented multiple PDF upload and document isolation using Pinecone namespaces.

**Features:**

- Supports uploading up to 5 PDF files in a single request.
- Generates a unique document ID for each uploaded PDF.
- Extracts and splits text from each PDF.
- Generates embeddings for each document.
- Stores document chunks in separate Pinecone namespaces.
- Supports asking questions from a single PDF.
- Supports asking questions using multiple PDFs together.
- Retrieves relevant content from selected documents and combines it to generate answers.

**PDF Upload API:**
`POST /api/documents/upload`

**Upload Configuration:**

- Maximum Files: 5
- File Type: PDF
- Form-data Key: `document`

**Chat API:**
`POST /api/chat/ask`

**Single PDF Request Body:**

```json
{
  "question": "When was the certificate completed?",
  "documentId": "your-document-id"
}
```

**Multiple PDF Request Body:**

```json
{
  "question": "What is the difference between JavaScript and React JS?",
  "documentIds": ["first-document-id", "second-document-id"]
}
```

**Files Updated:**

- `documentRoutes.js`
- `documentController.js`
- `vectorService.js`
- `searchService.js`
- `chatController.js`

<!------------------------------------------------------------------->

### Error Handling & PDF Validation

- Added invalid JSON handling.
- Added Multer error handling.
- Added empty and corrupted PDF validation.

<!------------------------------------------------------------------->

## PDF Text Extraction

- Updated `pdf-parse` to version `2.4.5`.
- Used the `PDFParse` class to extract text from PDF files.
- Added proper parser cleanup using `destroy()`.
- Added error handling for PDF extraction.

<!------------------------------------------------------------------->

## Delete PDF Documents

- Implemented PDF document deletion functionality.

## API Endpoint

- DELETE /api/documents/:documentId

## Functionality

- Deletes document vectors from the corresponding Pinecone namespace.
- Deletes the uploaded PDF from the backend uploads folder.
- Uses the document ID to identify the document.
- Returns a success response after deletion.

## Backend Services

- deleteDocumentVectors() – Deletes all vectors belonging to a document from Pinecone.
- deleteDocument() – Handles the document deletion request.
- Document DELETE route – Handles DELETE requests using the document ID.

<!------------------------------------------------------------------->

## Tech Stack

- Node.js
- Express.js
- JavaScript
- LangChain
- Google Gemini API
- Gemini Embeddings (gemini-embedding-001)
- Pinecone Vector Database
- Multer
- PDF Parser

<!------------------------------------------------------------------->

## Module Responsibility

Config Pinecone connection
Middleware File upload and error handling
Routes API endpoint management
Controllers Handle API requests
PDF Service Extract PDF text
Text Service Split text into chunks
Embedding Service Generate document embeddings
Vector Service Store and delete vectors
Query Service Generate question embeddings
Search Service Retrieve relevant chunks
LLM Service Generate AI answers

## PDF Chat Updates
- Labels each result with its PDF number, such as PDF 1 or PDF 2.
- Sends the Gemini answer to the frontend as plain text.

<!------------------------------------------------------------------->

### Install Dependencies

npm install

### Run the Server

npm run dev

### Test API

Open the following URL in your browser:
http://localhost:5000
