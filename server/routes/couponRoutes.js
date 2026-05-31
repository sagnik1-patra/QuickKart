const express = require('express');
const router = express.Router();
const { createCoupon, getActiveCoupons, applyCoupon, deleteCoupon } = require('../controllers/couponController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('admin'), createCoupon);
router.get('/', getActiveCoupons);
router.post('/apply', protect, applyCoupon);
router.delete('/:id', protect, authorize('admin'), deleteCoupon);

module.exports = router;
