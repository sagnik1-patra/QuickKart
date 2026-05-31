const Product = require('../models/Product');
const Shop = require('../models/Shop');
const Notification = require('../models/Notification');

// @desc    Add a product to shop
// @route   POST /api/products
// @access  Private (Shop Owner / Admin)
const addProduct = async (req, res) => {
  const { name, description, price, originalPrice, stock, category, unit } = req.body;

  try {
    // Find the shop owned by this user
    const shop = await Shop.findOne({ ownerId: req.user._id });
    if (!shop && req.user.role !== 'admin') {
      return res.status(400).json({ success: false, message: 'You must register a shop first to add products' });
    }

    const shopId = req.user.role === 'admin' ? req.body.shopId : shop._id;

    if (!shopId) {
      return res.status(400).json({ success: false, message: 'Shop ID is required' });
    }

    const imageUrls = [];
    if (req.files && req.files.images) {
      req.files.images.forEach(file => {
        imageUrls.push(file.path);
      });
    } else {
      // Premium default product image if not supplied
      imageUrls.push('https://images.unsplash.com/photo-1542838132-92c53300491e?w=500');
    }

    const product = await Product.create({
      shopId,
      name,
      description,
      price: parseFloat(price),
      originalPrice: parseFloat(originalPrice || price),
      stock: parseInt(stock || 0),
      category,
      unit,
      images: imageUrls
    });

    res.status(201).json({ success: true, message: 'Product added successfully', data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all products with filters & search
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  const { search, category, minPrice, maxPrice, shopId } = req.query;

  try {
    let query = {};

    if (shopId) {
      query.shopId = shopId;
    }

    if (category) {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    const products = await Product.find(query).populate('shopId', 'name isOpen');
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get products by shop ID
// @route   GET /api/products/shop/:shopId
// @access  Public
const getProductsByShop = async (req, res) => {
  try {
    const products = await Product.find({ shopId: req.params.shopId });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Shop Owner / Admin)
const updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Verify ownership
    const shop = await Shop.findById(product.shopId);
    if (shop.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to modify products of this shop' });
    }

    const { name, description, price, originalPrice, stock, category, unit, isAvailable } = req.body;

    product.name = name || product.name;
    product.description = description || product.description;
    product.category = category || product.category;
    product.unit = unit || product.unit;

    if (price !== undefined) product.price = parseFloat(price);
    if (originalPrice !== undefined) product.originalPrice = parseFloat(originalPrice);
    if (isAvailable !== undefined) product.isAvailable = isAvailable;

    if (stock !== undefined) {
      product.stock = parseInt(stock);
      // Low stock alarm trigger!
      if (product.stock < 5 && product.stock > 0) {
        await Notification.create({
          userId: shop.ownerId,
          title: 'Low Stock Alert',
          message: `Your product '${product.name}' is running low. Only ${product.stock} items remaining!`,
          type: 'stock'
        });
      } else if (product.stock === 0) {
        product.isAvailable = false;
        await Notification.create({
          userId: shop.ownerId,
          title: 'Out of Stock Alert',
          message: `Your product '${product.name}' is completely out of stock!`,
          type: 'stock'
        });
      }
    }

    if (req.files && req.files.images) {
      const imageUrls = [];
      req.files.images.forEach(file => {
        imageUrls.push(file.path);
      });
      product.images = imageUrls;
    }

    await product.save();
    res.json({ success: true, message: 'Product updated successfully', data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Shop Owner / Admin)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Verify ownership
    const shop = await Shop.findById(product.shopId);
    if (shop.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete products of this shop' });
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addProduct,
  getProducts,
  getProductsByShop,
  updateProduct,
  deleteProduct
};
