const express=require("express")
const router=express.Router()

const{Signup}=require("../Controller/Signup_controller")
router.post("/signup",Signup)
module.exports=router

