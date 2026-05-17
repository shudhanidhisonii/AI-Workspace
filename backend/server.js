import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import cors from "cors";



dotenv.config()
const app= express()
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use("/api/ai", aiRoutes);
const PORT= process.env.PORT || 3000
const MONGO_URI= process.env.MONGO_URI

try{
await mongoose.connect(MONGO_URI)
console.log("Database Connected")}
catch(e){
    console.log(e)
}

app.listen(PORT,()=>{
    console.log(`Server is running on Port ${PORT}`)
})