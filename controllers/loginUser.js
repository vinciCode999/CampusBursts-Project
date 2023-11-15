const bcrypt = require('bcrypt');
const User = require('../models/user');

module.exports = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username: username });
    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (isPasswordValid) {
        req.session.UserId = user._id;
        return res.redirect('/');
      } else {
        // Password is incorrect
        req.flash('validationErrors', ['Incorrect password. Please try again.']);
        req.flash('data', req.body);
        return res.redirect('/auth/login');
      }
    } else {
      // Username is incorrect
      req.flash('validationErrors', ['Invalid username. Please try again.']);
      req.flash('data', req.body);
      return res.redirect('/auth/login');
    }
  } catch (err) {
    // Other errors
    req.flash('validationErrors', ['An error occurred. Please try again.']);
    req.flash('data', req.body);
    return res.redirect('/auth/login');
  }
};

