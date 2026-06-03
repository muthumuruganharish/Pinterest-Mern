const userData=require("../Model/UserSignup")

const Signup=async(req,res)=>{


    const {email,password,date}=req.body
  

    try{

        const data= await userData.create({
            email,
            password,
            date
        })
        res.status(201).json({
            message:"created",
            data
        })

    }
    catch(err){
        console.error("ERROR:", err);

        res.status(500).json({
            message:err.message
        })


    }


}
module.exports={Signup}