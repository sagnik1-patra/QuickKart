const mongoose = require('mongoose');

const DeliveryPartnerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  vehicleType: {
    type: String,
    enum: ['bicycle', 'bike', 'scooter', 'walking'],
    default: 'bike'
  },
  vehicleNumber: { type: String, trim: true },
  status: {
    type: String,
    enum: ['available', 'active', 'offline'],
    default: 'offline'
  },
  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [77.5946, 12.9716] } // [longitude, latitude], defaults to Bengaluru
  },
  totalEarnings: { type: Number, default: 0 },
  rating: { type: Number, default: 5.0 },
  numDeliveries: { type: Number, default: 0 }
});

// Setup geospatial index
DeliveryPartnerSchema.index({ currentLocation: '2dsphere' });

module.exports = mongoose.model('DeliveryPartner', DeliveryPartnerSchema);
