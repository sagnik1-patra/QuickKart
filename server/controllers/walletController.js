const User = require('../models/User');
const Transaction = require('../models/Transaction');

// @desc    Get wallet balance & transactions
// @route   GET /api/wallet
// @access  Private
const getWalletDetails = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('walletBalance');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const transactions = await Transaction.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        balance: user.walletBalance,
        transactions
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Top up wallet balance
// @route   POST /api/wallet/add
// @access  Private
const addMoney = async (req, res) => {
  const { amount } = req.body;

  try {
    const addAmt = parseFloat(amount);
    if (isNaN(addAmt) || addAmt <= 0) {
      return res.status(400).json({ success: false, message: 'Please provide a valid positive amount' });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.walletBalance += addAmt;
    await user.save();

    const transaction = await Transaction.create({
      userId: user._id,
      amount: addAmt,
      type: 'credit',
      description: 'Wallet top-up (simulated online checkout)'
    });

    res.json({
      success: true,
      message: `${addAmt} Rs added to your wallet successfully`,
      data: {
        balance: user.walletBalance,
        transaction
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getWalletDetails,
  addMoney
};
