import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

export async function connectDB() {
  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 2500
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    if (env.nodeEnv === 'production') {
      throw err;
    }

    console.warn(
      'Local MongoDB not reachable on 27017. Starting embedded MongoDB for development...'
    );
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    console.log(`Embedded MongoDB connected: ${memUri}`);

    // Auto-seed 500-product dataset if collection is empty
    const { Product } = await import('../models/Product.js');
    const count = await Product.countDocuments();
    if (count === 0) {
      const { loadDatasetProducts } = await import('../utils/datasetLoader.js');
      const datasetProducts = loadDatasetProducts();
      if (datasetProducts.length > 0) {
        await Product.insertMany(datasetProducts, { ordered: false });
        console.log(`Auto-seeded ${datasetProducts.length} dataset products across all niches.`);
      } else {
        const { SAMPLE_PRODUCTS } = await import('../utils/sampleData.js');
        const { EXTRA_NICHE_PRODUCTS } = await import('../utils/nicheSampleData.js');
        const combined = [...SAMPLE_PRODUCTS, ...EXTRA_NICHE_PRODUCTS];
        await Product.insertMany(combined);
        console.log(`Auto-seeded ${combined.length} sample products.`);
      }
    }

    // Auto-seed saved client brand demos (persisted across restarts)
    const { BrandDemo } = await import('../models/BrandDemo.js');
    const brandCount = await BrandDemo.countDocuments();
    if (brandCount === 0) {
      const { loadSavedBrands } = await import('../utils/brandPersistence.js');
      const savedBrands = loadSavedBrands();
      await BrandDemo.insertMany(savedBrands);
      console.log(`Loaded ${savedBrands.length} saved brand demo(s).`);
    }
  }
}
