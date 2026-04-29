const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { matchItem } = require('../controllers/matchController');

router.get('/:id', auth, matchItem);

module.exports = router;