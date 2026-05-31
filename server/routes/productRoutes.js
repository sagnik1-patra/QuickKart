const express = require('express');
const router = express.Router();
const { addProduct, getProducts, getProductsByShop, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const cpUpload = upload.fields([
  { name: 'images', maxCount: 3 }
]);

router.post('/', protect, authorize('shop_owner', 'admin'), cpUpload, addProduct);
router.get('/', getProducts);
router.get('/shop/:shopId', getProductsByShop);
router.put('/:id', protect, authorize('shop_owner', 'admin'), cpUpload, updateProduct);
router.delete('/:id', protect, authorize('shop_owner', 'admin'), deleteProduct);

module.exports = router;
