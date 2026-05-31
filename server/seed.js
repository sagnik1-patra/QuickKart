const mongoose = require('mongoose');
const User = require('./models/User');
const Shop = require('./models/Shop');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Coupon = require('./models/Coupon');
const DeliveryPartner = require('./models/DeliveryPartner');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.017/quickkart';

const seedDatabase = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('DB Connected. Purging existing collections...');

    // Clear old data
    await User.deleteMany();
    await Shop.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Coupon.deleteMany();
    await DeliveryPartner.deleteMany();
    
    // Import transaction model to wipe transactions and notifications
    try {
      await mongoose.connection.collection('transactions').deleteMany();
      await mongoose.connection.collection('notifications').deleteMany();
      await mongoose.connection.collection('carts').deleteMany();
      await mongoose.connection.collection('orders').deleteMany();
    } catch (e) {
      // Collections might not exist yet
    }

    console.log('Collections cleared. Inserting User Roles...');

    // 1. Create Core Users
    // Password will be auto-hashed by pre-save User hook
    const adminUser = await User.create({
      name: 'System Administrator',
      email: 'admin@quickkart.com',
      password: 'admin123',
      phone: '9988776655',
      role: 'admin',
      walletBalance: 1000
    });

    const shopOwner = await User.create({
      name: 'Rajesh Kirana Store Owner',
      email: 'owner@quickkart.com',
      password: 'owner123',
      phone: '8877665544',
      role: 'shop_owner',
      walletBalance: 200
    });

    const deliveryPartnerUser = await User.create({
      name: 'Amit Kumar Delivery Driver',
      email: 'driver@quickkart.com',
      password: 'driver123',
      phone: '7766554433',
      role: 'delivery_partner',
      walletBalance: 100
    });

    const customerUser = await User.create({
      name: 'Sneha Roy Customer',
      email: 'customer@quickkart.com',
      password: 'customer123',
      phone: '9876543210',
      role: 'customer',
      walletBalance: 600, // Pre-funded with 600 Rs wallet credits!
      addresses: [
        {
          title: 'Home Address',
          street: '12th Main Rd, Sector 6, HSR Layout',
          city: 'Bengaluru',
          state: 'Karnataka',
          zip: '560102',
          lat: 12.9141,
          lng: 77.6413,
          isDefault: true
        }
      ]
    });

    console.log('Users created. Inserting Categories...');

    // 2. Create Categories
    const categoriesData = [
      { name: 'Fruits & Vegetables', iconUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100' },
      { name: 'Dairy & Bread', iconUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=100' },
      { name: 'Munchies & Snacks', iconUrl: 'https://images.unsplash.com/photo-1599490659213-e2b9527ab087?w=100' },
      { name: 'Cold Drinks & Juices', iconUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=100' },
      { name: 'Instant Food', iconUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=100' }
    ];
    await Category.insertMany(categoriesData);

    console.log('Categories created. Inserting Shops...');

    // 3. Create Shop Owner Shop
    const shop = await Shop.create({
      ownerId: shopOwner._id,
      name: 'FreshMart Kirana Store',
      description: 'Your one-stop shop for fresh fruits, vegetables, bread, dairy, and instant foods delivered in 15 mins!',
      category: 'Grocery',
      address: {
        street: '17th Cross Rd, HSR Layout, Sector 3',
        city: 'Bengaluru',
        state: 'Karnataka',
        zip: '560102'
      },
      location: {
        type: 'Point',
        coordinates: [77.6321, 12.9110] // Close to Sneha Roy's home address coordinates (Hyperlocal!)
      },
      rating: 4.8,
      numReviews: 24,
      logoUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200',
      bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
      isOpen: true,
      isApproved: true // Pre-approved for instant demo play!
    });

    console.log('Shop created. Inserting Catalog Products...');

    // 4. Create Products
    const productsData = [
      {
        shopId: shop._id,
        name: 'Fresh Red Tomatoes',
        description: 'Naturally grown farm-fresh organic red tomatoes. Perfect for curries, salads, and purée.',
        price: 38,
        originalPrice: 60,
        stock: 45,
        category: 'Fruits & Vegetables',
        unit: '1 kg',
        images: ['https://images.unsplash.com/photo-1595855759920-86582396756a?w=500']
      },
      {
        shopId: shop._id,
        name: 'Organic Bananas (Robusta)',
        description: 'Sweet, energy-rich, premium grade ripe Robusta bananas directly from farms.',
        price: 49,
        originalPrice: 70,
        stock: 20,
        category: 'Fruits & Vegetables',
        unit: '1 dozen',
        images: ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500']
      },
      {
        shopId: shop._id,
        name: 'Toned Fresh Milk (Aml)',
        description: 'Pasteurized toned fresh milk with vitamins A & D. Pre-boiled and ready to consume.',
        price: 28,
        originalPrice: 32,
        stock: 60,
        category: 'Dairy & Bread',
        unit: '500 ml',
        images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500']
      },
      {
        shopId: shop._id,
        name: 'Salted Butter (Aml)',
        description: 'Classic salted butter. Creamy, delicious spread for hot toasts, baking, and pan-sears.',
        price: 52,
        originalPrice: 56,
        stock: 18,
        category: 'Dairy & Bread',
        unit: '100 gm',
        images: ['https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500']
      },
      {
        shopId: shop._id,
        name: 'Chocolate Chip Cookies (Delight)',
        description: 'Delicious chocolate chunk loaded crunch baked cookies. Low stock alert demonstration!',
        price: 90,
        originalPrice: 120,
        stock: 3, // LOW STOCK (Under 5) - Triggering low stock notification
        category: 'Munchies & Snacks',
        unit: '1 packet',
        images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500']
      },
      {
        shopId: shop._id,
        name: 'Spicy Potato Chips (Crunch)',
        description: 'Crinkled hot chilli pepper potato chips. Great snacks for evening cravings.',
        price: 20,
        originalPrice: 25,
        stock: 120,
        category: 'Munchies & Snacks',
        unit: '1 packet',
        images: ['https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500']
      },
      {
        shopId: shop._id,
        name: 'Sparkling Orange Cola Soda',
        description: 'Chilled sparkling carbonated orange juice drink. Best enjoyed cold!',
        price: 35,
        originalPrice: 40,
        stock: 30,
        category: 'Cold Drinks & Juices',
        unit: '250 ml',
        images: ['https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500']
      },
      {
        shopId: shop._id,
        name: '2-Min Spicy Instant Noodles',
        description: 'Quick easy noodles with tastemaker spices. Ready in just two minutes!',
        price: 14,
        originalPrice: 18,
        stock: 90,
        category: 'Instant Food',
        unit: '70 gm',
        images: ['https://images.unsplash.com/photo-1612966608967-34336b44ddac?w=500']
      }
    ];

    await Product.insertMany(productsData);

    console.log('Products created. Inserting Delivery Driver profile...');

    // 5. Create Delivery Driver Profile
    await DeliveryPartner.create({
      userId: deliveryPartnerUser._id,
      vehicleType: 'bike',
      vehicleNumber: 'KA-05-EX-4321',
      status: 'available',
      currentLocation: {
        type: 'Point',
        coordinates: [77.6350, 12.9125] // Close to shop & customer
      },
      totalEarnings: 120,
      rating: 4.9,
      numDeliveries: 3
    });

    console.log('Driver profile created. Inserting Promo Coupons...');

    // 6. Create active coupons
    const couponsData = [
      {
        code: 'QKSTART',
        discountType: 'flat',
        discountValue: 100,
        minOrderValue: 400,
        expiryDate: new Date('2027-12-31'),
        description: 'Flat 100 Rs discount on orders of 400 Rs or above. Perfect starting bonus!'
      },
      {
        code: 'ZEPTO50',
        discountType: 'percentage',
        discountValue: 50,
        minOrderValue: 150,
        maxDiscountAmount: 120,
        expiryDate: new Date('2027-12-31'),
        description: '50% off up to 120 Rs on checkout carts above 150 Rs!'
      },
      {
        code: 'FREE40',
        discountType: 'flat',
        discountValue: 40,
        minOrderValue: 200,
        expiryDate: new Date('2027-12-31'),
        description: 'Get Flat 40 Rs off on your cart when shopping above 200 Rs!'
      }
    ];
    await Coupon.insertMany(couponsData);

    console.log('Database Seeding finished successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding crashed with error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
