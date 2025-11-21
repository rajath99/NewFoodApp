// const express = require('express');
// import express from 'express';

// import { Router } from "express";


import express from "express";
const router = express.Router();




// const auth = require('../middleware/auth');
// const Order = require('../models/Order');

import auth from '../middleware/auth.js';
import Order from '../models/Order.js';
// place order
router.post('/', auth, async (req,res)=>{
  try{
    const { items, total, address, paymentMethod } = req.body;
    const order = await Order.create({ user: req.user._id, items, total, address, paymentMethod });
    res.json(order);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

// get my orders
router.get('/me', auth, async (req,res)=>{
  const orders = await Order.find({ user: req.user._id }).populate('items.food');
  res.json(orders);
});

export default router;
