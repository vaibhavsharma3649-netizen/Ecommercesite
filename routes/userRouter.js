const express = require('express')
const router = express.Router()
const usermodel = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt =require('jsonwebtoken')
const cookies=require('cookie-parser')
router.get('/', (req, res) => {
    res.send('its user')
})

router.post('/create', async (req, res) => {
    let { name, email, password } = req.body
    
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(req.body.password, salt, async(err, hash) => {
            try {
                let user = await usermodel.created({
                    name,
                    email,
                    password:hash
                })
               let token= jwt.sign({email,id:user._id},"vaibhav")
               res.cookie("token",token)
            } catch(error) {
                res.send(error.message)
            }
        })
    })
})

module.exports = router