import mongoose from 'mongoose';

const DB_NAME = "petverse";

const connectDB = async () => {
    try {
        // This line combines "mongodb://127.0.0.1:27017" and "/petverse"
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("MONGODB connection FAILED: ", error);
        process.exit(1);
    }
}

export default connectDB;