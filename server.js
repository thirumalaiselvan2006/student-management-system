const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "student_management",
    ssl: {
        minVersion: "TLSv1.2"
    }
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL Connected Successfully!");
    }
});

app.get("/", (req, res) => {
    res.send("Student Management API Running!");
});

app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.post("/students", (req, res) => {
    const { name, email, department } = req.body;

    db.query(
        "INSERT INTO students (name, email, department) VALUES (?, ?, ?)",
        [name, email, department],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({
                message: "Student added successfully",
                id: result.insertId
            });
        }
    );
});

app.put("/students/:id", (req, res) => {
    const { name, email, department } = req.body;

    db.query(
        "UPDATE students SET name=?, email=?, department=? WHERE id=?",
        [name, email, department, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Student updated successfully" });
        }
    );
});

app.delete("/students/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Student deleted successfully" });
        }
    );
});

app.listen(process.env.PORT || 5000, "0.0.0.0", () => {
    console.log("Server running on port " + (process.env.PORT || 5000));
});
