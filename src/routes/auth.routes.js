import { Router } from 'express'
import { handleLogin, handleRefresh, handleRegister } from '../controllers/auth.controller.js';

const router = Router();

router.post('/login', handleLogin);

router.post('/register', handleRegister);

router.post('/refresh', handleRefresh);

export default router;