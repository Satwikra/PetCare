// File: petverse-backend/src/api/v1/controllers/user.controller.js
import { User } from '../models/user.model.js';

export const registerUser = async (req, res) => {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const existedUser = await User.findOne({ email });
        if (existedUser) {
            return res.status(409).json({ message: "User with this email already exists" });
        }
        const user = await User.create({ email, password, role });
        const createdUser = await User.findById(user._id).select("-password");
        return res.status(201).json({ message: "User registered successfully", user: createdUser });
    } catch (error) {
        return res.status(500).json({ message: "Server error during registration" });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.isPasswordCorrect(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const accessToken = user.generateAccessToken();
        const loggedInUser = await User.findById(user._id).select("-password");
        return res.status(200).json({ message: "Login successful", user: loggedInUser, accessToken });
    } catch (error) {
        return res.status(500).json({ message: "Server error during login" });
    }
};