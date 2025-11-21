// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// import express from 'express';
// import { router } from 'express';

import express from "express";
const router = express.Router();

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js'; 
import e from 'express';
// register
router.post('/register', async (req,res)=>{
  try{
    const { name,email,password } = req.body;
    const existing = await User.findOne({ email });
    if(existing) return res.status(400).json({ msg: 'Email exists' });
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password,salt);
    const user = await User.create({ name,email,password:hash });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

// login
router.post('/login', async (req,res)=>{
  try{
    const { email,password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ msg: 'Invalid creds' });
    const ok = await bcrypt.compare(password,user.password);
    if(!ok) return res.status(400).json({ msg: 'Invalid creds' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  }catch(err){ res.status(500).json({ msg: err.message }); }
});


export default router;
