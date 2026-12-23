import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    subtitle: { type: String, required: true, trim: true, maxlength: 140 },
    category: {
      type: String,
      required: true,
      enum: [
        'Web Applications',
        'Mobile Applications',
        'AI & Machine Learning',
        'IoT & Automation',
        'Education Technology',
      ],
    },
    classification: {
      type: String,
      required: true,
      enum: ['Prototype', 'Academic Project', 'Internal Concept'],
      default: 'Internal Concept',
    },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    highlights: { type: [String], default: [] },
    stack: { type: [String], default: [] },
    image: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    yearTag: { type: String, default: 'New Build', maxlength: 40 },
    projectUrl: { type: String, default: '', maxlength: 500 },
    surface: { type: String, enum: ['dark', 'light'], default: 'dark' },
    isCustom: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
