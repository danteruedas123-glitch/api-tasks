import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';

export const authRouter = Router();

authRouter.post('/register', authController.register.bind(authController));
authRouter.post('/login', authController.login.bind(authController));
authRouter.post('/logout', authMiddleware, authController.logout.bind(authController));
authRouter.get('/me', authMiddleware, authController.me.bind(authController));