const mongoose = require('mongoose');

const CouponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  discountType: {
    type: String,
    enum: ['percentage', 'flat'],
    required: true
  },
  discountValue: { type: Number, required: true }, // percentage (e.g. 10%) or flat amount (e.g. 50 Rs)
  minOrderValue: { type: Number, default: 0 }, // Minimum amount needed to apply coupon
  maxDiscountAmount: { type: Number }, // Max discount cap for percentage discount type
  expiryDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  description: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Coupon', CouponSchema);
