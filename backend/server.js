const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
    host: "db",
    user: "root",
    password: "root123",
    database: "notesdb"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
    } else {
        console.log("Database Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Docker Notes App Backend is Running");
});

app.get("/api/message", (req, res) => {
    res.json({
        message: "Hello from Docker Backend"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
