const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAllUsers, getAllItems, deleteUser } = require('../controllers/adminController');

// Only admin can access these routes
const adminOnly = (req, res, next) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Admin only' });
  next();
};

router.get('/users', auth, adminOnly, getAllUsers);
router.get('/items', auth, adminOnly, getAllItems);
router.delete('/users/:id', auth, adminOnly, deleteUser);

module.exports = router;