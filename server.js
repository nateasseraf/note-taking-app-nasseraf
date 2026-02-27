/**
 * Note-Taking App API
 * This server:
 * - connects to MongoDB
 * - keeps users logged in using sessions
 * - exposes REST API endpoints for authentication and notes
 * - serves the front-end from the "public" folder
 */

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

/**
 * connect-mongo sometimes exports the store under ".default"
 * This keeps it compatible with your installed version.
 */
const MongoStore = require("connect-mongo").default;

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI
        }),
        cookie: {
            httpOnly: true
        }
    })
);

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.get("/api/health", (req, res) => {
    res.json({ ok: true, message: "API is running" });
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err.message);
    });