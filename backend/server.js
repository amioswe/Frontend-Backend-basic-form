const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// Form API
app.post("/api/register", (req, res) => {

    const { name, email, password } = req.body;

    console.log("Received Data:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);

    res.json({
        message: "Registration successful!",
        user: {
            name: name,
            email: email
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});