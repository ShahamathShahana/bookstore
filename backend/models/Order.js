//import mongoose
const mongoose=require('mongoose')

const orderSchema=mongoose.Schema({

    userId:{
        type:Number,
        required:true,
        trim:true
    },
 
    bookId:{
        type:Number,
        required:true,
        unique:true,
       
    },
    quantity:{
        type:String,
        required:true,
    },
    price :{
        type:Number,
        required:true,
    },
    status :{
        type:String,
        required:true,
    }
})

//create model
const orders=mongoose.model('orders',orderSchema)

//export model
module.exports=orders