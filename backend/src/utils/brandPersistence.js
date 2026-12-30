import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');
const BRANDS_FILE = path.join(DATA_DIR, 'brands.json');

export const DEFAULT_BRANDS = [
  {
    slug: 'white_house',
    brandName: 'WHITE HOUSE',
    tagline: 'More Than A Game.',
    niche: 'jerseys',
    instagramHandle: '@white_house._',
    instagramUrl: 'https://www.instagram.com/white_house._/',
    phone: '919876543210',
    email: 'concierge@whitehouse.example',
    address: 'Online Studio & Dispatch',
    location: 'India'
  }
];

export function loadSavedBrands() {
  try {
    if (!fs.existsSync(BRANDS_FILE)) {
      return DEFAULT_BRANDS;
    }
    const raw = fs.readFileSync(BRANDS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_BRANDS;
  } catch {
    return DEFAULT_BRANDS;
  }
}

export async function syncBrandsToFile(BrandDemoModel) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const all = await BrandDemoModel.find().lean();
    const cleaned = all.map(({ _id, __v, ...rest }) => rest);
    fs.writeFileSync(BRANDS_FILE, JSON.stringify(cleaned, null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only environments
  }
}
