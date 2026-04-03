import Note from "../models/note.model.js";

export const createNote=async(req,res)=>{
    try{
        const{title,content, email}=req.body;
        if(!title || !content || !email){
            return res.status(400).json({message:"Title, email and content are required"});
        }
      const newNote=  new Note({title,content,email})
      await newNote.save();
      res.status(201).json(newNote)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}
export const getNotes=async(req,res)=>{
    try{
       const notes = await Note.find({email: req.params.email}).sort({createdAt:-1})
        res.status(200).json(notes)
    }
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
}

export const updateNotes=async(req,res)=>{
    try{
        const {title,content}=req.body;
       const updateNotes= await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true})
       if(!updateNotes){
            return res.status(404).json({message:"note not updated"})
       }
       res.status(200).json(updateNotes)
    }
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
}


export const deleteNote=async(req,res)=>{
    try {
        const deleteNote= await Note.findByIdAndDelete(req.params.id)
        if(!deleteNote){
            return res.status(404).json({message:"Note not found"})
        }
        res.status(200).json({message:"Note deleted successfully"})
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}
