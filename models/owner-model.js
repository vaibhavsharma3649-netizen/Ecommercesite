const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/Ecom')

const ownerschema = mongoose.Schema({
    name:String,
    password:String,
    email:String,
    product:[{
        type:Array,
        default:[]
    }],
    gstnum:Number,
    picture:String

})
module.exports=mongoose.model('owner',ownerschema)