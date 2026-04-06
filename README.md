## Full-Stack Blog Platform (Next.js + Express)

This project is a complete, production-ready blog platform built with Next.js for the frontend and Express.js for the backend.

### Features

- Create, read, update, and delete blog posts.
- Markdown support for post content.
- View posts by category.
- Add comments to posts.
- Simple, clean UI built with Tailwind CSS.

### Project Structure

- `/client`: Contains the Next.js frontend application.
- `/server`: Contains the Express.js backend API.

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Backend Setup (Server)

1.  **Navigate to the server directory:**
    ```bash
    cd server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

    The backend will be running on `http://localhost:3001`.

### Frontend Setup (Client)

1.  **Navigate to the client directory:**
    ```bash
    cd client
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

    The frontend will be running on `http://localhost:3000`.

### How It Works

The Next.js frontend makes API calls to the `/api` endpoint. In the development environment, the `next.config.js` file is configured to proxy these requests to the Express backend running on `http://localhost:3001`. This allows for seamless communication between the frontend and backend without CORS issues.
