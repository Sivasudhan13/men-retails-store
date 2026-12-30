import { Wishlist } from '../models/Wishlist.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function serializeProduct(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  const stockObj =
    obj.stock instanceof Map ? Object.fromEntries(obj.stock.entries()) : obj.stock || {};
  return {
    ...obj,
    stock: stockObj
  };
}

export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ userId: req.user._id }).populate('products');
  const products = (wishlist?.products || []).filter(Boolean).map(serializeProduct);

  res.json({
    success: true,
    products
  });
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    throw new ApiError(400, 'productId is required');
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  const wishlist = await Wishlist.findOneAndUpdate(
    { userId: req.user._id },
    { $addToSet: { products: product._id } },
    { upsert: true, new: true }
  ).populate('products');

  res.status(200).json({
    success: true,
    products: (wishlist?.products || []).filter(Boolean).map(serializeProduct)
  });
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const wishlist = await Wishlist.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { products: productId } },
    { new: true }
  ).populate('products');

  res.json({
    success: true,
    products: (wishlist?.products || []).filter(Boolean).map(serializeProduct)
  });
});
