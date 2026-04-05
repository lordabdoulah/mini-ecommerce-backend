const jwt = require('jsonwebtoken');
const User = require("../models/userModel");


const protect = async (req, res, next) =>{
    try {
        if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer")) {return res.status(400).json({messag : "no tokin"})}
        const tokin = req.headers.authorization.split(" ")[1]
        const secretKey = process.env.My_SecretKey
        const verifying = await jwt.verify(tokin, secretKey)


        const user = await User.findOne({ _id:verifying.id });
        if (!user) return res.status(401).json({messag: "user is not existe"})
        req.user = user
        next()
            

    } catch (er){
        return res.status(401).json({messag: er})
    }

}
const isAdmin = async (req, res, next) =>{
    try{
        if (req.user){
            if (req.user.role === "user"){
                return res.status(403).json({message : "you dont have premssion"})
            }
            if (req.user.role === "admin") {
                next()
            }
        }   
    } catch (er) {
         return res.status(401).json({messag: er})
    }

}

module.exports = { protect ,isAdmin}