require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Built-in middleware for JSON parsing
app.use(express.json());

// 2. BONUS: Custom middleware to log requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next();
});

// 3. Serve static HTML page at '/'
app.use(express.static(path.join(__dirname, 'public')));

// 4. POST /user - Accepts {name, email} and handles 400 error for missing data
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Missing required data: name and email are required." });
    }

    res.send(`Hello, ${name}!`);
});

// 5. GET /user/:id - Dynamic route displaying user profile ID
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User ${userId} profile`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running smoothly on port ${PORT}`);
});