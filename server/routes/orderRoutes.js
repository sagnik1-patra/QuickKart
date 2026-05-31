const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getShopOrders, getDeliveryOrders, updateOrderStatus, cancelOrder } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect); // All order routes require login

router.post('/', createOrder);
router.get('/user', getUserOrders);
router.get('/shop', authorize('shop_owner', 'admin'), getShopOrders);
router.get('/delivery', authorize('delivery_partner', 'admin'), getDeliveryOrders);
router.put('/:id/status', updateOrderStatus);
router.post('/:id/cancel', cancelOrder);

module.exports = router;
