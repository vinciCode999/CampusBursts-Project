
//Mongoose library, helps you interact with a MongoDB database in your JavaScript code.
//models are objects that rep collections in db
//A schema represents the structure or blueprint or template of document
//This means that each document in the collection would have the fields specified in the schema.
//schemas are used to define the structure and data types for your MongoDB documents.
//models use schemas as tool to to interact with the database,
// with this tool you can perform the CreateReadUpdateDelete operations

/*
So, in summary, the code sets up a way to work with a MongoDB database by defining 
how your data should be structured (schema) and creating a tool (the Person model) 
to manage that specific type of data.
 */

const mongoose = require('mongoose')

//creating an alias for schema class
const Schema = mongoose.Schema;

//create a schema
const BlogPostSchema  = new Schema({
    title: {type: String, unique: true},
    body: String,
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }, 
    datePosted: {
        type: Date,
        default: new Date()
    },
    image: String
})

//create BlogPost model

const BlogPost = mongoose.model('BlogPost', BlogPostSchema)

//export model
module.exports = BlogPost

