//import mongoose
const mongoose=require('mongoose')

const bookSchema=mongoose.Schema({

    title:{
        type:String,
        required:true,
        trim:true
    },
 
    author:{
        type:String,
        required:true,
        unique:true,
       
    },
        price:{
        type:Number,
        required:true,
        unique:true,
       
    },
        stock:{
        type:Number,
        required:true,
        unique:true,
       
    },
        genre:{
        type:String,
        required:true,
        unique:true,
       
    },
    coverImage:{
        type:String,
        unique:true,
    }
})

//create model
const books=mongoose.model('books',bookSchema)

//export model
module.exports=books