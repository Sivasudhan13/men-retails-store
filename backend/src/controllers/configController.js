import { env } from '../config/env.js';

export function getPublicConfig(_req, res) {
  res.json({
    success: true,
    config: {
      currencyCode: env.currencyCode,
      currencySymbol: env.currencySymbol,
      shippingCharge: env.shippingCharge,
      freeShippingThreshold: env.freeShippingThreshold,
      onlinePaymentsEnabled: env.onlinePaymentsEnabled,
      whatsappOrderNumber: env.whatsappOrderNumber,
      contactEmail: env.contactEmail,
      instagramUrl: env.instagramUrl
    }
  });
}
