import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Product } from '../models/Product.js';
import { SAMPLE_PRODUCTS } from './sampleData.js';

async function seed() {
  try {
    await connectDB();
    await Product.deleteMany({ isSample: true });
    await Product.insertMany(SAMPLE_PRODUCTS);
    console.log(`Seeded ${SAMPLE_PRODUCTS.length} sample products.`);
  } catch (err) {
    console.error('Seed error:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
