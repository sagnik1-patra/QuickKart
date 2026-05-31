const User = require('../models/User');
const Shop = require('../models/Shop');
const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get Platform Analytics
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getPlatformStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalShops = await Shop.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    // Calculate total platform revenue
    const revenueStats = await Order.aggregate([
      { $match: { orderStatus: 'delivered', paymentStatus: 'paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$payableAmount' } } }
    ]);
    const totalRevenue = revenueStats.length > 0 ? revenueStats[0].totalRevenue : 0;

    // Monthly orders & revenue trends for line chart
    const monthlyStats = await Order.aggregate([
      { $match: { orderStatus: { $ne: 'cancelled' } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          ordersCount: { $sum: 1 },
          salesAmount: { $sum: '$payableAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Order status ratios for pie chart
    const statusStats = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 }
        }
      }
    ]);

    // Top categories by order counts
    const categoryStats = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.category',
          count: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      success: true,
      data: {
        summary: {
          totalUsers,
          totalShops,
          totalProducts,
          totalOrders,
          totalRevenue
        },
        monthlyTrends: monthlyStats.map(item => ({
          month: item._id,
          orders: item.ordersCount,
          sales: item.salesAmount
        })),
        statusRatio: statusStats.map(item => ({
          status: item._id,
          count: item.count
        })),
        categorySales: categoryStats.map(item => ({
          category: item._id || 'Grocery',
          sales: item.count,
          revenue: item.revenue
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users (with role filter)
// @route   GET /api/admin/users
// @access  Private (Admin)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle user block/role (simplified manage)
// @route   PUT /api/admin/users/:id
// @access  Private (Admin)
const updateUserRole = async (req, res) => {
  const { role } = req.body;

  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.role = role || user.role;
    await user.save();

    res.json({ success: true, message: `User role updated to ${user.role}`, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all shops (approved & pending)
// @route   GET /api/admin/shops
// @access  Private (Admin)
const getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find().populate('ownerId', 'name email phone').sort({ createdAt: -1 });
    res.json({ success: true, count: shops.length, data: shops });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve/Reject Shop Registration
// @route   PUT /api/admin/shops/:id/approve
// @access  Private (Admin)
const approveShop = async (req, res) => {
  const { isApproved } = req.body;

  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    shop.isApproved = isApproved;
    await shop.save();

    // Trigger Notification for Shop Owner
    const Notification = require('../models/Notification');
    await Notification.create({
      userId: shop.ownerId,
      title: isApproved ? 'Shop Approved' : 'Shop Suspended',
      message: isApproved 
        ? `Congratulations! Your shop '${shop.name}' has been verified and is now live.` 
        : `Your shop '${shop.name}' status has been updated to suspended.`,
      type: 'system'
    });

    res.json({
      success: true,
      message: isApproved ? 'Shop approved successfully' : 'Shop status marked unapproved',
      data: shop
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getPlatformStats,
  getAllUsers,
  updateUserRole,
  getAllShops,
  approveShop
};
