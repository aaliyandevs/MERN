import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import feedbackRoute from "./routes/feedbackRoutes.js";

const app = express();

dotenv.config();

connectDB();

app.use(express.json());
app.use(cors());
app.use(feedbackRoute);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})