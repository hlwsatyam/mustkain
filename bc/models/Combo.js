const { default: mongoose } = require("mongoose");

const comboSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        default: 'combo'
    },
    price: {
        type: Number,
        required: true,
        min: 1
    },
    originalPrice: {
        type: Number,
        required: true,
        min: 1
    },
    description: {
        type: String,
        required: true
    },
    items: [{
        type: Number, // Product IDs as numbers
        required: true
    }],
    image: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                return /^https?:\/\/.+/i.test(v);
            },
            message: 'Please provide a valid image URL'
        }
    },
    images: [{
        type: String,
        validate: {
            validator: function(v) {
                return /^https?:\/\/.+/i.test(v);
            },
            message: 'Please provide valid image URLs'
        }
    }],
    brifPrize: [{
        type: Object,
        validate: {
            validator: function(v) {
                return typeof v === 'object' && Object.keys(v).length === 1;
            },
            message: 'Each item must be an object with single key-value pair'
        }
    }],
    inStock: {
        type: Boolean,
        default: true
    },
    allowCustomMessage: {
        type: Boolean,
        default: true
    },
    messageOnCard: {
        type: Boolean,
        default: true
    },
    category: {
        type: String,
        required: true
    },
    discount: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    features: [String]
}, {
    timestamps: true
});

module.exports = mongoose.model('Combo', comboSchema);
