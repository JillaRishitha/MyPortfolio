require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.static(__dirname));
app.use(express.json());

// MySQL Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL Database Connected Successfully!");
    }
});

// Home Page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// Portfolio API
app.get("/api/portfolio", (req, res) => {
    db.query("SELECT * FROM student ORDER BY id ASC LIMIT 1", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results[0] || {});
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});