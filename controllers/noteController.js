/**
 * Note controller
 * CRUD for notes (Create, Read, Update, Delete)
 * Notes are always filtered by the logged-in user's id.
 */

const Note = require("../models/Note");

exports.getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.session.userId }).sort({ createdAt: -1 });
        return res.json({ ok: true, notes });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Could not fetch notes." });
    }
};

exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (typeof title !== "string" || title.trim().length === 0) {
            return res.status(400).json({ ok: false, message: "Title is required." });
        }

        if (typeof content !== "string" || content.trim().length === 0) {
            return res.status(400).json({ ok: false, message: "Content is required." });
        }

        const note = await Note.create({
            userId: req.session.userId,
            title: title.trim(),
            content: content.trim()
        });

        return res.status(201).json({ ok: true, note });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Could not create note." });
    }
};

exports.updateNote = async (req, res) => {
    try {
        const noteId = req.params.id;
        const { title, content } = req.body;

        if (typeof title !== "string" || title.trim().length === 0) {
            return res.status(400).json({ ok: false, message: "Title is required." });
        }

        if (typeof content !== "string" || content.trim().length === 0) {
            return res.status(400).json({ ok: false, message: "Content is required." });
        }

        const updated = await Note.findOneAndUpdate(
            { _id: noteId, userId: req.session.userId },
            { title: title.trim(), content: content.trim() },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({
                ok: false,
                message: "Note not found (or you do not have access)."
            });
        }

        return res.json({ ok: true, note: updated });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Could not update note." });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const noteId = req.params.id;

        const deleted = await Note.findOneAndDelete({
            _id: noteId,
            userId: req.session.userId
        });

        if (!deleted) {
            return res.status(404).json({
                ok: false,
                message: "Note not found (or you do not have access)."
            });
        }

        return res.json({ ok: true, message: "Note deleted." });
    } catch (err) {
        return res.status(500).json({ ok: false, message: "Could not delete note." });
    }
};