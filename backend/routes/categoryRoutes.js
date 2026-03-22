const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all categories
// @route   GET /api/categories
router.get('/', async (req, res) => {
    const categories = await Category.find({});
    res.json(categories);
});

// @desc    Create a category
// @route   POST /api/categories
router.post('/', protect, admin, async (req, res) => {
    const { name, description } = req.body;
    const categoryExists = await Category.findOne({ name });

    if (categoryExists) {
        res.status(400).json({ message: 'Category already exists' });
        return;
    }

    const category = await Category.create({ name, description });
    res.status(201).json(category);
});

// @desc    Delete a category
// @route   DELETE /api/categories/:id
router.delete('/:id', protect, admin, async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (category) {
        await category.deleteOne();
        res.json({ message: 'Category removed' });
    } else {
        res.status(404).json({ message: 'Category not found' });
    }
});

module.exports = router;
