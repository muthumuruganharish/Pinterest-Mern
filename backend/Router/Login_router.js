const express=require("express")
const router=express.Router()
const {Login}=require("../Controller/Login_controller")
router.post("/login",Login)
module.exports=router