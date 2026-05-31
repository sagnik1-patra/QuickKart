const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');
const Cart = require('../models/Cart');
const { getIO } = require('../services/socketService');

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  const { shopId, items, totalAmount, discountAmount, deliveryFee, payableAmount, paymentMethod, deliveryAddress } = req.body;

  try {
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in the order' });
    }

    // 1. Stock Check and Update
    for (const item of items) {
      const dbProduct = await Product.findById(item.productId);
      if (!dbProduct) {
        return res.status(404).json({ success: false, message: `Product ${item.name} not found` });
      }
      if (dbProduct.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${item.name}. Available: ${dbProduct.stock}` });
      }
    }

    // 2. Wallet Check and Deduction if selected
    const customer = await User.findById(req.user._id);
    if (paymentMethod === 'wallet') {
      if (customer.walletBalance < payableAmount) {
        return res.status(400).json({ success: false, message: 'Insufficient wallet balance' });
      }

      // Deduct balance
      customer.walletBalance -= payableAmount;
      await customer.save();

      // Create transaction record
      await Transaction.create({
        userId: customer._id,
        amount: payableAmount,
        type: 'debit',
        description: 'Payment for order check-out'
      });
    }

    // 3. Subtract Stocks from database
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    // 4. Create Order
    const order = await Order.create({
      customerId: req.user._id,
      shopId,
      items,
      totalAmount,
      discountAmount,
      deliveryFee,
      payableAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'wallet' ? 'paid' : 'pending',
      orderStatus: 'placed',
      deliveryAddress
    });

    // 5. Clear User Cart
    const cart = await Cart.findOne({ userId: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    // 6. Notify Shop Owner & create notifications
    const shop = await require('../models/Shop').findById(shopId);
    if (shop) {
      await Notification.create({
        userId: shop.ownerId,
        title: 'New Order Placed',
        message: `You have received a new order of ${payableAmount} Rs!`,
        type: 'order'
      });

      // Broadcast socket to Shop Owner
      const io = getIO();
      if (io) {
        io.to(shop.ownerId.toString()).emit('new_order', order);
      }
    }

    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get customer's orders
// @route   GET /api/orders/user
// @access  Private
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user._id })
      .populate('shopId', 'name address bannerUrl logoUrl')
      .populate('deliveryPartnerId', 'name phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get shop owner's orders
// @route   GET /api/orders/shop
// @access  Private (Shop Owner)
const getShopOrders = async (req, res) => {
  try {
    const shop = await require('../models/Shop').findOne({ ownerId: req.user._id });
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop details not found' });
    }

    const orders = await Order.find({ shopId: shop._id })
      .populate('customerId', 'name phone')
      .populate('deliveryPartnerId', 'name phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get active orders for delivery dashboard
// @route   GET /api/orders/delivery
// @access  Private (Delivery Partner)
const getDeliveryOrders = async (req, res) => {
  try {
    // Return orders that are either:
    // 1. Placed or Accepted (available to pick up)
    // 2. Assigned to this delivery partner & active (preparing, picked_up, out_for_delivery)
    const orders = await Order.find({
      $or: [
        { orderStatus: 'accepted' }, // Placed orders are accepted by shops, then looking for drivers
        { deliveryPartnerId: req.user._id, orderStatus: { $in: ['preparing', 'picked_up', 'out_for_delivery'] } }
      ]
    })
      .populate('shopId', 'name address location')
      .populate('customerId', 'name phone addresses')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private
const updateOrderStatus = async (req, res) => {
  const { status, deliveryPartnerId } = req.body;

  try {
    let order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Role updates validation checks...
    // 1. If delivering, let delivery partner claim order
    if (status === 'preparing' && req.user.role === 'delivery_partner') {
      order.deliveryPartnerId = req.user._id;
    } else if (deliveryPartnerId) {
      order.deliveryPartnerId = deliveryPartnerId;
    }

    order.orderStatus = status;
    order.timeline.push({ status, timestamp: new Date() });

    // Handle payment status on delivery
    if (status === 'delivered' && order.paymentMethod === 'cod') {
      order.paymentStatus = 'paid';
    }

    await order.save();

    // Trigger Notification for Customer
    await Notification.create({
      userId: order.customerId,
      title: 'Order Status Update',
      message: `Your order status has changed to: ${status}`,
      type: 'order'
    });

    // Notify delivery partner earnings
    if (status === 'delivered' && order.deliveryPartnerId) {
      const DeliveryPartner = require('../models/DeliveryPartner');
      const partner = await DeliveryPartner.findOne({ userId: order.deliveryPartnerId });
      if (partner) {
        partner.totalEarnings += 40; // 40 Rs per delivery mock fee
        partner.numDeliveries += 1;
        await partner.save();

        await Notification.create({
          userId: order.deliveryPartnerId,
          title: 'Earnings Credited',
          message: 'You have been credited 40 Rs for completing delivery!',
          type: 'wallet'
        });
      }
    }

    // Push real-time event through Socket.io
    const io = getIO();
    if (io) {
      io.to(order.customerId.toString()).emit('order_update', order);
      io.to('admin_room').emit('order_update', order);
      if (order.deliveryPartnerId) {
        io.to(order.deliveryPartnerId.toString()).emit('order_update', order);
      }
    }

    res.json({ success: true, message: `Order status set to ${status}`, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel order
// @route   POST /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.orderStatus === 'delivered' || order.orderStatus === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Order cannot be cancelled in current state' });
    }

    order.orderStatus = 'cancelled';
    order.timeline.push({ status: 'cancelled', timestamp: new Date() });
    
    // 1. Refund stocks back to store inventory
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity }
      });
    }

    // 2. Refund wallet credits if paid
    if (order.paymentMethod === 'wallet' && order.paymentStatus === 'paid') {
      const customer = await User.findById(order.customerId);
      if (customer) {
        customer.walletBalance += order.payableAmount;
        await customer.save();

        await Transaction.create({
          userId: customer._id,
          amount: order.payableAmount,
          type: 'credit',
          description: `Refund for cancelled order: #${order._id.toString().substring(18)}`
        });

        order.paymentStatus = 'refunded';
      }
    }

    await order.save();

    // Trigger updates
    const io = getIO();
    if (io) {
      io.to(order.customerId.toString()).emit('order_update', order);
    }

    res.json({ success: true, message: 'Order cancelled successfully', data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getShopOrders,
  getDeliveryOrders,
  updateOrderStatus,
  cancelOrder
};
