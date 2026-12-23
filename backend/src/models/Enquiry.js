import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 25,
    },
    organization: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
    service: {
      type: String,
      required: true,
      trim: true,
      enum: [
        'Website Development',
        'Mobile Application Development',
        'AI & Data Analytics',
        'Digital Marketing',
        'Social Media Management',
        'Content Creation',
        'College Management Software',
        'Academic Project Development',
        'Other',
      ],
    },
    budget: {
      type: String,
      trim: true,
      default: 'Prefer to discuss',
      maxlength: 80,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    referenceId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'archived'],
      default: 'new',
    },
    emailNotified: {
      type: Boolean,
      default: false,
    },
    sourceIpHash: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
