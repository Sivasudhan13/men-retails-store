import { BrandDemo } from '../models/BrandDemo.js';
import { syncBrandsToFile } from '../utils/brandPersistence.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function normalizeSlug(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_-]/g, '');
}

export const getPublicBrandBySlug = asyncHandler(async (req, res) => {
  const slug = normalizeSlug(req.params.slug);
  const brand = await BrandDemo.findOne({ slug });
  if (!brand) {
    throw new ApiError(404, 'Brand demo not found');
  }
  res.json({ success: true, brand });
});

export const listAdminBrands = asyncHandler(async (_req, res) => {
  const brands = await BrandDemo.find().sort({ updatedAt: -1 });
  res.json({ success: true, brands });
});

export const createAdminBrand = asyncHandler(async (req, res) => {
  const {
    brandName,
    slug: rawSlug,
    tagline,
    niche,
    instagramHandle,
    instagramUrl,
    phone,
    email,
    address,
    location
  } = req.body;

  if (!brandName || !String(brandName).trim()) {
    throw new ApiError(400, 'Brand name is required');
  }

  const slug = normalizeSlug(rawSlug || brandName);
  if (!slug) {
    throw new ApiError(400, 'Valid slug is required');
  }

  const existing = await BrandDemo.findOne({ slug });
  if (existing) {
    throw new ApiError(409, `A brand with slug "${slug}" already exists`);
  }

  const brand = await BrandDemo.create({
    slug,
    brandName: String(brandName).trim(),
    tagline: tagline || 'More Than A Game.',
    niche: niche || 'jerseys',
    instagramHandle: instagramHandle || `@${slug}`,
    instagramUrl: instagramUrl || 'https://www.instagram.com/white_house._/',
    phone: phone || '',
    email: email || '',
    address: address || 'Online Studio & Dispatch',
    location: location || 'India'
  });

  await syncBrandsToFile(BrandDemo);

  res.status(201).json({ success: true, brand });
});

export const updateAdminBrand = asyncHandler(async (req, res) => {
  const slug = normalizeSlug(req.params.slug);
  const {
    brandName,
    tagline,
    niche,
    instagramHandle,
    instagramUrl,
    phone,
    email,
    address,
    location
  } = req.body;

  const updateFields = {
    ...(brandName !== undefined ? { brandName: String(brandName).trim() } : {}),
    ...(tagline !== undefined ? { tagline: String(tagline).trim() } : {}),
    ...(niche !== undefined ? { niche: String(niche).trim() } : {}),
    ...(instagramHandle !== undefined
      ? { instagramHandle: String(instagramHandle).trim() }
      : {}),
    ...(instagramUrl !== undefined ? { instagramUrl: String(instagramUrl).trim() } : {}),
    ...(phone !== undefined ? { phone: String(phone).trim() } : {}),
    ...(email !== undefined ? { email: String(email).trim() } : {}),
    ...(address !== undefined ? { address: String(address).trim() } : {}),
    ...(location !== undefined ? { location: String(location).trim() } : {})
  };

  const brand = await BrandDemo.findOneAndUpdate(
    { slug },
    {
      $set: updateFields,
      $setOnInsert: { slug }
    },
    { new: true, upsert: true, runValidators: true }
  );

  await syncBrandsToFile(BrandDemo);

  res.json({ success: true, brand });
});

export const deleteAdminBrand = asyncHandler(async (req, res) => {
  const slug = normalizeSlug(req.params.slug);
  const deleted = await BrandDemo.findOneAndDelete({ slug });
  if (!deleted) {
    throw new ApiError(404, 'Brand demo not found');
  }
  await syncBrandsToFile(BrandDemo);
  res.json({ success: true, message: 'Brand demo deleted' });
});
