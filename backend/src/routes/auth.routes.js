import { Router } from 'express';
import { login, registro, perfil } from '../controllers/auth.controller.js';
import { verificarToken } from '../middlewares/verificarToken.js';
import { limiteIngreso } from '../middlewares/limites.js';

const router = Router();

router.post('/login', limiteIngreso, login);
router.post('/registro', limiteIngreso, registro);
router.get('/perfil', verificarToken, perfil);

export default router;
