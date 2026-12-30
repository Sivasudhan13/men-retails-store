import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateOrderNumber } from '../utils/orderNumber.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { customerDetails, items, paymentMethod = 'enquiry', notes = '' } = req.body;

  if (paymentMethod === 'online' && !env.onlinePaymentsEnabled) {
    throw new ApiError(
      400,
      'Online payment gateway is not configured yet. Please use Order Enquiry or WhatsApp ordering.'
    );
  }

  // Merge duplicate productId + size entries cleanly
  const mergedMap = new Map();
  for (const item of items) {
    const key = `${item.productId}::${item.size.trim().toUpperCase()}`;
    const existing = mergedMap.get(key);
    if (existing) {
      existing.quantity += Number(item.quantity);
    } else {
      mergedMap.set(key, {
        productId: item.productId,
        size: item.size.trim().toUpperCase(),
        quantity: Number(item.quantity)
      });
    }
  }
  const normalizedItems = Array.from(mergedMap.values());

  // Validate products & decrement inventory atomically with rollback on failure
  const reserved = [];
  const orderItems = [];

  try {
    for (const item of normalizedItems) {
      const stockKey = `stock.${item.size}`;
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: item.productId,
          [stockKey]: { $gte: item.quantity }
        },
        {
          $inc: {
            [stockKey]: -item.quantity,
            totalStock: -item.quantity,
            popularity: item.quantity
          }
        },
        { new: true }
      );

      if (!updatedProduct) {
        const exists = await Product.findById(item.productId);
        if (!exists) {
          throw new ApiError(404, 'One or more products in your cart could not be found');
        }
        const available = exists.getSizeStock(item.size);
        throw new ApiError(
          409,
          available === 0
            ? `${exists.name} (Size ${item.size}) is currently out of stock`
            : `Only ${available} unit(s) left for ${exists.name} (Size ${item.size})`
        );
      }

      reserved.push({
        productId: item.productId,
        size: item.size,
        quantity: item.quantity
      });

      orderItems.push({
        productId: updatedProduct._id,
        name: updatedProduct.name,
        slug: updatedProduct.slug,
        size: item.size,
        quantity: item.quantity,
        unitPrice: updatedProduct.price,
        image: updatedProduct.images?.[0] || ''
      });
    }

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );

    const shippingCharge =
      env.shippingCharge > 0 && subtotal < env.freeShippingThreshold
        ? env.shippingCharge
        : 0;
    const total = subtotal + shippingCharge;

    const orderNumber = generateOrderNumber();

    const order = await Order.create({
      orderNumber,
      userId: req.user?._id || null,
      customerDetails,
      items: orderItems,
      subtotal,
      shippingCharge,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === 'online' ? 'pending' : 'enquiry_received',
      orderStatus: 'pending',
      notes
    });

    res.status(201).json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        items: order.items,
        subtotal: order.subtotal,
        shippingCharge: order.shippingCharge,
        total: order.total,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt
      }
    });
  } catch (err) {
    // Rollback reserved inventory if any item or order creation fails
    await Promise.all(
      reserved.map((r) =>
        Product.updateOne(
          { _id: r.productId },
          {
            $inc: {
              [`stock.${r.size}`]: r.quantity,
              totalStock: r.quantity,
              popularity: -r.quantity
            }
          }
        )
      )
    );
    throw err;
  }
});

export const getOrderByNumber = asyncHandler(async (req, res) => {
  const { orderNumber } = req.params;
  const order = await Order.findOne({ orderNumber: orderNumber.toUpperCase() });

  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  // Never expose sensitive PII (street address, email, phone) on public lookup
  res.json({
    success: true,
    order: {
      orderNumber: order.orderNumber,
      items: order.items,
      subtotal: order.subtotal,
      shippingCharge: order.shippingCharge,
      total: order.total,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
      destination: {
        city: order.customerDetails.city,
        state: order.customerDetails.state
      },
      createdAt: order.createdAt
    }
  });
});
