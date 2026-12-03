
const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MySQL Connection Pool
const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "password",
    database: "turning_point",
    port: 3310
});

// Verify MySQL connection
db.getConnection((err, connection) => {
    if (err) {
        console.error("MySQL connection error:", err.message);
        return;
    }

    console.log("Connected to MySQL successfully!");

    connection.release();
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Turning Point API!");
});

// About route
app.get("/about", (req, res) => {
    res.send("about");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
