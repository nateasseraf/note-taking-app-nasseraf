/**
 * Auth controller
 * Handles:
 * - register
 * - login
 * - logout
 * - me
 */

const bcrypt = require("bcrypt");
const User = require("../models/User");

function isValidEmail(email) {
    return typeof email === "string" && email.includes("@") && email.includes(".");
}

exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!isValidEmail(email)) {
            return res.status(400).json({ ok: false, message: "Invalid email." });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res
                .status(400)
                .json({ ok: false, message: "Password must be at least 6 characters." });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(409).json({ ok: false, message: "Email already in use." });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            email: email.toLowerCase(),
            passwordHash
        });

        req.session.userId = user._id;

        return res.status(201).json({
            ok: true,
            message: "Registered successfully.",
            user: { email: user.email }
        });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Server error during registration." });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!isValidEmail(email)) {
            return res.status(400).json({ ok: false, message: "Invalid email." });
        }

        if (typeof password !== "string" || password.length === 0) {
            return res.status(400).json({ ok: false, message: "Password required." });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ ok: false, message: "Invalid login." });
        }

        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            return res.status(401).json({ ok: false, message: "Invalid login." });
        }

        req.session.userId = user._id;

        return res.json({
            ok: true,
            message: "Logged in.",
            user: { email: user.email }
        });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Server error during login." });
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        return res.json({ ok: true, message: "Logged out." });
    });
};

exports.me = async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.json({ ok: true, user: null });
        }

        const user = await User.findById(req.session.userId).select("email");
        if (!user) {
            return res.json({ ok: true, user: null });
        }

        return res.json({ ok: true, user: { email: user.email } });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Server error." });
    }
};