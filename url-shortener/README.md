# URL Shortener

This is a full-stack URL shortener application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- Shorten long URLs into a unique short code.
- Redirect from the shortened URL to the original URL.
- Tracks the number of clicks on a shortened URL.
- Simple and clean user interface.
- Copy-to-clipboard functionality for the shortened URL.

## Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- shortid
- cors
- dotenv

**Frontend:**
- React
- Vite
- axios

## Project Structure

```
url-shortener/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── urlController.js
│   ├── models/
│   │   └── Url.js
│   ├── routes/
│   │   └── url.js
│   ├── .env
│   ├── index.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm installed.
- MongoDB installed and running.

### Installation and Setup

1.  **Clone the repository (or download the code).**

2.  **Backend Setup:**
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` directory with the following content:
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/url-shortener
    ```

3.  **Frontend Setup:**
    ```bash
    cd frontend
    npm install
    ```

### Running the Application

1.  **Start the backend server:**
    Open a terminal in the `backend` directory and run:
    ```bash
    npm run dev
    ```
    The server will be running on `http://localhost:5000`.

2.  **Start the frontend development server:**
    Open another terminal in the `frontend` directory and run:
    ```bash
    npm run dev
    ```
    The frontend will be running on `http://localhost:5173` (or another port if 5173 is busy).

3.  **Open your browser and navigate to the frontend URL.**

## API Endpoints

### Shorten a URL

- **URL:** `/api/shorten`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "longUrl": "https://www.example.com/a-very-long-url-to-shorten"
  }
  ```
- **Success Response:**
  - **Code:** `200 OK`
  - **Content:**
    ```json
    {
      "shortUrl": "http://localhost:5000/some-short-code"
    }
    ```
- **Error Response:**
  - **Code:** `400 Bad Request` (for invalid URL)
  - **Content:**
    ```json
    {
      "message": "Invalid URL"
    }
    ```

### Redirect to Original URL

- **URL:** `/:shortCode`
- **Method:** `GET`
- **Success Response:**
  - **Code:** `302 Found`
  - Redirects to the `originalUrl`.
- **Error Response:**
  - **Code:** `404 Not Found`
  - **Content:**
    ```json
    {
      "message": "No URL found"
    }
    ```

### `curl` Examples

**Shorten a URL:**
```bash
curl -X POST -H "Content-Type: application/json" -d '{"longUrl": "https://www.google.com"}' http://localhost:5000/api/shorten
```

**Access a shortened URL (will show a redirect):**
```bash
curl -i http://localhost:5000/your-short-code
```
