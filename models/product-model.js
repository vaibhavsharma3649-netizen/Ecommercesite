const mongoose = require('mongoose')
const productschema = mongoose.Schema({
    name:String,
    price:Number,
    dicount:{
        type:String,
        defalut:0
    },
    bgcolor:String,
    panelcolor:String,
    textcolor:String,
    picture:String

})
module.exports=mongoose.model('product',productchema)