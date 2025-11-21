// // const express = require('express');
// import express from 'express';

// import  { Router } from "express";


import express from "express";
const router = express.Router();


// const Food = require('../models/FoodItem');
import Food from '../models/FoodItem.js';
// const Category = require('../models/Category');
import Category from '../models/Category.js';

// list categories
router.get('/categories', async (req,res)=>{
  const cats = await Category.find({});
  res.json(cats);
});

// list food items with filters
router.get('/', async (req,res)=>{
  const { category, isVeg } = req.query;
  const q = { available: true };
  if(category) q.category = category;
  if(isVeg !== undefined) q.isVeg = isVeg === 'true';
  const items = await Food.find(q).populate('category');
  res.json(items);
});

export default router;
