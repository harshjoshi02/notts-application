import express from "express";
import dotenv from  "dotenv"
import cors from "cors"

import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";


dotenv.config();
//console.log(process.env.MONGO_URI)

const app = express();

connectDB().then(() => {
    app.listen(5001, () => {
    console.log('server started on port: 5001')
    })
})

//middleware
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json());


app.use("/api/notes", notesRoutes)

