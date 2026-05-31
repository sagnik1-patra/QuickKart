const mongoose = require('mongoose');

const ShopSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  category: { type: String, required: true, default: 'Grocery' }, // e.g. Grocery, Vegetables, Dairy, Bakery
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true }
  },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  logoUrl: { type: String, default: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200' },
  bannerUrl: { type: String, default: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800' },
  isOpen: { type: Boolean, default: true },
  isApproved: { type: Boolean, default: false }, // Requires Admin approval
  createdAt: { type: Date, default: Date.now }
});

// Setup 2dsphere index for geolocation queries
ShopSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Shop', ShopSchema);
