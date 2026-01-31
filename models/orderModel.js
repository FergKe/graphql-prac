import mongoose from 'mongoose';

const orderModel = mongoose.Schema({
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    }],
    total: {
        type: Number,
        required: true
    }
});

export default mongoose.model('Order', orderModel);