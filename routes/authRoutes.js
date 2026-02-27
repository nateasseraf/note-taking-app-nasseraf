/**
 * Auth routes:
 * /api/auth/register
 * /api/auth/login
 * /api/auth/logout
 * /api/auth/me
 */

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.get("/me", authController.me);

module.exports = router;