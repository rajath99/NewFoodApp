// //const mongoose = require('mongoose');
// import mongoose from 'mongoose';
// const orderSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   items: [{ food: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' }, qty: Number, price: Number }],
//   total: { type: Number, required: true },
//   address: { type: String, required: true },
//   paymentMethod: { type: String, enum: ['UPI','COD','Card'], required: true },
//   paymentStatus: { type: String, enum: ['Pending','Paid','Failed'], default: 'Pending' },
//   status: { type: String, enum: ['Placed','Accepted','Preparing','OutForDelivery','Delivered','Rejected'], default: 'Placed' }
// }, { timestamps: true });
// module.exports = mongoose.model('Order', orderSchema);

// export default Order;


import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [
      {
        food: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' },
        qty: Number,
        price: Number
      }
    ],
    total: { type: Number, required: true },
    address: { type: String, required: true },
    paymentMethod: { type: String, enum: ['UPI', 'COD', 'Card'], required: true },
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    status: {
      type: String,
      enum: ['Placed', 'Accepted', 'Preparing', 'OutForDelivery', 'Delivered', 'Rejected'],
      default: 'Placed'
    }
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);

export default Order;
