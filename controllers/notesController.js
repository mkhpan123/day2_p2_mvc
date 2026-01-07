// controllers/notesController.js

const notes = []; // SAME array as before

function getAllNotes(req, res) {
    res.json(notes);
}

function getNoteById(req, res) {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid note id" });
    }

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
}

function createNote(req, res) {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        });
    }

    const newNote = {
        id: notes.length + 1,
        title,
        content
    };

    notes.push(newNote);
    res.status(201).json(newNote);
}

function updateNote(req, res) {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid note id" });
    }

    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    const { title, content } = req.body;

    if (title !== undefined && title === "") {
        return res.status(400).json({ message: "Title cannot be empty" });
    }

    if (content !== undefined && content === "") {
        return res.status(400).json({ message: "Content cannot be empty" });
    }

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    res.json(note);
}

function deleteNote(req, res) {
    const id = Number(req.params.id);

    const index = notes.findIndex(n => n.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Note not found" });
    }

    notes.splice(index, 1);
    res.json({ message: "Note deleted successfully" });
}

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};
