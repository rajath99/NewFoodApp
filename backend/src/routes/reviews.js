// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const Review = require('../models/Review');

// import express from 'express';
// import { Router } from "express";

import express from "express";
const router = express.Router();

import auth from '../middleware/auth.js';
import Review from '../models/Review.js';
router.post('/', auth, async (req,res)=>{
  const { food, rating, comment } = req.body;
  const existing = await Review.findOne({ user: req.user._id, food });
  if(existing) return res.status(400).json({ msg: 'Already reviewed' });
  const review = await Review.create({ user: req.user._id, food, rating, comment });
  res.json(review);
});

router.get('/food/:foodId', async (req,res)=>{
  const reviews = await Review.find({ food: req.params.foodId }).populate('user','name');
  res.json(reviews);
});



export default router;
