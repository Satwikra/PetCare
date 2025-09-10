import { Router } from 'express';
import userRouter from './user.routes.js';
import petRouter from './pet.routes.js'; // 1. Import pet router

const router = Router();

router.use('/users', userRouter);
router.use('/pets', petRouter); // 2. Use pet router

export default router;