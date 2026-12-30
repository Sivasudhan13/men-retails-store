import { Product } from '../models/Product.js';
import { getCategoriesForNiche } from '../config/categories.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function serializeProduct(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  const stockObj =
    obj.stock instanceof Map ? Object.fromEntries(obj.stock.entries()) : obj.stock || {};
  return {
    ...obj,
    stock: stockObj
  };
}

export const getProducts = asyncHandler(async (req, res) => {
  const {
    category,
    size,
    minPrice,
    maxPrice,
    search,
    deal,
    niche,
    sort = 'newest',
    page = 1,
    limit = 12
  } = req.query;

  const filter = {};

  if (niche && (!category || category === 'all')) {
    filter.niche = niche;
  }

  if (deal === 'true') {
    filter.dealLabel = { $ne: '' };
  }

  if (category && category !== 'all') {
    const categories = String(category)
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
    if (categories.length === 1) {
      filter.category = new RegExp(`^${escapeRegex(categories[0])}$`, 'i');
    } else if (categories.length > 1) {
      filter.category = {
        $in: categories.map((c) => new RegExp(`^${escapeRegex(c)}$`, 'i'))
      };
    }
  }

  if (size) {
    const sizes = String(size)
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    if (sizes.length > 0) {
      filter.$or = sizes.map((s) => ({
        [`stock.${s}`]: { $gt: 0 }
      }));
    }
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined && minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      filter.price.$gte = Number(minPrice);
    }
    if (maxPrice !== undefined && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      filter.price.$lte = Number(maxPrice);
    }
    if (Object.keys(filter.price).length === 0) {
      delete filter.price;
    }
  }

  if (search && String(search).trim()) {
    const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
    const searchCondition = [
      { name: regex },
      { description: regex },
      { category: regex },
      { tags: regex }
    ];
    if (filter.$or) {
      filter.$and = [{ $or: filter.$or }, { $or: searchCondition }];
      delete filter.$or;
    } else {
      filter.$or = searchCondition;
    }
  }

  const sortMap = {
    newest: { createdAt: -1 },
    price_asc: { price: 1, createdAt: -1 },
    price_desc: { price: -1, createdAt: -1 },
    popularity: { popularity: -1, featured: -1, createdAt: -1 }
  };
  const sortQuery = sortMap[sort] || sortMap.newest;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(48, Math.max(1, parseInt(limit, 10) || 12));
  const skip = (pageNum - 1) * limitNum;

  const [products, total, priceStats] = await Promise.all([
    Product.find(filter).sort(sortQuery).skip(skip).limit(limitNum),
    Product.countDocuments(filter),
    Product.aggregate([
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      }
    ])
  ]);

  res.json({
    success: true,
    products: products.map(serializeProduct),
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.max(1, Math.ceil(total / limitNum))
    },
    priceRange: {
      min: priceStats[0]?.minPrice ?? 0,
      max: priceStats[0]?.maxPrice ?? 10000
    }
  });
});

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = Math.min(16, Math.max(1, parseInt(req.query.limit, 10) || 8));
  const products = await Product.find({ featured: true })
    .sort({ popularity: -1, createdAt: -1 })
    .limit(limit);

  res.json({
    success: true,
    products: products.map(serializeProduct)
  });
});

export const getProductBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const product = await Product.findOne({ slug: slug.toLowerCase() });

  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id }
  })
    .sort({ featured: -1, popularity: -1 })
    .limit(4);

  res.json({
    success: true,
    product: serializeProduct(product),
    related: related.map(serializeProduct)
  });
});

export const getCategories = asyncHandler(async (req, res) => {
  const niche = req.query.niche || 'jerseys';
  const matchFilter = { niche };

  const counts = await Product.aggregate([
    { $match: matchFilter },
    { $group: { _id: '$category', count: { $sum: 1 } } }
  ]);

  const countMap = new Map(counts.map((c) => [c._id.toLowerCase(), c.count]));
  const baseCategories = getCategoriesForNiche(niche);

  const categories = baseCategories.map((cat) => ({
    ...cat,
    count: countMap.get(cat.name.toLowerCase()) || 0
  }));

  res.json({
    success: true,
    categories
  });
});
