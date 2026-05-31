const express = require('express');
const router = express.Router();
const { getPlatformStats, getAllUsers, updateUserRole, getAllShops, approveShop } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('admin')); // All admin routes require admin role

router.get('/stats', getPlatformStats);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUserRole);
router.get('/shops', getAllShops);
router.put('/shops/:id/approve', approveShop);

module.exports = router;
