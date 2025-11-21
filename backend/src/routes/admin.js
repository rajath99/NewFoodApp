// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const admin = require('../middleware/admin');
// const User = require('../models/User');
// const Order = require('../models/Order');
// const Food = require('../models/FoodItem');

// import express from 'express';
// import { Router } from "express";


import express from "express";
const router = express.Router();

import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Food from '../models/FoodItem.js';

// list users
router.get('/users', auth, admin, async (req,res)=>{
  const users = await User.find().select('-password');
  res.json(users);
});

// accept or reject order
router.patch('/order/:id', auth, admin, async (req,res)=>{
  const { action } = req.body;
  const order = await Order.findById(req.params.id);
  if(!order) return res.status(404).json({ msg: 'Order not found' });
  if(action === 'accept') order.status = 'Accepted';
  if(action === 'reject') order.status = 'Rejected';
  if(action === 'out') order.status = 'OutForDelivery';
  if(action === 'deliver') order.status = 'Delivered';
  await order.save();
  res.json(order);
});

// manage item availability
router.patch('/food/:id/available', auth, admin, async (req,res)=>{
  const food = await Food.findById(req.params.id);
  if(!food) return res.status(404).json({ msg: 'Not found' });
  food.available = !!req.body.available;
  await food.save();
  res.json(food);
});

// add new item
router.post('/food', auth, admin, async (req,res)=>{
  const f = await Food.create(req.body);
  res.json(f);
});

export default router;
