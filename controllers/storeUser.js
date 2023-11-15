const { error } = require('console')
const User = require('../models/user')
const path = require('path')
module.exports = async(req, res)=>{
  try{
    await User.create(req.body)
    res.redirect('/')

  }catch(error){
    const validationErrors = Object.keys(error.errors).map(key=>error.errors[key].message)
    //req.session.validationErrors = validationErrors
    //temporalily storing errors in flash()
    req.flash('validationErrors', validationErrors)
    //persisting data in form
    req.flash('data', req.body)
    res.redirect('/auth/register')

  }
}