import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATASET_DIR = path.resolve(__dirname, '../../data/dataset');

const VERIFIED_IMAGE_POOLS = {
  jerseys: [
    '/images/products/jersey-01.jpg',
    '/images/products/jersey-02.jpg',
    '/images/products/jersey-03.jpg',
    '/images/products/jersey-04.jpg',
    '/images/products/jersey-05.jpg',
    '/images/products/jersey-06.jpg',
    '/images/products/jersey-07.jpg',
    '/images/products/jersey-08.jpg',
    '/images/products/jersey-09.jpg',
    '/images/products/jersey-10.jpg',
    '/images/products/jersey-11.jpg',
    '/images/products/jersey-12.jpg',
    '/images/products/jersey-13.jpg'
  ],
  ladies: [
    '/images/ladies/ladies-01.jpg',
    '/images/ladies/ladies-02.jpg',
    '/images/ladies/ladies-03.jpg',
    '/images/ladies/ladies-04.jpg',
    '/images/ladies/ladies-05.jpg',
    '/images/ladies/ladies-06.jpg'
  ],
  mens: [
    '/images/mens/mens-01.jpg',
    '/images/mens/mens-02.jpg',
    '/images/mens/mens-05.jpg',
    '/images/mens/mens-06.jpg',
    '/images/mens/mens-08.jpg'
  ],
  kids: [
    '/images/kids/kids-01.jpg',
    '/images/kids/kids-02.jpg',
    '/images/kids/kids-03.jpg',
    '/images/kids/kids-06.jpg'
  ],
  family: [
    '/images/mens/mens-01.jpg',
    '/images/ladies/ladies-01.jpg',
    '/images/kids/kids-02.jpg',
    '/images/mens/mens-06.jpg',
    '/images/ladies/ladies-05.jpg',
    '/images/kids/kids-03.jpg',
    '/images/mens/mens-08.jpg',
    '/images/ladies/ladies-02.jpg',
    '/images/kids/kids-06.jpg'
  ]
};

const FILE_TO_NICHE = [
  { file: 'football_jerseys.json', niche: 'jerseys' },
  { file: 'ladies_fashion.json', niche: 'ladies' },
  { file: 'mens_fashion.json', niche: 'mens' },
  { file: 'kids_wear.json', niche: 'kids' },
  { file: 'family_store.json', niche: 'family' }
];

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function distributeStock(sizes = [], totalQty = 12) {
  const safeSizes = sizes.length > 0 ? sizes : ['M', 'L'];
  const perSize = Math.max(1, Math.floor((Number(totalQty) || 8) / safeSizes.length));
  const map = {};
  safeSizes.forEach((sz) => {
    map[sz] = perSize;
  });
  return map;
}

export function loadDatasetProducts() {
  const all = [];

  for (const { file, niche } of FILE_TO_NICHE) {
    const filePath = path.join(DATASET_DIR, file);
    if (!fs.existsSync(filePath)) continue;

    const payload = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const pool = VERIFIED_IMAGE_POOLS[niche] || VERIFIED_IMAGE_POOLS.jerseys;

    (payload.products || []).forEach((item, idx) => {
      const primaryImg = pool[idx % pool.length];
      const secondaryImg = pool[(idx + 1) % pool.length];
      const sizes =
        Array.isArray(item.sizes) && item.sizes.length > 0
          ? item.sizes
          : ['S', 'M', 'L', 'XL'];

      const dealLabels = ['Deal of the Day', 'Season Offer', 'Flash Deal', 'Archive Pick'];
      const dealLabel = idx % 4 === 0 ? dealLabels[(idx / 4) % dealLabels.length] : '';

      all.push({
        name: item.name,
        slug: `${slugify(item.product_id)}-${slugify(item.name)}`,
        description: item.description,
        price: Number(item.price_inr) || 999,
        category: item.subcategory || item.category,
        niche,
        images: [primaryImg, secondaryImg],
        availableSizes: sizes,
        stock: distributeStock(sizes, item.stock_quantity),
        featured: idx < 8,
        popularity: Math.max(1, 100 - idx),
        dealLabel,
        tags: [
          'sample',
          niche,
          slugify(item.subcategory || ''),
          ...(Array.isArray(item.colors) ? item.colors.map(slugify) : [])
        ].filter(Boolean),
        details: [
          `SKU: ${item.sku || item.product_id}`,
          item.colors?.length ? `Colors: ${item.colors.join(', ')}` : 'Standard finish',
          'Sample catalog specification — verify before publishing'
        ],
        isSample: true
      });
    });
  }

  return all;
}
