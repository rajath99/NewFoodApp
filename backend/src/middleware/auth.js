// // const jwt = require('jsonwebtoken');
// import jwt from 'jsonwebtoken';
// // const User = require('../models/User');
// import User from '../models/User.js';

// module.exports = async (req,res,next) => {
//   try{
//     const token = req.headers.authorization?.split(' ')[1];
//     if(!token) return res.status(401).json({ msg: 'No token' });
//     const payload = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(payload.id).select('-password');
//     next();
//   }catch(e){
//     return res.status(401).json({ msg: 'Invalid token' });
//   }
// };

// export default auth;





import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ msg: 'No token' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(payload.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ msg: 'User not found' });
    }

    next();
  } catch (e) {
    return res.status(401).json({ msg: 'Invalid token' });
  }
};

export default auth;
