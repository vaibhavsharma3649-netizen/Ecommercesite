const express = require('express')
const router = express.Router()
const ownermodel = require('../models/owner-model')
router.get('/',(req,res)=>{
    res.send('its owner')
})
// 
if(process.env.NODE_ENV) {
    router.post('/create',async(req,res)=>{
        let owner = await ownermodel.find()
        if(owner.length>o) return res.status(500).send('admin already exists')
        else{
        let{name,email,password } = req.body
        let createdowner= await ownermodel.create({
            name,
            email,
            password
        })
    }
        res.status(200).send(createdowner)
    })
}
module.exports=router