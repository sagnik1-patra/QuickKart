const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'quickkart_secret_key_123';

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, phone, role, referredBy } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    // Base wallet starting balance
    let startWallet = 500; // Let's give all new users 500 Rs mock wallet credits!
    let referrerUser = null;

    if (referredBy) {
      referrerUser = await User.findOne({ referralCode: referredBy.trim().toUpperCase() });
      if (referrerUser) {
        startWallet += 100; // Extra 100 Rs for being referred!
      }
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: role || 'customer',
      walletBalance: startWallet,
      referredBy: referrerUser ? referrerUser.referralCode : undefined
    });

    if (user) {
      // If referred, credit referrer user too!
      if (referrerUser) {
        referrerUser.walletBalance += 150; // Give referrer 150 Rs!
        await referrerUser.save();

        // Create transaction history for referrer
        const Transaction = require('../models/Transaction');
        await Transaction.create({
          userId: referrerUser._id,
          amount: 150,
          type: 'credit',
          description: `Referral bonus for inviting ${user.name}`
        });

        // Create transaction history for referee
        await Transaction.create({
          userId: user._id,
          amount: 100,
          type: 'credit',
          description: `Referral sign-up bonus code: ${referredBy}`
        });
      }

      // Record base transaction for wallet pre-fund
      const Transaction = require('../models/Transaction');
      await Transaction.create({
        userId: user._id,
        amount: 500,
        type: 'credit',
        description: 'Welcome pre-funded wallet credits'
      });

      res.status(201).json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          walletBalance: user.walletBalance,
          referralCode: user.referralCode,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (user && (await user.comparePassword(password))) {
      res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          walletBalance: user.walletBalance,
          addresses: user.addresses,
          referralCode: user.referralCode,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json({ success: true, data: user });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add delivery address
// @route   POST /api/auth/address
// @access  Private
const addAddress = async (req, res) => {
  const { title, street, city, state, zip, lat, lng, isDefault } = req.body;

  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // If setting to default, clear previous defaults
    if (isDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses.push({ title, street, city, state, zip, lat, lng, isDefault });
    await user.save();

    res.json({ success: true, data: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete delivery address
// @route   DELETE /api/auth/address/:id
// @access  Private
const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.addresses = user.addresses.filter(addr => addr._id.toString() !== req.params.id);
    await user.save();

    res.json({ success: true, data: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  addAddress,
  deleteAddress
};
