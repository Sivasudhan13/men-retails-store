import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/white_house_store',
  jwtSecret: process.env.JWT_SECRET || 'dev_insecure_change_in_production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  currencyCode: process.env.CURRENCY_CODE || 'INR',
  currencySymbol: process.env.CURRENCY_SYMBOL || '₹',
  shippingCharge: Number(process.env.SHIPPING_CHARGE) || 0,
  freeShippingThreshold: Number(process.env.FREE_SHIPPING_THRESHOLD) || 2999,
  onlinePaymentsEnabled: process.env.ONLINE_PAYMENTS_ENABLED === 'true',
  whatsappOrderNumber: process.env.WHATSAPP_ORDER_NUMBER || '',
  contactEmail: process.env.CONTACT_EMAIL || 'concierge@whitehouse.example',
  instagramUrl: process.env.INSTAGRAM_URL || 'https://www.instagram.com/white_house._/'
};
