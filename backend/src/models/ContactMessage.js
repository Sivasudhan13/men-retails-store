import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20,
      default: ''
    },
    subject: {
      type: String,
      trim: true,
      maxlength: 150,
      default: 'General Enquiry'
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

export const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);
