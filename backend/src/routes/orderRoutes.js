import { Router } from 'express';
import { createOrder, getOrderByNumber } from '../controllers/orderController.js';
import { createOrderValidator } from '../validators/orderValidator.js';
import { validateRequest } from '../middleware/validate.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, createOrderValidator, validateRequest, createOrder);
router.get('/:orderNumber', getOrderByNumber);

export default router;
