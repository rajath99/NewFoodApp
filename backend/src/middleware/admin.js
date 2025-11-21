// module.exports = (req,res,next) => {
//   if(!req.user?.isAdmin) return res.status(403).json({ msg: 'Admin only' });
//   next();
// };


// export default admin;




const admin = (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ msg: 'Admin only' });
  }
  next();
};

export default admin;
