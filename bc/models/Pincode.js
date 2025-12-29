const mongoose = require('mongoose');

const pincodeSchema = new mongoose.Schema({
    pincode: {
        type: String,
        required: [true, 'Pincode is required'],
        unique: true,
        trim: true,
        match: [/^\d{6}$/, 'Please enter a valid 6-digit pincode']
    },
    city: {
        type: String,
        required: [true, 'City is required'],
        trim: true
    },
    deliveryAvailable: {
        type: Boolean,
        required: [true, 'Delivery availability is required'],
        default: true
    },
    deliveryDays: {
        type: mongoose.Schema.Types.Mixed,
        required: [true, 'Delivery days is required'],
       
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field on save
pincodeSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Pincode', pincodeSchema);