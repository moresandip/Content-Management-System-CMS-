const mongoose = require('mongoose');

const BlockSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['header', 'paragraph', 'list', 'table', 'equation', 'hero', 'grid', 'tech_doc'],
    required: [true, 'Block type is required']
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Block data payload is required']
  },
  order: {
    type: Number,
    required: true,
    default: 0
  }
});

const PageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Page title is required'],
    trim: true
  },
  slug: {
    type: String,
    required: [true, 'Page slug is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  blocks: [BlockSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Page', PageSchema);
