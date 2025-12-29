const Category = require('../models/Category');

// Create new category
exports.createCategory = async (req, res) => {
    try {
        const { name, slug } = req.body;

        // Check if both fields are provided
        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Both name and slug are required'
            });
        }

        // Check if slug already exists
        const existingCategory = await Category.findOne({ slug });
        if (existingCategory) {
            return res.status(400).json({
                success: false,
                message: 'Slug already exists'
            });
        }

        const newCategory = new Category({ name, slug });
        await newCategory.save();

        res.status(201).json({
            success: true,
            data: newCategory
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all categories
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        
        res.status(200).json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch categories'
        });
    }
};

// Get single category by ID
exports.getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        
        if (!category) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch category'
        });
    }
};

// Update category
exports.updateCategory = async (req, res) => {
    try {
        const { name, slug } = req.body;

        // Check if both fields are provided
        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Both name and slug are required'
            });
        }

        // Check if new slug already exists for other category
        const existingCategory = await Category.findOne({ 
            slug, 
            _id: { $ne: req.params.id } 
        });
        
        if (existingCategory) {
            return res.status(400).json({
                success: false,
                message: 'Slug already exists'
            });
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            { name, slug },
            { new: true, runValidators: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        res.status(200).json({
            success: true,
            data: updatedCategory
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete category
exports.deleteCategory = async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(req.params.id);

        if (!deletedCategory) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Category deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete category'
        });
    }
};