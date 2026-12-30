import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 140
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: 2500
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative']
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
      index: true
    },
    niche: {
      type: String,
      enum: ['jerseys', 'ladies', 'mens', 'kids', 'family'],
      default: 'jerseys',
      index: true
    },
    images: {
      type: [String],
      default: []
    },
    availableSizes: {
      type: [String],
      default: []
    },
    stock: {
      type: Map,
      of: {
        type: Number,
        min: 0
      },
      default: {}
    },
    totalStock: {
      type: Number,
      default: 0,
      min: 0
    },
    featured: {
      type: Boolean,
      default: false,
      index: true
    },
    popularity: {
      type: Number,
      default: 0,
      index: true
    },
    tags: {
      type: [String],
      default: [],
      index: true
    },
    details: {
      type: [String],
      default: []
    },
    dealLabel: {
      type: String,
      trim: true,
      default: ''
    },
    isSample: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ name: 'text', description: 'text', category: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ createdAt: -1 });

productSchema.pre('validate', function syncStockFields(next) {
  if (this.stock && this.stock instanceof Map) {
    let sum = 0;
    const sizesWithStock = [];
    for (const [size, qty] of this.stock.entries()) {
      const safeQty = Math.max(0, Number(qty) || 0);
      this.stock.set(size, safeQty);
      sum += safeQty;
      if (safeQty > 0) {
        sizesWithStock.push(size);
      }
    }
    this.totalStock = sum;
    if (!this.availableSizes || this.availableSizes.length === 0) {
      this.availableSizes = Array.from(this.stock.keys());
    }
  }
  next();
});

productSchema.methods.getSizeStock = function getSizeStock(size) {
  if (!this.stock) return 0;
  if (this.stock instanceof Map) {
    return Number(this.stock.get(size) || 0);
  }
  return Number(this.stock[size] || 0);
};

export const Product = mongoose.model('Product', productSchema);
