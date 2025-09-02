const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    autoId: {type:Number, default :0},
    name: {type:String, default :""},

    email:{type:String, default :""},
    password:{type:String, default :""},
    userType:{type:Number, default :"0"},
    // 1-admin 2-user 3- organizer
    status: {type:String , default:"Active"},
    createdAt: {type:Date , default: Date.now()}
})

module.exports = mongoose.model("UserModel" , userSchema)