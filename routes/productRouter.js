const express = require('express')
const router = express.Router()
router.get('/',(req,res)=>{
    res.send('its product')
})
module.exports=router