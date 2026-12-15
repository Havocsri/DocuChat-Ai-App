## Backend Setup (app.js)

The `app.js` file is the main entry point of the backend application.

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

### Run the Server
npm run dev

### Test API
Open the following URL in your browser:
http://localhost:5000



