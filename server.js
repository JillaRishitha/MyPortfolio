require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.static(__dirname));
app.use(express.json());

const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

db.query("SELECT 1")
    .then(() => {
        console.log("Supabase Database Connected Successfully!");
    })
    .catch((err) => {
        console.log("Database connection failed:", err.message);
    });

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/api/portfolio", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM public.student ORDER BY id ASC LIMIT 1"
        );

        res.json(result.rows[0] || {});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
