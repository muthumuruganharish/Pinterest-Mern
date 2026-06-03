const mongoose=require("mongoose")

const user=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
        trim:true,
    },
    date:{
        type:Date,
        required:true,

    }
})

module.exports = mongoose.model("pinterest", user);