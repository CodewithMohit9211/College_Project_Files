
// Import the built-in HTTP module
const http = require("http");

// Create an HTTP server
const server = http.createServer((req, res) => {

    // Set the response content type
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    // Handle the Home Page route
    if (req.url === "/" && req.method === "GET") {
        res.statusCode = 200;
        res.end("<h1>Welcome to Node.js Server!</h1>");
    }

    // Handle the About Page route
    else if (req.url === "/about" && req.method === "GET") {
        res.statusCode = 200;
        res.end("<h1>About Us</h1><p>This is our About Page.</p>");
    }

    // Handle the Content Page route
    else if (req.url === "/content" && req.method === "GET") {
        res.statusCode = 200;
        res.end(`
            <h1>Content Page</h1>
            <p>Welcome to our Content Page.</p>
            <p>My name is Mohit and I am a student of Computer Science.</p>
        `);
    }

    // Handle invalid routes
    else {
        res.statusCode = 404;
        res.end("<h1>404 - Page Not Found</h1>");
    }
});

// Start the server on port 3000
server.listen(3000, () => {
    console.log("HTTP Server is running...");
    console.log("Home Page: http://localhost:3000");
    console.log("About Page: http://localhost:3000/about");
    console.log("Content Page: http://localhost:3000/content");
});
