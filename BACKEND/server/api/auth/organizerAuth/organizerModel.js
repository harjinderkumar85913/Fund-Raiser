const mongoose = require("mongoose")
const { type } = require("server/reply")

const organizerSchema = mongoose.Schema({
    autoId: {type:Number, default :0},
    
    image:{type:String, default:""},
    aadhaarFrontImage: { type: String, default: "" },
    aadhaarBackImage: { type: String, default: "" },
     phone: { type: String, default: "" },
     address: { type: String, default: "" },
    
    userId: {type:mongoose.Schema.Types.ObjectId, ref:"UserModel"},
  
    // 1-admin 2-user 3- organizer 4-volunteer
    status: {type:String , default:"Active"},
    createdAt: {type:Date , default: Date.now()}
})

module.exports = mongoose.model("organizerModel" , organizerSchema)