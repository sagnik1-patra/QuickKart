const express = require('express');
const router = express.Router();
const { createShop, getNearbyShops, getShopById, updateShop, deleteShop } = require('../controllers/shopController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Multer multi-field upload configuration
const cpUpload = upload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'banner', maxCount: 1 }
]);

router.post('/', protect, authorize('shop_owner', 'admin'), createShop);
router.get('/nearby', getNearbyShops);
router.get('/:id', getShopById);
router.put('/:id', protect, authorize('shop_owner', 'admin'), cpUpload, updateShop);
router.delete('/:id', protect, authorize('shop_owner', 'admin'), deleteShop);

module.exports = router;
