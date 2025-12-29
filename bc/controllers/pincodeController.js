const Pincode = require('../models/Pincode');

// Create new pincode
exports.createPincode = async (req, res) => {
    try {
        const { pincode, city, deliveryAvailable, deliveryDays } = req.body;

        // Check if all 4 fields are provided
        if (!pincode || !city || deliveryAvailable === undefined || !deliveryDays) {
            return res.status(400).json({
                success: false,
                message: 'All 4 fields are required: pincode, city, deliveryAvailable, deliveryDays'
            });
        }

        // Check if pincode already exists
        const existingPincode = await Pincode.findOne({ pincode });
        if (existingPincode) {
            return res.status(400).json({
                success: false,
                message: 'Pincode already exists'
            });
        }

        const newPincode = new Pincode({
            pincode,
            city,
            deliveryAvailable,
            deliveryDays
        });

        await newPincode.save();

        res.status(201).json({
            success: true,
            message: 'Pincode created successfully',
            data: newPincode
        });
    } catch (error) {
        console.error('Error creating pincode:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to create pincode'
        });
    }
};

// Get all pincodes
exports.getAllPincodes = async (req, res) => {
    try {
        const pincodes = await Pincode.find().sort({ pincode: 1 });
        
        res.status(200).json({
            success: true,
            count: pincodes.length,
            data: pincodes
        });
    } catch (error) {
        console.error('Error fetching pincodes:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch pincodes'
        });
    }
};

// Get single pincode
exports.getPincodeByCode = async (req, res) => {
    try {
        const pincode = await Pincode.findOne({ pincode: req.params.pincode });
        
        if (!pincode) {
            return res.status(404).json({
                success: false,
                message: 'Pincode not found'
            });
        }

        res.status(200).json({
            success: true,
            data: pincode
        });
    } catch (error) {
        console.error('Error fetching pincode:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch pincode'
        });
    }
};

// Update pincode
exports.updatePincode = async (req, res) => {
    try {
        const { pincode, city, deliveryAvailable, deliveryDays } = req.body;

        // Check if all 4 fields are provided
        if (!pincode || !city || deliveryAvailable === undefined || !deliveryDays) {
            return res.status(400).json({
                success: false,
                message: 'All 4 fields are required: pincode, city, deliveryAvailable, deliveryDays'
            });
        }

        const updatedPincode = await Pincode.findOneAndUpdate(
            { pincode: req.params.pincode },
            { pincode, city, deliveryAvailable, deliveryDays },
            { new: true, runValidators: true }
        );

        if (!updatedPincode) {
            return res.status(404).json({
                success: false,
                message: 'Pincode not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Pincode updated successfully',
            data: updatedPincode
        });
    } catch (error) {
        console.error('Error updating pincode:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to update pincode'
        });
    }
};

// Delete pincode
exports.deletePincode = async (req, res) => {
    try {
        const deletedPincode = await Pincode.findOneAndDelete({ pincode: req.params.pincode });

        if (!deletedPincode) {
            return res.status(404).json({
                success: false,
                message: 'Pincode not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Pincode deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting pincode:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete pincode'
        });
    }
};