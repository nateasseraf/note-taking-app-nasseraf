/**
 * Note routes (protected):
 * /api/notes (GET, POST)
 * /api/notes/:id (PUT, DELETE)
 */

const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const noteController = require("../controllers/noteController");

// Everything below requires login
router.use(requireAuth);

router.get("/", noteController.getAllNotes);
router.post("/", noteController.createNote);
router.put("/:id", noteController.updateNote);
router.delete("/:id", noteController.deleteNote);

module.exports = router;