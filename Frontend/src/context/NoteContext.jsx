import { createContext, useEffect, useState } from "react";
import axios from "../api/url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch all notes
  const getNotes = async () => {
    setLoading(true);
    try {
      const email = localStorage.getItem("email") || "";
      if (email) {
        const response = await axios.get(`/get-notes/${email}`);
        setNotes(response.data);
      }
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };
  console.log(notes);
  useEffect(async () => {
    await getNotes();
  }, []);

  // create a note
  const createNote = async (note) => {
    const res = await axios.post("/create-note", note);
    setNotes([res.data, ...notes]);
  };

  // update a note
  const updateNote = async (id, updateNote) => {
    const res = await axios.put(`/update-note/${id}`, updateNote);
    setNotes(notes.map((note) => (note._id === id ? res.data : note)));
  };

  // delete a note
  const deleteNote = async (id) => {
    await axios.delete(`/delete-note/${id}`);
    setNotes(notes.filter((note) => note._id !== id));
  };

  return (
    <NoteContext.Provider
      value={{ getNotes, notes, loading, createNote, updateNote, deleteNote }}
    >
      {children}
    </NoteContext.Provider>
  );
};
