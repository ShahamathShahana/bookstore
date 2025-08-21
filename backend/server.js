import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes)
app.use("api/books",bookRoutes)
app.use("api/orders",orderRoutes)

// db connection
mongoose.connect('mongodb+srv://seethichungath:shahamath7@cluster0.q3efh9h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>console.log("mongodb connected")).catch(error=>console.error(error))


const PORT = process.env.PORT||3001;
app.listen(PORT,()=>console.log('server running'))