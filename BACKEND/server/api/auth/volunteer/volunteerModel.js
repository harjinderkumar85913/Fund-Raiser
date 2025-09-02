const mongoose = require("mongoose")

const volunteerSchema = mongoose.Schema({
    autoId: {type:Number, default :0},
    image:{type:String, default:""},
    aadhaarFrontImage: { type: String, default: "" },
    aadhaarBackImage: { type: String, default: "" },
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"UserModel"},
  
    // 1-admin 2-user 3- organizer 4-volunteer
    status: {type:Boolean , default:true},
    createdAt: {type:Date , default: Date.now()}
})

module.exports = mongoose.model("volunteerModel" , volunteerSchema)