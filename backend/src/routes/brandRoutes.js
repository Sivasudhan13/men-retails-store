import { Router } from 'express';
import {
  getPublicBrandBySlug,
  listAdminBrands,
  createAdminBrand,
  updateAdminBrand,
  deleteAdminBrand
} from '../controllers/brandController.js';

const router = Router();

// Public storefront lookup by slug
router.get('/brands/:slug', getPublicBrandBySlug);

// Dedicated admin endpoints for managing shareable client demo brands
router.get('/admin/brands', listAdminBrands);
router.post('/admin/brands', createAdminBrand);
router.put('/admin/brands/:slug', updateAdminBrand);
router.delete('/admin/brands/:slug', deleteAdminBrand);

export default router;
