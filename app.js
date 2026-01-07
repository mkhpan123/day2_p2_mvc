// app.js

const express = require("express");
const app = express();

const notesRoutes = require("./routes/notesRoutes");

// middleware
app.use(express.json());

// logger middleware (your existing one)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// routes
app.use("/notes", notesRoutes);

// error-handling middleware (LAST)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
