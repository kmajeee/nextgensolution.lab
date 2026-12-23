import mongoose from 'mongoose';

const adminOtpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  hash: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 }, // MongoDB TTL auto-cleanup when expired
  },
  lastSentAt: {
    type: Date,
    required: true,
  },
  attempts: {
    type: Number,
    default: 0,
  },
});

export const AdminOtp = mongoose.models.AdminOtp || mongoose.model('AdminOtp', adminOtpSchema);
