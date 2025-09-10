import express from 'express';
import cors from 'cors';
import mainRouter from './api/v1/routes/index.routes.js';

const app = express();

// --- Global Middleware ---
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));


// ===============================================================
// ### NEW CODE TO RESOLVE THE ISSUE ###
// This new route will handle requests to the root URL
app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to the PetVerse API! It is running correctly.</h1>");
});
// ===============================================================


// --- API Routes ---
// Your actual API routes for login, register, etc.
app.use("/api/v1", mainRouter);


export { app };
