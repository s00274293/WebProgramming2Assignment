import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { loginZSchema } from '../models/users';
import { validate } from '../middleware/validate.middleware';
import { registerZSchema } from '../models/users';
import { authenticateJWT } from '../middleware/auth.middleware';
 
const router = Router();
const authController = new AuthController();


router.post('/register', validate(registerZSchema), authController.register);
router.post('/login', validate(loginZSchema), authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', authenticateJWT, authController.me);

export default router;
