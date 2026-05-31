const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  price: { type: Number, required: true }, // Current selling price
  originalPrice: { type: Number, required: true }, // MRP price before discounts
  stock: { type: Number, required: true, default: 0 },
  category: { type: String, required: true }, // e.g. Vegetables, Fruits, Dairy, Snacks, Meat
  images: [{ type: String }],
  unit: { type: String, required: true }, // e.g. 1 kg, 500 gm, 1 L, 1 packet, 1 piece
  isAvailable: { type: Boolean, default: true },
  rating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Auto-check availability based on stock level
ProductSchema.pre('save', function (next) {
  this.isAvailable = this.stock > 0;
  next();
});

module.exports = mongoose.model('Product', ProductSchema);
