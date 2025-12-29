const { default: mongoose } = require("mongoose");

// Product Schema (EXACT fields as specified)
const productSchema = new mongoose.Schema({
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
        enum: ['single', 'combo', 'gift']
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
    category: {
        type: String,
        required: true
    },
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
    inStock: {
        type: Boolean,
        default: true
    },
    allowCustomMessage: {
        type: Boolean,
        default: false
    },
    brifPrize: [{
       
    }],
    messageOnCard: {
        type: Boolean,
        default: true
    },
    tags: [String]
}, {
    timestamps: true
});

module.exports  = mongoose.model('Product', productSchema);