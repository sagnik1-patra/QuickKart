const Shop = require('../models/Shop');
const User = require('../models/User');

// @desc    Register a new shop
// @route   POST /api/shops
// @access  Private (Shop Owner / Admin)
const createShop = async (req, res) => {
  const { name, description, category, street, city, state, zip, lat, lng } = req.body;

  try {
    const existingShop = await Shop.findOne({ ownerId: req.user._id });
    if (existingShop) {
      return res.status(400).json({ success: false, message: 'You already own a shop on this platform' });
    }

    const shop = await Shop.create({
      ownerId: req.user._id,
      name,
      description,
      category: category || 'Grocery',
      address: { street, city, state, zip },
      location: {
        type: 'Point',
        coordinates: [parseFloat(lng), parseFloat(lat)] // [longitude, latitude]
      },
      // Admin automatically gets approved shop; other owners require admin approval
      isApproved: req.user.role === 'admin'
    });

    res.status(201).json({
      success: true,
      message: req.user.role === 'admin' ? 'Shop created and approved' : 'Shop registered, pending admin approval',
      data: shop
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get nearby shops
// @route   GET /api/shops/nearby
// @access  Public
const getNearbyShops = async (req, res) => {
  const { lat, lng, radiusInKm = 10 } = req.query;

  try {
    let query = { isApproved: true };

    if (lat && lng) {
      // Hyperlocal search using Mongoose geospatial query
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radiusInKm) * 1000 // In meters (10km default)
        }
      };
    }

    const shops = await Shop.find(query).populate('ownerId', 'name phone');
    res.json({ success: true, count: shops.length, data: shops });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get shop by ID
// @route   GET /api/shops/:id
// @access  Public
const getShopById = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id).populate('ownerId', 'name phone');
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    // Fetch products belonging to this shop
    const Product = require('../models/Product');
    const products = await Product.find({ shopId: shop._id });

    res.json({
      success: true,
      data: {
        shop,
        products
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update shop details
// @route   PUT /api/shops/:id
// @access  Private (Shop Owner / Admin)
const updateShop = async (req, res) => {
  try {
    let shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    // Verify ownership
    if (shop.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this shop' });
    }

    const { name, description, category, isOpen, street, city, state, zip, lat, lng } = req.body;

    shop.name = name || shop.name;
    shop.description = description || shop.description;
    shop.category = category || shop.category;
    if (isOpen !== undefined) shop.isOpen = isOpen;

    if (street || city || state || zip) {
      shop.address = {
        street: street || shop.address.street,
        city: city || shop.address.city,
        state: state || shop.address.state,
        zip: zip || shop.address.zip
      };
    }

    if (lat && lng) {
      shop.location = {
        type: 'Point',
        coordinates: [parseFloat(lng), parseFloat(lat)]
      };
    }

    // Handle files if uploaded through Multer
    if (req.files) {
      if (req.files.logo) {
        shop.logoUrl = req.files.logo[0].path;
      }
      if (req.files.banner) {
        shop.bannerUrl = req.files.banner[0].path;
      }
    }

    await shop.save();
    res.json({ success: true, message: 'Shop details updated successfully', data: shop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete shop
// @route   DELETE /api/shops/:id
// @access  Private (Shop Owner / Admin)
const deleteShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    // Verify ownership
    if (shop.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this shop' });
    }

    await shop.deleteOne();
    res.json({ success: true, message: 'Shop deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createShop,
  getNearbyShops,
  getShopById,
  updateShop,
  deleteShop
};
