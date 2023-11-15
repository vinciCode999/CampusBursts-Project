const mongoose = require('mongoose')
const colors = require('colors')


const uri = 'mongodb+srv://vinciX999:1exileme@cluster0.fax8tk5.mongodb.net/myDB'
async function connectMongo(){
    try{
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true // Set a timeout (in milliseconds) for server selection
        })
        console.log(`successfuly connected to mongodb`.bgMagenta)
    }
    catch(err){
        console.log(`error while connecting to db: ${err}`)
    }
}

module.exports = connectMongo
