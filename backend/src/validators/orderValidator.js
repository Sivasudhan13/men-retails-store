import { body } from 'express-validator';

export const createOrderValidator = [
  body('customerDetails.fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2, max: 120 })
    .withMessage('Full name must be between 2 and 120 characters'),
  body('customerDetails.email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),
  body('customerDetails.mobile')
    .trim()
    .notEmpty()
    .withMessage('Mobile number is required')
    .matches(/^[+\d\s()-]{7,20}$/)
    .withMessage('Please enter a valid mobile number'),
  body('customerDetails.address')
    .trim()
    .notEmpty()
    .withMessage('Street address is required')
    .isLength({ min: 5, max: 300 })
    .withMessage('Address must be at least 5 characters'),
  body('customerDetails.city')
    .trim()
    .notEmpty()
    .withMessage('City is required')
    .isLength({ max: 80 }),
  body('customerDetails.state')
    .trim()
    .notEmpty()
    .withMessage('State is required')
    .isLength({ max: 80 }),
  body('customerDetails.pinCode')
    .trim()
    .notEmpty()
    .withMessage('PIN code is required')
    .matches(/^[A-Za-z0-9\s-]{4,12}$/)
    .withMessage('Please enter a valid PIN / postal code'),
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one item is required to place an order'),
  body('items.*.productId')
    .notEmpty()
    .withMessage('Product ID is required')
    .isMongoId()
    .withMessage('Invalid product ID'),
  body('items.*.size')
    .trim()
    .notEmpty()
    .withMessage('Size is required'),
  body('items.*.quantity')
    .isInt({ min: 1, max: 20 })
    .withMessage('Quantity must be between 1 and 20'),
  body('paymentMethod')
    .optional()
    .isIn(['enquiry', 'whatsapp', 'online'])
    .withMessage('Invalid payment method'),
  body('notes')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];
