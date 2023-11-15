const BlogPost = require('../models/blogPost')

module.exports = async(req, res)=>{
   //gives you an object with given id
   const blogPost = await BlogPost.findById(req.params.id).populate('userid')
   res.render('post', {
       blogPost //same as blogPost: blogPost
   })
   console.log( blogPost)
   
}