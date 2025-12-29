
const express = require('express');
const Product = require('../models/Product');
const app = express.Router();

app.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ id: 1 });
        res.json({
            success: true,
            count: products.length,
            data: products,
            products: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch products'
        });
    }
});

// Get single product
app.get('/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ id: req.params.id });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch product'
        });
    }
});

// Create product
app.post('/', async (req, res) => {
    console.log(req.body)
    try {
        const {   name, type, price, originalPrice, description, category, 
                image, images, inStock, allowCustomMessage, brifPrize, 
                messageOnCard, tags } = req.body;

        // Check required fields
        if ( !name || !type || !price || !originalPrice || !description || 
            !category || !image) {
            return res.status(400).json({
                success: false,
                message: 'Required fields: id, name, type, price, originalPrice, description, category, image'
            });
        }

    const lastProduct = await Product.findOne().sort({ id: -1 });

    let newId = 1;
    if (lastProduct && lastProduct.id) {
      newId = lastProduct.id + 1;
    }


        // Check if ID already exists
        const existingProduct = await Product.findOne({ id:newId });
        if (existingProduct) {
            return res.status(400).json({
                success: false,
                message: 'Product ID already exists'
            });
        }

        const product = new Product({
            id:newId,
            name,
            type,
            price,
            originalPrice,
            description,
            category, // Store as string name
            image,
            images: images || [],
            inStock: inStock !== undefined ? inStock : true,
            allowCustomMessage: allowCustomMessage !== undefined ? allowCustomMessage : false,
            brifPrize: brifPrize || [],
            messageOnCard: messageOnCard !== undefined ? messageOnCard : true,
            tags: tags || []
        });

        await product.save();

        res.status(201).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update product
app.put('/:id', async (req, res) => {
    try {
        const { name, type, price, originalPrice, description, category, 
                image, images, inStock, allowCustomMessage, brifPrize, 
                messageOnCard, tags } = req.body;

        const product = await Product.findOneAndUpdate(
            { id: req.params.id },
            {
                name,
                type,
                price,
                originalPrice,
                description,
                category, // Update as string name
                image,
                images: images || [],
                inStock,
                allowCustomMessage,
                brifPrize: brifPrize || [],
                messageOnCard,
                tags: tags || []
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete product
app.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({ id: req.params.id });
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete product'
        });
    }
});

module.exports = app;