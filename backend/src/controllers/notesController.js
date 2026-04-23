import Note from "../models/Note.js";

export const getAllNotes = async (_, res) => {
    try {
        const notes = await Note.find().sort({createdAt: 1})
        res.status(200).json(notes)
    } catch (error) {
        console.log("error in getAllNotes controller", error);
        res.status(500).json({message: "internal server error while getAllNotes controller"})
    }
}

export const getNoteById = async (req, res) => {
    try {
        const {id} = req.params;

        const note = await Note.findById(id)

        if(!note) return res.status(404).json({message: "note not found while getNoteById controller"})
    
        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({message: "internal server error while getNoteById controller"})
    }
}

export const createNote = async (req, res) => {
    try {
        const {title, content} = req.body;
        const note = new Note({title, content});

        const savedNote = await note.save();
        
        res.status(201).json(savedNote)
        
    } catch(error) {
        console.log("error in getAllNotes controller", error);
        res.status(500).json({message: "internal server error while createNote controller"})
    }
}

export const updateNote = async  (req, res) => {
    try {
        const {title, content} = req.body;
        const {id} = req.params;

        const updatedNote = await Note.findByIdAndUpdate(id, {title, content}, {new: true})

        if(!updateNote) return res.status(404).json({message: "note not found"})

        res.status(200).json(updatedNote)

    } catch (error) {
        console.log("error in getAllNotes controller", error);
        res.status(500).json({message: "internal server error while updateNote controller"})
    }
}

export const deleteNote = async (req, res) => {
    try {
        const {id} = req.params;

        const deletedNote = await Note.findByIdAndDelete(id)

        if(!deletedNote) return res.status(404).json({message: "note not found while deleteNote Controller"})
        
        res.status(200).json({message: "note deleted successfully"})
    } catch (error) {
        res.status(500).json({message: "internal server error while deleteNote Controller"})
    }
}