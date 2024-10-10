const {body, validationResult} = require('express-validator')

module.exports = [
  body('username').notEmpty().isAlpha().withMessage('username cannot be empty or contain numbers'),
  body('password').notEmpty().isAlphanumeric().withMessage('password should be alphanumeric'),
  (req, res, next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){    
      console.log(`validation errors: `)
      const errorArray = errors.array()
      console.log(errorArray)
      return res.redirect('/auth/login')
    }
    next()
  }
];