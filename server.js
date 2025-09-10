// File: petverse-backend/server.js
import dotenv from 'dotenv';
import connectDB from './src/config/database.js';
import { app } from './src/app.js';

dotenv.config({
    path: './.env'
});

const PORT = process.env.PORT || 4000;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`🐾 Server is running at http://localhost:${PORT}`);
    });
})
.catch((err) => {
    console.error("MONGO DB connection failed !!! ", err);
});