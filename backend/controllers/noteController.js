import Note from "../models/Note.js";

// CREATE NOTE
export const createNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const note = await Note.create({
      title,
      content,
      tags,
      user: req.user._id,
    });

    res.status(201).json({
      message: "Note created successfully",
      note,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// GET ALL NOTES
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(notes);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// GET SINGLE NOTE
export const getSingleNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// UPDATE NOTE
export const updateNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        tags,
      },
      { new: true }
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note updated",
      updatedNote,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};

// DELETE NOTE
export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(
      req.params.id
    );

    if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error",
    });
  }
};