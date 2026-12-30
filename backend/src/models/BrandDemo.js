import mongoose from 'mongoose';

const brandDemoSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Brand slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9_-]+$/, 'Slug can only contain lowercase letters, numbers, - and _']
    },
    brandName: {
      type: String,
      required: [true, 'Brand name is required'],
      trim: true,
      maxlength: 80
    },
    tagline: {
      type: String,
      trim: true,
      default: 'More Than A Game.'
    },
    niche: {
      type: String,
      enum: ['jerseys', 'ladies', 'mens', 'kids', 'family'],
      default: 'jerseys'
    },
    instagramHandle: {
      type: String,
      trim: true,
      default: '@white_house._'
    },
    instagramUrl: {
      type: String,
      trim: true,
      default: 'https://www.instagram.com/white_house._/'
    },
    phone: {
      type: String,
      trim: true,
      default: '919876543210'
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: 'concierge@whitehouse.example'
    },
    address: {
      type: String,
      trim: true,
      default: 'Online Studio & Dispatch'
    },
    location: {
      type: String,
      trim: true,
      default: 'India'
    }
  },
  {
    timestamps: true
  }
);

export const BrandDemo = mongoose.model('BrandDemo', brandDemoSchema);
