import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    petName: { type: String, required: true },
    petType: { type: String, required: true },
    breed: { type: String },
    age: { type: Number },
    weight: { type: String },
    gender: { type: String },
    specialNotes: { type: String },
    photoUrl: { type: String } // For the pet's photo
}, { timestamps: true });

export const Pet = mongoose.model("Pet", petSchema);