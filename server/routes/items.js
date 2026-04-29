const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createItem,
  getItems,
  getItemById,
  deleteItem,
  markAsClaimed,
} = require('../controllers/itemController');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

router.get('/', auth, getItems);
router.post('/', auth, upload.single('image'), createItem);
router.get('/:id', auth, getItemById);
router.delete('/:id', auth, deleteItem);
router.patch('/:id/claim', auth, markAsClaimed);

module.exports = router;