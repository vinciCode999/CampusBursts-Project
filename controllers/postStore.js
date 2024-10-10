const path = require('path');
const BlogPost = require('../models/blogPost');

module.exports = async (req, res) => {
  try {
    const { title, body } = req.body;
    const image = req.files.image;

    // Check for missing fields
    if (!title) {
      req.flash('validationErrors', ['Title is required']);
      return res.redirect('/posts/new');
    }
    if (!body) {
      req.flash('validationErrors', ['Body is required']);
      return res.redirect('/posts/new');
    }
    if (!image) {
      req.flash('validationErrors', ['Image is required']);
      return res.redirect('/posts/new');
    }

    const imageName = image.name;
    image.mv(path.resolve(__dirname, '../public/assets/img', imageName), async (error) => {
      if (error) {
        req.flash('validationErrors', [`Failed to upload image: ${error}`]);
        return res.redirect('/posts/new');
      }

      const newBlogPost = new BlogPost({
        ...req.body,
        image: '/assets/img/' + imageName,
        userid: req.session.UserId,
      });

      await newBlogPost.save();
      return res.redirect('/');
    });
  } catch (err) {
    req.flash('validationErrors', ['An error occurred. Please try again.']);
    res.redirect('/posts/new');
  }
};
