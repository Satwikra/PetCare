import { Router } from 'express';
import { addPet, getUserPets } from '../controllers/pet.controller.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';



const router = Router();

// Secure these routes with the verifyJWT middleware
router.use(verifyJWT);

// When a POST request comes to /api/v1/pets/, it will be handled by addPet
// When a GET request comes to /api/v1/pets/, it will be handled by getUserPets
router.route("/").post(addPet).get(getUserPets);

export default router;