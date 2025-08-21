//import mongoose
const mongoose=require('mongoose')

const authSchema=mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
 
    email:{
        type:String,
        required:true,
        unique:true,
       
    },
    password:{
        type:String,
        required:true,
        minlength:7,
    }
})

//create model
const auths=mongoose.model('auths',authSchema)

//export model
module.exports=auths