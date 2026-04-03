import express from "express"
import { createNote, deleteNote, getNotes, updateNotes } from "../controller/note.controller.js"
// import authMiddleware from "../middleware/auth.middleware.js"

const router = express.Router()

router.post("/create-note",createNote)
router.get("/get-notes/:email", getNotes)
router.put("/update-note/:id",updateNotes)
router.delete("/delete-note/:id",deleteNote)

export default router
