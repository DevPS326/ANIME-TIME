# Chronofa Stream

This is a web application for streaming anime. It uses a React frontend and a Node.js backend to proxy video streams and avoid external redirects.

## Development

To run the application in development mode, you will need to have Node.js and npm installed.

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    cd server
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the `server` directory and add the following:

    ```
    PORT=3001
    ANIWATCH_API_BASE=http://localhost:4000
    ```

    You will need to run the `aniwatch-api` server separately on port 4000.

4.  **Run the development servers:**

    ```bash
    npm run dev
    ```

    This will start both the frontend and backend servers concurrently. The frontend will be available at `http://localhost:8080` and the backend at `http://localhost:3001`.

## Troubleshooting

*   **White screen on the frontend:**

    *   Check the browser's developer console for any error messages.
    *   Make sure you have installed the dependencies for both the root and the `server` directory.
    *   Make sure the backend server is running.

*   **m3u8 returns 403:**

    *   This means the `Referer` or `User-Agent` headers are not being correctly forwarded by the proxy. Check the `proxyService.ts` file to ensure the headers are being attached to the requests.

*   **CORS issues:**

    *   Ensure the frontend is only making requests to the backend server, not directly to the `aniwatch-api`.
    *   Make sure the `cors` middleware is correctly configured on the backend server.

*   **Redirects reappear:**

    *   Search the codebase for any direct external anchors (`<a>` tags with `href` pointing to external sites) or iframes and remove them.