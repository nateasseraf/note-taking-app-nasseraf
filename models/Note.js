/**
 * Note Model
 * Each note belongs to a specific user.
 */

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 60
        },
        content: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);