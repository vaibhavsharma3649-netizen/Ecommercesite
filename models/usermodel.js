const mongoose = require('mongoose')
const userschema = mongoose.Schema({
    name:String,
    password:String,
    email:String,
    cart:[{
        type:Array,
        default:[]
    }],
    isadmin:Boolean,
    order:[{
        type:Array,
        default:[]
    }],
    contact:Number,
    picture:String

})
module.exports=mongoose.model('user',userschema)