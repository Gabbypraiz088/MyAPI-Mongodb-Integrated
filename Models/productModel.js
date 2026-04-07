const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
    name: {
        type: String,
        require: (true, "name is required")
    },
    quantity: {
        type: Number,
        require: true,
        default: 0
    },
    price: {
        type: Number,
        require: true,
        default: 0
    },
    ImageUrl: {
        type: String,
        require: true,
    },

},
    { timestamps: true

    });

module.exports = mongoose.model('Product', productSchema);