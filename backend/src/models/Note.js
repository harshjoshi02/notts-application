import mongoose, { mongo } from "mongoose";

// 1st create schema
// 2nd create model based of that schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    }
}, {timestamps: true})

const Note = new mongoose.model("Note", noteSchema);

export default Note;