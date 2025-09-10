import { Pet } from '../models/pet.model.js';

export const addPet = async (req, res) => {
    const { petName, petType, breed, age, weight, gender, specialNotes } = req.body;

    if (!petName || !petType) {
        return res.status(400).json({ message: "Pet name and type are required" });
    }

    try {
        const pet = await Pet.create({
            owner: req.user._id, // Comes from the auth middleware
            petName,
            petType,
            breed,
            age,
            weight,
            gender,
            specialNotes
        });
        return res.status(201).json({ message: "Pet added successfully", pet });
    } catch (error) {
        return res.status(500).json({ message: "Server error while adding pet" });
    }
};

export const getUserPets = async (req, res) => {
    try {
        const pets = await Pet.find({ owner: req.user._id });
        return res.status(200).json({ message: "Pets retrieved successfully", pets });
    } catch (error) {
        return res.status(500).json({ message: "Server error while retrieving pets" });
    }
};