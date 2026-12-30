import { Router } from 'express';
import {
  getProducts,
  getFeaturedProducts,
  getProductBySlug,
  getCategories
} from '../controllers/productController.js';

const router = Router();

router.get('/products/featured', getFeaturedProducts);
router.get('/products/:slug', getProductBySlug);
router.get('/products', getProducts);
router.get('/categories', getCategories);

export default router;
