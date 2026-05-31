const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateQuantity, removeFromCart, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All cart routes require login

router.get('/', getCart);
router.post('/', addToCart);
router.put('/', updateQuantity);
router.delete('/:productId', removeFromCart);
router.post('/clear', clearCart);

module.exports = router;
