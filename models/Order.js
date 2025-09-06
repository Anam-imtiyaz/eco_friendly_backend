import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'eco_users',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'eco_products',
      required: true
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'eco_users',
      required: true
    },
    title: String,
    price: Number,
    image: String,
    quantity: {
      type: Number,
      default: 1
    }
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  paymentMethod: {
    type: String,
    enum: ['cash_on_delivery', 'online_payment'],
    default: 'cash_on_delivery'
  }
}, {
  timestamps: true
});

export default mongoose.model('eco_orders', orderSchema);