// File: petverse-backend/src/api/v1/routes/user.routes.js
import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/user.controller.js';

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;