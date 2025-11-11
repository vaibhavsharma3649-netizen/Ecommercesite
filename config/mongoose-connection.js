const mongoose =require('mongoose')
const dbgr = require('debug')('development:mongoose')//jb tkk env var setup nhi hoga tb tkk kuch print nhi hoga console me 

const config = require('config') 
mongoose
.connect(`${config.get("MONGODB_URI")}/Ecom`)
.then(function(){
   dbgr('connect');
})
.catch(function(err){ 
    console.log(err)
})
module.exports=mongoose.connection