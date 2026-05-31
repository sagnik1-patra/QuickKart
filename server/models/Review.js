const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // Optional, can review the shop itself
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now }
});

// Compound unique constraint: one user can review a product or a shop only once
ReviewSchema.index({ userId: 1, shopId: 1, productId: 1 }, { unique: true });

module.exports = mongoose.model('Review', ReviewSchema);
