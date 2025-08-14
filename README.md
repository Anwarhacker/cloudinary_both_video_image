# MERN Stack File Upload to Cloudinary

This is a full-stack web application that demonstrates how to upload files (images and videos) from a React frontend to a Node.js/Express backend, which then uploads the files to Cloudinary and stores the file URL in a MongoDB database.

## Features

- User registration with name, email, and password.
- File upload (images and videos) integrated with the registration form.
- File preview on the frontend before uploading.
- Securely uploads files to Cloudinary.
- Stores user data and Cloudinary file URL in a MongoDB database.
- Displays the uploaded file and user information after successful registration.
- A gallery view to see all registered users and their uploaded media.

## Technologies Used

### Backend

- **Node.js:** JavaScript runtime environment.
- **Express:** Web framework for Node.js.
- **MongoDB:** NoSQL database for storing user data.
- **Mongoose:** ODM library for MongoDB.
- **Cloudinary:** Cloud-based service for image and video management.
- **Multer:** Middleware for handling `multipart/form-data` (file uploads).
- **CORS:** Middleware for enabling Cross-Origin Resource Sharing.
- **Dotenv:** For managing environment variables.

### Frontend

- **React:** JavaScript library for building user interfaces.
- **Vite:** Next-generation frontend tooling.
- **Axios:** Promise-based HTTP client for making requests to the backend.
- **Tailwind CSS:** A utility-first CSS framework for styling.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/) (v14 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally or a cloud instance)
- A [Cloudinary](https.cloudinary.com/) account to get your API credentials.

## Installation and Setup

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Setup the Backend:**

    - Navigate to the `backend` directory:
      ```bash
      cd backend
      ```
    - Install the dependencies:
      ```bash
      npm install
      ```
    - Create a `.env` file in the `backend` directory and add the following environment variables. Replace the placeholder values with your Cloudinary credentials.

      ```env
      CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
      CLOUDINARY_API_KEY=your_cloudinary_api_key
      CLOUDINARY_API_SECRET=your_cloudinary_api_secret
      ```

3.  **Setup the Frontend:**

    - Navigate to the `frontend` directory:
      ```bash
      cd ../frontend
      ```
    - Install the dependencies:
      ```bash
      npm install
      ```

## Running the Application

1.  **Start the Backend Server:**

    - Make sure your MongoDB server is running.
    - In the `backend` directory, run:
      ```bash
      npm start
      ```
    - The server will start on `http://localhost:5000`.

2.  **Start the Frontend Development Server:**

    - In the `frontend` directory, run:
      ```bash
      npm run dev
      ```
    - The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

Now you can open your browser and navigate to the frontend URL to use the application.
