import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactValidator } from '../validators/contactValidator.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post('/', contactValidator, validateRequest, submitContact);

export default router;
