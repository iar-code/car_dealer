const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// ✅ Serve HTML/CSS/JS files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Temporary in-memory users array (FIXED ERROR)
let users = [];

// Home route
app.get("/", (req, res) => {
  res.send("🚗 Car Dealer Server Running Successfully");
});

// =======================
// 🔐 LOGIN API
// =======================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM user WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: "DB error" });
    }

    if (results.length > 0) {
      return res.json({ success: true });
    } else {
      return res.json({ success: false });
    }
  });
});

// =======================
// 👤 USERS API (FIXED)
// =======================

// Get all users
app.get("/user", (req, res) => {
  res.json(users);
});

// Add user
app.post("/user", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
});

// =======================
// 👤 REGISTER (MYSQL)
// =======================
app.post("/register", (req, res) => {
  const { name, age, email, password, phone_no } = req.body;

  const sql = `
    INSERT INTO user (name, age, email, password, phone_no)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, age, email, password, phone_no], (err) => {
    if (err) {
      return res.status(500).send("Database error");
    }
    res.send("✅ User registered successfully");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});