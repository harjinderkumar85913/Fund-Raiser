mongoose = require("mongoose")
const userModel = require("../userAuth/userModel")
customerSchema = mongoose.Schema({
    autoId:{type:Number,default:1},
    phone:{type:Number , default:0},
    address:{type:String , default :""},
    userId : {type:mongoose.Schema.Types.ObjectId,ref:"UserModel", default:null},
    status: {type:String , default:"Active"},
    createdAt : {type:Date, default : Date.now()}

})

module.exports = mongoose.model("CustomerModel" , customerSchema)