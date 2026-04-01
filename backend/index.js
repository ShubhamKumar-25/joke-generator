
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// Default Route (Health Check)
app.get('/', (req, res) => {
    res.send("Backend is Running perfectly!");
});

// Main Route: Joke fetch karne ke liye
app.get('/get-joke', async (req, res) => {
    try {
        // Ek free public API use kar rahe hain
        const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch joke" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is live on port ${PORT}`);
});