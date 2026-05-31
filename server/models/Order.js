const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  unit: { type: String, required: true },
  quantity: { type: Number, required: true },
  image: { type: String }
});

const TimelineSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['placed', 'accepted', 'preparing', 'picked_up', 'out_for_delivery', 'delivered', 'cancelled'],
    required: true
  },
  timestamp: { type: Date, default: Date.now }
});

const OrderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Refers to the User model with role 'delivery_partner'
  items: [OrderItemSchema],
  totalAmount: { type: Number, required: true }, // Sum of items
  discountAmount: { type: Number, default: 0 }, // Discount from coupon
  deliveryFee: { type: Number, default: 30 }, // Delivery charge
  payableAmount: { type: Number, required: true }, // totalAmount - discountAmount + deliveryFee
  paymentMethod: {
    type: String,
    enum: ['wallet', 'cod', 'card'],
    default: 'cod'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  orderStatus: {
    type: String,
    enum: ['placed', 'accepted', 'preparing', 'picked_up', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'placed'
  },
  deliveryAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  deliveryEta: { type: Number, default: 25 }, // Estimated delivery time in minutes
  timeline: [TimelineSchema],
  createdAt: { type: Date, default: Date.now }
});

// Setup timeline triggers
OrderSchema.pre('save', function (next) {
  if (this.isNew) {
    this.timeline = [{ status: 'placed', timestamp: new Date() }];
  }
  next();
});

module.exports = mongoose.model('Order', OrderSchema);
