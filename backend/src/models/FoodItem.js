// //const mongoose = require('mongoose');
// import mongoose from 'mongoose';
// const foodSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   description: { type: String },
//   price: { type: Number, required: true },
//   category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
//   isVeg: { type: Boolean, default: true },
//   available: { type: Boolean, default: true },
//   image: { type: String }
// }, { timestamps: true });
// module.exports = mongoose.model('FoodItem', foodSchema);


// export default FoodItem;


import mongoose from 'mongoose';

const foodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    image: { type: String },
    category: { type: String, required: true }
  },
  { timestamps: true }
);

const FoodItem = mongoose.model("FoodItem", foodItemSchema);

export default FoodItem;
