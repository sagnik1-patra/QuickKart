const express = require('express');
const router = express.Router();
const { getWalletDetails, addMoney } = require('../controllers/walletController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All wallet routes require login

router.get('/', getWalletDetails);
router.post('/add', addMoney);

module.exports = router;
