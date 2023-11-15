const Users = require('../models/user')
module.exports = async(req, res, next)=>{
  try{
    const user = Users.findById(req.session.UserId)
    if(!user){
      res.redirect('/')
    }

  }catch(err){
    console.log(`can not be granted access`)
    res.redirect('/')
  }
  next()
}