// Get all combos


const express = require('express');
const Combo = require('../models/Combo');
const app = express.Router();

app.get('/', async (req, res) => {
    try {
        const combos = await Combo.find().sort({ id: 1 });
        res.json({
            success: true,
            count: combos.length,
            data: combos,
           combos
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch combos'
        });
    }
});

// Get single combo
app.get('/:id', async (req, res) => {
    try {
        const combo = await Combo.findOne({ id: req.params.id });
        if (!combo) {
            return res.status(404).json({
                success: false,
                message: 'Combo not found'
            });
        }
        res.json({
            success: true,
            data: combo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch combo'
        });
    }
});

// Create combo
app.post('/', async (req, res) => {
    try {
        const { id, name, type, price, originalPrice, description, items, 
                image, images, brifPrize, inStock, allowCustomMessage, 
                messageOnCard, category, discount, features } = req.body;

        // Check required fields
        if (!id || !name || !price || !originalPrice || !description || 
            !items || !Array.isArray(items) || items.length === 0 || !image || !category) {
            return res.status(400).json({
                success: false,
                message: 'Required fields: id, name, price, originalPrice, description, items (array), image, category'
            });
        }

        // Check if ID already exists
        const existingCombo = await Combo.findOne({ id });
        if (existingCombo) {
            return res.status(400).json({
                success: false,
                message: 'Combo ID already exists'
            });
        }

        const combo = new Combo({
            id,
            name,
            type: type || 'combo',
            price,
            originalPrice,
            description,
            items, // Array of product IDs
            image,
            images: images || [],
            brifPrize: brifPrize || [],
            inStock: inStock !== undefined ? inStock : true,
            allowCustomMessage: allowCustomMessage !== undefined ? allowCustomMessage : true,
            messageOnCard: messageOnCard !== undefined ? messageOnCard : true,
            category,
            discount: discount || 0,
            features: features || []
        });

        await combo.save();

        res.status(201).json({
            success: true,
            data: combo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update combo
app.put('/:id', async (req, res) => {
    try {
        const { name, price, originalPrice, description, items, 
                image, images, brifPrize, inStock, allowCustomMessage, 
                messageOnCard, category, discount, features } = req.body;

        const combo = await Combo.findOneAndUpdate(
            { id: req.params.id },
            {
                name,
                price,
                originalPrice,
                description,
                items, // Update product IDs array
                image,
                images: images || [],
                brifPrize: brifPrize || [],
                inStock,
                allowCustomMessage,
                messageOnCard,
                category,
                discount: discount || 0,
                features: features || []
            },
            { new: true, runValidators: true }
        );

        if (!combo) {
            return res.status(404).json({
                success: false,
                message: 'Combo not found'
            });
        }

        res.json({
            success: true,
            data: combo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Delete combo
app.delete('/:id', async (req, res) => {
    try {
        const combo = await Combo.findOneAndDelete({ id: req.params.id });
        if (!combo) {
            return res.status(404).json({
                success: false,
                message: 'Combo not found'
            });
        }
        res.json({
            success: true,
            message: 'Combo deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete combo'
        });
    }
});
module.exports = app;