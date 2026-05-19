import dotenv from "dotenv";
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import cors from 'cors';
import { errorHandler } from "./middlewares/error.middleware.js";
import projectRoutes from './routes/project.routes.js';
import taskRoutes from './routes/task.routes.js';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();


app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());         // ← parses JSON body
app.use(express.urlencoded({ extended: true })); // ← parses form data
app.use(cookieParser());

// routes
app.use("/api/auth", authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// error handler
app.use(errorHandler);

export default app;