const Item = require('../models/Item');

// Simple keyword-based matching
exports.matchItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    const keywords = item.title.split(' ').concat(item.description.split(' '));
    const statusToMatch = item.status === 'Lost' ? 'Found' : 'Lost';
    const regexArr = keywords.map(k => new RegExp(k, 'i'));
    const matches = await Item.find({
      status: statusToMatch,
      $or: [
        { title: { $in: regexArr } },
        { description: { $in: regexArr } },
      ],
    }).limit(5);
    res.json(matches);
  } catch (err) {
    next(err);
  }
};