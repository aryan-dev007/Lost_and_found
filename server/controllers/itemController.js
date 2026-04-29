const Item = require('../models/Item');
const User = require('../models/User');
const path = require('path');

exports.createItem = async (req, res, next) => {
  try {
    const { title, description, category, location, date, status } = req.body;
    const image = req.file ? req.file.filename : '';
    const item = new Item({
      title,
      description,
      category,
      location,
      date,
      image,
      status,
      userId: req.user.id,
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

exports.getItems = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    let filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate('userId', 'username email');
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (item.userId.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    await item.remove();
    res.json({ message: 'Item deleted' });
  } catch (err) {
    next(err);
  }
};

exports.markAsClaimed = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (item.userId.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    item.status = 'Claimed';
    await item.save();
    res.json({ message: 'Item marked as claimed' });
  } catch (err) {
    next(err);
  }
};