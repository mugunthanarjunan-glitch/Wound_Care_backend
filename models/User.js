const mongoose = require("mongoose")

const User_Schema = new mongoose.Schema({
    name:{type:String,required:true},
    phone_num:{type:Number,require:true},
    Email_id:{type:String,required:true},
    password:{type:String,required:true}
})

model.exports = mongoose.model("Wound_care_users",User_Schema)