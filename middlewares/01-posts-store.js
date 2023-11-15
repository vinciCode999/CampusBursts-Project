const express = require('express')
const app = express()
const BlogPost = require('../models/blogPost')


app.use(express.urlencoded({extended: false}))
const logger = app.post('/posts/store', (req, res, next)=>{
    async function createBlog(){
        try {
            const data = req.body
            console.log(data)
            const existingdata = await BlogPost.findOne({title: data.title})
            if(!existingdata){
                await BlogPost.create(data)
                console.log(`<=> title: "${data.title}" and body: "${data.body}"<=>[DATA ADDED]`)
            }else{
                console.log(`<=>data with title "${data.title}" already exists in database.<=>`.red)
            }
            res.redirect('/')
        }
        catch(err){
            console.log(`error when creating doc ${err}`)
        }
    }
    createBlog()
    next()
})



module.exports = logger