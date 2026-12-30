import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  const saved = await ContactMessage.create({
    name,
    email,
    phone: phone || '',
    subject: subject || 'General Enquiry',
    message
  });

  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out. Our team will respond shortly.',
    referenceId: saved._id
  });
});
