// c//onst mongoose = require('mongoose');
// import mongoose from 'mongoose';
// const reviewSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   food: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' },
//   rating: { type: Number, min: 1, max: 5 },
//   comment: { type: String }
// }, { timestamps: true });
// module.exports = mongoose.model('Review', reviewSchema);

// export default  Review;



import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    food: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' },
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String }
  },
  { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);

export default Review;
